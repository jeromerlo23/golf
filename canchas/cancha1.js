/* =====================================================================
   UNA CANCHA = UN ARCHIVO

   PARA AGREGAR OTRA CANCHA:
     1. Copiá este archivo en esta misma carpeta.
     2. Ponele el número que sigue: cancha2.js, cancha3.js, cancha4.js...
     3. Cambiá los datos de adentro. Aparece sola en el menú.

   DATOS DE LA CANCHA
     nombre        como se ve en el menú
     descripcion   una frase corta
     hoyos         la lista de hoyos, en el orden en que se juegan
     (la cantidad de hoyos, el par total y la mini vista salen solos)

   DATOS DE CADA HOYO (en METROS: x a la derecha, y hacia abajo)
   Para agregar un hoyo, copiá uno entero (desde "{" hasta su "},") y cambiá los números:
     numero, par, nombre
     limites   rectángulo de la cancha. Afuera es "fuera de límites"
     tee       centro del tee y su tamaño
     hoyo      dónde está la bandera
     green     forma del green
     fairway   camino de puntos [x, y, ancho] desde el tee hasta el green
     bunkers / agua   lista de formas (vacía: []). Pueden ser:
               { tipo: 'elipse', x, y, rx, ry, rot }  o  { tipo: 'poligono', suave: true, puntos: [[x, y], ...] }
     arboles   lista de [x, y, radio]. La pelota choca con estos árboles
   OPCIONALES (si no están, se usan valores comunes):
     arbolesAzar  { cantidad, semilla } agrega árboles al azar en el rough, lejos del fairway y del green (también chocan)
     tiposArbol   qué modelos se usan: 'comun1', 'comun2', 'comun3', 'pino1', 'pino2'
     relieve      { altura, escala, semilla } ondulación del terreno (sólo visual): metros de alto y de largo
     decoracion   { arbustosTee, floresTee, arbustosGreen, floresGreen, rocas } cantidades (no chocan)
   ===================================================================== */
agregarCancha({
  nombre: 'Club de Campo Los Aromos',
  descripcion: 'Un par 4 que dobla alrededor del lago, con bunkers que cuidan el green.',
  hoyos: [
    {
      numero: 1, par: 4, nombre: 'El Codo',
      limites: { x: 70, y: 10, ancho: 235, alto: 412 },
      tee: { x: 200, y: 400, ancho: 12, largo: 9 },
      hoyo: { x: 132, y: 60 },
      green: { tipo: 'elipse', x: 130, y: 62, rx: 15, ry: 12.5, rot: -0.35 },
      fairway: {
        camino: [
          [203, 372, 24], [207, 322, 32], [210, 264, 36], [203, 212, 36],
          [186, 165, 34], [162, 125, 30], [145, 98, 26], [136, 82, 18],
        ],
      },
      bunkers: [
        { tipo: 'elipse', x: 229, y: 190, rx: 8, ry: 13, rot: 0.3 },
        { tipo: 'elipse', x: 206, y: 140, rx: 6, ry: 9, rot: 0.5 },
        { tipo: 'elipse', x: 113, y: 80, rx: 8, ry: 5, rot: -0.6 },
        { tipo: 'elipse', x: 153, y: 44, rx: 9, ry: 4.5, rot: 0.45 },
      ],
      agua: [
        { tipo: 'poligono', suave: true, puntos: [
          [176, 300], [182, 262], [176, 222], [160, 196], [140, 190],
          [122, 205], [116, 240], [124, 280], [146, 305],
        ] },
      ],
      // árboles: [x, y, radio]
      arboles: [
        [258, 380, 7], [266, 352, 8], [252, 326, 6], [272, 300, 9], [262, 272, 7], [278, 246, 8],
        [258, 228, 6], [270, 200, 9], [254, 168, 7], [264, 140, 8], [240, 116, 7], [226, 94, 8],
        [252, 96, 6], [204, 82, 7], [186, 68, 6], [196, 48, 8], [176, 32, 7], [288, 330, 8],
        [290, 180, 9], [280, 110, 7],
        [160, 392, 7], [146, 366, 8], [168, 340, 6], [140, 334, 7], [108, 330, 9], [96, 296, 8],
        [96, 252, 7], [98, 200, 8], [112, 170, 7], [128, 150, 8], [106, 130, 6], [118, 108, 7],
        [94, 86, 8], [98, 56, 7], [118, 30, 8], [140, 22, 6], [84, 160, 8], [82, 112, 7],
        [84, 370, 9], [120, 395, 7],
      ],
      arbolesAzar: null,   // por ejemplo { cantidad: 20, semilla: 3 }
      tiposArbol: ['comun1', 'comun2', 'comun3', 'pino1', 'pino2'],
      relieve: { altura: 1.1, escala: 80, semilla: 4 },
      decoracion: { arbustosTee: 7, floresTee: 14, arbustosGreen: 9, floresGreen: 16, rocas: 9 },
      pendiente: null,   // reservado para la etapa de greens con caídas
    },
  ],
});
