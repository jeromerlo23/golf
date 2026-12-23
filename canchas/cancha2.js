/* =====================================================================
   MAGNOLIA PINES GOLF CLUB (18 hoyos, par 72)
   La guía básica está en cancha1.js. Esta cancha usa además estos datos OPCIONALES:

   EN LA CANCHA
     estilo   colores propios, altoArboles (1 = normal), floresArbustos (colores)
              y friccionGreen (1.1 = normal; menos = green más rápido)
   EN CADA HOYO
     descripcion  el consejo que aparece al empezar
     hileras      { cada, margen, filas, semilla } árboles a los dos lados del fairway (chocan)
     perfil       subidas y bajadas: [parte del hoyo de 0 (tee) a 1 (green), altura en metros]
     monticulos   lomas sueltas: [x, y, radio, altura]
     caidas       forma del green:
                    adelante / derecha   cuánto cae, en % (negativo = para el otro lado)
                    elevado              metros por encima del terreno
                    escalon              { en, alto } dos niveles
                    lomas                [metros al fondo, metros a la derecha, radio, altura]
                    bordes               { frente, fondo, izquierda, derecha } bordes que despiden la pelota
     cortes       zonas extra con pasto corto
     agua         puede ser un arroyo: { tipo: 'camino', puntos: [[x, y, ancho], ...] }
     tribunas     [metros al fondo, metros a la derecha, largo], desde el centro del green
     vientoCambiante  true = el viento va cambiando mientras apuntás
   ===================================================================== */
