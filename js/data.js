/* ============================================================
   SALTATU · Catálogo
   Para cambiar precios o textos, edita este archivo.
   ============================================================ */
window.SALTATU_CATEGORIES = [
  { id: "todo", label: "Todo", emoji: "✨" },
  { id: "hinchables", label: "Hinchables", emoji: "🏰" },
  { id: "monitores", label: "Monitores y juegos", emoji: "🎈" },
  { id: "espectaculos", label: "Espectáculos", emoji: "🎩" },
  { id: "decoracion", label: "Decoración y extras", emoji: "🎨" }
];

window.SALTATU_PRODUCTS = [
  {
    id: "castillo",
    name: "Modelo castillo",
    category: "hinchables",
    price: 120,
    unit: "alquiler",
    qtyUnit: "unidad",
    image: "assets/img/castillo.jpg",
    badge: "Favorito",
    badgeTone: "pink",
    short: "Colorido y compacto, ideal para los más pequeños y espacios reducidos.",
    description:
      "Un castillo hinchable lleno de color, pensado para espacios reducidos y para que los más pequeños salten a gusto. Incluye zona de salto y juegos interiores.",
    meta: ["4,5 × 3,5 × 3,5 m de alto", "Sin monitor"],
    features: [
      "Diseño compacto para patios y jardines",
      "Zona de salto y juegos interiores",
      "Montaje cuidado y material revisado"
    ]
  },
  {
    id: "superheroes",
    name: "Tobogán superhéroes",
    category: "hinchables",
    price: 150,
    unit: "alquiler",
    qtyUnit: "unidad",
    image: "assets/img/superheroes.jpg",
    badge: "Superhéroes",
    badgeTone: "purple",
    short: "Spiderman, Superman, Hulk, Batman y Wonder Woman en un tobogán gigante.",
    description:
      "Tobogán con ilustraciones de personajes icónicos como Spiderman, Superman, Hulk, Batman o Wonder Woman. Un imprescindible para los fans de los superhéroes.",
    meta: ["6,5 × 4,5 × 5 m", "Sin monitor"],
    features: [
      "Temática superhéroes",
      "Tobogán y zona de salto",
      "Gran formato para grupos"
    ]
  },
  {
    id: "gigante",
    name: "Tobogán gigante amarillo",
    category: "hinchables",
    price: 180,
    unit: "alquiler",
    qtyUnit: "unidad",
    image: "assets/img/gigante.jpg",
    badge: "Gran formato",
    badgeTone: "yellow",
    short: "Gran formato con tobogán, obstáculos y zona de salto al aire libre.",
    description:
      "Hinchable de gran formato con tobogán, obstáculos y una amplia zona de salto. El favorito para quienes buscan emoción y movimiento al aire libre.",
    meta: ["7 × 5 × 5 m", "Sin monitor"],
    features: [
      "Tobogán y zona de obstáculos",
      "Amplia zona de salto",
      "Ideal para grupos grandes"
    ]
  },
  {
    id: "acuatico",
    name: "Tobogán acuático premium",
    category: "hinchables",
    price: 200,
    unit: "alquiler",
    qtyUnit: "unidad",
    image: "assets/img/acuatico.jpg",
    badge: "Novedad",
    badgeTone: "cyan",
    short: "Tobogán amarillo con piscina de agua integrada y base acolchada.",
    description:
      "Novedad de la temporada: tobogán amarillo con piscina de agua integrada, laterales rojos y base acolchada. Lo tenemos disponible para tu fecha.",
    meta: ["Con piscina de agua", "Base acolchada"],
    features: [
      "Piscina de agua integrada",
      "Tobogán amarillo de gran tamaño",
      "Disponible ya · novedad"
    ]
  },
  {
    id: "mini",
    name: "Modelo mini salta tú",
    category: "hinchables",
    price: 100,
    unit: "alquiler",
    qtyUnit: "unidad",
    image: "assets/img/mini.jpg",
    badge: "Días de lluvia",
    badgeTone: "green",
    short: "Ideal para garajes en días de lluvia, con simpáticos personajes marinos.",
    description:
      "El mini hinchable ideal para garajes y días de lluvia, con simpáticos personajes marinos. Diversión en cualquier rincón, sin renunciar al color.",
    meta: ["Formato mini", "Temática marina"],
    features: [
      "Perfecto para interiores y garajes",
      "Personajes marinos",
      "Fácil de montar"
    ]
  },
  {
    id: "piscina",
    name: "Piscina hinchable",
    category: "hinchables",
    price: 60,
    unit: "alquiler",
    qtyUnit: "unidad",
    art: "pool",
    emoji: "💦",
    artLabel: "Refresco de verano",
    badge: "Verano",
    badgeTone: "cyan",
    short: "Piscina de 90 cm de alto para refrescar la fiesta en los días de calor.",
    description:
      "Piscina hinchable de 90 cm de alto para refrescar cumpleaños y eventos de verano. La combinación perfecta con los toboganes de agua.",
    meta: ["90 cm de alto", "Uso en exterior"],
    features: [
      "Refresca cualquier evento",
      "Fácil de instalar",
      "Ideal para días de calor"
    ]
  },
  {
    id: "toro",
    name: "Toro mecánico",
    category: "espectaculos",
    price: 550,
    unit: "con monitor",
    qtyUnit: "unidad",
    art: "bull",
    emoji: "🐂",
    artLabel: "Solo para valientes",
    badge: "Incluye monitor",
    badgeTone: "orange",
    short: "El reto más divertido para los más atrevidos. Incluye monitor.",
    description:
      "El toro mecánico para los más atrevidos: agarra fuerte, aguanta y ríete. Incluye monitor para que todo el mundo disfrute con seguridad.",
    meta: ["Incluye monitor", "Para adultos y valientes"],
    features: [
      "Monitor incluido",
      "Muchas risas aseguradas",
      "El favorito de los mayores"
    ]
  },
  {
    id: "monitor",
    name: "Monitor",
    category: "monitores",
    price: 60,
    unit: "/ 4 h",
    qtyUnit: "monitor",
    art: "watch",
    emoji: "👀",
    artLabel: "Vigilancia y tranquilidad",
    badge: "4 horas",
    badgeTone: "blue",
    short: "Vigila el hinchable durante las 4 horas que dura el alquiler.",
    description:
      "Monitor de vigilancia para tu hinchable durante las 4 horas de alquiler. Solo vigila; tú disfruta de la fiesta con la tranquilidad de tener a alguien pendiente.",
    meta: ["4 horas", "Solo vigilancia"],
    features: [
      "Cubre las 4 horas del alquiler",
      "Vigilancia del hinchable",
      "Tranquilidad para las familias"
    ]
  },
  {
    id: "monitor-dinamico",
    name: "Monitor dinámico",
    category: "monitores",
    price: 45,
    unit: "/ hora",
    qtyUnit: "hora",
    art: "play",
    emoji: "🎨",
    artLabel: "Juega con los peques",
    badge: "El más divertido",
    badgeTone: "pink",
    short: "No solo vigila: juega con los niños con maquillaje, globoflexia, slime y más.",
    description:
      "No solo vigila, ¡juega con los niños! Juegos, maquillaje, búsqueda del tesoro, globoflexia y taller de slime. Diversión organizada y sin parar.",
    meta: ["45 €/hora", "Máx. 10 niños por monitor"],
    features: [
      "Juegos y maquillaje",
      "Globoflexia y taller de slime",
      "Máximo 10 niños por monitor"
    ]
  },
  {
    id: "magos",
    name: "Magos",
    category: "espectaculos",
    price: 250,
    unit: "/ hora",
    qtyUnit: "hora",
    art: "magic",
    emoji: "🎩",
    artLabel: "Magia de cerca",
    badge: "En directo",
    badgeTone: "purple",
    short: "Espectáculos de magia de cerca e ilusionismo para todas las edades.",
    description:
      "Espectáculos de magia de cerca e ilusionismo que dejan a grandes y pequeños con la boca abierta. Un momento mágico que se recuerda mucho después de la fiesta.",
    meta: ["250 €/hora", "Magia de cerca"],
    features: [
      "Magia de cerca e ilusionismo",
      "Para todas las edades",
      "Espectáculo participativo"
    ]
  },
  {
    id: "dj",
    name: "Animadores y DJ",
    category: "espectaculos",
    price: 500,
    unit: "/ 4 h",
    qtyUnit: "pack",
    art: "music",
    emoji: "🎧",
    artLabel: "Hora loca",
    badge: "Hora loca",
    badgeTone: "yellow",
    short: "Música, bailes y coreografías para todas las edades. La hora loca que nadie se pierde.",
    description:
      "Animadores y DJ con música, bailes y coreografías para todas las edades. La hora loca que hace que los mayores se sumen a la pista y los peques no paren.",
    meta: ["500 € / 4 horas", "DJ + animación"],
    features: [
      "Música y coreografías",
      "Animación para todas las edades",
      "Hora loca incluida"
    ]
  },
  {
    id: "juegos",
    name: "Juegos populares y a medida",
    category: "monitores",
    price: 100,
    unit: "/ hora · 2 monitores",
    qtyUnit: "hora",
    art: "games",
    emoji: "🎲",
    artLabel: "Juegos para todos",
    badge: "2 monitores",
    badgeTone: "green",
    short: "Juegos populares, personalizados y diseñados a medida para vuestro evento.",
    description:
      "Juegos populares y personalizados, y juegos diseñados a medida para vuestro evento. El precio incluye dos monitores para que nadie se quede sin jugar.",
    meta: ["100 €/hora", "Incluye 2 monitores"],
    features: [
      "Juegos populares y personalizados",
      "Diseñados a medida para tu evento",
      "Dos monitores incluidos"
    ]
  },
  {
    id: "sorpresas-proximamente",
    name: "Más sorpresas próximamente",
    category: "monitores",
    price: 0,
    priceText: "Próximamente",
    qtyUnit: "pack",
    consult: true,
    art: "games",
    emoji: "🎲",
    artLabel: "Novedades",
    badge: "Muy pronto",
    badgeTone: "cyan",
    short: "Casetas con juegos pequeños: explotar globos, encestar bolas, tirar anillas y más.",
    description:
      "Próximamente tendremos más cosas: casetas con juegos pequeños como explotar globos, encestar bolas, tirar anillas y otros juegos sorpresa. Escríbenos si quieres que te avisemos cuando estén disponibles.",
    meta: ["Próximamente", "A consultar"],
    features: [
      "Casetas con juegos pequeños",
      "Explotar globos, encestar bolas, tirar anillas",
      "Más novedades muy pronto"
    ],
    cartNote: "Novedad próxima. Te escribimos para contarte cuándo está disponible."
  },
  {
    id: "torre-globos",
    name: "Torre de globos con número",
    category: "decoracion",
    price: 80,
    pricePrefix: "Desde",
    unit: "unidad",
    qtyUnit: "unidad",
    image: "assets/img/globos-torre.jpg",
    badge: "18 años",
    badgeTone: "pink",
    short: "Torre de globos con el número de la edad, lista para la foto del cumpleaños.",
    description:
      "Torre de globos con el número de la edad (como la del 18) y globos a juego con la temática de tu fiesta. El centro de atención perfecto para la foto de cumpleaños.",
    meta: ["Desde 80 €", "Con número personalizado"],
    features: [
      "Número de la edad incluido",
      "Colores a juego con la temática",
      "Ideal como centro de la fiesta"
    ],
    cartNote: "Precio orientativo desde 80 €. Confirmamos el diseño y el importe final por email."
  },
  {
    id: "arco-blanco-negro",
    name: "Arco de globos básico",
    category: "decoracion",
    price: 70,
    pricePrefix: "Desde",
    unit: "unidad",
    qtyUnit: "unidad",
    image: "assets/img/globos-blanco-negro.jpg",
    badge: "A cualquier color",
    badgeTone: "purple",
    short: "El arco básico, disponible en cualquier color y con banderín a juego.",
    description:
      "Arco de globos básico, disponible en cualquier color (no solo blanco y negro). Con banderín personalizado: una entrada sencilla y muy fotogénica para bodas, comuniones y fiestas de mayores.",
    meta: ["Desde 70 €", "Cualquier color"],
    features: [
      "Disponible en cualquier color",
      "Banderín a juego con el evento",
      "Perfecto para la entrada y el photo call"
    ],
    cartNote: "Precio orientativo desde 70 €. Confirmamos el color, el diseño y el importe final por email."
  },
  {
    id: "arco-rosa",
    name: "Arco de globos personalizado",
    category: "decoracion",
    price: 95,
    pricePrefix: "Desde",
    unit: "unidad",
    qtyUnit: "unidad",
    image: "assets/img/globos-rosa.jpg",
    badge: "Cualquier color",
    badgeTone: "pink",
    short: "Arco con números y corazones, en cualquier color, para chicas y chicos.",
    description:
      "Arco de globos con números y corazones, disponible en cualquier color. Vale tanto para fiestas de chicas como de chicos: dinos los colores y te lo preparamos a medida.",
    meta: ["Desde 95 €", "Cualquier color"],
    features: [
      "Disponible en cualquier color",
      "Números y corazones incluidos",
      "Ideal para fiestas de chicas y chicos"
    ],
    cartNote: "Precio orientativo desde 95 €. Confirmamos el color, el diseño y el importe final por email."
  },
  {
    id: "arco-racing",
    name: "Arco de globos racing",
    category: "decoracion",
    price: 95,
    pricePrefix: "Desde",
    unit: "unidad",
    qtyUnit: "unidad",
    image: "assets/img/globos-racing.jpg",
    badge: "Temática",
    badgeTone: "orange",
    short: "Arco rojo, negro y plateado con detalles de carreras para los fans del motor.",
    description:
      "Arco de globos rojo, negro y plateado con detalles de carreras. La entrada ideal para cumpleaños temáticos de coches, motos y velocidad.",
    meta: ["Desde 95 €", "Temática racing"],
    features: [
      "Globos rojo, negro y plateado",
      "Detalles de carreras",
      "Personalizable con el nombre del cumpleañero"
    ],
    cartNote: "Precio orientativo desde 95 €. Confirmamos el diseño y el importe final por email."
  },
  {
    id: "arco-arcoiris",
    name: "Arco de globos arcoíris",
    category: "decoracion",
    price: 80,
    pricePrefix: "Desde",
    unit: "unidad",
    qtyUnit: "unidad",
    image: "assets/img/globos-arcoiris.jpg",
    badge: "Mucho color",
    badgeTone: "yellow",
    short: "Arco arcoíris en tonos lila y rosa, lleno de color y alegría.",
    description:
      "Arco de globos con forma de arcoíris en tonos lila y rosa. Un fondo alegre y luminoso para cumpleaños, baby showers y cualquier fiesta con color.",
    meta: ["Desde 80 €", "Forma arcoíris"],
    features: [
      "Diseño en forma de arcoíris",
      "Tonos lila y rosa",
      "Ideal como fondo de fotos"
    ],
    cartNote: "Precio orientativo desde 80 €. Confirmamos el diseño y el importe final por email."
  },
  {
    id: "decoracion",
    name: "Candy bar",
    category: "decoracion",
    price: 3,
    pricePrefix: "Desde",
    unit: "/ persona",
    qtyUnit: "persona",
    consult: true,
    art: "magic",
    emoji: "🍬",
    artLabel: "Mesa dulce",
    badge: "A medida",
    badgeTone: "pink",
    short: "Mesa dulce personalizada según la temática de tu fiesta.",
    description:
      "Candy bar o mesa dulce montada a juego con la temática de tu fiesta. Sin globos: solo dulces, bandejas y decoración de la mesa. Cuéntanos tu idea y te preparamos un presupuesto a medida.",
    meta: ["Desde 3 €/persona", "Presupuesto personalizado"],
    features: [
      "Mesa dulce personalizada",
      "Dulces y bandejas a juego con la temática",
      "Sin decoración de globos"
    ],
    cartNote: "Precio a consultar según diseño y número de personas."
  },
  {
    id: "photocall",
    name: "Photo call",
    category: "decoracion",
    price: 250,
    pricePrefix: "Desde",
    unit: "2–3 h",
    qtyUnit: "pack",
    image: "assets/img/globos-blanco-negro.jpg",
    badge: "Recuerdo",
    badgeTone: "purple",
    short: "El rincón perfecto para tus fotos. Foto del montaje próximamente.",
    description:
      "El rincón perfecto para que los asistentes se lleven un recuerdo fotográfico. Precio entre 250 y 400 € según las horas (2–3 h) y el diseño elegido.",
    meta: ["2–3 horas", "Entre 250 y 400 €"],
    features: [
      "Fondo y atrezzo para fotos",
      "2–3 horas de servicio",
      "Precio final según diseño y horas"
    ],
    cartNote: "Precio orientativo desde 250 €. Confirmamos el importe según horas y diseño."
  },
  {
    id: "espuma",
    name: "Fiesta de la espuma",
    category: "espectaculos",
    price: 250,
    unit: "/ hora",
    qtyUnit: "hora",
    image: "assets/img/espuma.jpg",
    badge: "Verano",
    badgeTone: "cyan",
    short: "Un éxito asegurado para eventos de verano. Incluye monitor.",
    description:
      "Un éxito asegurado para eventos de verano. La fiesta de la espuma que hace que peques y mayores terminen empapados de diversión. Incluye monitor.",
    meta: ["250 €/hora", "Con monitor"],
    features: [
      "Monitor incluido",
      "Ideal para exteriores",
      "Diversión para todas las edades"
    ]
  },
  {
    id: "holi",
    name: "Polvos Holi",
    category: "espectaculos",
    price: 6,
    pricePrefix: "Desde",
    unit: "/ persona",
    qtyUnit: "persona",
    art: "holi",
    emoji: "🌈",
    artLabel: "Explosión de color",
    badge: "Color",
    badgeTone: "orange",
    short: "Explosiones de color para celebraciones vibrantes y juveniles.",
    description:
      "Explosiones de color para celebraciones vibrantes y juveniles. Los polvos Holi convierten cualquier foto en un recuerdo lleno de color.",
    meta: ["Desde 6 €/persona", "Para exteriores"],
    features: [
      "Colores vibrantes",
      "Perfecto para fotos",
      "Ideal para eventos al aire libre"
    ]
  }
];
