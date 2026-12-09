import type {
  AdaptedChapter,
  AgeGroup,
  PublicDomainSource,
} from "@/types/book";

export const GALILEO_VARIANT_GROUP = "sidereus-nuncius-cap-1";

export const GALILEO_PUBLIC_DOMAIN_SOURCE: PublicDomainSource = {
  originalTitle: "Sidereus Nuncius",
  author: "Galileo Galilei",
  year: 1610,
  license: "Dominio público",
  sourceNote:
    "Basado en el tratado astronómico Sidereus Nuncius (El mensajero sideral), publicado por Galileo Galilei en Venecia en marzo de 1610.",
};

export const GALILEO_SIDEREUS_EXCERPT = `Sidereus Nuncius (El mensajero sideral) — Observaciones de la Luna, la Vía Láctea y los astros de Júpiter
Galileo Galilei — Venecia (marzo de 1610, Dominio Público)

Hace alrededor de diez meses llegó a mis oídos el rumor de que un artesano flamenco había construido un catalejo mediante el cual los objetos lejanos se veían tan nítidos como si estuvieran cerca. Aplicando principios de óptica, combiné una lente convexa y otra cóncava en un tubo de plomo y, tras tallar y pulir mis propios cristales, logré fabricar un instrumento tan excelente que mostraba los objetos casi mil veces mayores en superficie y más de treinta veces más próximos. Dejando las observaciones terrestres, volví entonces mi mirada hacia el cielo.

La primera maravilla que contemplé fue la Luna. Contra la opinión sostenida durante siglos de que la superficie lunar es perfectamente lisa, pulida y esférica, descubrí que es áspera, desigual y llena de cavidades y prominencias, no muy distinta de la superficie terrestre con sus cordilleras y valles profundos. A lo largo de la frontera entre la luz y la sombra observé bordes dentados y puntos luminosos aislados dentro de la parte oscura: eran cumbres de montañas lunares iluminadas por el Sol mientras sus bases aún permanecían en la noche.

Al dirigir el telescopio hacia las estrellas fijas y la Vía Láctea, la sorpresa fue aún mayor. Allí donde el ojo desnudo solo distingue una franja blanquecina y nebulosa, el instrumento reveló una multitud innumerable de estrellas agrupadas en racimos tan densos que resulta casi increíble: en las Pléyades y en Orión aparecieron decenas de astros nuevos jamás vistos antes por ojo humano.

Pero el hallazgo más grande llegó el 7 de enero de 1610, al apuntar hacia el planeta Júpiter. Junto a su disco distinguí tres pequeñas estrellitas muy brillantes alineadas en una recta perfecta. Cuando volví a mirar la noche siguiente, habían cambiado de lugar respecto de Júpiter. Noche tras noche durante enero y febrero anoté y dibujé sus posiciones hasta comprobar que eran cuatro astros errantes que giraban alrededor de Júpiter, exactamente como la Luna gira alrededor de la Tierra. Ya no cabía duda: no todos los cuerpos celestes giran en torno a nuestro planeta.`;

