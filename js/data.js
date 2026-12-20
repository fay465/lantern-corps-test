const CORPS_DATA = {
  green: {
    id: "green",
    name: "Green Lantern Corps",
    emotion: "Voluntad",
    shortEmotion: "Voluntad",
    emotionLabel: "Luz de la Voluntad",
    emoji: "🟢",
    color: "#22c55e",
    rgb: "34, 197, 94",
    btnBg: "#22c55e",
    btnText: "#041f0e",
    description:
      "Te defines por tu determinación, disciplina interna y capacidad para enfrentar el miedo sin quebrarte. Haces lo correcto incluso cuando nadie está mirando.",
    oath:
      "En el día más brillante, en la noche más oscura,\nningún mal escapará de mi vista.\nQue aquellos que adoran el poder del mal,\nteman mi poder... ¡la luz de Linterna Verde!"
  },
  blue: {
    id: "blue",
    name: "Blue Lantern Corps",
    emotion: "Esperanza",
    shortEmotion: "Esperanza",
    emotionLabel: "Luz de la Esperanza",
    emoji: "🔵",
    color: "#38bdf8",
    rgb: "56, 189, 248",
    btnBg: "#38bdf8",
    btnText: "#061926",
    description:
      "Mantienes la calma en medio de la tormenta y confías en que las personas y las circunstancias pueden mejorar. Eres un punto de apoyo que recarga a los demás.",
    oath:
      "En días temerosos, en noches furiosas,\ncon corazones fuertes nuestras almas se encienden.\nCuando todo parezca perdido en la guerra de la luz,\nmira a las estrellas... ¡porque la esperanza brilla intensamente!"
  },
  indigo: {
    id: "indigo",
    name: "Tribu Índigo",
    emotion: "Compasión",
    shortEmotion: "Compasión",
    emotionLabel: "Luz de la Compasión",
    emoji: "🟣",
    color: "#818cf8",
    rgb: "129, 140, 248",
    btnBg: "#6366f1",
    btnText: "#ffffff",
    description:
      "Posees una empatía profunda y una lectura emocional aguda. Antes de juzgar, buscas comprender qué dolor o historia hay detrás de cada persona.",
    oath:
      "Tor lorek san, bor nakka mur,\nNatromo faan tornek wot ur.\nTer Lantern ker lo Abin Sur,\nTaan lek lek nok — Formorrow Sur!"
  },
  violet: {
    id: "violet",
    name: "Star Sapphires",
    emotion: "Amor",
    shortEmotion: "Amor",
    emotionLabel: "Luz del Amor",
    emoji: "🩷",
    color: "#e879f9",
    rgb: "232, 121, 249",
    btnBg: "#e879f9",
    btnText: "#26072c",
    description:
      "Tus vínculos son tu motor principal. Vives la lealtad y el afecto con gran intensidad, dispuesto a proteger a los tuyos por encima de todo.",
    oath:
      "Para corazones perdidos y llenos de espanto,\npara aquellos solos en la noche más oscura,\nacepten nuestro anillo y únanse a nuestra lucha,\n¡el amor todo lo conquista con luz violeta!"
  },
  yellow: {
    id: "yellow",
    name: "Sinestro Corps",
    emotion: "Miedo / Control",
    shortEmotion: "Miedo",
    emotionLabel: "Luz del Miedo / Control",
    emoji: "🟡",
    color: "#facc15",
    rgb: "250, 204, 21",
    btnBg: "#facc15",
    btnText: "#1a1302",
    description:
      "Valoras el orden, la autoridad firme y el control estratégico. Sabes leer puntos débiles y prefieres imponer respeto antes que mostrar vulnerabilidad.",
    oath:
      "En el día más negro, en la noche más brillante,\ncuídate de tus miedos hechos luz.\nQue aquellos que intenten detener lo que es justo,\nardan como mi poder... ¡el poder de Sinestro!"
  },
  orange: {
    id: "orange",
    name: "Agente Naranja",
    emotion: "Avaricia",
    shortEmotion: "Avaricia",
    emotionLabel: "Luz de la Avaricia",
    emoji: "🟠",
    color: "#fb923c",
    rgb: "251, 146, 60",
    btnBg: "#fb923c",
    btnText: "#1f0d02",
    description:
      "Tienes una ambición insaciable y un fuerte instinto de protección sobre lo que construyes. Siempre apuntas a conseguir más y cuidar primero lo tuyo.",
    oath:
      "Lo que es mío es mío,\ny lo que es tuyo es mío,\n¡y lo que es de ellos también es mío!"
  },
  red: {
    id: "red",
    name: "Red Lantern Corps",
    emotion: "Ira",
    shortEmotion: "Ira",
    emotionLabel: "Luz de la Ira",
    emoji: "🔴",
    color: "#ef4444",
    rgb: "239, 68, 68",
    btnBg: "#dc2626",
    btnText: "#ffffff",
    description:
      "Tu combustible más visceral es la indignación frente a la injusticia o la traición. No olvidas fácil el daño y conviertes la rabia en acción directa.",
    oath:
      "Con sangre e ira de rojo carmesí,\narrancada de un cadáver recién muerto,\njunto con nuestro odio infernal,\n¡los quemaremos a todos... ese es su destino!"
  }
};

