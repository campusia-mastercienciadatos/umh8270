/* ══ Núcleo de la 8270: latencia, muestreo, control, MQTT, batería, radio, envío y alarmas. Lógica pura. ══ */
/* casos: límite en ms, si debe aguantar sin red, si necesita datos de muchos dispositivos */
const CASOS = {freno: {lim: 50, corte: 1}, humo: {lim: 1000, corte: 1}, riego: {lim: 60000}, informe: {lim: 864e5, hist: 1}};
const demora = (l, red) => l === 0 ? 5 : l === 1 ? 20 : 25 + 2 * red;
const sirve = (c, l, red, cortes) => { const k = CASOS[c]; return demora(l, red) <= k.lim && !(l === 2 && k.corte && cortes) && !(k.hist && l < 2); };
/* conversión analógica: lectura entera de n bits */
const adc = (v, ref, n) => clamp(Math.floor(v / ref * 2 ** n), 0, 2 ** n - 1);
const alias = (f, fs) => Math.abs(f - fs * Math.round(f / fs));
/* termostato: 2 h, paso de 10 s. on si T < obj − h, off si T > obj + h. Se lee cada `cada` segundos */
function termostato(h, ruido, cada, sem = 3) { const r = prng(sem * 31), T = [], E = [], obj = 21; let t = 20.5, on = 0, cam = 0; for (let i = 0; i < 720; i++) { if (i * 10 % cada === 0) { const z = t + ruido * normal(r), n = z < obj - h ? 1 : z > obj + h ? 0 : on; if (n !== on) cam++; on = n; } t += 10 * ((12 - t) / 6000 + on * 18 / 6000); T.push(t); E.push(on); } const F = T.slice(90); return {T, E, cam, lo: Math.min(...F), hi: Math.max(...F)}; }
const cambios = (S, lo, hi) => { let on = 0, n = 0; const E = S.map(v => { const k = v < lo ? 1 : v > hi ? 0 : on; if (k !== on) n++; return on = k; }); return {n, E}; };
/* filtros MQTT: + un nivel, # el resto */
const casa = (f, t) => { const a = f.split('/'), b = t.split('/'); for (let i = 0; i < a.length; i++) { if (a[i] === '#') return i === a.length - 1; if (i >= b.length || (a[i] !== '+' && a[i] !== b[i])) return false; } return a.length === b.length; };
const valido = f => f.length > 0 && f.split('/').every((p, i, a) => (!p.includes('#') || (p === '#' && i === a.length - 1)) && (!p.includes('+') || p === '+'));
const TOP = ['casa/p1/salon/temp', 'casa/p1/salon/luz', 'casa/p1/cocina/temp', 'casa/p2/dormitorio/temp', 'casa/p2/dormitorio/luz', 'casa/puerta', 'calle/p1/farola/luz', 'calle/ruido'];
/* calidad de servicio: N mensajes con probabilidad de pérdida p en cada paquete */
function qos(q, p, N = 200, sem = 5) { const r = prng(sem * 17 + q); let lleg = 0, dup = 0, paq = 0; for (let i = 0; i < N; i++) { if (q === 0) { paq++; if (r() >= p) lleg++; continue; } let n = 0, fin = 0, g = 0; while (!fin && g++ < 200) { paq++; if (r() < p) continue; n++; paq++; if (r() >= p) fin = 1; } if (n) { lleg++; if (q === 1) dup += n - 1; } if (q === 2) { fin = 0; g = 0; while (!fin && g++ < 200) { paq++; if (r() < p) continue; paq++; if (r() >= p) fin = 1; } } } return {lleg, dup, paq}; }
/* batería: capacidad (mAh), sueño (µA), activo (mA), segundos activo, periodo (s) */
const pila = (cap, su, act, s, T) => { const a = act * s / T, d = su / 1000 * (T - s) / T, m = a + d; return {m, a, d, dias: cap / m / 24}; };
/* LoRa: tiempo en el aire (ms) a 125 kHz, codificación 4/5, preámbulo de 8, con cabecera y CRC */
const tSim = sf => 2 ** sf / 125;
const aire = (sf, b) => { const de = sf >= 11 ? 1 : 0, n = 8 + Math.max(0, Math.ceil((8 * b - 4 * sf + 28 + 16) / (4 * (sf - 2 * de))) * 5); return (8 + 4.25 + n) * tSim(sf); };
const SENS = {7: -123, 8: -126, 9: -129, 10: -132, 11: -134.5, 12: -137};
const perdida = km => 40 + 30 * Math.log10(km * 1000), margen = (sf, km) => 14 - perdida(km) - SENS[sf];
/* un día de temperatura cada 5 minutos */
const DIA = (() => { const r = prng(41); let e = 0; return Array.from({length: 288}, (_x, i) => { e = 0.8 * e + 0.05 * normal(r); const p = i >= 174 && i < 186 ? 4 * Math.sin(Math.PI * (i - 174) / 12) : 0; return 18 + 5 * Math.sin(2 * Math.PI * (i - 100) / 288) + e + p; }); })();
function porCambio(S, d, sil) { const I = [0], R = [S[0]]; for (let i = 1; i < S.length; i++) { const u = I[I.length - 1]; if (Math.abs(S[i] - S[u]) >= d || i - u >= sil) I.push(i); R.push(S[I[I.length - 1]]); } return {I, R, err: Math.max(...S.map((v, i) => Math.abs(v - R[i]))), pico: Math.max(...S) - Math.max(...R)}; }
/* serie con cuatro anomalías y alarma por media móvil ± k desviaciones */
const RARAS = [70, 121, 168, 215];
const SERA = (() => { const r = prng(8); return Array.from({length: 260}, (_x, i) => 50 + 4 * Math.sin(i / 25) + 1.5 * normal(r) + (RARAS.includes(i) ? [9, -8, 7.5, -10][RARAS.indexOf(i)] : 0)); })();
function alarma(S, w, k) { const A = [], B = S.map((v, i) => { if (i < w) return null; const q = S.slice(i - w, i), m = media(q), s = Math.sqrt(suma(q.map(z => (z - m) ** 2)) / (w - 1)); if (Math.abs(v - m) > k * s) A.push(i); return [m - k * s, m + k * s]; }); const tp = A.filter(i => RARAS.includes(i)).length; return {A, B, tp, fp: A.length - tp, fn: RARAS.length - tp}; }