export const DEMO_GALILEO_CHAPTERS: Record<AgeGroup, AdaptedChapter> = {
  "5-7": {
    id: "demo-galileo-5-7",
    bookTitle: "Sidereus Nuncius (El mensajero sideral)",
    author: "Galileo Galilei (1610 · Dominio público)",
    chapterTitle: "Cap. 1: La noche en que el cielo reveló sus secretos",
    ageGroup: "5-7",
    narrativeStyle: "cuento",
    artStyle: "acuarela",
    summary:
      "Asomate a un balcón de Venecia junto a Galileo Galilei, mirá por su telescopio casero y descubrí montañas en la Luna, ríos de estrellas escondidas y cuatro lunas bailando alrededor de Júpiter.",
    readingMinutes: 4,
    coverAccent: "emerald",
    sourceExcerpt: GALILEO_SIDEREUS_EXCERPT,
    publicDomainSource: GALILEO_PUBLIC_DOMAIN_SOURCE,
    isDemo: true,
    demoVariantGroup: GALILEO_VARIANT_GROUP,
    createdAt: "2026-12-08T12:00:00.000Z",
    pages: [
      {
        pageNumber: 1,
        heading: "Un tubo con lentes para espiar el cielo",
        scientificConcept: "El telescopio",
        illustrationUrl: "/illustrations/galileo-sidereus/page-1.svg",
        illustrationCaption:
          "Desde su balcón en Italia, Galileo apuntó su telescopio hacia las estrellas por primera vez.",
        illustrationPrompt:
          "Galileo Galilei on a starry Venetian stone balcony peering upward through his slender brass and wood telescope toward crescent Moon and bright stars, warm storybook watercolor, no text",
        paragraphs: [
          "Hace más de cuatrocientos años vivía en Italia un científico muy curioso llamado Galileo Galilei. Un día escuchó hablar de un tubo con dos vidrios especiales que hacía parecer muy cerquita los barcos lejanos.",
          "Galileo pulió sus propias lentes con muchísimo cuidado, armó un telescopio mucho más potente y tuvo una idea genial: en vez de mirar barcos en el mar, ¡lo apuntó hacia el cielo de la noche!",
        ],
        didYouKnow:
          "Galileo aprendió a pulir los cristales de sus telescopios con sus propias manos hasta lograr ver objetos treinta veces más cerca.",
      },
      {
        pageNumber: 2,
        heading: "¡La Luna no es una bolita lisa!",
        scientificConcept: "Montañas y cráteres lunares",
        illustrationUrl: "/illustrations/galileo-sidereus/page-2.svg",
        illustrationCaption:
          "A través de la lente aparecieron montañas altas, valles profundos y cráteres con sombras largas.",
        illustrationPrompt:
          "Dramatic close-up of the crescent Moon through a brass telescope eyepiece showing rocky craters, mountains, jagged shadow line, and bright sunlit peaks in darkness, storybook watercolor, no text",
        paragraphs: [
          "En aquella época todos creían que la Luna era una esfera perfecta y lisita como una bola de cristal brillante. Pero apenas Galileo miró por su tubo, ¡se llevó una sorpresa gigante!",
          "La Luna estaba llena de montañas, valles y grandes pozos redondos llamados cráteres. En la parte oscura hasta vio puntitos brillantes: eran las puntas de montañas altísimas tocadas por la luz del Sol.",
        ],
        didYouKnow:
          "Galileo calculó la altura de las montañas de la Luna midiendo cuán largas eran las sombras que proyectaban sobre el suelo lunar.",
      },
      {
        pageNumber: 3,
        heading: "El río de leche que era un bosque de estrellas",
        scientificConcept: "La Vía Láctea",
        illustrationUrl: "/illustrations/galileo-sidereus/page-3.svg",
        illustrationCaption:
          "Lo que a simple vista parecía una nube blanca se transformó en miles de estrellas chispeantes.",
        illustrationPrompt:
          "Deep starry night sky with glowing misty Milky Way band and a circular brass telescope lens revealing hundreds of sparkling golden and blue individual stars, storybook watercolor, no text",
        paragraphs: [
          "Después Galileo apuntó hacia la Vía Láctea, esa franja blanquita que cruza el cielo nocturno como un camino de leche derramada. Nadie sabía bien si era una nube o humo del cielo.",
          "Cuando miró por el telescopio, el misterio se resolvió en un segundo: ¡no era una nube! Eran miles y miles de estrellas chiquititas, tan juntas y tan lejanas que sin lentes se mezclaban en un solo brillo suave.",
        ],
        didYouKnow:
          "Con su telescopio, Galileo descubrió diez veces más estrellas en una sola noche de las que se pueden ver a simple vista en todo el cielo.",
      },
      {
        pageNumber: 4,
        heading: "Las cuatro lunas bailarinas de Júpiter",
        scientificConcept: "Satélites naturales",
        illustrationUrl: "/illustrations/galileo-sidereus/page-4.svg",
        illustrationCaption:
          "Noche tras noche, cuatro puntitos brillantes cambiaban de lugar girando alrededor del gigante Júpiter.",
        illustrationPrompt:
          "Four consecutive night observation panels showing warm banded Jupiter flanked by four tiny glowing Galilean moons shifting positions around the planet, storybook watercolor, no text",
        paragraphs: [
          "Una fría noche de enero de 1610, Galileo miró al planeta Júpiter y vio algo rarísimo: pegaditas a sus costados brillaban tres estrellitas en fila perfecta. ¡Y a la noche siguiente se habían movido de lugar!",
          "Siguió mirando todas las noches y contó cuatro compañeras viajeras dando vueltas alrededor de Júpiter en su propia órbita. Eran cuatro lunas nuevas —¡y demostraban que no todo en el universo gira alrededor de la Tierra!",
        ],
        didYouKnow:
          "Hoy esas cuatro lunas gigantes se llaman Ío, Europa, Ganímedes y Calisto, y se las conoce en todo el mundo como las lunas galileanas.",
      },
      {
        pageNumber: 5,
        heading: "Un cuaderno para compartir el universo",
        scientificConcept: "Compartir la ciencia",
        illustrationUrl: "/illustrations/galileo-sidereus/page-5.svg",
        illustrationCaption:
          "Galileo dibujó cada cráter y cada luna en su libro para que cualquier persona curiosa pudiera comprobarlo.",
        illustrationPrompt:
          "Open warm parchment astronomer notebook on a wooden desk with hand-inked Moon crater drawings and Jupiter moon diagrams beside brass telescope and feather quill under starry window, watercolor, no text",
        paragraphs: [
          "Galileo estaba tan emocionado que dibujó con tinta cada sombra de la Luna y cada baile de las lunas de Júpiter en un librito llamado Sidereus Nuncius, que significa «El mensajero sideral».",
          "Así invitó a personas de todo el mundo a mirar por un telescopio y comprobar el cielo con sus propios ojos. Desde aquella noche en Venecia, la astronomía nunca volvió a ser igual.",
        ],
        didYouKnow:
          "El libro de Galileo se agotó en pocos días y en pocos meses gente en toda Europa e incluso en China ya estaba construyendo telescopios para ver las lunas de Júpiter.",
      },
    ],
    glossary: [
      {
        term: "telescopio",
        emoji: "🔭",
        simpleDefinition:
          "Un instrumento con lentes o espejos que recoge luz y nos permite ver de cerca cosas muy lejanas del cielo.",
        example:
          "Con su telescopio, Galileo vio montañas en la Luna y lunas girando alrededor de Júpiter.",
      },
      {
        term: "cráteres",
        emoji: "🌕",
        simpleDefinition:
          "Grandes pozos redondos con bordes elevados que quedaron marcados en la Luna por el choque de rocas del espacio.",
        example:
          "Las sombras oscuras dentro de los cráteres le mostraron a Galileo que la Luna es rugosa.",
      },
      {
        term: "Vía Láctea",
        emoji: "🌌",
        simpleDefinition:
          "La enorme galaxia llena de miles de millones de estrellas donde vivimos nosotros y nuestro Sol.",
        example:
          "Desde un lugar bien oscuro, la Vía Láctea se ve como una cinta brillante cruzando la noche.",
      },
      {
        term: "órbita",
        emoji: "🪐",
        simpleDefinition:
          "El camino curvo que sigue una luna alrededor de un planeta, o un planeta alrededor del Sol.",
        example:
          "Cada una de las cuatro lunas de Júpiter recorre su propia órbita alrededor del planeta gigante.",
      },
      {
        term: "astronomía",
        emoji: "✨",
        simpleDefinition:
          "La ciencia que estudia las estrellas, los planetas, las lunas y todo lo que existe en el espacio.",
        example:
          "El libro de Galileo abrió una etapa totalmente nueva en la historia de la astronomía.",
      },
    ],
    questions: [
      {
        id: "q-g57-1",
        question:
          "¿Qué descubrió Galileo cuando miró la Luna por su telescopio?",
        options: [
          "Que estaba hecha de queso gigante",
          "Que tenía montañas, valles y cráteres con sombras, y no era lisa",
          "Que estaba cubierta de océanos azules con barcos",
        ],
        correctIndex: 1,
        explanation:
          "¡Exacto! Las sombras largas y los puntitos brillantes en la zona oscura demostraron que la Luna tiene relieves y montañas.",
      },
      {
        id: "q-g57-2",
        question:
          "¿Qué encontró Galileo escondido dentro de la franja blanca de la Vía Láctea?",
        options: [
          "Nubes de algodón",
          "Miles y miles de estrellas diminutas que no se veían a simple vista",
          "Un arcoíris dormido",
        ],
        correctIndex: 1,
        explanation:
          "¡Genial! Lo que parecía una nube suave era en realidad un mar gigantesco de estrellas lejanas.",
      },
      {
        id: "q-g57-3",
        question:
          "¿Por qué fueron tan importantes las cuatro lunas que Galileo descubrió junto a Júpiter?",
        options: [
          "Porque probaban que no todo en el cielo gira alrededor de la Tierra",
          "Porque iluminaban las calles de Venecia de noche",
          "Porque eran más grandes que el Sol",
        ],
        correctIndex: 0,
        explanation:
          "¡Excelente! Ver cuatro mundos girando alrededor de otro planeta cambió para siempre nuestra idea del universo.",
      },
    ],
    familyDiscussion:
      "Si pudieras salir esta noche con un telescopio y mirar de cerca cualquier lugar del cielo —la Luna, Júpiter, Saturno o una estrella lejana—, ¿adónde apuntarías primero y qué esperarías encontrar?",
  },

  "8-10": {
    id: "demo-galileo-8-10",
    bookTitle: "Sidereus Nuncius (El mensajero sideral)",
    author: "Galileo Galilei (1610 · Dominio público)",
    chapterTitle: "Cap. 1: El telescopio que cambió el universo",
    ageGroup: "8-10",
    narrativeStyle: "aventura",
    artStyle: "cuaderno",
    summary:
      "Reviví el invierno de 1610 en Venecia y Padua: cómo Galileo perfeccionó el telescopio, dibujó los cráteres de la Luna, descifró la Vía Láctea y descubrió las cuatro lunas de Júpiter.",
    readingMinutes: 6,
    coverAccent: "emerald",
    sourceExcerpt: GALILEO_SIDEREUS_EXCERPT,
    publicDomainSource: GALILEO_PUBLIC_DOMAIN_SOURCE,
    isDemo: true,
    demoVariantGroup: GALILEO_VARIANT_GROUP,
    createdAt: "2026-12-08T12:00:00.000Z",
    pages: [
      {
        pageNumber: 1,
        heading: "1609: perfeccionar un catalejo y mirar hacia arriba",
        scientificConcept: "Óptica y observación",
        illustrationUrl: "/illustrations/galileo-sidereus/page-1.svg",
        illustrationCaption:
          "Galileo mejoró el invento holandés combinando dos lentes pulidas a mano y lo apuntó hacia el cosmos.",
        illustrationPrompt:
          "Galileo Galilei on a starry Venetian stone balcony peering upward through his slender brass and wood telescope toward crescent Moon and bright stars, naturalist journal watercolor, no text",
        paragraphs: [
          "En 1609 llegó a oídos de Galileo Galilei, profesor en Padua cerca de Venecia, una noticia fascinante: en Holanda alguien había unido dos lentes dentro de un tubo para acercar objetos lejanos. Aunque Galileo no había visto ese aparato, usó sus conocimientos de óptica para diseñar uno propio.",
          "Tallando y puliendo cristales cada vez mejores —una lente convexa adelante y una cóncava atrás— construyó un telescopio capaz de acercar los objetos más de veinte veces. Otros lo usaban para espiar barcos enemigos en el horizonte; Galileo decidió apuntarlo hacia el cielo nocturno.",
        ],
        didYouKnow:
          "Cuando Galileo mostró su telescopio desde lo alto del campanario de San Marcos en Venecia, los senadores quedaron asombrados al ver barcos que todavía estaban a dos horas de navegación.",
      },
      {
        pageNumber: 2,
        heading: "Montañas, cráteres y sombras en la Luna",
        scientificConcept: "Topografía lunar",
        illustrationUrl: "/illustrations/galileo-sidereus/page-2.svg",
        illustrationCaption:
          "La línea dentada entre la luz y la sombra probó que la Luna es un mundo rocoso igual que la Tierra.",
        illustrationPrompt:
          "Dramatic close-up of the crescent Moon through a brass telescope eyepiece showing rocky craters, mountains, jagged shadow line, and bright sunlit peaks in darkness, field journal watercolor, no text",
        paragraphs: [
          "Durante dos mil años se había enseñado que los astros del cielo eran esferas celestes perfectas, lisas y sin una sola grieta. Pero en sus primeras noches de observación, Galileo vio que la Luna era áspera, montañosa y repleta de profundos cráteres.",
          "La prueba más espectacular aparecía en el terminador, la frontera entre el día y la noche lunar: en lugar de ser una curva lisa, formaba una línea dentada e irregular. Más allá, en plena oscuridad, brillaban pequeños islotes de luz —cumbres de montañas lunares que recibían los primeros rayos del Sol.",
        ],
        didYouKnow:
          "Galileo usó geometría para estimar que algunas montañas de la Luna superaban los 6 kilómetros de altura, ¡más altas que cualquier montaña europea!",
      },
      {
        pageNumber: 3,
        heading: "La Vía Láctea se transforma en un océano de estrellas",
        scientificConcept: "Cúmulos estelares y galaxia",
        illustrationUrl: "/illustrations/galileo-sidereus/page-3.svg",
        illustrationCaption:
          "A través de las lentes, la banda nebulosa de la Vía Láctea estalló en incontables estrellas individuales.",
        illustrationPrompt:
          "Deep starry night sky with glowing misty Milky Way band and a circular brass telescope lens revealing hundreds of sparkling golden and blue individual stars, field journal watercolor, no text",
        paragraphs: [
          "Luego apuntó su tubo hacia las constelaciones conocidas y la misteriosa banda blanca de la Vía Láctea. Durante siglos los filósofos habían discutido si aquella franja era vapor iluminado, reflejo solar o una nube celeste.",
          "Galileo zanjó el debate de una sola mirada: la Vía Láctea no era ninguna nube, sino una multitud innumerable de estrellas tan juntas y lejanas que el ojo humano las fundía en una niebla luminosa. En las Pléyades, donde se ven seis o siete estrellas, Galileo dibujó más de treinta y seis.",
        ],
        didYouKnow:
          "Hoy sabemos que nuestra Vía Láctea no tiene solo miles de estrellas, sino más de cien mil millones de soles agrupados en una enorme espiral.",
      },
      {
        pageNumber: 4,
        heading: "Enero de 1610: cuatro mundos alrededor de Júpiter",
        scientificConcept: "Lunas galileanas y órbitas",
        illustrationUrl: "/illustrations/galileo-sidereus/page-4.svg",
        illustrationCaption:
          "Cuatro noches seguidas bastaron para revelar que cuatro satélites giraban alrededor de Júpiter.",
        illustrationPrompt:
          "Four consecutive night observation panels showing warm banded Jupiter flanked by four tiny glowing Galilean moons shifting positions around the planet, field journal watercolor, no text",
        paragraphs: [
          "La noche del 7 de enero de 1610 trajo el hallazgo más revolucionario. Al enfocar a Júpiter, Galileo distinguió tres puntitos muy brillantes alineados en una recta perfecta junto al planeta. Al principio pensó que eran estrellas fijas del fondo.",
          "Pero a la noche siguiente sus posiciones habían cambiado, y pocos días después descubrió un cuarto compañero. Anotando su danza noche tras noche durante semanas, comprobó que eran cuatro satélites en órbita alrededor de Júpiter. Era una prueba directa: ¡la Tierra no era el único centro de giro del universo!",
        ],
        didYouKnow:
          "Galileo bautizó a estas cuatro lunas «astros mediceos» en honor a la familia Médici, pero la historia prefirió llamarlas lunas galileanas: Ío, Europa, Ganímedes y Calisto.",
      },
      {
        pageNumber: 5,
        heading: "Sidereus Nuncius: dibujar la evidencia para el mundo",
        scientificConcept: "Método científico moderno",
        illustrationUrl: "/illustrations/galileo-sidereus/page-5.svg",
        illustrationCaption:
          "En marzo de 1610, Galileo publicó sus grabados y diarios nocturnos para que toda Europa pudiera verificarlos.",
        illustrationPrompt:
          "Open warm parchment astronomer notebook on a wooden desk with hand-inked Moon crater drawings and Jupiter moon diagrams beside brass telescope and feather quill under starry window, field journal watercolor, no text",
        paragraphs: [
          "Consciente de que acababa de abrir una ventana nueva al cosmos, Galileo corrió a imprimir sus notas y dibujos en Venecia en marzo de 1610 bajo el título Sidereus Nuncius («El mensajero sideral»). Cada página mostraba fechas exactas, horas y diagramas de lo que había visto.",
          "Ese gesto fue tan importante como el telescopio mismo: en ciencia no basta con afirmar algo, hay que registrar pruebas claras para que otros puedan mirar también y comprobarlo. Con un tubo de madera, dos lentes y un cuaderno, Galileo inauguró la astronomía moderna.",
        ],
        didYouKnow:
          "Con unos simples binoculares apoyados sobre algo firme, hoy vos mismo podés repetir la observación de 1610 y ver a Júpiter con sus cuatro lunas alineadas.",
      },
    ],
    glossary: [
      {
        term: "óptica",
        emoji: "🔍",
        simpleDefinition:
          "Rama de la física que estudia cómo viaja la luz y cómo las lentes y espejos la desvían para formar imágenes.",
        example:
          "Usando leyes de óptica, Galileo combinó una lente convexa y otra cóncava para fabricar su telescopio.",
      },
      {
        term: "cráteres",
        emoji: "🌕",
        simpleDefinition:
          "Depresiones circulares rodeadas de bordes elevados en la superficie de planetas y lunas, formadas por impactos de meteoritos.",
        example:
          "Galileo dibujó con tinta las sombras que el Sol proyectaba dentro de los cráteres lunares.",
      },
      {
        term: "terminador",
        emoji: "🌗",
        simpleDefinition:
          "Línea que separa el lado iluminado por el Sol del lado oscuro en un planeta o luna.",
        example:
          "El borde dentado del terminador reveló montañas y valles en la superficie lunar.",
      },
      {
        term: "Vía Láctea",
        emoji: "🌌",
        simpleDefinition:
          "Nuestra galaxia: una gigantesca ciudad de miles de millones de estrellas a la que pertenece el Sistema Solar.",
        example:
          "El telescopio mostró que la franja nebulosa de la Vía Láctea está hecha de incontables estrellas.",
      },
      {
        term: "satélites",
        emoji: "🪐",
        simpleDefinition:
          "Cuerpos celestes que giran en órbita alrededor de un planeta, como la Luna en torno a la Tierra.",
        example:
          "Galileo descubrió cuatro grandes satélites orbitando alrededor de Júpiter.",
      },
      {
        term: "órbita",
        emoji: "🔄",
        simpleDefinition:
          "Trayectoria cerrada y curva que recorre un astro alrededor de otro por efecto de la gravedad.",
        example:
          "Siguiendo sus posiciones noche tras noche, Galileo probó que los cuatro astros estaban en órbita en torno a Júpiter.",
      },
    ],
    questions: [
      {
        id: "q-g810-1",
        question:
          "¿Qué detalle del terminador (la frontera entre luz y sombra en la Luna) probó que la Luna tiene montañas?",
        options: [
          "Que la frontera era dentada e irregular y aparecían picos iluminados dentro del lado oscuro",
          "Que cambiaba de color verde a violeta cada hora",
          "Que formaba una línea perfectamente recta",
        ],
        correctIndex: 0,
        explanation:
          "¡Excelente observación! Una esfera lisa tendría una frontera perfectamente suave, sin bordes dentados ni cumbres iluminadas en la oscuridad.",
      },
      {
        id: "q-g810-2",
        question:
          "¿Cómo supo Galileo que los cuatro puntos brillantes junto a Júpiter eran satélites y no estrellas fijas del fondo?",
        options: [
          "Porque brillaban solo de día",
          "Porque observó noche tras noche que acompañaban a Júpiter y cambiaban de posición a un lado y al otro del planeta",
          "Porque desaparecieron para siempre la segunda noche",
        ],
        correctIndex: 1,
        explanation:
          "¡Exacto! La paciencia de registrar sus posiciones durante decenas de noches permitió reconstruir su movimiento orbital.",
      },
      {
        id: "q-g810-3",
        question:
          "¿Qué vieja creencia astronómica derrumbaron las observaciones de Sidereus Nuncius?",
        options: [
          "Que el Sol es una estrella",
          "Que los astros celestes eran esferas lisas perfectas y que todo en el universo giraba solo alrededor de la Tierra",
          "Que la Luna tiene fases",
        ],
        correctIndex: 1,
        explanation:
          "¡Correcto! Tanto los cráteres lunares como las lunas de Júpiter mostraron un universo dinámico y mucho más parecido a la Tierra de lo que se imaginaba.",
      },
    ],
    familyDiscussion:
      "Antes de 1610 nadie había mirado el cielo con un telescopio, y en apenas unas semanas Galileo encontró cuatro mundos nuevos. ¿Qué descubrimientos pensás que todavía nos esperan cuando inventemos instrumentos más potentes para mirar el espacio o el fondo del mar?",
  },

  "11-13": {
    id: "demo-galileo-11-13",
    bookTitle: "Sidereus Nuncius (El mensajero sideral)",
    author: "Galileo Galilei (1610 · Dominio público)",
    chapterTitle: "Cap. 1: La revolución silenciosa de 1610",
    ageGroup: "11-13",
    narrativeStyle: "curioso",
    artStyle: "cuaderno",
    summary:
      "Cómo un tratado de apenas sesenta páginas transformó nuestra visión del cosmos: óptica telescópica, relieve lunar, resolución estelar de la Vía Láctea y la prueba observacional de las lunas de Júpiter.",
    readingMinutes: 7,
    coverAccent: "emerald",
    sourceExcerpt: GALILEO_SIDEREUS_EXCERPT,
    publicDomainSource: GALILEO_PUBLIC_DOMAIN_SOURCE,
    isDemo: true,
    demoVariantGroup: GALILEO_VARIANT_GROUP,
    createdAt: "2026-12-08T12:00:00.000Z",
    pages: [
      {
        pageNumber: 1,
        heading: "Del taller de lentes al cielo de Padua",
        scientificConcept: "Instrumentación científica",
        illustrationUrl: "/illustrations/galileo-sidereus/page-1.svg",
        illustrationCaption:
          "Galileo transformó una curiosidad óptica holandesa en el primer gran instrumento de astronomía observacional.",
        illustrationPrompt:
          "Galileo Galilei on a starry Venetian stone balcony peering upward through his slender brass and wood telescope toward crescent Moon and bright stars, naturalist field journal watercolor, no text",
        paragraphs: [
          "En el verano de 1609, Galileo Galilei supo de un catalejo fabricado en los Países Bajos que aumentaba objetos unas tres veces. En lugar de conformarse con comprarlo, dedujo el principio de refracción con una lente objetivo convexa y un ocular cóncavo, y empezó a tallar sus propios vidrios en Padua.",
          "En pocos meses alcanzó aumentos cercanos a 20× y 30× —suficientes para revelar un cielo que ningún ser humano había visto jamás. Lo revolucionario no fue solo la ingeniería del instrumento, sino la decisión de apuntarlo sistemáticamente hacia los astros y medir lo que aparecía.",
        ],
        didYouKnow:
          "El diseño óptico que usó Galileo —lente objetivo convergente y ocular divergente— aún se llama telescopio galileano y es el mismo principio que usan los pequeños anteojos de ópera.",
      },
      {
        pageNumber: 2,
        heading: "Adiós a la perfección aristotélica: una Luna geológica",
        scientificConcept: "Geometría de sombras y relieve",
        illustrationUrl: "/illustrations/galileo-sidereus/page-2.svg",
        illustrationCaption:
          "Cumbres iluminadas dentro de la noche lunar permitieron medir montañas extraterrestres con pura geometría.",
        illustrationPrompt:
          "Dramatic close-up of the crescent Moon through a brass telescope eyepiece showing rocky craters, mountains, jagged shadow line, and bright sunlit peaks in darkness, field journal watercolor, no text",
        paragraphs: [
          "La cosmología heredada de Aristóteles separaba el universo en dos reinos: una Tierra cambiante e imperfecta, y unos cielos eternos hechos de esferas lisas e inmutables. Al observar la Luna en fase creciente, Galileo demolió esa frontera: su superficie era montañosa, rugosa y marcada por cráteres profundos.",
          "Su formación en dibujo y perspectiva fue decisiva para interpretar las sombras. Al notar puntos brillantes aislados más allá del terminador que crecían y se unían a la zona iluminada con el paso de las horas, aplicó trigonometría básica sobre su distancia al borde de luz y calculó la altura de las montañas lunares.",
        ],
        didYouKnow:
          "Las manchas oscuras y más planas que vio Galileo en la Luna fueron llamadas «maria» (mares), aunque hoy sabemos que son vastas llanuras de lava basáltica solidificada.",
      },
      {
        pageNumber: 3,
        heading: "Resolver la Vía Láctea: un universo más vasto",
        scientificConcept: "Resolución óptica y galaxias",
        illustrationUrl: "/illustrations/galileo-sidereus/page-3.svg",
        illustrationCaption:
          "El telescopio multiplicó las estrellas visibles y resolvió nebulosas en enjambres estelares.",
        illustrationPrompt:
          "Deep starry night sky with glowing misty Milky Way band and a circular brass telescope lens revealing hundreds of sparkling golden and blue individual stars, field journal watercolor, no text",
        paragraphs: [
          "Cuando Galileo enfocó regiones como el cinturón de Orión, las Pléyades y la Vía Láctea, descubrió que la aparente niebla blanquecina del cielo nocturno se resolvía en enjambres incontables de estrellas individuales demasiado tenues para el ojo humano.",
          "Además notó una pista clave sobre las distancias cósmicas: mientras los planetas crecían hasta verse como discos redondos bien definidos al aumentar la ampliación, las estrellas seguían viéndose como puntos luminosos diminutos. Eso sugería que las estrellas se hallaban inmensamente más lejos de lo que nadie había imaginado.",
        ],
        didYouKnow:
          "Hoy los telescopios espaciales como James Webb siguen el mismo impulso de 1610: aumentar la captación de luz y la resolución para descubrir mundos antes invisibles.",
      },
      {
        pageNumber: 4,
        heading: "Cuatro satélites alrededor de Júpiter: golpe al geocentrismo",
        scientificConcept: "Evidencia contra el geocentrismo",
        illustrationUrl: "/illustrations/galileo-sidereus/page-4.svg",
        illustrationCaption:
          "Sesenta y cinco observaciones metódicas demostraron un sistema planetario en miniatura orbitando Júpiter.",
        illustrationPrompt:
          "Four consecutive night observation panels showing warm banded Jupiter flanked by four tiny glowing Galilean moons shifting positions around the planet, field journal watercolor, no text",
        paragraphs: [
          "A partir del 7 de enero de 1610, Galileo detectó junto a Júpiter pequeños astros luminosos alineados sobre un mismo plano. Al registrar con disciplina sus posiciones relativas durante casi dos meses, descartó que fueran estrellas de fondo: los cuatro cuerpos acompañaban a Júpiter en su desplazamiento y pasaban periódicamente por delante y por detrás del planeta.",
          "Aquella serie de dibujos ofreció un golpe decisivo al modelo geocéntrico tradicional. Quienes rechazaban el modelo heliocéntrico de Copérnico argumentaban que era imposible que la Luna orbitara la Tierra mientras esta se movía; Júpiter demostraba en vivo que un planeta en movimiento podía llevar consigo nada menos que cuatro satélites propios.",
        ],
        didYouKnow:
          "Décadas después, en 1676, el astrónomo Ole Rømer usó los eclipses de Ío —la luna más interna de las cuatro que vio Galileo— para medir por primera vez que la velocidad de la luz es finita.",
      },
      {
        pageNumber: 5,
        heading: "El mensaje del Mensajero Sideral",
        scientificConcept: "Reproducibilidad científica",
        illustrationUrl: "/illustrations/galileo-sidereus/page-5.svg",
        illustrationCaption:
          "Publicar datos, fechas y dibujos abrió la ciencia al escrutinio público y a la verificación independiente.",
        illustrationPrompt:
          "Open warm parchment astronomer notebook on a wooden desk with hand-inked Moon crater drawings and Jupiter moon diagrams beside brass telescope and feather quill under starry window, field journal watercolor, no text",
        paragraphs: [
          "En marzo de 1610 salió de imprenta en Venecia Sidereus Nuncius, escrito en latín para que los estudiosos de toda Europa pudieran leerlo de inmediato. Su poder no descansaba en la retórica, sino en la reproducibilidad: Galileo compartió datos cronológicos precisos e invitó a otros astrónomos —como Johannes Kepler— a verificar sus hallazgos mirando el cielo por sí mismos.",
          "Hubo escépticos que al principio se negaron a mirar por el tubo creyendo que las lentes creaban ilusiones. Sin embargo, cuando otros observadores con instrumentos propios confirmaron los cráteres lunares y las órbitas jovianas, la ciencia dio un salto irreversible: la evidencia observable pasó a mandar por encima del dogma.",
        ],
        didYouKnow:
          "Johannes Kepler respondió con entusiasmo a las semanas de recibir el libro y acuñó la palabra «satélite» (del latín satelles, escolta o acompañante) precisamente para describir las lunas que descubrió Galileo.",
      },
    ],
    glossary: [
      {
        term: "refracción",
        emoji: "🔍",
        simpleDefinition:
          "Cambio de dirección que experimenta la luz al pasar de un medio a otro, como del aire al vidrio de una lente.",
        example:
          "Las lentes curvas aprovechan la refracción para concentrar luz y ampliar imágenes lejanas.",
      },
      {
        term: "terminador",
        emoji: "🌗",
        simpleDefinition:
          "Línea divisoria entre el hemisferio iluminado y el hemisferio en sombra de un cuerpo celeste.",
        example:
          "Las sombras rasantes junto al terminador permitieron a Galileo detectar y medir montañas en la Luna.",
      },
      {
        term: "Vía Láctea",
        emoji: "🌌",
        simpleDefinition:
          "Galaxia espiral barrada compuesta por cientos de miles de millones de estrellas donde se encuentra el Sistema Solar.",
        example:
          "Al observar la Vía Láctea con su telescopio, Galileo descubrió que su brillo difuso provenía de multitudes de estrellas.",
      },
      {
        term: "geocéntrico",
        emoji: "🌍",
        simpleDefinition:
          "Modelo astronómico antiguo que situaba a la Tierra fija en el centro del universo con todos los astros girando a su alrededor.",
        example:
          "Las lunas de Júpiter desafiaron el modelo geocéntrico al mostrar un segundo centro de rotación en el cielo.",
      },
      {
        term: "heliocéntrico",
        emoji: "☀️",
        simpleDefinition:
          "Modelo astronómico propuesto por Copérnico en el que la Tierra y los demás planetas orbitan alrededor del Sol.",
        example:
          "Los hallazgos de Sidereus Nuncius dieron un fuerte impulso observacional al sistema heliocéntrico.",
      },
      {
        term: "reproducibilidad",
        emoji: "📓",
        simpleDefinition:
          "Capacidad de que otros científicos repitan una observación o experimento independiente y confirmen los mismos resultados.",
        example:
          "Al publicar fechas, horas y dibujos exactos, Galileo apostó por la reproducibilidad de sus observaciones.",
      },
    ],
    questions: [
      {
        id: "q-g1113-1",
        question:
          "¿Cómo logró Galileo estimar la altura de las montañas de la Luna sin salir de la Tierra?",
        options: [
          "Midiendo la distancia entre los picos iluminados dentro de la zona oscura y el terminador, aplicando geometría",
          "Calculando cuánto tardaba en cruzar un cometa",
          "Comparando el color de la Luna con el de Júpiter",
        ],
        correctIndex: 0,
        explanation:
          "¡Puro ingenio matemático! Combinando dibujo preciso con trigonometría, demostró que el relieve lunar era comparable o superior al terrestre.",
      },
      {
        id: "q-g1113-2",
        question:
          "¿Qué diferencia clave notó Galileo al ampliar planetas frente a estrellas con su telescopio?",
        options: [
          "Los planetas se veían como discos bien definidos, mientras las estrellas seguían pareciendo puntos por estar muchísimo más lejos",
          "Las estrellas desaparecían al mirar por lentes de vidrio",
          "Los planetas giraban en cuadrados perfectos",
        ],
        correctIndex: 0,
        explanation:
          "¡Exacto! Esa observación ofreció un indicio crucial sobre la inmensa escala de las distancias estelares.",
      },
      {
        id: "q-g1113-3",
        question:
          "¿Por qué el descubrimiento de las cuatro lunas de Júpiter fortaleció el modelo heliocéntrico de Copérnico?",
        options: [
          "Porque demostró que Júpiter está más cerca que la Luna",
          "Porque probó observacionalmente que existen múltiples centros de órbita y que un planeta en movimiento puede arrastrar sus propios satélites",
          "Porque mostró que Júpiter no refleja luz del Sol",
        ],
        correctIndex: 1,
        explanation:
          "¡Impecable análisis histórico! Desmontó una de las objeciones más repetidas contra el movimiento de la Tierra alrededor del Sol.",
      },
    ],
    familyDiscussion:
      "En 1610 algunos eruditos se negaban incluso a mirar por el telescopio porque contradecía lo que siempre habían dado por cierto. ¿Por qué creés que cuesta tanto cambiar de opinión frente a nuevas pruebas, y cómo podemos entrenar la costumbre de comprobar las cosas con curiosidad?",
  },
};