// 28 afirmaciones: 4 bloques de 7 (1 pregunta de cada cuerpo por bloque, en orden variado)
// penalty: descuenta -0.5 pts si responde 4 y -1.0 pt si responde 5 (2 fuentes exactas por cuerpo)
const QUESTIONS = [
  // Bloque 1
  { id: 1, corps: "green", text: "Cuando me propongo algo difícil, la incomodidad o el cansancio rara vez me hacen renunciar." },
  { id: 2, corps: "red", text: "Suelo guardar rencor o frustración durante mucho tiempo cuando siento que alguien cometió una injusticia conmigo o con los míos." },
  { id: 3, corps: "blue", text: "Incluso en mis peores rachas, mantengo la convicción interna de que las cosas eventualmente van a mejorar." },
  { id: 4, corps: "yellow", penalty: "blue", text: "Prefiero que la gente me respete (o incluso me tema un poco) antes que me vean como alguien blando o fácil de manipular." },
  { id: 5, corps: "orange", text: "Me cuesta conformarme con lo que tengo; apenas logro una meta, ya estoy pensando en qué más puedo conseguir o acumular." },
  { id: 6, corps: "indigo", text: "El sufrimiento de personas que ni siquiera conozco me afecta genuinamente y me cuesta ignorarlo." },
  { id: 7, corps: "violet", text: "Mis decisiones más importantes suelen estar guiadas por proteger o mantener cerca a las personas que quiero." },

  // Bloque 2
  { id: 8, corps: "violet", penalty: "green", text: "Cuando alguien se gana mi lealtad profunda, sería capaz de cruzar límites morales si eso significa salvarlo o ayudarlo." },
  { id: 9, corps: "green", text: "Ante el miedo o la incertidumbre, mi instinto es enfrentar la situación de frente en lugar de evitarla." },
  { id: 10, corps: "orange", text: "Soy muy posesivo con mis cosas, mi tiempo o mis logros; me molesta tener que compartir lo que me costó esfuerzo conseguir." },
  { id: 11, corps: "yellow", penalty: "indigo", text: "Cuando detecto las inseguridades o puntos débiles de alguien, no dudo en usarlos para presionarlo o tomar ventaja en una discusión o negociación." },
  { id: 12, corps: "red", text: "A veces siento que la rabia es el combustible más honesto y efectivo que tengo para actuar o defenderme." },
  { id: 13, corps: "blue", penalty: "yellow", text: "Me cuesta perder la fe en las personas; suelo creer que casi cualquiera puede cambiar si se le da la oportunidad." },
  { id: 14, corps: "indigo", penalty: "yellow", text: "Antes de juzgar a alguien que hizo algo malo, intento entender qué dolor o historia lo llevó a actuar así." },

  // Bloque 3
  { id: 15, corps: "yellow", text: "Creo que la mayoría respeta las reglas de verdad solo cuando sabe que habrá consecuencias claras si las rompe." },
  { id: 16, corps: "indigo", penalty: "orange", text: "Si veo a alguien pasando un mal momento, tiendo a priorizar su bienestar emocional incluso si yo también estoy agotado." },
  { id: 17, corps: "green", text: "Puedo comprometerme con algo y sacarlo adelante por mi cuenta, sin depender de que alguien me presione para avanzar." },
  { id: 18, corps: "red", penalty: "green", text: "Cuando algo sale mal por incompetencia o descuido de otro, mi primera reacción interna es una explosión de irritación." },
  { id: 19, corps: "violet", text: "El miedo a perder a las personas que quiero o a quedarme completamente solo es uno de los más grandes que tengo." },
  { id: 20, corps: "orange", penalty: "violet", text: "En el fondo, creo que cada quien debe velar por sus propios intereses y asegurar lo suyo antes de pensar en los demás." },
  { id: 21, corps: "blue", penalty: "red", text: "En situaciones de crisis, suelo ser la persona que mantiene la calma y le recuerda al resto que todavía hay una salida." },

  // Bloque 4
  { id: 22, corps: "red", penalty: "blue", text: "Me cuesta \"soltar y perdonar\" si siento que la otra persona no pagó de alguna forma por el daño que causó." },
  { id: 23, corps: "blue", penalty: "red", text: "Creo genuinamente que, con el tiempo y las decisiones correctas, incluso los conflictos más rotos tienen arreglo." },
  { id: 24, corps: "green", penalty: "violet", text: "Si tengo que elegir entre hacer lo correcto (aunque duela) o proteger mis sentimientos, elijo hacer lo correcto." },
  { id: 25, corps: "orange", penalty: "indigo", text: "Antes de involucrarme en un proyecto o ayudar a alguien, suelo calcular primero qué beneficio concreto voy a sacar de eso." },
  { id: 26, corps: "violet", text: "En mis relaciones soy de extremos absolutos (\"todo o nada\"): o quiero a alguien con devoción total, o me es completamente indiferente, sin puntos medios." },
  { id: 27, corps: "yellow", text: "Si alguien intenta intimidarme o pasarme a llevar, busco la forma de darle vuelta a la situación para que termine dudando de sí mismo." },
  { id: 28, corps: "indigo", penalty: "orange", text: "Me nace ayudar o compartir lo que tengo con alguien que lo necesita, incluso si sé que no voy a recibir nada a cambio." }
];

