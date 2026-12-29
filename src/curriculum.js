/* ══ Currículo de la 8270 como datos. RA literales de la guía UMH (es, en). Temas y laboratorios: propuesta pendiente de revisión. ══ */
const CURSO = {codigo: '8270', modulos: [{id: 'A', c: '#A1222B'}, {id: 'B', c: '#1F5673'}, {id: 'C', c: '#0E7C66'}]};
const RA = raDe([
  ['Compreender os conceitos e princípios básicos do paradigma IoT', _('Explicar qué hace cada capa: dispositivo, pasarela y nube.', 'Explain what each layer does: device, gateway and cloud.', 'Explicar o que faz cada camada: dispositivo, gateway e nuvem.')],
  ['Conhecer as arquiteturas e protocolos relacionados com o IoT e os seus elementos', _('Diseñar temas MQTT, elegir la calidad de servicio y calcular el tiempo en el aire de un mensaje.', 'Design MQTT topics, choose the quality of service and compute the airtime of a message.', 'Desenhar temas MQTT, escolher a qualidade de serviço e calcular o tempo no ar de uma mensagem.')],
  ['Conhecer os fundamentos da conectividade de diferentes tipos de sensores e atuadores através das redes de sensores baseadas em IoT', _('Elegir resolución y frecuencia de muestreo, y controlar un actuador sin que oscile.', 'Choose resolution and sampling rate, and control an actuator without chattering.', 'Escolher resolução e frequência de amostragem, e controlar um atuador sem que oscile.')],
  ['Utilizar plataformas atuais para a gestão de dados IoT', _('Calcular el volumen de datos y decidir qué se agrega y qué se envía.', 'Compute the data volume and decide what is aggregated and what is sent.', 'Calcular o volume de dados e decidir o que se agrega e o que se envia.')],
  ['Desenhar e programar soluções IoT eficientes para a recolha e análise de dados', _('Calcular la duración de la batería y reducir mensajes sin perder información útil.', 'Compute battery life and reduce messages without losing useful information.', 'Calcular a duração da bateria e reduzir mensagens sem perder informação útil.')],
  ['Identificar e analisar casos de uso de IoT em ambientes reais.', _('Elegir tecnología y lugar de proceso para un caso y ajustar sus alarmas.', 'Choose technology and processing location for a case and tune its alarms.', 'Escolher tecnologia e lugar de processamento para um caso e ajustar os seus alarmes.')]
]);
const TEMAS = [
  {id: 'A1', mod: 'A', ra: ['RA1', 'RA6'], t: _('Capas y casos de uso', 'Layers and use cases', 'Camadas e casos de uso')},
  {id: 'B1', mod: 'B', ra: ['RA3'], t: _('Sensores y muestreo', 'Sensors and sampling', 'Sensores e amostragem')},
  {id: 'B2', mod: 'B', ra: ['RA3', 'RA5'], t: _('Actuadores y control', 'Actuators and control', 'Atuadores e controlo')},
  {id: 'B3', mod: 'B', ra: ['RA2'], t: _('Mensajes con MQTT', 'Messages with MQTT', 'Mensagens com MQTT')},
  {id: 'B4', mod: 'B', ra: ['RA5'], t: _('Consumo y batería', 'Consumption and battery', 'Consumo e bateria')},
  {id: 'B5', mod: 'B', ra: ['RA2', 'RA6'], t: _('Radio de largo alcance', 'Long-range radio', 'Rádio de longo alcance')},
  {id: 'C1', mod: 'C', ra: ['RA4', 'RA5'], t: _('Volumen y envío de datos', 'Data volume and sending', 'Volume e envio de dados')},
  {id: 'C2', mod: 'C', ra: ['RA4', 'RA6'], t: _('Anomalías y alarmas', 'Anomalies and alarms', 'Anomalias e alarmes')}
];
const MISIONES = [
  {id: 'capas', hub: _('Capas', 'Layers', 'Camadas'), ico: 'layers', c: '#A1222B', temas: ['A1'], t: _('¿Quién pisa el freno?', 'Who hits the brakes?', 'Quem trava?'), d: _('Decide si cada caso se resuelve en el dispositivo, cerca o en la nube.', 'Decide whether each case is solved on the device, nearby or in the cloud.', 'Decida se cada caso se resolve no dispositivo, perto ou na nuvem.')},
  {id: 'sensor', hub: _('Medir', 'Measure', 'Medir'), ico: 'chart', c: '#B5452B', temas: ['B1'], t: _('La señal que no existía', 'The signal that did not exist', 'O sinal que não existia'), d: _('Muestrea una vibración y descubre señales falsas.', 'Sample a vibration and discover false signals.', 'Amostre uma vibração e descubra sinais falsos.')},
  {id: 'termo', hub: _('Actuar', 'Act', 'Atuar'), ico: 'thermo', c: '#8A5A00', temas: ['B2'], t: _('El relé que no para', 'The relay that never stops', 'O relé que não para'), d: _('Programa un termostato que no se vuelva loco con el ruido.', 'Program a thermostat that does not go crazy with noise.', 'Programe um termóstato que não enlouqueça com o ruído.')},
  {id: 'mqtt', hub: _('MQTT', 'MQTT', 'MQTT'), ico: 'chat', c: '#6A4C93', temas: ['B3'], t: _('Suscribirse a lo justo', 'Subscribe to just enough', 'Subscrever só o necessário'), d: _('Escribe filtros de temas y elige la calidad de servicio.', 'Write topic filters and choose the quality of service.', 'Escreva filtros de temas e escolha a qualidade de serviço.')},
  {id: 'bateria', hub: _('Batería', 'Battery', 'Bateria'), ico: 'clock', c: '#0E7C66', temas: ['B4'], t: _('Dormir para durar', 'Sleep to last', 'Dormir para durar'), d: _('Haz que un sensor aguante años con una pila.', 'Make a sensor last for years on one battery.', 'Faça com que um sensor aguente anos com uma pilha.')},
  {id: 'radio', hub: _('Radio', 'Radio', 'Rádio'), ico: 'globe', c: '#1F5673', temas: ['B5'], t: _('Lejos o deprisa', 'Far or fast', 'Longe ou depressa'), d: _('Elige el factor de dispersión y respeta el tiempo en el aire.', 'Choose the spreading factor and respect the airtime.', 'Escolha o fator de espalhamento e respeite o tempo no ar.')},
  {id: 'envio', hub: _('Enviar', 'Send', 'Enviar'), ico: 'save', c: '#A1572B', temas: ['C1'], t: _('Callar también informa', 'Silence informs too', 'Calar também informa'), d: _('Envía solo cuando algo cambia y mira qué se pierde.', 'Send only when something changes and see what is lost.', 'Envie só quando algo muda e veja o que se perde.')},
  {id: 'alarma', hub: _('Alarmas', 'Alarms', 'Alarmes'), ico: 'flame', c: '#454A5C', temas: ['C2'], t: _('Que venga el lobo', 'Crying wolf', 'Que vem o lobo'), d: _('Ajusta una alarma entre el susto y el silencio.', 'Tune an alarm between fright and silence.', 'Ajuste um alarme entre o susto e o silêncio.')}
];
const REFS = [...REFS_BASE,
  {txt: 'Atzori, L., Iera, A. & Morabito, G. (2010). The Internet of Things: A survey. Computer Networks, 54(15), 2787–2805.', doi: '10.1016/j.comnet.2010.05.010'},
  {txt: 'Shi, W., Cao, J., Zhang, Q., Li, Y. & Xu, L. (2016). Edge computing: Vision and challenges. IEEE Internet of Things Journal, 3(5), 637–646.', doi: '10.1109/JIOT.2016.2579198'},
  {txt: 'Shannon, C. E. (1949). Communication in the presence of noise. Proceedings of the IRE, 37(1), 10–21.', doi: '10.1109/JRPROC.1949.232969'},
  {txt: 'OASIS (2019). MQTT Version 5.0. OASIS Standard.'},
  {txt: 'Adelantado, F. et al. (2017). Understanding the limits of LoRaWAN. IEEE Communications Magazine, 55(9), 34–40.', doi: '10.1109/MCOM.2017.1600613'},
  {txt: 'Miskowicz, M. (2006). Send-on-delta concept: An event-based data reporting strategy. Sensors, 6(1), 49–63.', doi: '10.3390/s6010049'},
  {txt: 'Chandola, V., Banerjee, A. & Kumar, V. (2009). Anomaly detection: A survey. ACM Computing Surveys, 41(3), 1–58.', doi: '10.1145/1541880.1541882'},
  {txt: 'Raj, P., Poongodi, T., Balusamy, B. & Khari, M. (eds.). The Internet of Things and big data analytics. Auerbach Publications. (Bibliografía de la guía docente.)'}];
