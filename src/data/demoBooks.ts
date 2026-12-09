import type {
  AdaptedChapter,
  AgeGroup,
  PublicDomainSource,
} from "@/types/book";
import {
  DEMO_FARADAY_CHAPTERS,
  FARADAY_CANDLE_EXCERPT,
  FARADAY_PUBLIC_DOMAIN_SOURCE,
  FARADAY_VARIANT_GROUP,
} from "./faradayCandle";
import {
  DEMO_GALILEO_CHAPTERS,
  GALILEO_PUBLIC_DOMAIN_SOURCE,
  GALILEO_SIDEREUS_EXCERPT,
  GALILEO_VARIANT_GROUP,
} from "./galileoSidereus";

export {
  DEMO_FARADAY_CHAPTERS,
  FARADAY_CANDLE_EXCERPT,
  FARADAY_PUBLIC_DOMAIN_SOURCE,
  FARADAY_VARIANT_GROUP,
  DEMO_GALILEO_CHAPTERS,
  GALILEO_PUBLIC_DOMAIN_SOURCE,
  GALILEO_SIDEREUS_EXCERPT,
  GALILEO_VARIANT_GROUP,
};

export const DEMO_VARIANT_GROUP = "el-viaje-del-beagle-cap-1";

export const DARWIN_PUBLIC_DOMAIN_SOURCE: PublicDomainSource = {
  originalTitle: "Journal of Researches (The Voyage of the Beagle, Chapter I)",
  author: "Charles Darwin",
  year: 1839,
  license: "Dominio público",
  sourceNote:
    "Basado en el Capítulo I de Journal of Researches (El viaje del Beagle), publicado por Charles Darwin en Londres en 1839.",
};

export const DARWIN_BEAGLE_EXCERPT = `Capítulo I — Santiago (Islas de Cabo Verde), Peñas de San Pablo y Bahía
Charles Darwin — El viaje del Beagle (1839, Dominio Público)

Después de haber tenido que retroceder dos veces a causa de fuertes temporales del Sudoeste, el Beagle, bergantín de diez cañones al mando del capitán Fitz Roy, zarpó de Devonport el 27 de diciembre de 1831. El objeto de la expedición era completar los trabajos de hidrografía de Patagonia, Tierra del Fuego, Chile, Perú y varias islas del Pacífico, y efectuar una serie de medidas cronométricas alrededor del mundo. El 16 de enero de 1832 anclamos en Porto Praya, en Santiago, isla principal del archipiélago de Cabo Verde.

Generalmente la atmósfera allí es brumosa debido a un polvo impalpable en suspensión. La mañana antes de anclar recogí un paquetito de ese polvo fino de color pardo sobre el barco. Al examinarlo al microscopio, el profesor Ehrenberg descubrió que estaba compuesto en gran parte por infusorios con caparazones silíceos y restos microscópicos de plantas: ¡sesenta y siete formas orgánicas distintas viajando en el viento a cientos de millas de la costa de África!

La geología de la isla resultó fascinante. Frente a la costa se veía una faja blanca perfectamente horizontal a unos catorce metros sobre el nivel del mar, llena de conchas marinas encastradas. Esa capa de conchas descansaba sobre viejas rocas volcánicas y había sido cubierta luego por una corriente de lava de basalto que penetró en el mar cuando las conchas yacían en su fondo, transformando la caliza con su calor.

En los charcos dejados por la marea observé a un pulpo (Octopus) capaz de cambiar de color como un camaleón, con ondas de tonos gris, amarillo vivo, púrpura y castaño recorriendo su piel. Cuando intentaba observarlo de cerca, se deslizaba sigilosamente, lanzaba tinta oscura para esconderse y más de una vez me saludó con un certero chorro de agua desde su escondite. Incluso noté que uno brillaba suavemente en la oscuridad en mi camarote.

Al cruzar el Atlántico llegamos a las Peñas de San Pablo, un diminuto grupo de rocas en medio del océano sin una sola planta ni liquen. Allí descubrí algo inesperado: los primeros habitantes de una isla oceánica recién nacida no son palmeras ni grandes árboles, sino aves marinas, cangrejos ágiles que les roban peces de los nidos y pequeños insectos y arañas que llegan viajando en las plumas de las aves.

Más adelante, en Bahía (Brasil), quedé maravillado por la selva tropical y estudié un pez globo llamado Diodon que puede inflarse con agua y aire hasta volverse una esfera espinosa y flotar panza arriba, moviéndose igual con sus aletas pectorales. Días después navegamos por largas franjas de mar rojizo y dorado: al mirar una gota bajo la lente, descubrí millones de diminutas algas (Trichodesmium, que los marinos llaman "serrín de mar") y organismos microscópicos que colorean inmensas zonas del océano.`;