const SECRET_CORPS = {
  white: {
    id: "white",
    name: "White Lantern Corps",
    emotion: "Vida",
    emotionLabel: "Luz Blanca de la Vida",
    badgeText: "Anillo Secreto · Espectro Unificado",
    noteText: "Final secreto desbloqueado: marcaste afinidad alta (4 o 5) en las 28 afirmaciones.",
    emoji: "🤍",
    imgSrc: "./img/White.svg",
    lightBg: true,
    color: "#ffffff",
    rgb: "248, 250, 252",
    btnBg: "#f8fafc",
    btnText: "#090c14",
    description:
      "Respondiste con intensidad máxima en todas las fuerzas del espectro a la vez. En lugar de ser reclamado por un solo color, canalizaste la fusión de las siete emociones: la Luz Blanca de la Vida.",
    oath:
      "¡VIVE!\nEn el día más brillante no habrá noche oscura;\nlas siete luces del espectro se unen en una sola.\nQue todo lo que respira sienta este poder...\n¡la Luz Blanca de la Vida!"
  },
  black: {
    id: "black",
    name: "Black Lantern Corps",
    emotion: "Muerte",
    emotionLabel: "Oscuridad de la Muerte",
    badgeText: "Anillo Secreto · Ausencia de Luz",
    noteText: "Final secreto desbloqueado: marcaste rechazo (1 o 2) en las 28 afirmaciones.",
    emoji: "🖤",
    imgSrc: "./img/black.svg",
    lightBg: false,
    color: "#cbd5e1",
    rgb: "100, 116, 139",
    btnBg: "#334155",
    btnText: "#f8fafc",
    description:
      "Ausencia casi total de señal en el Espectro Emocional. Ninguna de las siete luces te reclamó, pero en el vacío absoluto algo más respondió: el anillo negro ha detectado un corazón apagado.",
    oath:
      "La noche más oscura cae desde los cielos,\nla oscuridad crece mientras toda luz muere.\nAnhelamos sus corazones y su fin,\n¡por mi mano negra, los muertos se alzarán!"
  },
  civilian: {
    id: "civilian",
    name: "Civil del Sector 2814",
    emotion: "Neutralidad",
    emotionLabel: "Sin Anillo · Nivel de Tibieza Crítico",
    badgeText: "50% en todo · Ningún anillo te eligió",
    noteText: "Final secreto desbloqueado: respondiste exactamente 3 en las 28 afirmaciones.",
    emoji: "🌍",
    imgSrc: null,
    lightBg: false,
    color: "#94a3b8",
    rgb: "148, 163, 184",
    btnBg: "#475569",
    btnText: "#f8fafc",
    description:
      "Un anillo de poder bajó a escanearte, detectó un equilibrio tan tibio que no supo qué hacer contigo y siguió de largo buscando a alguien más decidido. Tranquilo: igual alguien tiene que ver las peleas desde la vereda.",
    oath:
      "En el día más normal, en la noche más tranquila,\nni muy allá ni muy acá, mejor no me meto.\nQue los héroes se encarguen de salvar la galaxia,\nque mañana igual hay que levantarse temprano.",
    svg: `<svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Emblema Sector 2814">
            <circle cx="48" cy="48" r="44" fill="#131a29" stroke="#64748b" stroke-width="3.5"/>
            <circle cx="48" cy="40" r="21" stroke="#cbd5e1" stroke-width="2.4"/>
            <ellipse cx="48" cy="40" rx="10" ry="21" stroke="#64748b" stroke-width="1.8"/>
            <line x1="27" y1="40" x2="69" y2="40" stroke="#64748b" stroke-width="1.8"/>
            <path d="M31 30 Q48 35 65 30" stroke="#64748b" stroke-width="1.5"/>
            <path d="M31 50 Q48 45 65 50" stroke="#64748b" stroke-width="1.5"/>
            <text x="48" y="78" text-anchor="middle" fill="#cbd5e1" font-family="system-ui, sans-serif" font-size="11.5" font-weight="800" letter-spacing="1.6">2814</text>
          </svg>`
  }
};