agregarCancha({
  nombre: 'Magnolia Pines Golf Club',
  descripcion: 'Pinos altísimos, arena blanca y greens rapidísimos con mucha caída.',
  estilo: {
    altoArboles: 1.35,
    friccionGreen: 0.8,
    floresArbustos: ['#ff5fa8', '#ffffff', '#ff8fc4'],
    colores: {
      fuera: '#3f5a33', rough: '#1f6a3c', roughClaro: '#37884a', corte: '#4aa04f',
      fairway: '#58b04c', fairwayFranja: '#74c85e', collar: '#6cc45e', green: '#93e08c', greenFranja: '#a6ea9c',
      arena: '#ffffff', arenaBorde: '#4d8a45', aguaOrilla: '#3f8fb0', aguaProfunda: '#123f63', tronco: '#7a4a30',
      pino1: '#24603a', pino2: '#4a8f4c', arbusto1: '#2f7a3a', arbusto2: '#4f9a48',
    },
  },
  hoyos: [
    {
      numero: 1, par: 4, nombre: 'La Trepada',   // 445 yd
      descripcion: 'Sale en subida. El bunker grande de la derecha espera los drives torcidos. El green cae fuerte hacia adelante.',
      limites: { x: 0, y: 0, ancho: 115, alto: 472 },
      tee: { x: 52, y: 445.1, ancho: 12, largo: 9 },
      hoyo: { x: 54.2, y: 39 },
      green: { tipo: 'elipse', x: 59.2, y: 42, rx: 14, ry: 12, rot: 0 },
      fairway: { camino: [[52, 345.5, 28], [55.6, 264, 32], [59.2, 200.5, 34], [61.1, 137.1, 28], [59.2, 82.8, 22], [59.2, 63, 17]] },
      bunkers: [
        { tipo: 'elipse', x: 81.9, y: 215, rx: 8, ry: 13, rot: 0.15 },
        { tipo: 'elipse', x: 39.2, y: 45, rx: 5, ry: 7, rot: 0 },
      ],
      agua: [],
      arboles: [],
      hileras: { cada: 11, margen: 6, filas: 2, semilla: 7 },
      perfil: [[0, 0], [0.25, -3], [0.6, 6], [1, 9]],
      caidas: { adelante: 5, derecha: 1, elevado: 0.8 },
      relieve: { altura: 0.5, escala: 70, semilla: 1 },
      tiposArbol: ['pino1', 'pino2', 'pino1', 'pino2', 'pino2', 'comun2'],
      decoracion: { arbustosTee: 16, floresTee: 8, arbustosGreen: 26, floresGreen: 8, rocas: 2 },
    },
    {
      numero: 2, par: 5, nombre: 'El Tobogán',   // 575 yd
      descripcion: 'Bajada larga que dobla a la izquierda. Los pinos cierran ese lado y dos bunkers cuidan la entrada.',
      limites: { x: 0, y: 0, ancho: 181, alto: 583 },
      tee: { x: 113.4, y: 556.3, ancho: 12, largo: 9 },
      hoyo: { x: 46.6, y: 43 },
      green: { tipo: 'elipse', x: 40, y: 42, rx: 15, ry: 12, rot: -0.31 },
      fairway: { camino: [[120.5, 457.9, 30], [125.9, 377.4, 34], [124.1, 314.8, 36], [109.8, 252.2, 34], [86.5, 180.6, 32], [63.3, 113.6, 26], [46.5, 62, 17]] },
      bunkers: [
        { tipo: 'elipse', x: 150.9, y: 310.3, rx: 7, ry: 12, rot: 0.15 },
        { tipo: 'elipse', x: 27.9, y: 59.6, rx: 7, ry: 6, rot: -0.31 },
        { tipo: 'elipse', x: 60.2, y: 49.1, rx: 7, ry: 6, rot: -0.31 },
      ],
      agua: [],
      arboles: [[86.5, 295.1, 6.5], [79.4, 277.2, 7], [70.4, 261.1, 6], [91.9, 310.3, 6], [70.4, 288, 7]],
      hileras: { cada: 11, margen: 6, filas: 2, semilla: 14 },
      perfil: [[0, 18], [0.4, 8], [0.7, 2], [1, 0]],
      caidas: { adelante: 2.5, derecha: -2.5 },
      relieve: { altura: 0.5, escala: 70, semilla: 2 },
      tiposArbol: ['pino1', 'pino2', 'pino1', 'pino2', 'pino2', 'comun2'],
      decoracion: { arbustosTee: 16, floresTee: 8, arbustosGreen: 26, floresGreen: 8, rocas: 2 },
    },
    {
      numero: 3, par: 4, nombre: 'Cuatro Trampas',   // 350 yd
      descripcion: 'Corto y tramposo: cuatro bunkers a la izquierda y un green angosto en alto. Si te pasás, se va por atrás.',
      limites: { x: 0, y: 0, ancho: 109, alto: 387 },
      tee: { x: 52, y: 360.5, ancho: 12, largo: 9 },
      hoyo: { x: 45, y: 42.3 },
      green: { tipo: 'elipse', x: 52, y: 42, rx: 15, ry: 8, rot: -0.04 },
      fairway: { camino: [[52, 260.4, 28], [54.7, 196.7, 32], [55.6, 142.1, 30], [53.8, 87.5, 20], [52.7, 59, 17]] },
      bunkers: [
        { tipo: 'elipse', x: 32, y: 158.5, rx: 4.5, ry: 4, rot: 0.15 },
        { tipo: 'elipse', x: 24.7, y: 145.7, rx: 4, ry: 4.5, rot: 0.15 },
        { tipo: 'elipse', x: 31.1, y: 133, rx: 4.5, ry: 4, rot: 0.15 },
        { tipo: 'elipse', x: 24.7, y: 120.3, rx: 4, ry: 4, rot: 0.15 },
      ],
      agua: [],
      arboles: [],
      hileras: { cada: 11, margen: 6, filas: 2, semilla: 21 },
      perfil: [[0, 0], [0.6, 1], [1, 4]],
      caidas: { adelante: 2, elevado: 1.7, bordes: { fondo: 2 } },
      relieve: { altura: 0.5, escala: 70, semilla: 3 },
      tiposArbol: ['pino1', 'pino2', 'pino1', 'pino2', 'pino2', 'comun2'],
      decoracion: { arbustosTee: 16, floresTee: 8, arbustosGreen: 26, floresGreen: 8, rocas: 2 },
    },
    {
      numero: 4, par: 3, nombre: 'La Flecha',   // 240 yd
      descripcion: 'Par 3 largo. El bunker grande de adelante a la derecha se lleva los tiros cortos.',
      limites: { x: 0, y: 0, ancho: 96, alto: 285 },
      tee: { x: 48, y: 258.7, ancho: 12, largo: 9 },
      hoyo: { x: 54, y: 40 },
      green: { tipo: 'elipse', x: 48, y: 42, rx: 15, ry: 13, rot: 0 },
      fairway: { camino: [[48, 103.4, 20], [48, 73.6, 18], [48, 64, 17]] },
      bunkers: [
        { tipo: 'elipse', x: 61, y: 58, rx: 9, ry: 6, rot: 0 },
        { tipo: 'elipse', x: 27, y: 45, rx: 5, ry: 8, rot: 0 },
      ],
      agua: [],
      arboles: [],
      hileras: { cada: 11, margen: 6, filas: 2, semilla: 28 },
      perfil: [[0, 5], [0.5, 0], [1, 3]],
      caidas: { adelante: 3, derecha: -1.5 },
      relieve: { altura: 0.5, escala: 70, semilla: 4 },
      tiposArbol: ['pino1', 'pino2', 'pino1', 'pino2', 'pino2', 'comun2'],
      decoracion: { arbustosTee: 16, floresTee: 8, arbustosGreen: 26, floresGreen: 8, rocas: 2 },
    },
    {
      numero: 5, par: 4, nombre: 'Las Olas',   // 495 yd
      descripcion: 'Largo y en subida, con dos bunkers profundos a la izquierda. El green es pura ondulación.',
      limites: { x: 0, y: 0, ancho: 138, alto: 512 },
      tee: { x: 73, y: 485, ancho: 12, largo: 9 },
      hoyo: { x: 47.6, y: 36.6 },
      green: { tipo: 'elipse', x: 41.7, y: 42, rx: 16, ry: 13, rot: -0.22 },
      fairway: { camino: [[78.4, 386.6, 28], [83.7, 306, 32], [81.9, 234.4, 32], [71.2, 171.8, 30], [56.9, 109.1, 26], [49.7, 77.8, 20], [46.5, 63.5, 17]] },
      bunkers: [
        { tipo: 'elipse', x: 59.6, y: 254.1, rx: 6, ry: 9, rot: 0.15 },
        { tipo: 'elipse', x: 57.8, y: 231.7, rx: 6, ry: 9, rot: 0.15 },
        { tipo: 'elipse', x: 35.8, y: 24.9, rx: 8, ry: 4, rot: -0.22 },
      ],
      agua: [],
      arboles: [],
      hileras: { cada: 11, margen: 6, filas: 2, semilla: 35 },
      perfil: [[0, 0], [0.4, 7], [0.7, 11], [1, 12]],
      caidas: { adelante: 2, lomas: [[-4, -6, 5, 0.4], [3, 2, 4.5, 0.35], [-3, 9, 4.5, 0.35]] },
      relieve: { altura: 0.5, escala: 70, semilla: 5 },
      tiposArbol: ['pino1', 'pino2', 'pino1', 'pino2', 'pino2', 'comun2'],
      decoracion: { arbustosTee: 16, floresTee: 8, arbustosGreen: 26, floresGreen: 8, rocas: 2 },
    },
    {
      numero: 6, par: 3, nombre: 'Dos Pisos',   // 180 yd
      descripcion: 'Tee en las alturas y green de dos niveles: fijate en cuál está la bandera.',
      limites: { x: 0, y: 0, ancho: 94, alto: 225 },
      tee: { x: 47, y: 198.2, ancho: 12, largo: 9 },
      hoyo: { x: 52, y: 34 },
      green: { tipo: 'elipse', x: 47, y: 42, rx: 17, ry: 15, rot: 0 },
      fairway: { camino: [[47, 89.7, 18], [47, 69.8, 18], [47, 66, 17]] },
      bunkers: [
        { tipo: 'elipse', x: 37, y: 60, rx: 9, ry: 5, rot: 0 },
      ],
      agua: [],
      arboles: [],
      hileras: { cada: 11, margen: 6, filas: 2, semilla: 42 },
      perfil: [[0, 15], [0.25, 12], [0.6, 1], [1, 0]],
      caidas: { adelante: 1.5, escalon: { en: 1, alto: 0.7 } },
      relieve: { altura: 0.5, escala: 70, semilla: 6 },
      tiposArbol: ['pino1', 'pino2', 'pino1', 'pino2', 'pino2', 'comun2'],
      decoracion: { arbustosTee: 16, floresTee: 8, arbustosGreen: 26, floresGreen: 8, rocas: 2 },
    },
    {
      numero: 7, par: 4, nombre: 'El Pasillo',   // 450 yd
      descripcion: 'Un pasillo entre pinos. El green está en alto y rodeado de arena.',
      limites: { x: 0, y: 0, ancho: 102, alto: 477 },
      tee: { x: 49, y: 450.8, ancho: 12, largo: 9 },
      hoyo: { x: 41, y: 41 },
      green: { tipo: 'elipse', x: 49, y: 42, rx: 16, ry: 9, rot: 0 },
      fairway: { camino: [[49, 350.9, 22], [50.8, 269.1, 24], [51.7, 196.4, 24], [49.9, 132.8, 22], [49, 82.9, 18], [49, 60, 17]] },
      bunkers: [
        { tipo: 'elipse', x: 40, y: 56, rx: 6, ry: 4, rot: 0 },
        { tipo: 'elipse', x: 56, y: 56, rx: 6, ry: 4, rot: 0 },
        { tipo: 'elipse', x: 39, y: 28, rx: 5, ry: 3.5, rot: 0 },
        { tipo: 'elipse', x: 51, y: 27, rx: 5, ry: 3.5, rot: 0 },
        { tipo: 'elipse', x: 62, y: 29, rx: 5, ry: 3.5, rot: 0 },
      ],
      agua: [],
      arboles: [],
      hileras: { cada: 11, margen: 4, filas: 2, semilla: 49 },
      perfil: [[0, 2], [0.5, 0], [0.8, 1], [1, 4]],
      caidas: { adelante: 2.5, derecha: 1, elevado: 1.7 },
      relieve: { altura: 0.5, escala: 70, semilla: 7 },
      tiposArbol: ['pino1', 'pino2', 'pino1', 'pino2', 'pino2', 'comun2'],
      decoracion: { arbustosTee: 16, floresTee: 8, arbustosGreen: 26, floresGreen: 8, rocas: 2 },
    },
    {
      numero: 8, par: 5, nombre: 'El Mirador',   // 570 yd
      descripcion: 'Subida interminable. No hay bunkers en el green, pero las lomas de los costados lo esconden.',
      limites: { x: 0, y: 0, ancho: 137, alto: 594 },
      tee: { x: 81.3, y: 567.4, ancho: 12, largo: 9 },
      hoyo: { x: 45.6, y: 48.6 },
      green: { tipo: 'elipse', x: 42.6, y: 42, rx: 11, ry: 16, rot: -0.16 },
      fairway: { camino: [[81.3, 466, 30], [81.3, 383.1, 34], [79.4, 309.3, 34], [72, 235.6, 32], [61, 161.8, 30], [49.9, 88.1, 22], [46.5, 66.7, 17]] },
      bunkers: [
        { tipo: 'elipse', x: 108, y: 309.3, rx: 8, ry: 12, rot: 0.15 },
      ],
      agua: [],
      arboles: [],
      hileras: { cada: 11, margen: 6, filas: 2, semilla: 56 },
      perfil: [[0, 0], [0.3, 4], [0.6, 12], [0.85, 15], [1, 14]],
      caidas: { adelante: 2, derecha: 2 },
      monticulos: [[21.5, 49.4, 7, 2.4], [20.4, 36.4, 6, 2], [64.6, 46.6, 7, 2.2], [62.2, 31.8, 7, 2.4], [38.4, 16.3, 8, 2]],
      relieve: { altura: 0.5, escala: 70, semilla: 8 },
      tiposArbol: ['pino1', 'pino2', 'pino1', 'pino2', 'pino2', 'comun2'],
      decoracion: { arbustosTee: 16, floresTee: 8, arbustosGreen: 26, floresGreen: 8, rocas: 2 },
    },
    {
      numero: 9, par: 4, nombre: 'El Regreso',   // 460 yd
      descripcion: 'Baja y vuelve a subir. Ojo con quedarte corto: la pelota vuelve rodando.',
      limites: { x: 0, y: 0, ancho: 137, alto: 480 },
      tee: { x: 71.9, y: 453.2, ancho: 12, largo: 9 },
      hoyo: { x: 42.7, y: 37.4 },
      green: { tipo: 'elipse', x: 40.8, y: 42, rx: 14, ry: 13, rot: -0.26 },
      fairway: { camino: [[77.4, 352.7, 30], [82.9, 270.5, 32], [79.2, 197.4, 32], [64.6, 133.4, 28], [51.8, 83.1, 22], [46.5, 63.3, 17]] },
      bunkers: [
        { tipo: 'elipse', x: 22.5, y: 51, rx: 5, ry: 7, rot: -0.26 },
        { tipo: 'elipse', x: 19.2, y: 38.5, rx: 5, ry: 5, rot: -0.26 },
      ],
      agua: [],
      arboles: [],
      hileras: { cada: 11, margen: 6, filas: 2, semilla: 63 },
      perfil: [[0, 12], [0.5, 1], [0.75, 0], [1, 8]],
      caidas: { adelante: 5.5, elevado: 1.2, bordes: { frente: 5 } },
      relieve: { altura: 0.5, escala: 70, semilla: 9 },
      tiposArbol: ['pino1', 'pino2', 'pino1', 'pino2', 'pino2', 'comun2'],
      decoracion: { arbustosTee: 16, floresTee: 8, arbustosGreen: 26, floresGreen: 8, rocas: 2 },
    },
    {
      numero: 10, par: 4, nombre: 'La Caída',   // 495 yd
      descripcion: 'La bajada más grande de la cancha, doblando a la izquierda. Bunker enorme a la derecha del green.',
      limites: { x: 0, y: 0, ancho: 172, alto: 512 },
      tee: { x: 110.6, y: 485.2, ancho: 12, largo: 9 },
      hoyo: { x: 36.1, y: 46.4 },
      green: { tipo: 'elipse', x: 41.2, y: 42, rx: 14, ry: 13, rot: -0.24 },
      fairway: { camino: [[116.1, 384.7, 30], [117.9, 311.6, 32], [103.3, 238.5, 32], [81.4, 174.5, 30], [59.4, 110.5, 26], [50.3, 78.6, 20], [46.5, 63.3, 17]] },
      bunkers: [
        { tipo: 'elipse', x: 64.4, y: 40.3, rx: 7, ry: 11, rot: -0.24 },
      ],
      agua: [],
      arboles: [],
      hileras: { cada: 11, margen: 6, filas: 2, semilla: 70 },
      perfil: [[0, 24], [0.5, 7], [0.8, 0], [1, 3]],
      caidas: { adelante: 3, derecha: -2.5 },
      relieve: { altura: 0.5, escala: 70, semilla: 10 },
      tiposArbol: ['pino1', 'pino2', 'pino1', 'pino2', 'pino2', 'comun2'],
      decoracion: { arbustosTee: 16, floresTee: 8, arbustosGreen: 26, floresGreen: 8, rocas: 2 },
    },
    {
      numero: 11, par: 4, nombre: 'El Espejo',   // 505 yd
      descripcion: 'El segundo tiro es la clave: la laguna está pegada a la izquierda del green. A la derecha hay lugar.',
      limites: { x: 0, y: 0, ancho: 112, alto: 527 },
      tee: { x: 52, y: 500.9, ancho: 12, largo: 9 },
      hoyo: { x: 62.3, y: 39.7 },
      green: { tipo: 'elipse', x: 57.5, y: 42, rx: 13, ry: 12, rot: -0.07 },
      fairway: { camino: [[52, 400.9, 28], [55.6, 319.1, 32], [57.5, 237.4, 32], [56.5, 164.7, 28], [60.2, 82.9, 20], [58.8, 63, 17]] },
      bunkers: [
        { tipo: 'elipse', x: 71.6, y: 28, rx: 5, ry: 5, rot: -0.07 },
      ],
      agua: [
        { tipo: 'elipse', x: 28.7, y: 46.9, rx: 12, ry: 22, rot: -0.07 },
      ],
      arboles: [],
      hileras: { cada: 11, margen: 6, filas: 2, semilla: 77 },
      perfil: [[0, 14], [0.45, 6], [0.75, 1], [1, 1]],
      caidas: { adelante: 1.5, derecha: -3 },
      relieve: { altura: 0.5, escala: 70, semilla: 11 },
      tiposArbol: ['pino1', 'pino2', 'pino1', 'pino2', 'pino2', 'comun2'],
      decoracion: { arbustosTee: 16, floresTee: 8, arbustosGreen: 26, floresGreen: 8, rocas: 2 },
    },
    {
      numero: 12, par: 3, nombre: 'El Suspiro',   // 155 yd
      descripcion: 'Cortito y traicionero: arroyo adelante, arena de los dos lados y un viento que no para de cambiar. Esperá tu momento.',
      limites: { x: 0, y: 0, ancho: 92, alto: 209 },
      tee: { x: 46, y: 182.9, ancho: 12, largo: 9 },
      hoyo: { x: 54, y: 42 },
      green: { tipo: 'elipse', x: 46, y: 42, rx: 17, ry: 8, rot: 0 },
      fairway: { camino: [[46, 96.5, 16], [46, 79.3, 16]] },
      bunkers: [
        { tipo: 'elipse', x: 46, y: 54.2, rx: 6, ry: 2.4, rot: 0 },
        { tipo: 'elipse', x: 38, y: 29.2, rx: 6, ry: 2.6, rot: 0 },
        { tipo: 'elipse', x: 53, y: 29.2, rx: 6, ry: 2.6, rot: 0 },
      ],
      agua: [
        { tipo: 'camino', puntos: [[-104, 72, 9], [-64, 56, 8], [-29, 57, 8], [1, 61, 8], [26, 63, 8], [46, 62, 8], [66, 63, 8], [91, 67, 8], [121, 74, 8], [156, 70, 8], [196, 86, 9]] },
      ],
      arboles: [],
      hileras: { cada: 11, margen: 6, filas: 2, semilla: 84 },
      perfil: [[0, 6], [0.6, 0], [1, 0]],
      caidas: { adelante: 3.5, derecha: 1, elevado: 0.7 },
      vientoCambiante: true,
      relieve: { altura: 0.5, escala: 70, semilla: 12 },
      tiposArbol: ['pino1', 'pino2', 'pino1', 'pino2', 'pino2', 'comun2'],
      decoracion: { arbustosTee: 16, floresTee: 8, arbustosGreen: 26, floresGreen: 8, rocas: 2 },
    },
    {
      numero: 13, par: 5, nombre: 'La Curva del Agua',   // 510 yd
      descripcion: 'Par 5 para valientes: el arroyo va por toda la izquierda y cruza delante del green. ¿En dos o por partes?',
      limites: { x: 0, y: 0, ancho: 191, alto: 517 },
      tee: { x: 131, y: 490.8, ancho: 12, largo: 9 },
      hoyo: { x: 33.3, y: 46.2 },
      green: { tipo: 'elipse', x: 38, y: 42, rx: 15, ry: 12, rot: -0.41 },
      fairway: { camino: [[134.7, 390.4, 28], [136.5, 317.5, 32], [127.4, 253.6, 32], [103.7, 189.8, 32], [74.5, 125.9, 28], [55.3, 82.1, 20]] },
      bunkers: [
        { tipo: 'elipse', x: 23.8, y: 31.8, rx: 6, ry: 4, rot: -0.41 },
        { tipo: 'elipse', x: 35.3, y: 25.7, rx: 6, ry: 4, rot: -0.41 },
        { tipo: 'elipse', x: 52.3, y: 27.1, rx: 4, ry: 6, rot: -0.41 },
      ],
      agua: [
        { tipo: 'camino', puntos: [[-97, 454.3, 8], [-42.3, 426.9, 8], [12.5, 413.2, 7], [67.2, 385.9, 7], [100, 340.3, 7], [99.1, 276.4, 7], [80.9, 217.1, 7], [54.4, 157.8, 7], [30.7, 107.7, 7], [22.7, 74.7, 7], [38.2, 62.6, 7], [58.8, 54.8, 7], [82.8, 49.9, 7], [112.4, 25.1, 7], [138.8, -14.6, 7], [177, -39.8, 8], [213, -82.6, 8]] },
      ],
      arboles: [],
      hileras: { cada: 11, margen: 6, filas: 2, semilla: 91 },
      perfil: [[0, 8], [0.5, 3], [0.8, 2], [1, 2]],
      caidas: { adelante: 3.5, derecha: -2, elevado: 0.8 },
      relieve: { altura: 0.5, escala: 70, semilla: 13 },
      tiposArbol: ['pino1', 'pino2', 'pino1', 'pino2', 'pino2', 'comun2'],
      decoracion: { arbustosTee: 16, floresTee: 8, arbustosGreen: 26, floresGreen: 8, rocas: 2 },
    },
    {
      numero: 14, par: 4, nombre: 'El Lomo',   // 440 yd
      descripcion: 'Ni un solo bunker: la defensa es la loma del fairway y un green en alto que escupe las pelotas cortas.',
      limites: { x: 0, y: 0, ancho: 118, alto: 466 },
      tee: { x: 65.3, y: 439.6, ancho: 12, largo: 9 },
      hoyo: { x: 38.2, y: 39.6 },
      green: { tipo: 'elipse', x: 45.4, y: 42, rx: 16, ry: 12, rot: -0.08 },
      fairway: { camino: [[65.3, 340.2, 28], [63.5, 267.9, 32], [59.8, 204.6, 32], [54.4, 141.4, 28], [49, 85.4, 22], [47.1, 62.9, 17]] },
      bunkers: [],
      agua: [],
      arboles: [],
      hileras: { cada: 11, margen: 6, filas: 2, semilla: 98 },
      perfil: [[0, 0], [0.35, 0], [0.52, 6], [0.68, 2], [1, 6]],
      caidas: { adelante: 4.5, derecha: 2, elevado: 1.4, bordes: { frente: 4 } },
      relieve: { altura: 0.5, escala: 70, semilla: 14 },
      tiposArbol: ['pino1', 'pino2', 'pino1', 'pino2', 'pino2', 'comun2'],
      decoracion: { arbustosTee: 16, floresTee: 8, arbustosGreen: 26, floresGreen: 8, rocas: 2 },
    },
    {
      numero: 15, par: 5, nombre: 'La Decisión',   // 550 yd
      descripcion: 'La laguna está justo delante del green. ¿Vas en dos o la dejás corta y segura?',
      limites: { x: 0, y: 0, ancho: 114, alto: 571 },
      tee: { x: 59.7, y: 544.4, ancho: 12, largo: 9 },
      hoyo: { x: 52.7, y: 41.6 },
      green: { tipo: 'elipse', x: 59.7, y: 42, rx: 17, ry: 10, rot: 0.06 },
      fairway: { camino: [[59.7, 443.9, 30], [57.8, 361.7, 36], [56, 279.5, 36], [56, 206.4, 34], [56, 151.6, 30], [56, 107.8, 22]] },
      bunkers: [
        { tipo: 'elipse', x: 84.6, y: 43.4, rx: 5, ry: 7, rot: 0.06 },
      ],
      agua: [
        { tipo: 'elipse', x: 58.1, y: 70, rx: 30, ry: 11.5, rot: 0.06 },
      ],
      cortes: [{ tipo: 'elipse', x: 59, y: 54, rx: 13, ry: 5, rot: 0.06 }],   // pasto corto entre el green y el agua
      arboles: [],
      hileras: { cada: 11, margen: 6, filas: 2, semilla: 105 },
      perfil: [[0, 12], [0.5, 9], [0.78, 2], [1, 2]],
      caidas: { adelante: 3, elevado: 1, bordes: { frente: 2 } },
      relieve: { altura: 0.5, escala: 70, semilla: 15 },
      tiposArbol: ['pino1', 'pino2', 'pino1', 'pino2', 'pino2', 'comun2'],
      decoracion: { arbustosTee: 16, floresTee: 8, arbustosGreen: 26, floresGreen: 8, rocas: 2 },
    },
    {
      numero: 16, par: 3, nombre: 'La Laguna',   // 170 yd
      descripcion: 'Todo por encima del agua. El green cae hacia la laguna: apuntá a la derecha y dejá que baje.',
      limites: { x: 0, y: 0, ancho: 124, alto: 212 },
      tee: { x: 62, y: 185.2, ancho: 12, largo: 9 },
      hoyo: { x: 55.6, y: 41.5 },
      green: { tipo: 'elipse', x: 62, y: 42, rx: 13, ry: 14, rot: -0.59 },
      fairway: { camino: [[80.5, 74, 10], [76.3, 58.8, 10]] },
      bunkers: [
        { tipo: 'elipse', x: 81.4, y: 35, rx: 5, ry: 6, rot: -0.59 },
        { tipo: 'elipse', x: 62.8, y: 23.4, rx: 6, ry: 4, rot: -0.59 },
      ],
      agua: [
        { tipo: 'poligono', suave: true, puntos: [[33.4, 166.6], [53.6, 170], [70.4, 165], [74.6, 134.6], [72.9, 96.7], [67.9, 68.9], [59.5, 60.5], [50.2, 57.2], [46, 48.7], [44.3, 35.3], [38.4, 25.2], [23.3, 30.2], [19.9, 75.7], [24.9, 126.2]] },
      ],
      cortes: [{ tipo: 'elipse', x: 51.2, y: 49.3, rx: 4, ry: 11, rot: -0.59 }],   // pasto corto entre el green y el agua
      arboles: [],
      hileras: { cada: 11, margen: 6, filas: 2, semilla: 112 },
      perfil: [[0, 4], [0.3, 0], [1, 0]],
      caidas: { adelante: 2, derecha: -4.5, elevado: 0.9, bordes: { izquierda: 2 } },
      relieve: { altura: 0.5, escala: 70, semilla: 16 },
      tiposArbol: ['pino1', 'pino2', 'pino1', 'pino2', 'pino2', 'comun2'],
      decoracion: { arbustosTee: 16, floresTee: 8, arbustosGreen: 26, floresGreen: 8, rocas: 2 },
    },
    {
      numero: 17, par: 4, nombre: 'El Vigía',   // 440 yd
      descripcion: 'En subida, con un bunker vigilando la izquierda del fairway. El green se va para todos lados.',
      limites: { x: 0, y: 0, ancho: 108, alto: 474 },
      tee: { x: 52, y: 447.8, ancho: 12, largo: 9 },
      hoyo: { x: 57.4, y: 46.7 },
      green: { tipo: 'elipse', x: 50.2, y: 42, rx: 15, ry: 12, rot: -0.04 },
      fairway: { camino: [[52, 346.3, 28], [53.8, 272.5, 30], [54.8, 198.8, 30], [52.9, 134.2, 26], [52, 83.5, 20], [51.1, 63, 17]] },
      bunkers: [
        { tipo: 'elipse', x: 31.7, y: 212.6, rx: 7, ry: 11, rot: 0.15 },
        { tipo: 'elipse', x: 41.9, y: 58.4, rx: 6, ry: 4, rot: -0.04 },
        { tipo: 'elipse', x: 58.9, y: 57.6, rx: 6, ry: 4, rot: -0.04 },
      ],
      agua: [],
      arboles: [],
      hileras: { cada: 11, margen: 6, filas: 2, semilla: 119 },
      perfil: [[0, 0], [0.4, 3], [1, 9]],
      caidas: { adelante: 2, elevado: 1, lomas: [[2, -1, 9, 0.45]] },
      relieve: { altura: 0.5, escala: 70, semilla: 17 },
      tiposArbol: ['pino1', 'pino2', 'pino1', 'pino2', 'pino2', 'comun2'],
      decoracion: { arbustosTee: 16, floresTee: 8, arbustosGreen: 26, floresGreen: 8, rocas: 2 },
    },
    {
      numero: 18, par: 4, nombre: 'Las Tribunas',   // 465 yd
      descripcion: 'El final: todo en subida, doblando a la derecha, con dos bunkers a la izquierda y el público esperando.',
      limites: { x: 0, y: 0, ancho: 195, alto: 510 },
      tee: { x: 79.6, y: 483.1, ancho: 12, largo: 9 },
      hoyo: { x: 126.6, y: 65.1 },
      green: { tipo: 'elipse', x: 133.5, y: 60, rx: 14, ry: 14, rot: 0.31 },
      fairway: { camino: [[75.9, 380.8, 24], [74, 306.4, 28], [79.6, 241.3, 30], [96.3, 176.2, 28], [116.8, 111.1, 24], [122.4, 94.4, 20], [126.4, 81.9, 17]] },
      bunkers: [
        { tipo: 'elipse', x: 57.3, y: 239.5, rx: 6, ry: 8, rot: 0.15 },
        { tipo: 'elipse', x: 63.8, y: 216.2, rx: 6, ry: 8, rot: 0.15 },
        { tipo: 'elipse', x: 113.6, y: 63, rx: 5, ry: 6, rot: 0.31 },
        { tipo: 'elipse', x: 149.7, y: 68.4, rx: 5, ry: 7, rot: 0.31 },
      ],
      agua: [],
      arboles: [],
      hileras: { cada: 11, margen: 6, filas: 2, semilla: 126 },
      perfil: [[0, 0], [0.3, 3], [0.7, 12], [1, 19]],
      caidas: { adelante: 3.5, derecha: 1, elevado: 1.2, escalon: { en: 0, alto: 0.45 } },
      tribunas: [[36, 0, 38], [8, -38, 30], [8, 38, 30]],
      relieve: { altura: 0.5, escala: 70, semilla: 18 },
      tiposArbol: ['pino1', 'pino2', 'pino1', 'pino2', 'pino2', 'comun2'],
      decoracion: { arbustosTee: 16, floresTee: 8, arbustosGreen: 26, floresGreen: 8, rocas: 2 },
    },
  ],
});
