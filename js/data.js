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
      "Un castillo hinchable lleno de color, pensado para espacios reducidos y para que los más pequeños salten a gusto. Incluye zona de salto y tobogán.",
    meta: ["4,5 × 3,5 × 3,5 m de alto", "Sin monitor"],
    features: [
      "Diseño compacto para patios y jardines",
      "Zona de salto y tobogán",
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
    badge: "Próximamente",
    badgeTone: "cyan",
    comingSoon: true,
    short: "Tobogán amarillo con piscina de agua integrada y base acolchada.",
    description:
      "La novedad de la temporada: tobogán amarillo con piscina de agua integrada, laterales rojos y base acolchada. Consúltanos disponibilidad para tu fecha.",
    meta: ["Con piscina de agua", "Base acolchada"],
    features: [
      "Piscina de agua integrada",
      "Tobogán amarillo de gran tamaño",
      "Disponible próximamente"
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
    id: "torre-globos",
    name: "Torre de globos",
    category: "decoracion",
    price: 50,
    pricePrefix: "Desde",
    unit: "unidad",
    qtyUnit: "unidad",
    image: "assets/img/globos-torre.jpg",
    badge: "18 años",
    badgeTone: "pink",
    short: "Torre de globos personalizada con la edad o el motivo de la celebración.",
    description:
      "Torre de globos a juego con la temática de tu fiesta: números, nombres, colores y detalles personalizados. El centro de atención perfecto para la foto de cumpleaños.",
    meta: ["Desde 50 €", "Personalizable"],
    features: [
      "Diseño a medida con la temática elegida",
      "Ideal como centro de la fiesta",
      "Se entrega montada en tu evento"
    ],
    cartNote: "Precio orientativo desde 50 €. Confirmamos el diseño y el importe final por email."
  },
  {
    id: "arco-blanco-negro",
    name: "Arco de globos blanco y negro",
    category: "decoracion",
    price: 80,
    pricePrefix: "Desde",
    unit: "unidad",
    qtyUnit: "unidad",
    image: "assets/img/globos-blanco-negro.jpg",
    badge: "Elegante",
    badgeTone: "purple",
    short: "Arco blanco y negro con banderín, ideal para bodas y eventos elegantes.",
    description:
      "Arco de globos en blanco y negro con banderín personalizado. Una entrada elegante y muy fotogénica para bodas, comuniones y fiestas de mayores.",
    meta: ["Desde 80 €", "Con banderín"],
    features: [
      "Globos blanco y negro",
      "Banderín a juego con el evento",
      "Perfecto para la entrada y el photo call"
    ],
    cartNote: "Precio orientativo desde 80 €. Confirmamos el diseño y el importe final por email."
  },
  {
    id: "arco-rosa",
    name: "Arco de globos rosa y lila",
    category: "decoracion",
    price: 90,
    pricePrefix: "Desde",
    unit: "unidad",
    qtyUnit: "unidad",
    image: "assets/img/globos-rosa.jpg",
    badge: "Favorito",
    badgeTone: "pink",
    short: "Arco rosa y lila con números y corazones para cumpleaños inolvidables.",
    description:
      "Arco de globos en tonos rosa y lila con números y corazones. El marco perfecto para cumpleaños, fiestas de chicas y rincones de fotos llenos de color.",
    meta: ["Desde 90 €", "Con números y corazones"],
    features: [
      "Colores rosa y lila",
      "Números y corazones incluidos",
      "Ideal para cumpleaños y fotos"
    ],
    cartNote: "Precio orientativo desde 90 €. Confirmamos el diseño y el importe final por email."
  },
  {
    id: "arco-racing",
    name: "Arco de globos racing",
    category: "decoracion",
    price: 110,
    pricePrefix: "Desde",
    unit: "unidad",
    qtyUnit: "unidad",
    image: "assets/img/globos-racing.jpg",
    badge: "Temática",
    badgeTone: "orange",
    short: "Arco rojo, negro y plateado con detalles de carreras para los fans del motor.",
    description:
      "Arco de globos rojo, negro y plateado con detalles de carreras. La entrada ideal para cumpleaños temáticos de coches, motos y velocidad.",
    meta: ["Desde 110 €", "Temática racing"],
    features: [
      "Globos rojo, negro y plateado",
      "Detalles de carreras",
      "Personalizable con el nombre del cumpleañero"
    ],
    cartNote: "Precio orientativo desde 110 €. Confirmamos el diseño y el importe final por email."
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
    name: "Decoración con globos y candy bar",
    category: "decoracion",
    price: 3,
    pricePrefix: "Desde",
    unit: "/ persona",
    qtyUnit: "persona",
    consult: true,
    image: "assets/img/globos-rosa.jpg",
    badge: "A medida",
    badgeTone: "pink",
    short: "Diseños personalizados según la temática, con mesa dulce incluida.",
    description:
      "Decoración con globos y mesas dulces (candy bar) con diseños personalizados según la temática de tu fiesta. Cuéntanos tu idea y te preparamos un presupuesto a medida.",
    meta: ["Desde 3 €/persona", "Presupuesto personalizado"],
    features: [
      "Diseño personalizado según temática",
      "Decoración con globos",
      "Candy bar incluida"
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
    short: "El rincón perfecto para que tus invitados se lleven un recuerdo fotográfico.",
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
