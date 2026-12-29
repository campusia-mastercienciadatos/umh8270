# umh8270 · Internet de las cosas

Laboratorios interactivos de apoyo a **Internet de las cosas** (UMH 8270, optativa, 3 ECTS), Máster Universitario en Estadística Computacional y Ciencia de Datos para la Toma de Decisiones, Universidad Miguel Hernández de Elche. Un solo fichero (`index.html`): funciona en el navegador, sin cuenta, sin servidor y sin clave de IA.

**Usar la app:** https://campusia-mastercienciadatos.github.io/umh8270/

**Idiomas:** español (por defecto), inglés y portugués (`?lang=en`, `?lang=pt`). Un laboratorio se abre con `?lab=<id>` (`capas`, `sensor`, `termo`, `mqtt`, `bateria`, `radio`, `envio`, `alarma`).

> *English summary.* Eight Internet of Things labs: decide where each piece of data is processed, sample a signal, control a relay, subscribe to MQTT topics, extend a battery, reach further by radio, send less and tune an alarm. First you predict, then you check, and then you practise with challenges marked by code. Works without an AI key.

## Qué hace

Cada laboratorio sigue el ciclo **predice** (pre-test; el simulador está bloqueado hasta entonces) → **experimenta** (con desafíos que comprueba el código) → **explica** → **practica** (retos generados y corregidos por código). El **simulacro** mezcla retos de todos los laboratorios.

| Laboratorio | Qué se hace | Retos de práctica | Desafíos |
|---|---|---|---|
| ¿Quién pisa el freno? | Decide si cada caso se resuelve en el dispositivo, cerca o en la nube. | 4 tipos | 3 |
| La señal que no existía | Muestrea una vibración y descubre señales falsas. | 4 tipos | 3 |
| El relé que no para | Programa un termostato que no se vuelva loco con el ruido. | 4 tipos | 3 |
| Suscribirse a lo justo | Escribe filtros de temas y elige la calidad de servicio. | 4 tipos | 3 |
| Dormir para durar | Haz que un sensor aguante años con una pila. | 4 tipos | 3 |
| Lejos o deprisa | Elige el factor de dispersión y respeta el tiempo en el aire. | 4 tipos | 3 |
| Callar también informa | Envía solo cuando algo cambia y mira qué se pierde. | 4 tipos | 3 |
| Que venga el lobo | Ajusta una alarma entre el susto y el silencio. | 4 tipos | 3 |

Además: ruta adaptativa explicada (BKT con olvido), repaso espaciado e intercalado (Leitner), progreso con ganancia de Hake, código equivalente en Python o R, panel del profesorado (`labs.json` validado y análisis de registros anónimos) y ejemplo de demostración.

## Relación con la guía docente

Los resultados de aprendizaje se copian literalmente de la guía de la UMH (validada el 29/06/2026, curso 2026-27); la traducción al portugués es del equipo. **Los temas, textos, retos, pistas y parámetros son propuestas pendientes de revisión por el profesorado**, y la app lo indica en pantalla.

- Las tres unidades de la guía son muy amplias; los ocho temas de la app son una propuesta de reparto.
- La guía pide superar por separado el examen (60 %) y las actividades (40 %). La app entrena para ambos, pero no sustituye el trabajo con placas reales.
- La guía nombra Arduino y Python; los fragmentos de código de la app usan los dos.
- La computación en la nube aparece en la descripción, sin un resultado propio; la app la trata al decidir dónde se procesa cada dato.
- La seguridad de los dispositivos no aparece en el temario. La app no la cubre; conviene decidir si se añade.

## Límites

- No se conecta a ninguna placa, broker ni plataforma real.
- El alcance por radio usa un modelo de pérdidas genérico; el terreno y los edificios lo cambian mucho.
- La batería se supone ideal: sin autodescarga ni efecto de la temperatura.
- No trata la seguridad ni la privacidad de los dispositivos.
- La detección de conceptos busca palabras; no evalúa si el razonamiento es correcto. El filtro del tutor reduce, no elimina, el riesgo de que revele la respuesta.
- No se ha probado con una clave de IA real ni con estudiantes: no hay datos sobre su efecto en el aprendizaje.

## IA y privacidad

La IA es opcional. Con la clave propia del estudiante (OpenAI, Google Gemini o Anthropic Claude) se activa un tutor socrático inspirado en Kestin et al. (2025, doi:10.1038/s41598-025-97652-6): recibe la solución para orientar y el código quita las frases que la revelen. No pone notas. Todo lo demás se queda en el navegador; antes del primer envío se muestra lo que sale, con correos, teléfonos e identificadores enmascarados (no los nombres propios). El registro para investigación es voluntario y anónimo; publicar resultados exige la aprobación del órgano de ética, consentimiento informado y RGPD.

## Desarrollo

`python3 build.py` monta `index.html`; `node tests/retos_test.cjs` y `node tests/dominio_test.cjs` prueban la lógica. Para adaptarla: `app.json`, `src/curriculum.js` y `src/labs.js`.

## Autoría, licencia y cita

- Fernando Borrás Rocher ([0000-0002-5519-4573](https://orcid.org/0000-0002-5519-4573)), Universidad Miguel Hernández de Elche
- Manuel Quesada Martínez ([0000-0003-0487-308X](https://orcid.org/0000-0003-0487-308X)), Universidad Miguel Hernández de Elche
- Lidia Ortiz Henarejos ([0000-0003-3676-5382](https://orcid.org/0000-0003-3676-5382)), Universidad Miguel Hernández de Elche

Licencia MIT (`LICENSE`). Cita: Borrás Rocher, F., Quesada Martínez, M., Ortiz Henarejos, L. (2026). *umh8270: interactive labs for Internet of Things (UMH Master's Degree in Computational Statistics and Data Science for Decision Making)* (versión 1.0.0) [Software]. https://doi.org/10.5281/zenodo.25769729 Metadatos en `CITATION.cff`.
