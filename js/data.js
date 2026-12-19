const CORPS_DATA = {
  green: {
    id: "green",
    name: "Green Lantern Corps",
    emotion: "Voluntad",
    emoji: "🟢",
    color: "#22c55e",
    description:
      "Te defines por tu determinación, disciplina interna y capacidad para enfrentar el miedo sin quebrarte. Haces lo correcto incluso cuando nadie está mirando.",
    oath:
      "En el día más brillante, en la noche más oscura,\nningún mal escapará de mi vista.\nQue aquellos que adoran el poder del mal,\nteman mi poder... ¡la luz de Linterna Verde!",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round">
            <line x1="16" y1="14" x2="48" y2="14"/>
            <line x1="16" y1="50" x2="48" y2="50"/>
            <circle cx="32" cy="32" r="13"/>
          </svg>`
  },
  blue: {
    id: "blue",
    name: "Blue Lantern Corps",
    emotion: "Esperanza",
    emoji: "🔵",
    color: "#38bdf8",
    description:
      "Mantienes la calma en medio de la tormenta y confías en que las personas y las circunstancias pueden mejorar. Eres un punto de apoyo que recarga a los demás.",
    oath:
      "En días temerosos, en noches furiosas,\ncon corazones fuertes nuestras almas se encienden.\nCuando todo parezca perdido en la guerra de la luz,\nmira a las estrellas... ¡porque la esperanza brilla intensamente!",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round">
            <circle cx="32" cy="32" r="11"/>
            <path d="M16 18 C24 24, 40 24, 48 18"/>
            <path d="M16 46 C24 40, 40 40, 48 46"/>
            <line x1="32" y1="10" x2="32" y2="21"/>
            <line x1="32" y1="43" x2="32" y2="54"/>
          </svg>`
  },
  indigo: {
    id: "indigo",
    name: "Tribu Índigo",
    emotion: "Compasión",
    emoji: "🟣",
    color: "#818cf8",
    description:
      "Posees una empatía profunda y una lectura emocional aguda. Antes de juzgar, buscas comprender qué dolor o historia hay detrás de cada persona.",
    oath:
      "Tor lorek san, bor nakka mur,\nNatromo faan tornek wot ur.\nTer Lantern ker lo Abin Sur,\nTaan lek lek nok — Formorrow Sur!",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round">
            <circle cx="32" cy="32" r="9"/>
            <polygon points="32,10 42,24 22,24"/>
            <polygon points="32,54 42,40 22,40"/>
          </svg>`
  },
  violet: {
    id: "violet",
    name: "Star Sapphires",
    emotion: "Amor",
    emoji: "🩷",
    color: "#e879f9",
    description:
      "Tus vínculos son tu motor principal. Vives la lealtad y el afecto con gran intensidad, dispuesto a proteger a los tuyos por encima de todo.",
    oath:
      "Para corazones perdidos y llenos de espanto,\npara aquellos solos en la noche más oscura,\nacepten nuestro anillo y únanse a nuestra lucha,\n¡el amor todo lo conquista con luz violeta!",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round">
            <polygon points="32,8 39,25 56,32 39,39 32,56 25,39 8,32 25,25"/>
            <circle cx="32" cy="32" r="5"/>
          </svg>`
  },
  yellow: {
    id: "yellow",
    name: "Sinestro Corps",
    emotion: "Miedo / Control",
    emoji: "🟡",
    color: "#facc15",
    description:
      "Valoras el orden, la autoridad firme y el control estratégico. Sabes leer puntos débiles y prefieres imponer respeto antes que mostrar vulnerabilidad.",
    oath:
      "En el día más negro, en la noche más brillante,\ncuídate de tus miedos hechos luz.\nQue aquellos que intenten detener lo que es justo,\nardan como mi poder... ¡el poder de Sinestro!",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round">
            <circle cx="32" cy="32" r="10"/>
            <path d="M18 14 L24 24 M46 14 L40 24 M18 50 L24 40 M46 50 L40 40"/>
            <line x1="12" y1="32" x2="22" y2="32"/>
            <line x1="42" y1="32" x2="52" y2="32"/>
          </svg>`
  },
  orange: {
    id: "orange",
    name: "Agente Naranja",
    emotion: "Avaricia",
    emoji: "🟠",
    color: "#fb923c",
    description:
      "Tienes una ambición insaciable y un fuerte instinto de protección sobre lo que construyes. Siempre apuntas a conseguir más y cuidar primero lo tuyo.",
    oath:
      "Lo que es mío es mío,\ny lo que es tuyo es mío,\n¡y lo que es de ellos también es mío!",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round">
            <circle cx="32" cy="34" r="12"/>
            <path d="M22 24 L16 12 M32 22 L32 10 M42 24 L48 12"/>
            <line x1="20" y1="52" x2="44" y2="52"/>
          </svg>`
  },
  red: {
    id: "red",
    name: "Red Lantern Corps",
    emotion: "Ira",
    emoji: "🔴",
    color: "#ef4444",
    description:
      "Tu combustible más visceral es la indignación frente a la injusticia o la traición. No olvidas fácil el daño y conviertes la rabia en acción directa.",
    oath:
      "Con sangre e ira de rojo carmesí,\narrancada de un cadáver recién muerto,\njunto con nuestro odio infernal,\n¡los quemaremos a todos... ese es su destino!",
    svg: `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round">
            <circle cx="32" cy="32" r="10"/>
            <path d="M16 18 C22 20, 24 24, 24 24 M48 18 C42 20, 40 24, 40 24"/>
            <path d="M16 46 C22 44, 24 40, 24 40 M48 46 C42 44, 40 40, 40 40"/>
            <line x1="32" y1="10" x2="32" y2="22"/>
            <line x1="32" y1="42" x2="32" y2="54"/>
          </svg>`
  }
};

