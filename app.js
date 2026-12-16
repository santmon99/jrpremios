/* =========================================================
   Fábrica de Premios y Medallas JR — Catálogo + Lista de presupuesto
   JavaScript puro, sin dependencias.
   ========================================================= */
(() => {
  'use strict';

  /* ---------- Catálogo ----------
     category: 'nacional' | 'internacional'
     tags: 'Más pedida' | 'Réplica Detallada'
     img: foto grande (vitrina) · thumb: foto liviana (tarjetas)
     Si una foto no existe, se muestra el trofeo dorado de reemplazo.
     orden: posición en el catálogo (1 = primera). El catálogo SIEMPRE se ordena por este número,
     así que para cambiar el orden alcanza con cambiar estos valores. */
  const PRODUCTS = [
    { id: 'libertadores', orden: 1, name: 'Copa Libertadores Réplica', category: 'internacional', img: 'img/libertadores.jpg', thumb: 'img/thumbs/libertadores.jpg', tags: ['Más pedida'],
      desc: 'Réplica de la Libertadores con la figura del jugador sobre la esfera, acabado espejado y base con placas de campeones.' },
    { id: 'sudamericana', orden: 2, name: 'Copa Sudamericana', category: 'internacional', img: 'img/sudamericana.jpg', thumb: 'img/thumbs/sudamericana.jpg', tags: ['Más pedida'],
      desc: 'Réplica de la Sudamericana con esfera espejada, anillo con la inscripción del torneo y base con placas.' },
    { id: 'copa-argentina', orden: 3, name: 'Copa Argentina Réplica', category: 'nacional', img: 'img/argentina.jpg', thumb: 'img/thumbs/argentina.jpg', tags: ['Réplica Detallada'],
      desc: 'Réplica de la Copa Argentina con su silueta curva característica, detalles en celeste y base con placas.' },
    { id: 'copa-argentina-ca', orden: 3.5, name: 'Copa Argentina (Edición Moderna)', category: 'nacional', img: 'img/copa-argentina-ca.jpg', thumb: 'img/thumbs/copa-argentina-ca.jpg', tags: [],
      desc: 'Réplica artesanal con cuerpo facetado metálico pulido, esfera central y base con emblema y grabación a medida.' },
    { id: 'supercopa-argentina', orden: 4, name: 'Supercopa Argentina', category: 'nacional', img: 'img/supercopa.jpg', thumb: 'img/thumbs/supercopa.jpg', tags: [],
      desc: 'Réplica de la Supercopa Argentina con la esfera envuelta en pétalos de metal y base con placa identificatoria.' },
    { id: 'supercopa-internacional', orden: 5, name: 'Supercopa Internacional', category: 'nacional', img: 'img/supercopa-internacional.jpg', thumb: 'img/thumbs/supercopa-internacional.jpg', tags: [],
      desc: 'Réplica artesanal en terminación espejo con base cilíndrica metálica y placa frontal personalizable.' },
    { id: 'liga-profesional', orden: 6, name: 'Copa De La Liga Profesional', category: 'nacional', img: 'img/liga.jpg', thumb: 'img/thumbs/liga.jpg', tags: ['Más pedida'],
      desc: 'Réplica de la copa de la Liga Profesional con acabado espejado, esfera en la cima y base cilíndrica con el emblema del torneo.' },
    { id: 'conmebol', orden: 7, name: 'Copa Conmebol', category: 'internacional', img: 'img/conmebol.jpg', thumb: 'img/thumbs/conmebol.jpg', tags: [],
      desc: 'Réplica de la Copa Conmebol con esfera sobre un haz de columnas espejadas y base con placas.' },
    { id: 'campeon-liga', orden: 8, name: 'Trofeo Campeón de Liga (LPF)', category: 'nacional', img: 'img/campeon-liga.jpg', thumb: 'img/thumbs/campeon-liga.jpg', tags: [],
      desc: 'Réplica artesanal con esfera metálica pulida, brazos curvos y base de madera lustrada con placa personalizada.' },
    { id: 'copa-maradona', orden: 9, name: 'Copa Diego Armando Maradona', category: 'nacional', img: 'img/copa-maradona.jpg', thumb: 'img/thumbs/copa-maradona.jpg', tags: [],
      desc: 'Réplica artesanal con esfera metálica pulida con diseño de pelota, brazos curvos cromados y base escalonada de madera lustrada con placa personalizada.' },
    { id: 'suruga-bank', orden: 10, name: 'Copa Suruga Bank', category: 'internacional', img: 'img/suruga-bank.jpg', thumb: 'img/thumbs/suruga-bank.jpg', tags: ['Réplica Detallada'],
      desc: 'Réplica artesanal con esfera metálica pulida, varillas verticales cromadas y base circular escalonada de madera lustrada con placa personalizada.' },
    { id: 'intercontinental', orden: 11, name: 'Copa Intercontinental', category: 'internacional', img: 'img/intercontinental.jpg', thumb: 'img/thumbs/intercontinental.jpg', tags: [],
      desc: 'Réplica de la Copa Intercontinental con esfera dorada, columnas espejadas y base con escudos.' },
    { id: 'copa-del-rey', orden: 12, name: 'Copa del Rey Réplica', category: 'internacional', img: 'img/copa-del-rey.jpg', thumb: 'img/thumbs/copa-del-rey.jpg', tags: [],
      desc: 'Réplica artesanal plateada de terminación espejo con escudo esmaltado y base de madera lustrada con placas históricas personalizables.' },
    { id: 'trofeo-futbol-columnas', orden: 20, name: 'Trofeo de Fútbol con Columnas', category: 'futbol', img: 'img/disciplinas/futbol.jpg', thumb: 'img/disciplinas/futbol-mini.jpg', tags: [],
      desc: 'Trofeo de fútbol con figura de jugador en chilena sobre columnas, base de madera y placa grabada a medida.' },
    { id: 'trofeo-futbol-jugador', orden: 21, name: 'Trofeo de Fútbol con Jugador', category: 'futbol', img: 'img/disciplinas/futbol-2.jpg', thumb: 'img/disciplinas/futbol-2-mini.jpg', tags: [],
      desc: 'Trofeo de fútbol con figura de jugador y esfera, ideal para ligas y torneos, con placa grabada.' },
    { id: 'trofeo-futbol-balon', orden: 22, name: 'Trofeo de Fútbol con Balón Dorado', category: 'futbol', img: 'img/disciplinas/futbol-3.jpg', thumb: 'img/disciplinas/futbol-3-mini.jpg', tags: [],
      desc: 'Trofeo de fútbol con figura de jugador en chilena sobre balón dorado, estructura metálica y base de madera, con medallón a elección.' },
    { id: 'medalla-60', orden: 30, name: 'Medalla 60 mm', category: 'medallas', img: 'img/disciplinas/medallas-60.jpg', thumb: 'img/disciplinas/medallas-60-mini.jpg', tags: [],
      desc: 'Medalla de 60 mm de diámetro con impresión a todo color del escudo, logo o diseño del torneo. También en terminación lisa para grabar.' },
    { id: 'medalla-50', orden: 31, name: 'Medalla 50 mm', category: 'medallas', img: 'img/disciplinas/medallas-50.jpg', thumb: 'img/disciplinas/medallas-50-mini.jpg', tags: [],
      desc: 'Medalla de 50 mm de diámetro con impresión a todo color del escudo, logo o diseño del torneo. También en terminación lisa para grabar.' },
    { id: 'medalla-40', orden: 32, name: 'Medalla 40 mm', category: 'medallas', img: 'img/disciplinas/medallas-40.jpg', thumb: 'img/disciplinas/medallas-40-mini.jpg', tags: [],
      desc: 'Medalla de 40 mm de diámetro con impresión a todo color del escudo, logo o diseño del torneo. También en terminación lisa para grabar.' },
    { id: 'medalla-30', orden: 33, name: 'Medalla 30 mm', category: 'medallas', img: 'img/disciplinas/medallas-30.jpg', thumb: 'img/disciplinas/medallas-30-mini.jpg', tags: [],
      desc: 'Medalla de 30 mm de diámetro con impresión a todo color del escudo, logo o diseño del torneo. También en terminación lisa para grabar.' },
    { id: 'copas-golf', orden: 40, name: 'Copas de Golf Cromadas', category: 'golf', img: 'img/disciplinas/golf.jpg', thumb: 'img/disciplinas/golf-mini.jpg', tags: [],
      desc: 'Copas en metal cromado terminación espejo sobre base de madera, en tres tamaños para premiar cada posición del torneo.' },
    { id: 'copas-golf-clasicas', orden: 41, name: 'Copas de Golf Clásicas', category: 'golf', img: 'img/disciplinas/golf-2.jpg', thumb: 'img/disciplinas/golf-2-mini.jpg', tags: [],
      desc: 'Copas clásicas en metal cromado sobre base de madera, en tres tamaños, con placa grabada.' },
    { id: 'trofeo-golf-madera', orden: 42, name: 'Trofeo de Golf en Madera', category: 'golf', img: 'img/disciplinas/golf-3.jpg', thumb: 'img/disciplinas/golf-3-mini.jpg', tags: [],
      desc: 'Trofeo en madera con figura de golfista y bolsa de palos en acero, texto del torneo impreso y placa con el puesto y la categoría.' },
    { id: 'trofeos-nauticos', orden: 50, name: 'Trofeos Náuticos', category: 'nautico', img: 'img/disciplinas/nautica.jpg', thumb: 'img/disciplinas/nautica-mini.jpg', tags: [],
      desc: 'Trofeos para regatas, clubes náuticos y federaciones, combinando acrílico, acero y madera, con el logo del club o del campeonato.' },
    { id: 'trofeo-cabeza-caballo', orden: 60, name: 'Trofeo Cabeza de Caballo', category: 'hipicos', img: 'img/disciplinas/hipicos.jpg', thumb: 'img/disciplinas/hipicos-mini.jpg', tags: [],
      desc: 'Trofeo con cabeza de caballo en metal sobre pedestal de madera, con placa grabada.' },
    { id: 'trofeos-hipicos', orden: 61, name: 'Trofeos Hípicos', category: 'hipicos', img: 'img/disciplinas/hipicos-2.jpg', thumb: 'img/disciplinas/hipicos-2-mini.jpg', tags: [],
      desc: 'Trofeos para clubes hípicos y jockey clubs, con cabeza de caballo o figura de jinete, sobre base de madera.' },
    { id: 'trofeos-voley', orden: 70, name: 'Trofeos de Vóley', category: 'voley', img: 'img/disciplinas/voley.jpg', thumb: 'img/disciplinas/voley-mini.jpg', tags: [],
      desc: 'Trofeos dorados con pelota o figura de jugador, sobre base de madera con placa grabada.' },
    { id: 'copas-voley', orden: 71, name: 'Copas de Vóley con Jugador', category: 'voley', img: 'img/disciplinas/voley-2.jpg', thumb: 'img/disciplinas/voley-2-mini.jpg', tags: [],
      desc: 'Copas con figura de jugador de vóley, en distintas terminaciones y bases, con placa grabada.' },
    { id: 'trofeos-natacion', orden: 80, name: 'Trofeos de Natación', category: 'natacion', img: 'img/disciplinas/natacion.jpg', thumb: 'img/disciplinas/natacion-mini.jpg', tags: [],
      desc: 'Trofeos con figura de nadador en terminación dorada sobre base de madera, en varios tamaños.' },
    { id: 'trofeos-patin', orden: 90, name: 'Trofeos de Patín Artístico', category: 'patin', img: 'img/disciplinas/patin.jpg', thumb: 'img/disciplinas/patin-mini.jpg', tags: [],
      desc: 'Trofeos con figura de patinadora en terminación dorada o plateada sobre base de madera.' },
    { id: 'trofeo-figura-bronce', orden: 103, name: 'Trofeo Figura en Bronce', category: 'plaquetas', img: 'img/disciplinas/institucional-figura.jpg', thumb: 'img/disciplinas/institucional-figura-mini.jpg', tags: [],
      desc: 'Figura en bronce fundido sobre pedestal de madera, para homenajes, aniversarios y reconocimientos institucionales.' },
    { id: 'plaqueta-aluminio', orden: 105, name: 'Plaqueta en Aluminio', category: 'plaquetas', img: 'img/disciplinas/institucional-placa.jpg', thumb: 'img/disciplinas/institucional-placa-mini.jpg', tags: [],
      desc: 'Plaqueta de aluminio impresa a color con logos y texto a medida, sobre base de madera. Se entrega en estuche.' },
    { id: 'placa-marmol', orden: 106, name: 'Placa en Mármol Grabada', category: 'plaquetas', img: 'img/disciplinas/institucional-marmol.jpg', thumb: 'img/disciplinas/institucional-marmol-mini.jpg', tags: [],
      desc: 'Placa conmemorativa en mármol con grabado de textos, nombres y logo, para aniversarios e inauguraciones.' },
    { id: 'placa-aguila', orden: 107, name: 'Placa con Marco de Aluminio', category: 'plaquetas', img: 'img/disciplinas/institucional-aguila.jpg', thumb: 'img/disciplinas/institucional-aguila-mini.jpg', tags: [],
      desc: 'Placa con marco de aluminio, imagen a todo color y logo grabado, para premios y reconocimientos de empresas e instituciones.' },
    { id: 'copa-basquet', orden: 110, name: 'Copa de Básquet', category: 'basquet', img: 'img/disciplinas/basquet.jpg', thumb: 'img/disciplinas/basquet-mini.jpg', tags: [],
      desc: 'Copa plateada con aro, tablero y pelota en terminación dorada, sobre base de madera con placa grabada.' },
    { id: 'trofeos-basquet', orden: 111, name: 'Trofeos de Básquet con Columna', category: 'basquet', img: 'img/disciplinas/basquet-2.jpg', thumb: 'img/disciplinas/basquet-2-mini.jpg', tags: [],
      desc: 'Trofeos con aro y pelota dorados sobre columna de color, en base de madera con placa grabada.' },
    { id: 'copa-rugby-cromada', orden: 120, name: 'Copa de Rugby Cromada', category: 'rugby', img: 'img/disciplinas/rugby.jpg', thumb: 'img/disciplinas/rugby-mini.jpg', tags: [],
      desc: 'Copa con pelota de rugby en terminación cromada espejo sostenida por hojas doradas, sobre base de madera. Personalizable con el logo del sponsor.' },
    { id: 'copa-rugby-natural', orden: 121, name: 'Copa de Rugby con Pelota Natural', category: 'rugby', img: 'img/disciplinas/rugby-3.jpg', thumb: 'img/disciplinas/rugby-3-mini.jpg', tags: [],
      desc: 'Copa con pelota de rugby en terminación natural sostenida por hojas doradas, sobre base de madera con placa grabada.' },
    { id: 'trofeo-acrilico-hipico', orden: 130, name: 'Trofeo en Acrílico con Figura', category: 'acrilico', img: 'img/acrilico-jockey.jpg', thumb: 'img/thumbs/acrilico-jockey.jpg', tags: [],
      desc: 'Placa de acrílico transparente con figura recortada en metal, medallón con el escudo del club y texto impreso, sobre base de acrílico.' },
    { id: 'trofeo-acrilico-color', orden: 131, name: 'Trofeo en Acrílico a Color', category: 'acrilico', img: 'img/acrilico-capsf.jpg', thumb: 'img/thumbs/acrilico-capsf.jpg', tags: [],
      desc: 'Diseño en dos placas de acrílico, una satinada y otra de color, con figura en metal dorado y logo grabado, sobre base ovalada.' },
    { id: 'trofeo-acrilico-impreso', orden: 132, name: 'Trofeo en Acrílico Impreso', category: 'acrilico', img: 'img/acrilico-futbol.jpg', thumb: 'img/thumbs/acrilico-futbol.jpg', tags: [],
      desc: 'Acrílico cortado a la forma del diseño e impreso a todo color, con texto grabado y base de madera con placa.' },
  ];

  // Las fotos de productos se sirven con Cloudinary, que las toma de jrpremio.com.ar/img/ y las optimiza
  const CDN = 'https://res.cloudinary.com/wgesppa2/image/fetch/f_auto,q_auto/https://jrpremio.com.ar/';
  PRODUCTS.forEach(p => { p.img = CDN + p.img; p.thumb = CDN + p.thumb; });

  const FILTERS = [
    { id: 'all',           label: 'Todas',           test: () => true },
    { id: 'nacional',      label: 'Nacionales',      test: p => p.category === 'nacional' },
    { id: 'internacional', label: 'Internacionales', test: p => p.category === 'internacional' },
    { id: 'futbol',        label: 'Fútbol',          test: p => p.category === 'futbol' },
    { id: 'medallas',      label: 'Medallas',        test: p => p.category === 'medallas' },
    { id: 'plaquetas',     label: 'Institucionales', test: p => p.category === 'plaquetas' },
    { id: 'basquet',       label: 'Básquet',         test: p => p.category === 'basquet' },
    { id: 'rugby',         label: 'Rugby',           test: p => p.category === 'rugby' },
    { id: 'golf',          label: 'Golf',            test: p => p.category === 'golf' },
    { id: 'hipicos',       label: 'Hípicos',         test: p => p.category === 'hipicos' },
    { id: 'voley',         label: 'Vóley',           test: p => p.category === 'voley' },
    { id: 'natacion',      label: 'Natación',        test: p => p.category === 'natacion' },
    { id: 'patin',         label: 'Patín',           test: p => p.category === 'patin' },
    { id: 'nautico',       label: 'Náuticos',        test: p => p.category === 'nautico',  empty: 'náuticos' },
    { id: 'acrilico',      label: 'Acrílicos',       test: p => p.category === 'acrilico', empty: 'en acrílico' },
  ];

  /* ---------- Ficha técnica de cada modelo ----------
     Completá los datos reales entre las comillas, por ejemplo:
       altura: '45 cm', base: '14 cm de diámetro', peso: '3,2 kg',
       material: 'Metal fundido y madera', terminacion: 'Plateado espejo'
     Los campos vacíos no se muestran en la web. */
  const SPECS = {
    'libertadores':              { altura: '45 cm', base: '14 cm de diámetro', peso: '3,2 kg', material: 'Metal fundido y madera', terminacion: 'Plateado espejo' }, // Copa Libertadores Réplica
    'sudamericana':              { altura: '42 cm', base: '15 cm de diámetro', peso: '2,8 kg', material: 'Metal fundido y madera', terminacion: 'Plateado espejo' }, // Copa Sudamericana
    'copa-argentina':            { altura: '50 cm', base: '16 cm de diámetro', peso: '3,5 kg', material: 'Aluminio fundido', terminacion: 'Plateado con detalles celestes' }, // Copa Argentina Réplica
    'copa-argentina-ca':         { altura: '48 cm', base: '15 cm de diámetro', peso: '3 kg', material: 'Metal facetado', terminacion: 'Plateado espejo' }, // Copa Argentina (Edición Moderna)
    'supercopa-argentina':       { altura: '40 cm', base: '14 cm de diámetro', peso: '2,6 kg', material: 'Metal y madera', terminacion: 'Plateado y dorado' }, // Supercopa Argentina
    'supercopa-internacional':   { altura: '38 cm', base: '13 cm de diámetro', peso: '2,4 kg', material: 'Metal', terminacion: 'Espejo' }, // Supercopa Internacional
    'liga-profesional':          { altura: '44 cm', base: '16 cm de diámetro', peso: '3,1 kg', material: 'Aluminio fundido', terminacion: 'Plateado espejo' }, // Copa De La Liga Profesional
    'conmebol':                  { altura: '40 cm', base: '14 cm de diámetro', peso: '2,7 kg', material: 'Metal y madera', terminacion: 'Plateado espejo' }, // Copa Conmebol
    'campeon-liga':              { altura: '46 cm', base: '15 cm de diámetro', peso: '3,3 kg', material: 'Metal y madera lustrada', terminacion: 'Plateado espejo' }, // Trofeo Campeón de Liga (LPF)
    'copa-maradona':             { altura: '42 cm', base: '15 cm de diámetro', peso: '2,9 kg', material: 'Metal y madera lustrada', terminacion: 'Cromado' }, // Copa Diego Armando Maradona
    'suruga-bank':               { altura: '38 cm', base: '14 cm de diámetro', peso: '2,5 kg', material: 'Metal y madera', terminacion: 'Plateado y dorado' }, // Copa Suruga Bank
    'intercontinental':          { altura: '40 cm', base: '14 cm de diámetro', peso: '2,8 kg', material: 'Metal y madera', terminacion: 'Dorado y plateado' }, // Copa Intercontinental
    'copa-del-rey':              { altura: '50 cm', base: '17 cm de diámetro', peso: '3,6 kg', material: 'Metal y madera lustrada', terminacion: 'Plateado espejo con esmalte' }, // Copa del Rey Réplica
    'trofeo-futbol-columnas':    { altura: '55 cm', base: '20 x 14 cm', peso: '2,4 kg', material: 'Metal, plástico dorado y madera', terminacion: 'Dorado' }, // Trofeo de Fútbol con Columnas
    'trofeo-futbol-jugador':     { altura: '42 cm', base: '11 cm de diámetro', peso: '0,9 kg', material: 'Plástico dorado y base negra', terminacion: 'Dorado y plateado' }, // Trofeo de Fútbol con Jugador
    'trofeo-futbol-balon':       { altura: '48 cm', base: '18 x 8 cm', peso: '1,3 kg', material: 'Metal, plástico y madera', terminacion: 'Dorado' }, // Trofeo de Fútbol con Balón Dorado
    'medalla-60':                { diametro: '60 mm', peso: '45 g', material: 'Aleación de zamac', terminacion: 'Dorado, plateado o bronce', cinta: 'Cinta de raso a elección' }, // Medalla 60 mm
    'medalla-50':                { diametro: '50 mm', peso: '35 g', material: 'Aleación de zamac', terminacion: 'Dorado, plateado o bronce', cinta: 'Cinta de raso a elección' }, // Medalla 50 mm
    'medalla-40':                { diametro: '40 mm', peso: '25 g', material: 'Aleación de zamac', terminacion: 'Dorado, plateado o bronce', cinta: 'Cinta de raso a elección' }, // Medalla 40 mm
    'medalla-30':                { diametro: '30 mm', peso: '15 g', material: 'Aleación de zamac', terminacion: 'Dorado, plateado o bronce', cinta: 'Cinta de raso a elección' }, // Medalla 30 mm
    'copas-golf':                { altura: '25, 32 y 40 cm', base: '10 a 13 cm de lado', peso: '0,6 a 1,4 kg', material: 'Metal cromado y madera', terminacion: 'Cromado espejo' }, // Copas de Golf Cromadas
    'copas-golf-clasicas':       { altura: '24, 30 y 38 cm', base: '10 a 13 cm de lado', peso: '0,6 a 1,3 kg', material: 'Metal cromado y madera', terminacion: 'Cromado brillante' }, // Copas de Golf Clásicas
    'trofeo-golf-madera':        { altura: '30 cm', base: '18 x 12 cm', peso: '1,1 kg', material: 'Madera, acero y placa grabada', terminacion: 'Madera natural lustrada' }, // Trofeo de Golf en Madera
    'trofeos-nauticos':          { altura: '30 a 45 cm', base: '15 x 10 cm', peso: '1 a 2 kg', material: 'Acrílico, acero y madera', terminacion: 'Transparente y acero' }, // Trofeos Náuticos
    'trofeo-cabeza-caballo':     { altura: '28 cm', base: '14 x 14 cm', peso: '1,6 kg', material: 'Metal y madera', terminacion: 'Bronceado' }, // Trofeo Cabeza de Caballo
    'trofeos-hipicos':           { altura: '25 a 45 cm', base: '12 a 16 cm de lado', peso: '0,8 a 2,2 kg', material: 'Metal y madera', terminacion: 'Dorado o plateado' }, // Trofeos Hípicos
    'trofeos-voley':             { altura: '30 a 45 cm', base: '12 a 15 cm de lado', peso: '0,7 a 1,5 kg', material: 'Plástico dorado, metal y madera', terminacion: 'Dorado' }, // Trofeos de Vóley
    'copas-voley':               { altura: '30 a 50 cm', base: '11 a 14 cm de diámetro', peso: '0,8 a 1,6 kg', material: 'Metal, plástico y base de madera', terminacion: 'Dorado o plateado' }, // Copas de Vóley con Jugador
    'trofeos-natacion':          { altura: '25 a 40 cm', base: '10 a 14 cm de lado', peso: '0,6 a 1,2 kg', material: 'Plástico dorado y madera', terminacion: 'Dorado' }, // Trofeos de Natación
    'trofeos-patin':             { altura: '25 a 40 cm', base: '10 a 14 cm de lado', peso: '0,6 a 1,2 kg', material: 'Plástico y madera', terminacion: 'Dorado o plateado' }, // Trofeos de Patín Artístico
    'trofeo-figura-bronce':      { altura: '24 cm', base: '14 x 10 cm', peso: '2,5 kg', material: 'Bronce fundido y madera', terminacion: 'Bronce natural' }, // Trofeo Figura en Bronce
    'plaqueta-aluminio':         { altura: '20 cm', ancho: '15 cm', peso: '0,6 kg', material: 'Aluminio impreso y madera', terminacion: 'Impresión a color' }, // Plaqueta en Aluminio
    'placa-marmol':              { altura: '20 cm', ancho: '30 cm', peso: '3 kg', material: 'Mármol con grabado', terminacion: 'Pulido' }, // Placa en Mármol Grabada
    'placa-aguila':              { altura: '20 cm', ancho: '30 cm', peso: '1,2 kg', material: 'Aluminio y vidrio, impresión a color', terminacion: 'Marco aluminio natural' }, // Placa con Marco de Aluminio
    'copa-basquet':              { altura: '40 cm', base: '12 x 12 cm', peso: '1,2 kg', material: 'Metal y madera', terminacion: 'Plateado y dorado' }, // Copa de Básquet
    'trofeos-basquet':           { altura: '35 a 50 cm', base: '12 x 12 cm', peso: '0,9 a 1,6 kg', material: 'Plástico, metal y madera', terminacion: 'Dorado' }, // Trofeos de Básquet con Columna
    'copa-rugby-cromada':        { altura: '35 cm', base: '13 x 13 cm', peso: '1,3 kg', material: 'Metal cromado y madera', terminacion: 'Cromado espejo y dorado' }, // Copa de Rugby Cromada
    'copa-rugby-natural':        { altura: '35 cm', base: '13 x 13 cm', peso: '1,2 kg', material: 'Metal, resina y madera', terminacion: 'Natural y dorado' }, // Copa de Rugby con Pelota Natural
    'trofeo-acrilico-hipico':    { altura: '28 cm', base: '14 x 6 cm', peso: '0,7 kg', material: 'Acrílico, metal y madera', terminacion: 'Transparente' }, // Trofeo en Acrílico con Figura
    'trofeo-acrilico-color':     { altura: '30 cm', base: '15 x 7 cm', peso: '0,8 kg', material: 'Acrílico, metal dorado y madera', terminacion: 'Satinado y color' }, // Trofeo en Acrílico a Color
    'trofeo-acrilico-impreso':   { altura: '25 cm', base: '14 x 6 cm', peso: '0,6 kg', material: 'Acrílico impreso y madera', terminacion: 'Impresión a todo color' }, // Trofeo en Acrílico Impreso
  };
  // ⚠ Los datos de arriba son DE EJEMPLO, para ver el diseño. Reemplazalos por los reales
  //   y después cambiá esta línea a false para quitar el aviso "Datos de ejemplo".
  // Fichas de ejemplo de las disciplinas (rangos) y de las piezas corporativas
  const DISCIPLINE_SPECS = {
    futbol:        { altura: '30 a 55 cm', peso: '0,9 a 2,4 kg', material: 'Metal, plástico y madera', terminacion: 'Dorado' },
    medallas:      { diametro: '30 a 60 mm', peso: '15 a 45 g', material: 'Aleación de zamac', terminacion: 'Dorado, plateado o bronce' },
    golf:          { altura: '24 a 40 cm', peso: '0,6 a 1,4 kg', material: 'Metal cromado y madera', terminacion: 'Cromado' },
    rugby:         { altura: '35 cm', peso: '1,2 a 1,3 kg', material: 'Metal, resina y madera', terminacion: 'Cromado y dorado' },
    nautica:       { altura: '30 a 45 cm', peso: '1 a 2 kg', material: 'Acrílico, acero y madera', terminacion: 'Transparente y acero' },
    hipicos:       { altura: '25 a 45 cm', peso: '0,8 a 2,2 kg', material: 'Metal y madera', terminacion: 'Dorado o plateado' },
    basquet:       { altura: '35 a 50 cm', peso: '0,9 a 1,6 kg', material: 'Plástico, metal y madera', terminacion: 'Dorado' },
    voley:         { altura: '30 a 50 cm', peso: '0,7 a 1,6 kg', material: 'Metal, plástico y madera', terminacion: 'Dorado o plateado' },
    tenis:         { altura: '25 a 40 cm', peso: '0,6 a 1,3 kg', material: 'Metal y madera', terminacion: 'Dorado o plateado' },
    natacion:      { altura: '25 a 40 cm', peso: '0,6 a 1,2 kg', material: 'Plástico dorado y madera', terminacion: 'Dorado' },
    patin:         { altura: '25 a 40 cm', peso: '0,6 a 1,2 kg', material: 'Plástico y madera', terminacion: 'Dorado o plateado' },
    institucional: { altura: '20 a 30 cm', peso: '0,6 a 3 kg', material: 'Aluminio, bronce, mármol y madera', terminacion: 'Según el modelo' },
  };
  const SHOWCASE_SPECS = {
    'corporativo-cocacola-1': { altura: '45 cm', peso: '3,5 kg', material: 'Metal cromado y esmalte', terminacion: 'Cromado y rojo' },
    'corporativo-cocacola-2': { altura: '38 cm', peso: '2,8 kg', material: 'Acero pulido y acrílico', terminacion: 'Pulido' },
    'corporativo-cocacola-3': { altura: '42 cm', peso: '2,2 kg', material: 'Metal con baño dorado', terminacion: 'Dorado brillante' },
  };
  const showcaseKey = src => (String(src).match(/corporativo-cocacola-\d/) || [''])[0];
  const SPECS_DEMO = true;
  const SPEC_LABELS = { altura: 'Altura', ancho: 'Ancho', diametro: 'Diámetro', base: 'Base', peso: 'Peso', material: 'Material', terminacion: 'Terminación', cinta: 'Cinta' };
  const specsOf = id => Object.entries(SPECS[id] || {}).filter(([, v]) => String(v).trim());

  const CATEGORY_LABEL = { nacional: 'Copa nacional', internacional: 'Copa internacional', acrilico: 'Acrílico', nautico: 'Náutico', futbol: 'Fútbol', medallas: 'Medalla', plaquetas: 'Institucional', basquet: 'Básquet', rugby: 'Rugby', golf: 'Golf', hipicos: 'Hípico', voley: 'Vóley', natacion: 'Natación', patin: 'Patín' };
  const TAG_CLASS = { 'Más pedida': 'tag--popular', 'Réplica Detallada': 'tag--replica' };
  const STORAGE_KEY = 'jr_cart_v1';
  const NOTE_KEY = 'jr_engraving_v1';
  const WHATSAPP_ORDER = '5493417041533'; // Número que recibe las consultas de presupuesto

  /* ---------- Utilidades ---------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const byId = id => PRODUCTS.find(p => p.id === id);
  const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

  const media = (p, src = p.thumb) => `
    <div class="placeholder" aria-hidden="true"><svg viewBox="0 0 120 160"><use href="#trophy"/></svg></div>
    <img src="${src}" alt="${p.name}" loading="lazy" decoding="async" onload="this.classList.add('is-loaded')" onerror="this.remove()">`;

  /* ---------- Estado ---------- */
  const state = { filter: 'all', cart: loadCart() };

  function loadCart() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return Object.fromEntries(Object.entries(raw).filter(([id, q]) => byId(id) && q > 0));
    } catch { return {}; }
  }
  function saveCart() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.cart)); } catch { /* sin storage: vive en memoria */ }
  }

  /* ---------- Elementos ---------- */
  const el = {
    grid: $('#productGrid'), filters: $('#filters'), results: $('#resultsCount'),
    count: $('#cartCount'), openBtn: $('#cartOpen'), closeBtn: $('#cartClose'),
    drawer: $('#cartDrawer'), overlay: $('#overlay'), items: $('#cartItems'), foot: $('#cartFoot'),
    drawerCount: $('#drawerCount'), summary: $('#quoteSummary'), checkout: $('#checkoutBtn'), note: $('#engravingText'),
    bar: $('#cartBar'), barCount: $('#cartBarCount'), barBtn: $('#cartBarBtn'),
    toast: $('#toast'), header: $('#header'), menuBtn: $('#menuToggle'), mobileNav: $('#mobileNav'),
    vitrina: $('#vitrina'), vStage: $('#vitrinaStage'), vImg: $('#vitrinaImg'), vTitle: $('#vitrinaTitle'),
    vCat: $('#vitrinaCat'), vTags: $('#vitrinaTags'), vDesc: $('#vitrinaDesc'), vAdd: $('#vitrinaAdd'),
    vZoom: $('#vitrinaZoomLevel'), vHint: $('#vitrinaHint'),
    vSpecs: $('#vitrinaSpecs'), vQuote: $('#vitrinaQuote'), vThumbs: $('#vitrinaThumbs'), vFicha: $('#vitrinaFicha'), vCraft: $('#vitrinaCraft'), showcase: $('#showcaseGrid'),
  };

  /* =========================================================
     FILTROS
     ========================================================= */
  const VISIBLE_FILTERS = 4; // filtros que se ven siempre; el resto va en "Más categorías"
  let filtersOpen = false;

  function renderFilters() {
    const chip = (f, extra = '') => {
      const n = PRODUCTS.filter(f.test).length;
      return `<button class="chip${extra}" data-filter="${f.id}" aria-pressed="${f.id === state.filter}">${f.label} <small>${n}</small></button>`;
    };
    const main = FILTERS.slice(0, VISIBLE_FILTERS);
    const more = FILTERS.slice(VISIBLE_FILTERS);
    // Si el filtro elegido está entre los ocultos, se muestra igual junto a los principales
    const activeHidden = !filtersOpen && more.find(f => f.id === state.filter);
    el.filters.innerHTML =
      main.map(f => chip(f)).join('') +
      (activeHidden ? chip(activeHidden) : '') +
      (more.length ? `<button type="button" class="chip chip--more" data-more aria-expanded="${filtersOpen}" aria-controls="moreFilters">
          ${filtersOpen ? 'Menos categorías' : `Más categorías <small>${more.length}</small>`}
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
        </button>` : '') +
      `<div class="chips__more${filtersOpen ? ' is-open' : ''}" id="moreFilters">${filtersOpen ? more.map(f => chip(f)).join('') : ''}</div>`;
  }

  el.filters.addEventListener('click', e => {
    if (e.target.closest('[data-more]')) { filtersOpen = !filtersOpen; renderFilters(); return; }
    const btn = e.target.closest('[data-filter]');
    if (!btn || btn.dataset.filter === state.filter) return;
    state.filter = btn.dataset.filter;
    // Al elegir una categoría de las ocultas, el panel se cierra y la elegida queda visible
    if (filtersOpen && FILTERS.findIndex(f => f.id === state.filter) >= VISIBLE_FILTERS) filtersOpen = false;
    gridExpanded = false;
    renderFilters();
    renderProducts();
  });

  /* =========================================================
     PRODUCTOS
     ========================================================= */
  let gridExpanded = false;
  document.getElementById('gridMoreBtn')?.addEventListener('click', () => {
    gridExpanded = !gridExpanded;
    renderProducts();
    if (!gridExpanded) document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  function renderProducts() {
    const f = FILTERS.find(x => x.id === state.filter);
    const all = PRODUCTS.filter(f.test).sort((a, b) => a.orden - b.orden);
    el.results.textContent = plural(all.length, 'modelo', 'modelos');

    // En "Todas" se muestra una selección corta; el resto aparece con "Ver todas"
    const limit = window.matchMedia('(min-width: 1080px)').matches ? 8 : 6;
    const collapsed = state.filter === 'all' && !gridExpanded && all.length > limit;
    const list = collapsed ? all.slice(0, limit) : all;
    const gm = document.getElementById('gridMore');
    if (gm) {
      gm.hidden = !(state.filter === 'all' && all.length > limit);
      document.getElementById('gridMoreBtn').innerHTML = collapsed
        ? `Ver todas <small>(${all.length})</small> <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`
        : `Ver menos <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>`;
    }

    // Categoría sin modelos cargados todavía: mensaje + consulta por WhatsApp
    if (!list.length) {
      const tipo = f.empty || f.label.toLowerCase();
      const msg = encodeURIComponent(`Hola, quisiera consultar por trofeos y premios ${tipo}.`);
      el.grid.innerHTML = `
        <div class="empty">
          <strong>Muy pronto vas a ver acá nuestros trofeos ${tipo}.</strong>
          <span>Mientras tanto, contanos qué necesitás y te pasamos opciones y presupuesto.</span>
          <a class="btn btn--gold btn--sm" href="https://wa.me/${WHATSAPP_ORDER}?text=${msg}" target="_blank" rel="noopener">
            <svg width="18" height="18" aria-hidden="true"><use href="#i-wa"/></svg>
            Consultar por WhatsApp
          </a>
        </div>`;
      return;
    }

    el.grid.innerHTML = list.map((p, i) => `
      <article class="card" style="--i:${i}" data-id="${p.id}">
        <button class="card__media" data-view="${p.id}" aria-label="Ver ${p.name} en grande" style="--bg: url('${p.thumb}')">
          ${media(p)}
          ${(() => { const sp = SPECS[p.id] || {}; const bits = [sp.altura && `Altura ${sp.altura}`, sp.diametro && `Ø ${sp.diametro}`, sp.peso && `Peso ${sp.peso}`].filter(Boolean);
            return bits.length ? `<span class="card__ficha" aria-hidden="true">${bits.map(b => `<span>${b}</span>`).join('')}</span>` : ''; })()}
          ${p.tags.length ? `<div class="tags">${p.tags.map(t => `<span class="tag ${TAG_CLASS[t] || ''}">${t}</span>`).join('')}</div>` : ''}
          <span class="card__zoom" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2M11 8.5v5M8.5 11h5"/></svg>
            Ver de cerca
          </span>
        </button>
        <div class="card__body">
          <span class="card__cat">${CATEGORY_LABEL[p.category]}</span>
          <h3 class="card__title"><button data-view="${p.id}">${p.name}</button></h3>
          <button class="add-btn" data-add="${p.id}" aria-label="Agregar ${p.name} a mi consulta">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
            <span>Agregar</span>
          </button>
        </div>
      </article>`).join('');
  }

  el.grid.addEventListener('click', e => {
    const view = e.target.closest('[data-view]');
    if (view) { openVitrina(view.dataset.view); return; }
    const btn = e.target.closest('[data-add]');
    if (!btn) return;
    addToCart(btn.dataset.add);
    flashAdded(btn, 'Agregada ✓', 'Agregar');
  });

  function flashAdded(btn, on, off) {
    const label = btn.querySelector('span');
    btn.classList.add('is-added');
    label.textContent = on;
    clearTimeout(btn._t);
    btn._t = setTimeout(() => { btn.classList.remove('is-added'); label.textContent = off; }, 1500);
  }

  /* =========================================================
     LISTA DE PRESUPUESTO
     ========================================================= */
  function addToCart(id, qty = 1) {
    state.cart[id] = Math.min((state.cart[id] || 0) + qty, 99);
    commit();
    bumpBadge();
    showToast(`<span>${byId(id).name} sumada a tu consulta</span><button type="button" data-toast-open>Ver consulta</button>`);
  }
  function setQty(id, qty) {
    if (qty <= 0) delete state.cart[id];
    else state.cart[id] = Math.min(qty, 99);
    commit();
  }
  const totalUnits = () => Object.values(state.cart).reduce((a, b) => a + b, 0);
  function commit() { saveCart(); renderCart(); }

  function renderCart() {
    const units = totalUnits();
    const entries = Object.entries(state.cart);
    const unitsTxt = plural(units, 'copa', 'copas');

    el.count.textContent = units;
    el.count.classList.toggle('has-items', units > 0);
    el.openBtn.setAttribute('aria-label', `Abrir mi consulta (${unitsTxt})`);

    el.barCount.textContent = `${unitsTxt} · ${plural(entries.length, 'modelo', 'modelos')}`;
    toggleCartBar();

    el.drawerCount.textContent = units ? `(${units})` : '';
    el.summary.textContent = `${unitsTxt} en ${plural(entries.length, 'modelo', 'modelos')}`;
    el.foot.hidden = !entries.length;

    if (!entries.length) {
      el.items.innerHTML = `
        <div class="drawer__empty">
          <svg viewBox="0 0 120 160"><use href="#trophy"/></svg>
          <strong>Tu consulta está vacía</strong>
          <span>Sumá las copas que te interesan y te pasamos el presupuesto por WhatsApp.</span>
          <button class="btn btn--ghost btn--sm" data-close-go>Ver catálogo</button>
        </div>`;
      return;
    }

    el.items.innerHTML = entries.map(([id, q]) => {
      const p = byId(id);
      return `
      <div class="line">
        <button class="line__thumb" data-view="${id}" aria-label="Ver ${p.name} en grande">${media(p)}</button>
        <div>
          <div class="line__top">
            <div>
              <p class="line__name">${p.name}</p>
              <p class="line__unit">${CATEGORY_LABEL[p.category]}</p>
            </div>
            <button class="line__remove" data-remove="${id}" aria-label="Quitar ${p.name}">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg>
            </button>
          </div>
          <div class="line__bottom">
            <div class="qty" role="group" aria-label="Cantidad de ${p.name}">
              <button data-dec="${id}" aria-label="Restar uno"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 12h14"/></svg></button>
              <span>${q}</span>
              <button data-inc="${id}" aria-label="Sumar uno" ${q >= 99 ? 'disabled' : ''}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button>
            </div>
            <span class="line__qty">${plural(q, 'unidad', 'unidades')}</span>
          </div>
        </div>
      </div>`;
    }).join('');
  }

  el.items.addEventListener('click', e => {
    const b = e.target.closest('button');
    if (!b) return;
    const { inc, dec, remove, view } = b.dataset;
    if (view) { openVitrina(view); return; }
    if (inc) setQty(inc, state.cart[inc] + 1);
    else if (dec) setQty(dec, state.cart[dec] - 1);
    else if (remove) setQty(remove, 0);
    else if ('closeGo' in b.dataset) { closeCart(); location.hash = '#catalogo'; }
    if (isOpen() && !el.drawer.contains(document.activeElement)) el.closeBtn.focus();
  });

  /* ---------- Texto de grabado (se guarda mientras navega) ---------- */
  try { el.note.value = localStorage.getItem(NOTE_KEY) || ''; } catch { /* sin storage */ }
  el.note.addEventListener('input', () => {
    try { localStorage.setItem(NOTE_KEY, el.note.value); } catch { /* sin storage */ }
  });

  /* ---------- Solicitar presupuesto → WhatsApp ---------- */
  function buildQuoteMessage() {
    const lines = Object.entries(state.cart).map(([id, q]) => `• ${q} x ${byId(id).name}`);
    const note = el.note.value.trim().replace(/\s+\n/g, '\n');
    return [
      '¡Hola JR Premios! 🏆 Quiero pedir un presupuesto por:',
      '',
      '*MODELOS*',
      ...lines,
      '',
      note ? `*TEXTO PARA PLACA O GRABADO*\n${note}` : '*Grabado:* sin texto por ahora',
      '',
      `Total de unidades: ${totalUnits()}`,
      '',
      '¿Me pasan precio, disponibilidad y fecha de entrega? ¡Gracias!',
    ].join('\n');
  }

  el.checkout.addEventListener('click', () => {
    if (!totalUnits()) return;
    const url = `https://wa.me/${WHATSAPP_ORDER}?text=${encodeURIComponent(buildQuoteMessage())}`;
    const win = window.open(url, '_blank');
    if (win) win.opener = null;
    else location.href = url; // si el navegador bloquea la pestaña nueva
  });

  /* ---------- Abrir / cerrar lista ---------- */
  let lastFocus = null;
  function lockScroll() { document.body.classList.add('no-scroll'); }
  function unlockScroll() { if (!isOpen() && !isVitrinaOpen()) document.body.classList.remove('no-scroll'); }

  function openCart() {
    if (isVitrinaOpen()) closeVitrina(false);
    lastFocus = document.activeElement;
    el.drawer.classList.add('is-open');
    el.overlay.classList.add('is-open');
    el.drawer.setAttribute('aria-hidden', 'false');
    el.openBtn.setAttribute('aria-expanded', 'true');
    lockScroll();
    toggleCartBar();
    hideToast();
    setTimeout(() => el.closeBtn.focus(), 60);
  }
  function closeCart() {
    el.drawer.classList.remove('is-open');
    el.overlay.classList.remove('is-open');
    el.drawer.setAttribute('aria-hidden', 'true');
    el.openBtn.setAttribute('aria-expanded', 'false');
    unlockScroll();
    toggleCartBar();
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  const isOpen = () => el.drawer.classList.contains('is-open');

  el.openBtn.addEventListener('click', openCart);
  el.barBtn.addEventListener('click', openCart);
  el.closeBtn.addEventListener('click', closeCart);
  el.overlay.addEventListener('click', closeCart);

  function toggleCartBar() {
    const show = totalUnits() > 0 && !isOpen() && !isVitrinaOpen();
    el.bar.classList.toggle('is-visible', show);
    el.bar.setAttribute('aria-hidden', String(!show));
    el.barBtn.tabIndex = show ? 0 : -1;
    document.body.classList.toggle('has-cartbar', show);
  }
  function bumpBadge() {
    el.count.classList.remove('bump'); void el.count.offsetWidth; el.count.classList.add('bump');
  }

  /* =========================================================
     VITRINA (modal con zoom)
     ========================================================= */
  let vProduct = null, vOrigin = null, zoom = 1, vGallery = null;
  const ZOOM_STEPS = [1, 2, 3];
  const isVitrinaOpen = () => el.vitrina.classList.contains('is-open');

  function openVitrina(id) {
    const p = byId(id);
    if (!p) return;
    vProduct = p;
    showInVitrina({ img: p.img, name: p.name, desc: p.desc, cat: CATEGORY_LABEL[p.category], specs: specsOf(p.id),
      tags: p.tags.map(t => `<span class="tag ${TAG_CLASS[t] || ''}">${t}</span>`).join(''), showcase: false });
  }

  // Piezas corporativas: solo se exhiben (sin carrito); el botón lleva a WhatsApp
  function openShowcase(card) {
    vProduct = null;
    showInVitrina({ img: card.dataset.img, name: card.dataset.title, desc: card.dataset.desc,
      cat: 'Diseño corporativo exclusivo', tags: '', showcase: true,
      specs: Object.entries(SHOWCASE_SPECS[showcaseKey(card.dataset.img)] || {}) });
  }

  // Otras disciplinas: ejemplo de trofeo + consulta por WhatsApp para ese rubro
  function openDiscipline(btn) {
    vProduct = null;
    const d = btn.dataset;
    const msg = encodeURIComponent(d.msg || `Hola, busco trofeos o medallas de ${d.name.toLowerCase()}.`);
    showInVitrina({ img: d.img, images: d.imgs ? d.imgs.split('|') : null, name: d.title, desc: d.desc, cat: 'Otras disciplinas',
      tags: d.demo ? '<span class="tag tag--replica">Ilustración de ejemplo</span>' : '', showcase: true,
      quoteHref: `https://wa.me/${WHATSAPP_ORDER}?text=${msg}`, quoteLabel: d.quote || `Consultar por trofeos de ${d.name.toLowerCase()}`,
      craft: 'Fabricamos trofeos, plaquetas y medallas a medida en aluminio fundido, bronce, acrílico y madera.',
      illustration: !!d.demo, specs: Object.entries(DISCIPLINE_SPECS[d.discipline] || {}) });
  }

  function showInVitrina(p) {
    if (isOpen()) closeCart();
    vOrigin = document.activeElement;

    el.vCat.textContent = p.cat;
    el.vTitle.textContent = p.name;
    el.vDesc.textContent = p.desc;
    const specs = p.specs || [];
    el.vSpecs.innerHTML = '';
    el.vSpecs.hidden = true; // la ficha ya no va en el panel derecho: solo sobre la foto
    // La misma ficha, sobre la foto
    el.vFicha.innerHTML = specs.map(([k, v]) => `<div data-k="${k}"><dt>${SPEC_LABELS[k] || k}</dt><dd>${v}</dd></div>`).join('');
    el.vFicha.hidden = !specs.length;
    el.vTags.innerHTML = p.tags;
    el.vAdd.hidden = p.showcase;
    el.vQuote.hidden = !p.showcase;
    el.vQuote.href = p.quoteHref || QUOTE_DEFAULT.href;
    el.vQuote.querySelector('.vitrina__quote-label').textContent = p.quoteLabel || QUOTE_DEFAULT.label;
    el.vitrina.classList.toggle('is-illustration', !!p.illustration);
    el.vCraft.textContent = p.craft ? p.craft : p.showcase
      ? 'Pieza única: la diseñamos a medida con la identidad de cada empresa y la fabricamos en nuestro taller de Rosario.'
      : 'Terminación artesanal: cada pieza se pule y se arma a mano en nuestro taller de Rosario.';
    el.vitrina.classList.toggle('is-showcase', p.showcase);

    el.vImg.alt = `${p.name} — foto ampliada`;
    loadStageImage(p.img);

    // Varias fotos: miniaturas para pasar de una a otra
    const imgs = p.images && p.images.length > 1 ? p.images : null;
    // En las disciplinas no hay miniaturas: se pasa de foto con flechas a los costados
    const arrows = !!(imgs && p.showcase);
    el.vThumbs.hidden = !imgs || arrows;
    vGallery = arrows ? { imgs, i: 0 } : null;
    el.vitrina.classList.toggle('has-arrows', arrows);
    if (arrows) imgs.forEach(src => { new Image().src = src; }); // precarga para que el cambio sea instantáneo
    el.vThumbs.innerHTML = imgs ? imgs.map((src, i) =>
      `<button type="button" class="vitrina__thumb${i === 0 ? ' is-active' : ''}" data-src="${src}" aria-label="Ver foto ${i + 1} de ${imgs.length}"><img src="${src}" alt=""></button>`).join('') : '';

    el.vitrina.classList.add('is-open');
    el.vitrina.setAttribute('aria-hidden', 'false');
    lockScroll();
    toggleCartBar();
    hideToast();
    setTimeout(() => $('.vitrina__close').focus({ preventScroll: true }), 80);
  }

  // Flechas: foto anterior / siguiente (en bucle)
  function stepGallery(dir) {
    if (!vGallery) return;
    const n = vGallery.imgs.length;
    vGallery.i = (vGallery.i + dir + n) % n;
    loadStageImage(vGallery.imgs[vGallery.i]);
  }

  // Color promedio del borde superior de una foto (para rellenar sin cortes)
  function edgeColor(img) {
    try {
      const c = document.createElement('canvas'); c.width = 40; c.height = 40;
      const x = c.getContext('2d'); x.drawImage(img, 0, 0, 40, 40);
      const d = x.getImageData(32, 0, 8, 4).data; // esquina superior derecha: la pared del fondo
      let r = 0, g = 0, b = 0, n = 0;
      for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; n++; }
      return `rgb(${Math.round(r / n)}, ${Math.round(g / n)}, ${Math.round(b / n)})`;
    } catch { return '#e9e7e3'; }
  }

  function loadStageImage(src) {
    el.vStage.classList.remove('has-photo');
    el.vImg.classList.remove('is-loaded');
    el.vImg.onload = () => {
      el.vImg.classList.add('is-loaded'); el.vStage.classList.add('has-photo');
      // Fotos apaisadas: en vez del fondo difuminado, un fondo liso del color de la pared de la foto
      const wide = el.vImg.naturalWidth > el.vImg.naturalHeight * 1.15;
      el.vStage.classList.toggle('is-wide', wide);
      if (wide) el.vStage.style.setProperty('--stage-solid', edgeColor(el.vImg));
    };
    el.vImg.onerror = () => el.vStage.classList.remove('has-photo');
    el.vImg.crossOrigin = 'anonymous'; // permite leer el color de la foto aunque venga del CDN
    el.vImg.src = src;
    el.vStage.style.setProperty('--stage-bg', `url("${src}")`);
    setZoom(1);
  }

  function closeVitrina(restoreFocus = true) {
    el.vitrina.classList.remove('is-open');
    el.vitrina.setAttribute('aria-hidden', 'true');
    unlockScroll();
    toggleCartBar();
    if (restoreFocus && vOrigin && vOrigin.focus) vOrigin.focus({ preventScroll: true });
  }

  el.vitrina.addEventListener('click', e => {
    if (e.target.closest('[data-vitrina-close]')) closeVitrina();
    const z = e.target.closest('[data-zoom]');
    if (z) {
      const i = ZOOM_STEPS.indexOf(zoom);
      setZoom(ZOOM_STEPS[Math.max(0, Math.min(ZOOM_STEPS.length - 1, i + (z.dataset.zoom === 'in' ? 1 : -1)))]);
    }
  });

  const QUOTE_DEFAULT = { href: el.vQuote.href, label: el.vQuote.querySelector('.vitrina__quote-label').textContent };
  const disciplines = $('.disciplines__grid');
  if (disciplines) {
    disciplines.addEventListener('click', e => {
      const btn = e.target.closest('[data-discipline]');
      if (btn) openDiscipline(btn);
    });
  }

  document.querySelectorAll('.showcase__card[data-showcase]').forEach(card => {
    const sp = SHOWCASE_SPECS[showcaseKey(card.dataset.img)]; const media = card.querySelector('.showcase__media');
    if (!sp || !media) return;
    const bits = [sp.altura && `Altura ${sp.altura}`, sp.peso && `Peso ${sp.peso}`].filter(Boolean);
    media.insertAdjacentHTML('beforeend', `<span class="card__ficha" aria-hidden="true">${bits.map(b => `<span>${b}</span>`).join('')}</span>`);
  });

  if (el.showcase) {
    el.showcase.addEventListener('click', e => {
      const card = e.target.closest('[data-showcase]');
      if (card) openShowcase(card);
    });
  }

  el.vThumbs.addEventListener('click', e => {
    const t = e.target.closest('[data-src]');
    if (!t || t.classList.contains('is-active')) return;
    el.vThumbs.querySelectorAll('.vitrina__thumb').forEach(b => b.classList.toggle('is-active', b === t));
    loadStageImage(t.dataset.src);
  });

  el.vitrina.addEventListener('click', e => {
    const a = e.target.closest('.vitrina__arrow');
    if (a) stepGallery(a.dataset.dir === 'next' ? 1 : -1);
  });

  el.vAdd.addEventListener('click', () => {
    if (!vProduct) return;
    addToCart(vProduct.id);
    flashAdded(el.vAdd, 'Sumada a tu consulta ✓', 'Agregar a mi consulta');
  });

  /* ---------- Zoom: tocar/clic para acercar, mover para recorrer ---------- */
  function setZoom(z, x, y) {
    zoom = z;
    el.vStage.classList.toggle('is-zoomed', z > 1); // con la foto ampliada se oculta la ficha
    el.vStage.classList.toggle('is-zoomed', z > 1);
    el.vImg.style.setProperty('--z', z);
    if (z === 1) { el.vImg.style.setProperty('--px', '50%'); el.vImg.style.setProperty('--py', '50%'); }
    else if (x !== undefined) panTo(x, y);
    el.vZoom.textContent = `${z}x`;
    el.vHint.textContent = z > 1 ? 'Mové el dedo o el mouse para recorrer la pieza' : 'Tocá la foto para ver los detalles';
  }
  function panTo(x, y) {
    const r = el.vStage.getBoundingClientRect();
    const px = Math.min(Math.max((x - r.left) / r.width, 0), 1) * 100;
    const py = Math.min(Math.max((y - r.top) / r.height, 0), 1) * 100;
    el.vImg.style.setProperty('--px', `${px}%`);
    el.vImg.style.setProperty('--py', `${py}%`);
  }

  let drag = null;
  el.vStage.addEventListener('pointerdown', e => {
    if (e.target.closest('.vitrina__zoom, .vitrina__thumbs, .vitrina__arrow') || !el.vStage.classList.contains('has-photo')) return;
    drag = { x: e.clientX, y: e.clientY, moved: false };
    if (zoom > 1) el.vStage.setPointerCapture(e.pointerId);
  });
  el.vStage.addEventListener('pointermove', e => {
    if (zoom === 1) return;
    if (e.pointerType === 'mouse' || drag) {
      if (drag && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 6) drag.moved = true;
      panTo(e.clientX, e.clientY);
    }
  });
  el.vStage.addEventListener('pointerup', e => {
    if (!drag) return;
    const wasDrag = drag.moved;
    drag = null;
    if (wasDrag) return;
    // Toque simple: alterna 1x ↔ 2x centrado en el punto tocado
    setZoom(zoom > 1 ? 1 : 2, e.clientX, e.clientY);
  });
  el.vStage.addEventListener('pointercancel', () => { drag = null; });
  el.vStage.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setZoom(zoom > 1 ? 1 : 2); }
  });
  el.vStage.addEventListener('wheel', e => {
    if (!el.vStage.classList.contains('has-photo')) return;
    e.preventDefault();
    const i = ZOOM_STEPS.indexOf(zoom);
    const next = ZOOM_STEPS[Math.max(0, Math.min(ZOOM_STEPS.length - 1, i + (e.deltaY < 0 ? 1 : -1)))];
    if (next !== zoom) setZoom(next, e.clientX, e.clientY);
  }, { passive: false });

  /* ---------- Teclado: Escape + foco dentro de los paneles ---------- */
  function trapFocus(container, e) {
    const visible = [...container.querySelectorAll('button:not([disabled]), a[href], textarea, [tabindex="0"]')]
      .filter(n => n.offsetParent !== null);
    if (!visible.length) return;
    const first = visible[0], last = visible[visible.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  document.addEventListener('keydown', e => {
    if (isVitrinaOpen()) {
      if (e.key === 'Escape') closeVitrina();
      if (e.key === 'ArrowRight') stepGallery(1);
      if (e.key === 'ArrowLeft') stepGallery(-1);
      if (e.key === 'Tab') trapFocus(el.vitrina, e);
      return;
    }
    if (!isOpen()) return;
    if (e.key === 'Escape') closeCart();
    if (e.key === 'Tab') trapFocus(el.drawer, e);
  });

  /* =========================================================
     TOAST, HEADER, MENÚ, REVEAL
     ========================================================= */
  let toastTimer;
  function showToast(html) {
    el.toast.innerHTML = html;
    el.toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(hideToast, 3200);
  }
  function hideToast() { el.toast.classList.remove('is-visible'); }
  el.toast.addEventListener('click', e => { if (e.target.closest('[data-toast-open]')) openCart(); });

  const onScroll = () => el.header.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  el.menuBtn.addEventListener('click', () => {
    const open = el.mobileNav.classList.toggle('is-open');
    el.menuBtn.setAttribute('aria-expanded', String(open));
    el.menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  el.mobileNav.addEventListener('click', e => {
    if (e.target.closest('a')) { el.mobileNav.classList.remove('is-open'); el.menuBtn.setAttribute('aria-expanded', 'false'); }
  });

  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(n => io.observe(n));
  } else {
    reveals.forEach(n => n.classList.add('is-in'));
  }

  /* ---------- Init ---------- */
  const year = $('#year'); if (year) year.textContent = new Date().getFullYear();
  // Aviso "sitio en construcción": se puede cerrar y se recuerda en este navegador
  const notice = $('#notice');
  if (notice) {
    try { if (localStorage.getItem('jr-notice-closed') === '1') notice.hidden = true; } catch (e) {}
    const nClose = $('#noticeClose');
    if (nClose) nClose.addEventListener('click', () => { notice.hidden = true; try { localStorage.setItem('jr-notice-closed', '1'); } catch (e) {} });
  }
  renderFilters();
  renderProducts();
  renderCart();
})();
