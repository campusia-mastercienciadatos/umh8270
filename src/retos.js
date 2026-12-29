/* ══ Generadores de retos de la 8270. ══ */
const PLANTILLAS = {capas: ['tarda', 'dispo', 'msgdia', 'donde'], sensor: ['escalon', 'lee', 'falsa', 'nyq'], termo: ['conmuta', 'mapea', 'pwm', 'movil'], mqtt: ['filtra', 'llegan', 'reint', 'cual'], bateria: ['mediac', 'dura', 'porenv', 'parte'], radio: ['simbolo', 'porhora', 'recibe', 'tecno'], envio: ['volumen', 'cuantos', 'ahorro', 'agrega'], alarma: ['zeta', 'precis', 'median', 'exhau']};
const TEMA_PL = {capas: _tm('A1', PLANTILLAS.capas), sensor: _tm('B1', PLANTILLAS.sensor), termo: _tm('B2', PLANTILLAS.termo), mqtt: _tm('B3', PLANTILLAS.mqtt), bateria: _tm('B4', PLANTILLAS.bateria), radio: _tm('B5', PLANTILLAS.radio), envio: _tm('C1', PLANTILLAS.envio), alarma: _tm('C2', PLANTILLAS.alarma)};
const GEN = {
  capas: {
    pre: r => { const O = LABS.capas.op, d = entre(r, 60, 200, 10); return {tipo: 'om', ...om(r, O.disp, [O.nube, O.igual, O.movil]), a: [d], solA: [d, 2 * d], clave: [O.disp], data: {d}}; },
    tarda: r => { const s = entre(r, 2, 20), d = entre(r, 10, 150, 5), p = entre(r, 5, 60, 5), v = s + 2 * d + p; return {tipo: 'num', ok: v, tolAbs: 0.1, a: [s, d, p], solA: [s, d, p, v], numeros: [v], data: {s, d, p}}; },
    dispo: r => { const a = [0, 1, 2].map(() => entre(r, 950, 999) / 10), v = a[0] * a[1] * a[2] / 1e4; return {tipo: 'num', ok: v, tolAbs: 0.06, a: a.map(num2), solA: [...a.map(num2), fx(v, 2)], numeros: [v], data: {a}}; },
    msgdia: r => { const n = entre(r, 5, 200, 5), m = elige(r, [1, 2, 5, 10, 15, 30]), v = n * 1440 / m; return {tipo: 'num', ok: v, tolAbs: 0.5, a: [n, m], solA: [n, m, v], numeros: [v], data: {n, m}}; },
    donde: r => { const O = LABS.capas.op, k = entre(r, 0, 2), d = entre(r, 80, 200, 10), B = [O.enD, O.enP, O.enN], lim = [entre(r, 6, 15), entre(r, 30, 90), entre(r, 20, 60)][k]; return {tipo: 'om', ...om(r, B[k], [...B.filter((_b, i) => i !== k), O.nada]), a: [O.reqs[k], lim, O.unis[k], d], solA: [O.porq[k]], data: {k, lim, d}}; }
  },
  sensor: {
    pre: r => { const O = LABS.sensor.op, f = entre(r, 10, 50, 5); return {tipo: 'om', ...om(r, O.lenta, [O.fiel, O.nada, O.rapida]), a: [f, f + 1], solA: [f + 1, f], clave: [O.lenta], data: {f}}; },
    escalon: r => { const V = elige(r, [3.3, 5]), n = elige(r, [8, 10, 12, 14]), v = V * 1000 / 2 ** n; return {tipo: 'num', ok: v, tolAbs: Math.max(0.006, v * 0.01), a: [num2(V), n], solA: [num2(V * 1000), n, 2 ** n, num2(v)], numeros: [v], data: {V, n}}; },
    lee: r => { const V = elige(r, [3.3, 5]), n = elige(r, [8, 10, 12]), u = entre(r, 1, Math.floor(V * 10) - 1) / 10, v = adc(u + 1e-9, V, n); return {tipo: 'num', ok: v, tolAbs: 1.01, a: [num2(V), n, num2(u)], solA: [num2(u), num2(V), 2 ** n, v], numeros: [v], data: {V, n, u}}; },
    falsa: r => { const fs = entre(r, 10, 60, 5), f = fs * entre(r, 1, 3) + entre(r, -Math.floor(fs / 2) + 1, Math.floor(fs / 2) - 1); if (f % fs === 0) return GEN.sensor.falsa(r); const v = alias(f, fs); return {tipo: 'num', ok: v, tolAbs: 0.01, a: [f, fs], solA: [f, Math.round(f / fs), fs, v], numeros: [v], data: {f, fs}}; },
    nyq: r => { const f = entre(r, 5, 500, 5), O = LABS.sensor.op, k = elige(r, [0.8, 1.2, 1.6, 2.4, 3, 5]), fs = R2(f * k); return {tipo: 'vf', ok: k > 2, a: [f, num2(fs)], solA: [2 * f, num2(fs), k > 2 ? O.basta : O.nobasta], data: {f, k}}; }
  },
  termo: {
    pre: r => { const O = LABS.termo.op, t = entre(r, 18, 24); return {tipo: 'om', ...om(r, O.baila, [O.exacto, O.apagado, O.siempre]), a: [t], solA: [t], clave: [O.baila], data: {t}}; },
    conmuta: r => { const o = entre(r, 19, 23), h = elige(r, [0.5, 1]), S = Array.from({length: 8}, () => R1c(o + entre(r, -20, 20) / 10)), c = cambios(S, o - h, o + h); if (S.some(v => v === o - h || v === o + h)) return GEN.termo.conmuta(r); return {tipo: 'num', ok: c.n, tolAbs: 0.01, a: [num2(o - h), num2(o + h), une(S.map(v => fx(v, 1)))], solA: [c.E.map(e => e ? 'ON' : 'OFF').join(', '), c.n], numeros: [c.n], data: {S, lo: o - h, hi: o + h}}; },
    mapea: r => { const x = entre(r, 50, 1000), a = entre(r, 0, 20, 5), b = a + entre(r, 20, 160, 20), v = Math.floor(x * (b - a) / 1023) + a; return {tipo: 'num', ok: v, tolAbs: 1.01, a: [x, a, b], solA: [x, b, a, v], numeros: [v], data: {x, a, b}}; },
    pwm: r => { const p = entre(r, 5, 95, 5), v = 255 * p / 100; return {tipo: 'num', ok: v, tolAbs: 0.6, a: [p], solA: [p, num2(v)], numeros: [v], data: {p}}; },
    movil: r => { const n = elige(r, [4, 5]), S = Array.from({length: 8}, () => entre(r, 180, 260) / 10), v = media(S.slice(-n)); return {tipo: 'num', ok: v, tolAbs: 0.03, a: [une(S.map(z => fx(z, 1))), n], solA: [une(S.slice(-n).map(z => fx(z, 1))), num2(R3(v))], numeros: [v], data: {S, n}}; }
  },
  mqtt: {
    pre: r => { const O = LABS.mqtt.op, p = entre(r, 10, 40, 5); return {tipo: 'om', ...om(r, O.doble, [O.una, O.pierde, O.orden]), a: [p], solA: [p], clave: [O.doble], data: {p}}; },
    filtra: r => { const f = elige(r, ['casa/+/+/temp', 'casa/#', '+/p1/+/luz', 'casa/p1/#', 'casa/+', 'calle/#', '+/+/+/luz', 'casa/+/+/+', '+/+', 'casa/p2/+/temp', '#', 'casa/p1/+/temp']), T = eligeN(r, TOP, 6), v = T.filter(t => casa(f, t)); return {tipo: 'num', ok: v.length, tolAbs: 0.01, a: [T.join(', '), f], solA: [v.join(', ') || '∅', v.length], numeros: [v.length], data: {f, T}}; },
    llegan: r => { const n = entre(r, 100, 2000, 100), p = entre(r, 1, 30), v = n * (1 - p / 100); return {tipo: 'num', ok: v, tolAbs: 0.6, a: [n, p], solA: [n, num2(R2(1 - p / 100)), v], numeros: [v], data: {n, p}}; },
    reint: r => { const p = entre(r, 10, 50, 5), k = entre(r, 2, 4), v = 100 * (1 - (p / 100) ** k); return {tipo: 'num', ok: v, tolAbs: 0.06, a: [p, k], solA: [num2(p / 100), k, num2(R3(v))], numeros: [v], data: {p, k}}; },
    cual: r => { const O = LABS.mqtt.op, k = entre(r, 0, 2), B = ['QoS 0', 'QoS 1', 'QoS 2']; return {tipo: 'om', ...om(r, B[k], [...B.filter((_b, i) => i !== k), O.ningq]), a: [O.usos[k][entre(r, 0, 1)]], solA: [O.razq[k]], data: {k, z: r()}}; }
  },
  bateria: {
    pre: r => { const O = LABS.bateria.op, s = entre(r, 1, 3), a = entre(r, 80, 150, 10); return {tipo: 'om', ...om(r, O.enviar, [O.dormir, O.mitad, O.ninguno]), a: [s, a], solA: [num2(R2(a * s / 60)), s], clave: [O.enviar], data: {s, a}}; },
    mediac: r => { const a = entre(r, 40, 200, 10), s = entre(r, 1, 5), T = elige(r, [60, 100, 300, 600]), d = elige(r, [10, 20, 50, 100]), v = pila(1, d, a, s, T).m; return {tipo: 'num', ok: v, tolAbs: Math.max(0.006, v * 0.01), a: [a, s, T, d], solA: [a, s, T, num2(d / 1000), T - s, num2(v)], numeros: [v], data: {a, s, T, d}}; },
    dura: r => { const c = entre(r, 500, 5000, 100), m = elige(r, [0.1, 0.2, 0.25, 0.5, 1, 2, 2.5]), v = c / m / 24; return {tipo: 'num', ok: v, tolAbs: v * 0.006, a: [c, num2(m)], solA: [c, num2(m), fx(v, 1)], numeros: [v], data: {c, m}}; },
    porenv: r => { const a = entre(r, 40, 240, 20), s = elige(r, [2, 3, 4.5, 6, 9]), v = a * s / 3600 * 1000; return {tipo: 'num', ok: v, tolAbs: v * 0.01, a: [a, num2(s)], solA: [a, num2(s), num2(v)], numeros: [v], data: {a, s}}; },
    parte: r => { const act = entre(r, 5, 60) / 100, d = entre(r, 1, 30) / 100, v = 100 * d / (act + d); return {tipo: 'num', ok: v, tolAbs: 0.6, a: [num2(act), num2(d)], solA: [num2(d), num2(act), fx(v, 1)], numeros: [v], data: {act, d}}; }
  },
  radio: {
    pre: r => { const O = LABS.radio.op, b = entre(r, 10, 40, 5); return {tipo: 'om', ...om(r, O.lento, [O.todo, O.menosb, O.nada]), a: [b], solA: [b, fx(aire(7, b), 0), fx(aire(12, b), 0)], clave: [O.lento], data: {b}}; },
    simbolo: r => { const sf = entre(r, 7, 12), B = elige(r, [125, 250, 500]), v = 2 ** sf / B; return {tipo: 'num', ok: v, tolAbs: Math.max(0.006, v * 0.005), a: [sf, B], solA: [sf, B, num2(v)], numeros: [v], data: {sf, B}}; },
    porhora: r => { const t = entre(r, 40, 2000, 10), c = elige(r, [0.1, 1, 10]), v = Math.floor(3.6e6 * c / 100 / t + 1e-9); if (v < 1) return GEN.radio.porhora(r); return {tipo: 'num', ok: v, tolAbs: 1.01, a: [t, num2(c)], solA: [num2(c), num2(36000 * c), t, v], numeros: [v], data: {t, c}}; },
    recibe: r => { const O = LABS.radio.op, p = entre(r, 10, 20), L = entre(r, 120, 160), sf = entre(r, 7, 12), v = p - L; if (Math.abs(v - SENS[sf]) < 1) return GEN.radio.recibe(r); const si = v > SENS[sf]; return {tipo: 'vf', ok: si, a: [p, L, fx(SENS[sf], 1)], solA: [String(v).replace('-', '−'), fx(SENS[sf], 1), si ? O.llega : O.nolleg], data: {p, L, sf}}; },
    tecno: r => { const O = LABS.radio.op, k = entre(r, 0, 3), B = ['LoRaWAN', 'Wi-Fi', 'Bluetooth LE', 'NB-IoT']; return {tipo: 'om', ...om(r, B[k], B.filter((_b, i) => i !== k)), a: [O.usos[k][entre(r, 0, 1)]], solA: [O.razon[k]], data: {k, z: r()}}; }
  },
  envio: {
    pre: r => { const O = LABS.envio.op, s = entre(r, 5, 30, 5); return {tipo: 'om', ...om(r, O.casi, [O.igual, O.mitad, O.mas]), a: [s], solA: [num2(86400 / s)], clave: [O.casi], data: {s}}; },
    volumen: r => { const n = entre(r, 10, 500, 10), b = entre(r, 20, 200, 10), s = elige(r, [1, 5, 10, 30, 60]), v = n * b * 86400 / s / 1e6; return {tipo: 'num', ok: v, tolAbs: Math.max(0.006, v * 0.006), a: [n, b, s], solA: [n, b, 86400 / s, num2(v)], numeros: [v], data: {n, b, s}}; },
    cuantos: r => { const d = elige(r, [0.5, 1]), S = [entre(r, 180, 240) / 10]; while (S.length < 9) S.push(R1c(S[S.length - 1] + entre(r, -7, 9) / 10)); const E = S.map(v => Math.round(v * 10)), I = [0]; E.forEach((v, i) => { if (i && Math.abs(v - E[I[I.length - 1]]) >= d * 10) I.push(i); }); return {tipo: 'num', ok: I.length, tolAbs: 0.01, a: [une(S.map(v => fx(v, 1))), num2(d)], solA: [une(I.map(i => fx(S[i], 1))), I.length], numeros: [I.length], data: {S, d}}; },
    ahorro: r => { const t = elige(r, [288, 1440, 720]), e = entre(r, 10, 140), v = 100 * (1 - e / t); return {tipo: 'num', ok: v, tolAbs: 0.11, a: [t, e], solA: [e, t, fx(v, 1)], numeros: [v], data: {t, e}}; },
    agrega: r => { const n = [entre(r, 2, 20), entre(r, 2, 20)], m = [entre(r, 15, 30), entre(r, 15, 30)], v = (n[0] * m[0] + n[1] * m[1]) / (n[0] + n[1]); if (m[0] === m[1] || n[0] === n[1]) return GEN.envio.agrega(r); return {tipo: 'num', ok: v, tolAbs: 0.06, a: [n[0], m[0], n[1], m[1]], solA: [n[0], m[0], n[1], m[1], fx(v, 2)], numeros: [v], data: {n, m}}; }
  },
  alarma: {
    pre: r => { const O = LABS.alarma.op, n = entre(r, 1, 5) * 100, x = n * 1.44; return {tipo: 'om', ...om(r, cad`${O.unas} ${num2(R1c(x))}`, [cad`${O.unas} ${num2(R1c(x / 100))}`, O.cero, O.una]), a: [n], solA: [n, num2(R1c(x))], clave: [cad`${num2(R1c(x))}`], data: {n}}; },
    zeta: r => { const m = entre(r, 20, 80), s = entre(r, 1, 8) / 2, k = entre(r, -9, 9) / 2 || 3, x = m + k * s; return {tipo: 'num', ok: k, tolAbs: 0.02, a: [num2(x), m, num2(s)], solA: [num2(x), m, num2(s), num2(k)], numeros: [k], data: {m, s, k}}; },
    precis: r => { const t = entre(r, 2, 30), f = entre(r, 1, 90), v = 100 * t / (t + f); return {tipo: 'num', ok: v, tolAbs: 0.6, a: [t + f, t], solA: [t, t + f, fx(v, 1)], numeros: [v], data: {t, f}}; },
    median: r => { const S = Array.from({length: 7}, () => entre(r, 180, 230) / 10); S[entre(r, 0, 6)] = entre(r, 60, 99); const o = S.slice().sort((a, b) => a - b); return {tipo: 'num', ok: o[3], tolAbs: 0.011, a: [une(S.map(v => fx(v, 1)))], solA: [une(o.map(v => fx(v, 1))), fx(o[3], 1)], numeros: [o[3]], data: {S}}; },
    exhau: r => { const t = entre(r, 2, 30), n = entre(r, 1, 20), v = 100 * t / (t + n); return {tipo: 'num', ok: v, tolAbs: 0.6, a: [t + n, t], solA: [t, t + n, fx(v, 1)], numeros: [v], data: {t, n}}; }
  }
};
const R1c = v => Math.round(v * 10) / 10;