const QUESTIONS = [
  { id: 1, corps: "green", text: "Cuando me propongo algo difícil, la incomodidad o el cansancio rara vez me hacen renunciar." },
  { id: 2, corps: "red", text: "Suelo guardar rencor o frustración durante mucho tiempo cuando siento que alguien cometió una injusticia conmigo o con los míos." },
  { id: 3, corps: "blue", text: "Incluso en mis peores rachas, mantengo la convicción interna de que las cosas eventualmente van a mejorar." },
  { id: 4, corps: "yellow", text: "Prefiero que la gente me respete (o incluso me tema un poco) antes que me vean como alguien blando o fácil de manipular." },
  { id: 5, corps: "orange", text: "Me cuesta conformarme con lo que tengo; apenas logro una meta, ya estoy pensando en qué más puedo conseguir o acumular." },

  { id: 6, corps: "indigo", text: "El sufrimiento de personas que ni siquiera conozco me afecta genuinamente y me cuesta ignorarlo." },
  { id: 7, corps: "violet", text: "Mis decisiones más importantes suelen estar guiadas por proteger o mantener cerca a las personas que quiero." },
  { id: 8, corps: "green", text: "Ante el miedo o la incertidumbre, mi instinto es enfrentar la situación de frente en lugar de evitarla." },
  { id: 9, corps: "red", text: "A veces siento que la rabia es el combustible más honesto y efectivo que tengo para actuar o defenderme." },
  { id: 10, corps: "yellow", text: "Cuando detecto las inseguridades o puntos débiles de alguien, no dudo en usarlos para presionarlo o tomar ventaja en una discusión o negociación." },

  { id: 11, corps: "violet", text: "Cuando alguien se gana mi lealtad profunda, sería capaz de cruzar límites morales si eso significa salvarlo o ayudarlo." },
  { id: 12, corps: "orange", text: "Soy muy posesivo con mis cosas, mi tiempo o mis logros; me molesta tener que compartir lo que me costó esfuerzo conseguir." },
  { id: 13, corps: "blue", text: "Me cuesta perder la fe en las personas; suelo creer que casi cualquiera puede cambiar si se le da la oportunidad." },
  { id: 14, corps: "indigo", text: "Antes de juzgar a alguien que hizo algo malo, intento entender qué dolor o historia lo llevó a actuar así." },
  { id: 15, corps: "green", text: "No necesito validación externa ni motivación constante para cumplir con lo que dije que iba a hacer." },

  { id: 16, corps: "yellow", text: "Siento que el orden y la seguridad solo se mantienen cuando alguien ejerce autoridad firme y pone límites claros." },
  { id: 17, corps: "red", text: "Cuando algo sale mal por incompetencia o descuido de otro, mi primera reacción interna es una explosión de irritación." },
  { id: 18, corps: "violet", text: "El miedo a perder a las personas que quiero o a quedarme completamente solo es uno de los más grandes que tengo." },
  { id: 19, corps: "indigo", text: "Si veo a alguien pasando un mal momento, tiendo a priorizar su bienestar emocional incluso si yo también estoy agotado." },
  { id: 20, corps: "orange", text: "En el fondo, creo que cada quien debe velar por sus propios intereses y asegurar lo suyo antes de pensar en los demás." },

  { id: 21, corps: "blue", text: "En situaciones de crisis, suelo ser la persona que mantiene la calma y le recuerda al resto que todavía hay una salida." },
  { id: 22, corps: "green", text: "Si tengo que elegir entre hacer lo correcto (aunque duela) o proteger mis sentimientos, elijo hacer lo correcto." },
  { id: 23, corps: "yellow", text: "Si alguien intenta intimidarme o pasarme a llevar, busco la forma de darle vuelta a la situación para que termine dudando de sí mismo." },
  { id: 24, corps: "red", text: "Me cuesta \"soltar y perdonar\" si siento que la otra persona no pagó de alguna forma por el daño que causó." },
  { id: 25, corps: "violet", text: "En mis relaciones soy de extremos absolutos (\"todo o nada\"): o quiero a alguien con devoción total, o me es completamente indiferente, sin puntos medios." }
];