export const DEMO_BEAGLE_CHAPTERS: Record<AgeGroup, AdaptedChapter> = {
  "5-7": {
    id: "demo-beagle-5-7",
    bookTitle: "El viaje del Beagle",
    author: "Charles Darwin (1839 · Dominio público)",
    chapterTitle: "Cap. 1: ¡Zarpamos! Pulpos mágicos y mares de colores",
    ageGroup: "5-7",
    narrativeStyle: "cuento",
    artStyle: "acuarela",
    summary:
      "Subite al barco Beagle con un joven científico muy curioso para descubrir polvo viajero, un pulpo que cambia de color, cangrejos traviesos y un pez que se infla como pelota.",
    readingMinutes: 4,
    coverAccent: "sky",
    sourceExcerpt: DARWIN_BEAGLE_EXCERPT,
    publicDomainSource: DARWIN_PUBLIC_DOMAIN_SOURCE,
    isDemo: true,
    demoVariantGroup: DEMO_VARIANT_GROUP,
    createdAt: "2026-12-07T12:00:00.000Z",
    pages: [
      {
        pageNumber: 1,
        heading: "Un barco pequeño para una aventura gigante",
        scientificConcept: "Expedición científica",
        illustrationUrl: "/illustrations/beagle/page-1.svg",
        illustrationCaption:
          "El Beagle desplegó sus velas para recorrer los océanos del mundo mirando la naturaleza de cerca.",
        illustrationPrompt:
          "A charming wooden sailing ship brigantine with cream sails crossing sunny turquoise ocean toward volcanic Cape Verde cliffs at sunrise, watercolor children's picture book, no text",
        paragraphs: [
          "Hace casi doscientos años, un barco de madera llamado Beagle zarpó rumbo a dar la vuelta al mundo. A bordo viajaba Charles Darwin, un joven que llevaba lupas, cuadernos y muchísimas ganas de descubrir secretos de la naturaleza.",
          "Después de cruzar olas gigantes, llegaron a una isla soleada llamada Santiago, en Cabo Verde. Desde el mar parecía una tierra de rocas oscuras y volcanes dormidos… ¡pero escondía sorpresas increíbles!",
        ],
        didYouKnow:
          "El viaje del Beagle duró casi cinco años enteros y dio la vuelta completa al planeta Tierra.",
      },
      {
        pageNumber: 2,
        heading: "Polvo volador y caracoles en lo alto de la roca",
        scientificConcept: "Geología y microvida",
        illustrationUrl: "/illustrations/beagle/page-2.svg",
        illustrationCaption:
          "En el viento viajaban seres diminutos y en la pared de roca había caracoles marinos altísimos.",
        illustrationPrompt:
          "Coastal volcanic cliff with a bright white horizontal stripe full of seashells high above ocean waves, golden wind carrying tiny sparkling microscopic particles, watercolor children's book, no text",
        paragraphs: [
          "Una mañana cayó sobre el barco un polvito marrón muy finito traído por el viento desde África. Cuando lo miraron con un microscopio, ¡descubrieron que estaba lleno de seres diminutos invisibles a simple vista!",
          "Y en los acantilados de la costa, Darwin vio una franja blanca llena de conchas marinas muy arriba del agua. ¿Cómo habían subido hasta ahí? ¡Antiguos volcanes y movimientos de la Tierra habían levantado el fondo del mar!",
        ],
        didYouKnow:
          "El viento puede levantar polvito del desierto y hacerlo volar más de mil kilómetros sobre el océano.",
      },
      {
        pageNumber: 3,
        heading: "El pulpo camaleón y su chorro travieso",
        scientificConcept: "Camuflaje marino",
        illustrationUrl: "/illustrations/beagle/page-3.svg",
        illustrationCaption:
          "Un pulpo muy pícaro cambiaba de color y mojaba a Darwin cuando se asomaba a mirarlo.",
        illustrationPrompt:
          "Tidepool in coastal rocks with a playful expressive octopus shifting colors from yellow to purple and squirting a water jet up at a surprised young naturalist, watercolor storybook, no text",
        paragraphs: [
          "En los charquitos que deja el mar entre las rocas, Darwin conoció a un pulpo súper inteligente. Para esconderse, el pulpo usaba su camuflaje: ¡cambiaba de color en un segundo, pasando de gris a amarillo brillante y violeta!",
          "Cada vez que Darwin acercaba la cara para espiar su escondite, ¡splash!, el pulpo le lanzaba un chorrito de agua con una puntería perfecta y escapaba dejando una nube de tinta oscura.",
        ],
        didYouKnow:
          "Darwin llevó uno de esos pulpos un ratito a su camarote y descubrió que brillaba suavemente en la oscuridad.",
      },
      {
        pageNumber: 4,
        heading: "¿Quién llega primero a una isla recién nacida?",
        scientificConcept: "Colonización de islas",
        illustrationUrl: "/illustrations/beagle/page-4.svg",
        illustrationCaption:
          "En las pequeñas Peñas de San Pablo vivían aves marinas, cangrejos veloces, arañas e insectos.",
        illustrationPrompt:
          "Tiny white rocky island in the middle of deep blue Atlantic ocean with friendly seabirds nesting, a cheeky red crab sneaking a little fish, and magnifying inset of spider and beetle, watercolor, no text",
        paragraphs: [
          "Siguieron navegando hasta las Peñas de San Pablo, unas rocas blancas chiquitas perdidas en medio del océano. No crecía ni un solo árbol ni una flor.",
          "Todos creían que las primeras en vivir en una isla nueva eran las palmeras, pero Darwin vio la verdad: ¡los primeros en llegar son las aves marinas, cangrejos ladrones de pescado y pequeños insectos y arañas que viajan escondidos en las plumas!",
        ],
        didYouKnow:
          "Los cangrejos de esas rocas corrían tan rápido que robaban los pececitos de los nidos apenas las aves se distraían.",
      },
      {
        pageNumber: 5,
        heading: "El pez pelota y el mar pintado de colores",
        scientificConcept: "Plancton marino",
        illustrationUrl: "/illustrations/beagle/page-5.svg",
        illustrationCaption:
          "En Brasil, un pez redondo flotaba panza arriba y millones de algas diminutas teñían el océano.",
        illustrationPrompt:
          "Lush tropical Brazilian bay with an adorable puffed-up round porcupinefish floating belly-up smiling in colorful reddish-golden sea bands and a microscope bubble showing tiny algae, watercolor, no text",
        paragraphs: [
          "Cuando el barco llegó a las selvas verdes de Brasil, Darwin conoció a un pez muy simpático llamado pez orbe. Si se asustaba, tragaba aire y agua hasta inflarse como una pelota con pinchitos ¡y flotaba panza arriba moviendo sus aletas!",
          "Al volver al mar abierto, el agua se volvió roja y dorada durante kilómetros. Darwin miró una gotita con su lupa y descubrió el secreto: millones de algas y bichitos del plancton, tan chiquitos que millones caben en un balde.",
        ],
        didYouKnow:
          "Los marinos llamaban «serrín de mar» a esas algas diminutas que pintan el agua como si alguien hubiera volcado acuarela en el océano.",
      },
    ],
    glossary: [
      {
        term: "microscopio",
        emoji: "🔬",
        simpleDefinition:
          "Un aparato con lentes mágicas de ciencia que agranda cosas diminutas que nuestros ojos no pueden ver solos.",
        example:
          "Con un microscopio, una gotita de agua del mar parece llena de estrellas y bichitos.",
      },
      {
        term: "camuflaje",
        emoji: "🐙",
        simpleDefinition:
          "El truco que usan algunos animales para cambiar de color o parecerse al fondo y esconderse sin ser vistos.",
        example:
          "El pulpo que se vuelve marrón sobre la roca y amarillo sobre la arena.",
      },
      {
        term: "volcanes",
        emoji: "🌋",
        simpleDefinition:
          "Montañas por donde puede salir roca muy caliente derretida llamada lava desde adentro de la Tierra.",
        example:
          "Las islas de Cabo Verde se formaron hace muchísimo tiempo gracias a antiguos volcanes.",
      },
      {
        term: "acantilados",
        emoji: "🪨",
        simpleDefinition:
          "Paredes de roca muy altas y empinadas junto al mar, donde a veces se ven capas antiguas de la Tierra.",
        example:
          "En los acantilados de Santiago, Darwin descubrió una franja blanca llena de conchas marinas.",
      },
      {
        term: "plancton",
        emoji: "🌊",
        simpleDefinition:
          "Millones de algas y animalitos diminutos que flotan en el océano y sirven de comida a peces y ballenas.",
        example:
          "Cuando se juntan muchísimos, pueden teñir el mar de color rojo o dorado.",
      },
    ],
    questions: [
      {
        id: "q-b57-1",
        question: "¿Qué truco usaba el pulpo de Cabo Verde para escapar de Darwin?",
        options: [
          "Volaba por el cielo como un pájaro",
          "Cambiaba de color, tiraba tinta oscura y lanzaba chorritos de agua",
          "Se escondía adentro de un zapato",
        ],
        correctIndex: 1,
        explanation:
          "¡Exacto! El pulpo es un campeón del camuflaje y además usa tinta y chorros de agua para sorprender y escapar.",
      },
      {
        id: "q-b57-2",
        question: "¿Quiénes fueron los primeros habitantes que encontró Darwin en las rocas de San Pablo?",
        options: [
          "Palmeras gigantes y monos",
          "Aves marinas, cangrejos, arañas e insectos",
          "Pingüinos con bufanda",
        ],
        correctIndex: 1,
        explanation:
          "¡Muy bien! Incluso antes de que crezca una sola planta, las aves marinas y los insectos ya viven en esas rocas.",
      },
      {
        id: "q-b57-3",
        question: "¿Qué pintaba el mar de color rojo y dorado cerca de Brasil?",
        options: [
          "Millones de algas y seres microscópicos del plancton",
          "Un barco al que se le cayó pintura",
          "Solo el reflejo de las nubes",
        ],
        correctIndex: 0,
        explanation:
          "¡Genial! Esas algas diminutas flotando juntas en el agua cambian el color de kilómetros enteros de océano.",
      },
    ],
    familyDiscussion:
      "Si pudieras subirte hoy a un barco científico como el Beagle con una lupa y un cuaderno, ¿qué animal o lugar del planeta elegirías investigar primero?",
  },

  "8-10": {
    id: "demo-beagle-8-10",
    bookTitle: "El viaje del Beagle",
    author: "Charles Darwin (1839 · Dominio público)",
    chapterTitle: "Cap. 1: Las primeras pistas de Darwin en el Atlántico",
    ageGroup: "8-10",
    narrativeStyle: "aventura",
    artStyle: "cuaderno",
    summary:
      "Acompañá a un joven Charles Darwin en el inicio de su viaje alrededor del mundo: polvo microscópico que cruza el océano, capas de lava, un pulpo bromista y océanos pintados de rojo.",
    readingMinutes: 6,
    coverAccent: "sky",
    sourceExcerpt: DARWIN_BEAGLE_EXCERPT,
    publicDomainSource: DARWIN_PUBLIC_DOMAIN_SOURCE,
    isDemo: true,
    demoVariantGroup: DEMO_VARIANT_GROUP,
    createdAt: "2026-12-07T12:00:00.000Z",
    pages: [
      {
        pageNumber: 1,
        heading: "27 de diciembre de 1831: comienza el viaje",
        scientificConcept: "Diario de campo naturalista",
        illustrationUrl: "/illustrations/beagle/page-1.svg",
        illustrationCaption:
          "El bergantín Beagle zarpó de Inglaterra hacia Cabo Verde y Sudamérica en una misión histórica.",
        illustrationPrompt:
          "A charming wooden sailing ship brigantine with cream sails crossing sunny turquoise ocean toward volcanic Cape Verde cliffs at sunrise, naturalist field journal watercolor illustration, no text",
        paragraphs: [
          "Después de dos intentos frenados por tormentas, el bergantín Beagle zarpó de Inglaterra a fines de 1831 con la misión de trazar mapas precisos de Sudamérica y medir el tiempo alrededor del mundo. A bordo iba Charles Darwin, un naturalista de apenas 22 años decidido a observarlo todo.",
          "Su primera gran parada fue Santiago, en las islas de Cabo Verde. Lo que para otros marinos parecía una isla seca y sin gracia, para los ojos curiosos de Darwin resultó un laboratorio al aire libre lleno de preguntas.",
        ],
        didYouKnow:
          "Antes de embarcar, Darwin se mareaba muchísimo en el mar, pero su curiosidad científica era más fuerte que las olas.",
      },
      {
        pageNumber: 2,
        heading: "Polvo viajero y rocas que cuentan historias",
        scientificConcept: "Estratigrafía y microorganismos",
        illustrationUrl: "/illustrations/beagle/page-2.svg",
        illustrationCaption:
          "Una banda blanca de fósiles marinos atrapada bajo basalto oscuro reveló un pasado volcánico submarino.",
        illustrationPrompt:
          "Coastal volcanic cliff with a bright white horizontal stripe full of seashells high above ocean waves, golden wind carrying tiny sparkling microscopic particles, naturalist field journal watercolor, no text",
        paragraphs: [
          "Antes de anclar, un polvo finísimo venido desde África cubrió las velas del barco. Darwin juntó muestras en paquetitos y se las envió a un experto en microscopio: ¡adentro hallaron 67 tipos distintos de diminutos seres microscópicos que cruzaban cientos de millas volando en el viento!",
          "En la costa de la isla notó una pista de geología espectacular: a 14 metros por encima de las olas corría una franja blanca llena de conchas marinas, aplastada por una capa negra de lava antigua. Eso demostraba que esa roca alguna vez había estado bajo el mar y luego se había elevado lentamente.",
        ],
        didYouKnow:
          "Esas conchas atrapadas en la roca eran casi iguales a las que seguían viviendo en la playa justo debajo del acantilado.",
      },
      {
        pageNumber: 3,
        heading: "El duelo amistoso con un pulpo camaleón",
        scientificConcept: "Cromatóforos y conducta animal",
        illustrationUrl: "/illustrations/beagle/page-3.svg",
        illustrationCaption:
          "Darwin observó cómo ondas de color recorrían la piel del pulpo y cómo apuntaba con su sifón.",
        illustrationPrompt:
          "Tidepool in coastal rocks with a playful expressive octopus shifting colors from yellow to purple and squirting a water jet up at a surprised young naturalist, field journal watercolor, no text",
        paragraphs: [
          "Explorando los charcos de marea, Darwin quedó hipnotizado por un pulpo. No solo se escabullía por grietas diminutas y lanzaba nubes de tinta oscura, sino que dominaba el camuflaje: ondas de color amarillo vivo, púrpura y castaño recorrían su piel según el fondo donde caminaba.",
          "Lo más divertido ocurría cuando Darwin se agachaba sobre las rocas para buscar animales: un silbido suave y ¡paf!, un chorro de agua lo saludaba desde un agujero. El pulpo sabía perfectamente que lo estaban observando y apuntaba usando su tubo llamado sifón.",
        ],
        didYouKnow:
          "Al observar un pulpo en su camarote a oscuras, Darwin descubrió además que emitía una suave luz fosforescente.",
      },
      {
        pageNumber: 4,
        heading: "Peñas de San Pablo: los verdaderos pioneros",
        scientificConcept: "Ecología de islas oceánicas",
        illustrationUrl: "/illustrations/beagle/page-4.svg",
        illustrationCaption:
          "En un peñasco sin una sola planta, Darwin descubrió toda una red de vida alrededor de las aves.",
        illustrationPrompt:
          "Tiny white rocky island in the middle of deep blue Atlantic ocean with friendly seabirds nesting, a cheeky red crab sneaking a little fish, and magnifying inset of spider and beetle, field journal watercolor, no text",
        paragraphs: [
          "En pleno océano Atlántico, el Beagle pasó junto a las Peñas de San Pablo: un islote diminuto de roca desnuda a cientos de millas del continente, pintado de blanco por las aves marinas y sin una sola planta ni liquen.",
          "Los cuentos clásicos imaginaban que primero crecían palmeras y después llegaban los animales. Darwin comprobó lo contrario: en una isla oceánica recién nacida, los primeros colonos terrestres son insectos y arañas que llegan en las plumas de las aves marinas, junto a ágiles cangrejos que roban peces de los nidos.",
        ],
        didYouKnow:
          "A diferencia de casi todas las islas en medio del océano, las Peñas de San Pablo no son ni volcánicas ni de coral: son rocas empujadas desde las profundidades de la corteza terrestre.",
      },
      {
        pageNumber: 5,
        heading: "El pez esfera de Brasil y el misterio del mar rojo",
        scientificConcept: "Adaptaciones y plancton",
        illustrationUrl: "/illustrations/beagle/page-5.svg",
        illustrationCaption:
          "Un pez globo capaz de navegar panza arriba y millones de algas microscópicas tiñendo el océano.",
        illustrationPrompt:
          "Lush tropical Brazilian bay with an adorable puffed-up round porcupinefish floating belly-up smiling in colorful reddish-golden sea bands and a microscope bubble showing tiny algae, naturalist watercolor, no text",
        paragraphs: [
          "Tras maravillarse con la selva exuberante de Bahía (Brasil), Darwin estudió un pez orbe (Diodon) que traga aire y agua hasta inflarse como una boya cubierta de espinas. Aunque algunos científicos dudaban que pudiera moverse así, Darwin comprobó que nadaba y doblaba panza arriba usando sus aletas.",
          "Días después, el Beagle cruzó inmensas franjas de mar color rojo ladrillo y marrón. Al poner una gota bajo su lupa, Darwin resolvió el enigma: eran millones de diminutas algas del plancton (llamadas «serrín de mar» por los marinos) y organismos microscópicos arrastrados en largas bandas por el viento y las corrientes.",
        ],
        didYouKnow:
          "La misma alga microscópica que vio Darwin en Brasil (Trichodesmium erythraeum) es la que le dio su nombre al famoso Mar Rojo.",
      },
    ],
    glossary: [
      {
        term: "naturalista",
        emoji: "🧭",
        simpleDefinition:
          "Científico que estudia directamente la naturaleza en su ambiente: plantas, animales, rocas y climas.",
        example:
          "Charles Darwin era el naturalista a bordo del barco Beagle.",
      },
      {
        term: "geología",
        emoji: "🪨",
        simpleDefinition:
          "La ciencia que estudia las rocas, las capas de la Tierra, los volcanes y cómo cambia el planeta a lo largo del tiempo.",
        example:
          "Leer la franja blanca de conchas bajo la lava es hacer trabajo de detective en geología.",
      },
      {
        term: "camuflaje",
        emoji: "🐙",
        simpleDefinition:
          "Capacidad de un animal para cambiar de color o forma y confundirse con su entorno.",
        example:
          "El pulpo de Cabo Verde pasaba de gris a amarillo y violeta en segundos.",
      },
      {
        term: "sifón",
        emoji: "💦",
        simpleDefinition:
          "Tubo muscular que tienen los pulpos para respirar, impulsarse rápido y lanzar chorros de agua.",
        example:
          "El pulpo apuntó con su sifón y mojó a Darwin desde su grieta.",
      },
      {
        term: "plancton",
        emoji: "🔬",
        simpleDefinition:
          "Conjunto de algas y animales diminutos que flotan a la deriva en mares y ríos.",
        example:
          "Millones de organismos del plancton pueden cambiar el color de kilómetros de océano.",
      },
    ],
    questions: [
      {
        id: "q-b810-1",
        question:
          "¿Qué demostró la franja blanca llena de conchas marinas a 14 metros de altura en Cabo Verde?",
        options: [
          "Que los marinos habían subido conchas para decorar la isla",
          "Que ese suelo estuvo alguna vez en el fondo del mar, fue cubierto por lava y luego se elevó",
          "Que las conchas crecían en los árboles",
        ],
        correctIndex: 1,
        explanation:
          "¡Exacto! Fue una de las primeras pistas que hizo pensar a Darwin que la Tierra cambia lentamente a lo largo de millones de años.",
      },
      {
        id: "q-b810-2",
        question:
          "¿Qué mito desmontó Darwin al observar las Peñas de San Pablo?",
        options: [
          "Que primero aparecen palmeras en una isla nueva; en realidad llegan antes las aves marinas, insectos y arañas",
          "Que en el Atlántico no hay peces",
          "Que los cangrejos no saben trepar rocas",
        ],
        correctIndex: 0,
        explanation:
          "¡Brillante observación! Sin una sola planta, ya existía una cadena completa de vida alrededor de las aves marinas.",
      },
      {
        id: "q-b810-3",
        question:
          "¿Por qué el mar se veía rojo o dorado en largas franjas frente a Sudamérica?",
        options: [
          "Por reflejos del atardecer",
          "Por inmensas concentraciones de algas y microorganismos del plancton ordenados por corrientes y viento",
          "Por arena caída de los barcos",
        ],
        correctIndex: 1,
        explanation:
          "¡Correcto! Mirando una sola gota bajo la lente, Darwin vio millones de microorganismos responsables de esos colores.",
      },
    ],
    familyDiscussion:
      "Darwin convirtió lugares que otros consideraban «aburridos» (como una isla árida o una gota de agua turbia) en descubrimientos increíbles. ¿Qué cosa cotidiana cerca de tu casa creés que escondería sorpresas si la miraras con lupa?",
  },

  "11-13": {
    id: "demo-beagle-11-13",
    bookTitle: "El viaje del Beagle",
    author: "Charles Darwin (1839 · Dominio público)",
    chapterTitle: "Cap. 1: Cómo miraba el mundo un joven Darwin",
    ageGroup: "11-13",
    narrativeStyle: "curioso",
    artStyle: "cuaderno",
    summary:
      "El arranque del diario que cambió la ciencia: dispersión aérea de microorganismos, geología dinámica en Cabo Verde, fisiología de cefalópodos, colonización de islas y oceanografía microscópica.",
    readingMinutes: 7,
    coverAccent: "sky",
    sourceExcerpt: DARWIN_BEAGLE_EXCERPT,
    publicDomainSource: DARWIN_PUBLIC_DOMAIN_SOURCE,
    isDemo: true,
    demoVariantGroup: DEMO_VARIANT_GROUP,
    createdAt: "2026-12-07T12:00:00.000Z",
    pages: [
      {
        pageNumber: 1,
        heading: "1831: zarpar con preguntas más que con respuestas",
        scientificConcept: "Método observacional",
        illustrationUrl: "/illustrations/beagle/page-1.svg",
        illustrationCaption:
          "El viaje hidrográfico del HMS Beagle se convirtió en la expedición biológica más influyente de la historia.",
        illustrationPrompt:
          "A charming wooden sailing ship brigantine with cream sails crossing sunny turquoise ocean toward volcanic Cape Verde cliffs at sunrise, naturalist field journal watercolor illustration, no text",
        paragraphs: [
          "El 27 de diciembre de 1831, el bergantín Beagle zarpó de Inglaterra para cartografiar Sudamérica y completar mediciones cronométricas globales. A bordo viajaba Charles Darwin, de 22 años, con los libros de geología de Charles Lyell en la valija y el hábito de anotar cada anomalía que veía.",
          "Al llegar a Santiago (Cabo Verde), el paisaje volcánico y árido parecía hostil. Sin embargo, este primer capítulo ya muestra su genialidad: en vez de buscar solo grandes bestias exóticas, Darwin conectaba el viento, las rocas, los charcos de marea y hasta el polvo sobre la cubierta.",
        ],
        didYouKnow:
          "En Santiago Darwin también observó cómo la tala humana de los bosques originales había transformado el clima local en un paisaje mucho más seco —una alerta ecológica muy adelantada a su época.",
      },
      {
        pageNumber: 2,
        heading: "Polvo transatlántico y un acantilado que hablaba del pasado",
        scientificConcept: "Dispersión y estratigrafía",
        illustrationUrl: "/illustrations/beagle/page-2.svg",
        illustrationCaption:
          "Polvo cargado de vida microscópica y estratos de conchas cocinadas por basalto contaban millones de años.",
        illustrationPrompt:
          "Coastal volcanic cliff with a bright white horizontal stripe full of seashells high above ocean waves, golden wind carrying tiny sparkling microscopic particles, naturalist field journal watercolor, no text",
        paragraphs: [
          "Darwin recolectó polvo fino arrastrado desde África por el viento harmatán y lo envió al microscopista Ehrenberg, quien identificó 67 formas orgánicas de infusorios con caparazones de sílice (¡incluidas especies de agua dulce!). Esto explicó cómo esporas y organismos diminutos logran cruzar océanos enteros.",
          "En los acantilados de Porto Praya observó una franja blanca de caliza con conchas marinas 14 metros por encima del mar, atrapada entre roca volcánica antigua y una colada posterior de basalto que la había recristalizado con su calor. Esa evidencia confirmaba una idea revolucionaria: la corteza terrestre se eleva y transforma gradualmente.",
        ],
        didYouKnow:
          "Hoy sabemos por satélites que el polvo del Sahara sigue cruzando el Atlántico cada año y hasta fertiliza los suelos de la selva amazónica.",
      },
      {
        pageNumber: 3,
        heading: "Cromatóforos en acción: la inteligencia de un pulpo",
        scientificConcept: "Fisiología animal",
        illustrationUrl: "/illustrations/beagle/page-3.svg",
        illustrationCaption:
          "Darwin describió con precisión cómo pequeñas vesículas de pigmento generaban ondas de color instantáneas.",
        illustrationPrompt:
          "Tidepool in coastal rocks with a playful expressive octopus shifting colors from yellow to purple and squirting a water jet up at a surprised young naturalist, field journal watercolor, no text",
        paragraphs: [
          "En los charcos intermareales, Darwin estudió con paciencia a un pulpo (Octopus) capaz de modificar su camuflaje en ráfagas instantáneas de gris, amarillo intenso, púrpura y castaño. Anotó que esas ondas se producían al expandirse y contraerse diminutas vesículas de pigmento en la piel.",
          "También registró su conducta estratégica: avanzaba sigiloso como un gato, sabía que estaba siendo observado, lanzaba tinta oscura para cubrir su retirada y disparaba chorros precisos con su sifón cuando Darwin se asomaba sobre las rocas.",
        ],
        didYouKnow:
          "Las vesículas que describió Darwin en 1832 se conocen hoy como cromatóforos y se controlan directamente desde el sistema nervioso del pulpo en milisegundos.",
      },
      {
        pageNumber: 4,
        heading: "Peñas de San Pablo: ecología desde cero",
        scientificConcept: "Sucesión ecológica",
        illustrationUrl: "/illustrations/beagle/page-4.svg",
        illustrationCaption:
          "Sin una sola planta, un ecosistema completo dependía de nutrientes traídos del mar por las aves.",
        illustrationPrompt:
          "Tiny white rocky island in the middle of deep blue Atlantic ocean with friendly seabirds nesting, a cheeky red crab sneaking a little fish, and magnifying inset of spider and beetle, field journal watercolor, no text",
        paragraphs: [
          "En mitad del Atlántico, las Peñas de San Pablo emergían apenas 15 metros sobre el océano, sin una sola planta ni liquen. Sin embargo, Darwin catalogó toda una red trófica terrestre: dos especies de aves marinas, moscas y garrapatas parásitas, polillas que comen plumas, escarabajos carroñeros, arañas depredadoras y cangrejos oportunistas.",
          "Con ese simple inventario derribó un mito romántico de la época: las islas oceánicas nuevas no empiezan con palmeras frondosas, sino con pioneros microscópicos, aves marinas e invertebrados que dependen de los nutrientes del mar.",
        ],
        didYouKnow:
          "Darwin también notó que la mayoría de las islas oceánicas lejanas son volcánicas o de coral —y que las Peñas de San Pablo eran una rarísima excepción de roca profunda del manto terrestre.",
      },
      {
        pageNumber: 5,
        heading: "De la selva de Bahía a las corrientes de plancton",
        scientificConcept: "Biología marina y oceanografía",
        illustrationUrl: "/illustrations/beagle/page-5.svg",
        illustrationCaption:
          "Poniendo a prueba afirmaciones de otros científicos con observación directa, desde peces globo hasta algas microscópicas.",
        illustrationPrompt:
          "Lush tropical Brazilian bay with an adorable puffed-up round porcupinefish floating belly-up smiling in colorful reddish-golden sea bands and a microscope bubble showing tiny algae, naturalist watercolor, no text",
        paragraphs: [
          "En Brasil, Darwin contrastó en vivo una idea del célebre zoólogo Cuvier: comprobó que el pez orbe (Diodon), aun inflado con agua y aire flotando panza arriba, sí podía nadar en línea recta y girar usando sus aletas pectorales. Además descubrió que secretaba un pigmento carmín persistente al ser manipulado.",
          "De vuelta en altamar, investigó franjas kilométricas de agua rojiza, marrón y amarilla. Usando su microscopio identificó algas filamentosas (Trichodesmium), crustáceos y protozoos ciliados del plancton, proponiendo que el viento y las corrientes oceánicas los concentraban en bandas lineales —una hipótesis adelantada a la oceanografía moderna.",
        ],
        didYouKnow:
          "El fenómeno que intuyó Darwin sobre las bandas paralelas de plancton impulsadas por el viento fue explicado matemáticamente casi un siglo después y hoy se llama circulación de Langmuir.",
      },
    ],
    glossary: [
      {
        term: "infusorios",
        emoji: "🔬",
        simpleDefinition:
          "Nombre clásico usado en el siglo XIX para referirse a diversos microorganismos unicelulares visibles solo al microscopio.",
        example:
          "Ehrenberg encontró 67 formas microscópicas en el polvo que Darwin recogió sobre el Beagle.",
      },
      {
        term: "basalto",
        emoji: "🌋",
        simpleDefinition:
          "Roca volcánica oscura y densa que se forma cuando la lava se enfría rápidamente.",
        example:
          "Una antigua colada de basalto cubrió la capa blanca de conchas en Cabo Verde.",
      },
      {
        term: "camuflaje",
        emoji: "🐙",
        simpleDefinition:
          "Adaptación que permite a un organismo mimetizarse con su entorno para evitar depredadores o acechar presas.",
        example:
          "El pulpo cambiaba de color al instante gracias a sus células de pigmento.",
      },
      {
        term: "sifón",
        emoji: "💦",
        simpleDefinition:
          "Órgano tubular de los cefalópodos que expulsa agua a presión para propulsarse y defenderse.",
        example:
          "El pulpo dirigía su sifón con precisión para rociar a quien se asomara a su cueva.",
      },
      {
        term: "red trófica",
        emoji: "🕸️",
        simpleDefinition:
          "Conjunto de relaciones alimentarias que conectan a todas las especies de un ecosistema.",
        example:
          "En las Peñas de San Pablo, las aves traían peces del mar y alimentaban indirectamente a cangrejos, escarabajos y arañas.",
      },
      {
        term: "plancton",
        emoji: "🌊",
        simpleDefinition:
          "Comunidad de organismos microscópicos (algas y pequeños animales) suspendidos en el agua que forman la base de la vida marina.",
        example:
          "Las floraciones de Trichodesmium teñían kilómetros del Atlántico de tono rojizo.",
      },
    ],
    questions: [
      {
        id: "q-b1113-1",
        question:
          "¿Por qué fue tan importante descubrir 67 formas de microorganismos en el polvo caído sobre el Beagle en medio del Atlántico?",
        options: [
          "Porque demostró que el viento puede dispersar vida microscópica y esporas a través de océanos enteros",
          "Porque servía para fabricar vidrio en el barco",
          "Porque probaba que el océano no tiene corrientes",
        ],
        correctIndex: 0,
        explanation:
          "¡Exacto! Explicó un gran misterio biogeográfico: cómo especies diminutas logran colonizar islas remotas separadas por miles de kilómetros de mar.",
      },
      {
        id: "q-b1113-2",
        question:
          "¿Cómo demostró Darwin que el científico Georges Cuvier estaba equivocado sobre el pez orbe (Diodon)?",
        options: [
          "Leyendo otro libro antiguo",
          "Observando directamente un ejemplar vivo y comprobando que sí podía nadar y girar flotando panza arriba",
          "Preguntándole a los marinos sin ver el pez",
        ],
        correctIndex: 1,
        explanation:
          "¡Puro método científico! En ciencia, la observación directa y verificable pesa más que la autoridad de cualquier nombre famoso.",
      },
      {
        id: "q-b1113-3",
        question:
          "¿Qué sostuvo el ecosistema terrestre de las Peñas de San Pablo a pesar de no tener ni una sola planta?",
        options: [
          "La energía y nutrientes traídos desde el océano por las aves marinas",
          "Lluvia de semillas gigantes",
          "Fuego volcánico subterráneo",
        ],
        correctIndex: 0,
        explanation:
          "¡Impecable análisis ecológico! Las aves actuaron como puente entre el océano y la roca desnuda, sosteniendo insectos, parásitos, carroñeros y arañas.",
      },
    ],
    familyDiscussion:
      "Darwin tenía solo 22 años cuando empezó este diario y cuestionó ideas de científicos consagrados simplemente mirando con atención y anotando pruebas. ¿Qué tema de ciencia te gustaría investigar por tu cuenta hoy?",
  },
};

export interface DemoCatalogEntry {
  variantGroup: string;
  chapters: Record<AgeGroup, AdaptedChapter>;
}

export const DEMO_CATALOG: DemoCatalogEntry[] = [
  {
    variantGroup: DEMO_VARIANT_GROUP,
    chapters: DEMO_BEAGLE_CHAPTERS,
  },
  {
    variantGroup: FARADAY_VARIANT_GROUP,
    chapters: DEMO_FARADAY_CHAPTERS,
  },
  {
    variantGroup: GALILEO_VARIANT_GROUP,
    chapters: DEMO_GALILEO_CHAPTERS,
  },
];

export function getDemoChapter(
  variantGroup: string,
  ageGroup: AgeGroup
): AdaptedChapter | null {
  const entry = DEMO_CATALOG.find((item) => item.variantGroup === variantGroup);
  return entry ? entry.chapters[ageGroup] : null;
}
