import type {
  AdaptedChapter,
  AgeGroup,
  PublicDomainSource,
} from "@/types/book";

export const FARADAY_VARIANT_GROUP = "la-historia-quimica-de-una-vela-cap-1";

export const FARADAY_PUBLIC_DOMAIN_SOURCE: PublicDomainSource = {
  originalTitle: "The Chemical History of a Candle (Lecture I)",
  author: "Michael Faraday",
  year: 1861,
  license: "Dominio público",
  sourceNote:
    "Basado en la Conferencia I de las Christmas Lectures para jóvenes en la Royal Institution de Londres (1860–1861), publicadas en 1861.",
};

export const FARADAY_CANDLE_EXCERPT = `Conferencia I — Una vela: la llama, sus fuentes, su estructura, su movilidad y su brillo
Michael Faraday — La historia química de una vela (1861, Dominio Público)

No existe una puerta mejor ni más abierta por la cual entrar al estudio de la filosofía natural que observar los fenómenos físicos de una simple vela. En una tarde de invierno en la Royal Institution de Londres, encendemos una vela sobre la mesa y nos preguntamos: ¿de qué está hecha, cómo se mantiene encendida y adónde va la cera cuando desaparece?

Una vela puede fabricarse con cera de abejas, parafina o sebo moldeado alrededor de una mecha trenzada de algodón. Apenas acercamos una chispa, el calor derrite la cera justo debajo de la llama. Sin embargo, la cera derretida no se derrama por los costados: una corriente invisible de aire fresco sube alrededor de la vela y mantiene frías y firmes las paredes exteriores, formando una pequeña copa perfecta que guarda el combustible líquido.

¿Y cómo sube esa cera derretida desde la copa hasta la llama si la gravedad empuja todo hacia abajo? Gracias a la acción capilar: los diminutos espacios entre las fibras de algodón de la mecha funcionan como miles de pajitas microscópicas que absorben y elevan la cera líquida hacia el fuego, tal como una esponja absorbe agua o un terrón de azúcar mojado en la punta empapa todo el cubo.

Al observar la llama de cerca descubrimos que no es uniforme, sino que tiene tres zonas ocultas. Justo alrededor de la mecha hay un cono oscuro lleno de vapor de cera todavía sin quemar: si introducimos allí un fino tubo de vidrio, ese vapor invisible sale por el otro extremo y puede encenderse como una segunda llamita. Alrededor brilla la zona luminosa dorada, donde millones de diminutas partículas de carbono se ponen al rojo vivo y emiten luz. Por fuera envuelve todo un manto azulado casi invisible, la región más caliente, donde el vapor encuentra abundante oxígeno del aire.

Cuando sostenemos un frasco de vidrio frío y seco sobre la llama, sus paredes se empañan al instante con diminutas gotitas de agua: la combustión combina el hidrógeno de la cera con el oxígeno del aire para crear vapor de agua, mientras el aire caliente sube por convección y atrae aire fresco desde abajo. Y si recogemos el otro gas invisible que libera la vela —dióxido de carbono— comprobamos que es más pesado que el aire, puede verterse para apagar otra llama y enturbia el agua de cal transparente, igual que el aire que exhalamos al respirar.`;

export const DEMO_FARADAY_CHAPTERS: Record<AgeGroup, AdaptedChapter> = {
  "5-7": {
    id: "demo-faraday-5-7",
    bookTitle: "La historia química de una vela",
    author: "Michael Faraday (1861 · Dominio público)",
    chapterTitle: "Cap. 1: La magia secreta dentro de una velita",
    ageGroup: "5-7",
    narrativeStyle: "cuento",
    artStyle: "acuarela",
    summary:
      "Sentate en primera fila en Londres con el gran científico Michael Faraday para descubrir cómo sube la cera por la mecha, los colores escondidos de la llama y los gases invisibles que nacen del fuego.",
    readingMinutes: 4,
    coverAccent: "amber",
    sourceExcerpt: FARADAY_CANDLE_EXCERPT,
    publicDomainSource: FARADAY_PUBLIC_DOMAIN_SOURCE,
    isDemo: true,
    demoVariantGroup: FARADAY_VARIANT_GROUP,
    createdAt: "2026-12-08T12:00:00.000Z",
    pages: [
      {
        pageNumber: 1,
        heading: "Una tarde de invierno y una velita curiosa",
        scientificConcept: "Observar lo cotidiano",
        illustrationUrl: "/illustrations/faraday-vela/page-1.svg",
        illustrationCaption:
          "Michael Faraday invitaba a chicos y chicas de Londres a descubrir secretos de la ciencia mirando una vela.",
        illustrationPrompt:
          "Warm Victorian lecture hall with kind elderly scientist Michael Faraday presenting glowing candles on a wooden desk to curious children, warm watercolor picture book, no text",
        paragraphs: [
          "Hace más de ciento sesenta años, en un invierno nevado en Londres, un científico muy simpático llamado Michael Faraday invitó a un montón de chicos a su laboratorio. Sobre una mesa grande no había máquinas gigantes: ¡solo había una velita encendida!",
          "Faraday sonrió y les contó un secreto: mirando con mucha atención una simple vela hecha de cera y una mecha trenzada de algodón, se pueden aprender casi todos los trucos más asombrosos de la naturaleza.",
        ],
        didYouKnow:
          "Las charlas navideñas de Michael Faraday para chicos fueron tan famosas que todavía hoy se siguen haciendo cada diciembre en Londres.",
      },
      {
        pageNumber: 2,
        heading: "La tacita de cera y el ascensor secreto",
        scientificConcept: "Acción capilar",
        illustrationUrl: "/illustrations/faraday-vela/page-2.svg",
        illustrationCaption:
          "La vela forma su propia tacita de cera líquida y la mecha la chupa hacia arriba como una esponja.",
        illustrationPrompt:
          "Close-up of a glowing candle with a hollow melted wax cup and magnifying bubble showing liquid wax drops climbing up braided cotton wick fibers, warm storybook watercolor, no text",
        paragraphs: [
          "Cuando encendemos una vela, el calor derrite la cera del medio y forma una pequeña tacita brillante. ¿Por qué no se derrama por los costados? Porque el aire fresquito que sube alrededor mantiene duros los bordes de la taza.",
          "Pero todavía falta el mejor truco: ¿cómo sube la cera derretida hasta la llama si todo suele caer hacia abajo? Por la capilaridad. Los hilitos apretados de la mecha funcionan como pajitas diminutas que chupan la cera hacia arriba, igual que una servilleta absorbe una gota de jugo.",
        ],
        didYouKnow:
          "Si apoyás apenas la puntita de un terrón de azúcar sobre un poquito de té con color, vas a ver el líquido trepar solo hacia arriba gracias a la misma capilaridad.",
      },
      {
        pageNumber: 3,
        heading: "Los tres pisos escondidos de la llama",
        scientificConcept: "Estructura de la llama",
        illustrationUrl: "/illustrations/faraday-vela/page-3.svg",
        illustrationCaption:
          "Dentro de una sola llama conviven una zona oscura de vapor, una capa dorada brillante y un borde azul súper caliente.",
        illustrationPrompt:
          "Cross-section of a luminous candle flame showing dark inner vapor cone, golden glowing luminous zone, faint blue outer mantle, and a glass tube siphoning wax vapor, storybook watercolor, no text",
        paragraphs: [
          "Si mirás una llama bien de cerca, vas a descubrir que tiene tres partes distintas. En el centro, pegadito a la mecha, hay una zona oscura llena de vapor de cera que todavía no se prendió fuego.",
          "Alrededor brilla la capa amarilla y dorada que ilumina toda la habitación con millones de puntitos calientes. Y bien por afuera hay un borde azul clarito casi invisible, donde el fuego se junta con el oxígeno del aire y alcanza su mayor calor.",
        ],
        didYouKnow:
          "Faraday metió un tubito de vidrio en la zona oscura del medio, dejó salir el vapor por la otra punta ¡y logró encender una segunda llamita en el aire!",
      },
      {
        pageNumber: 4,
        heading: "¡Una vela fabrica gotitas de agua!",
        scientificConcept: "Vapor de agua y aire caliente",
        illustrationUrl: "/illustrations/faraday-vela/page-4.svg",
        illustrationCaption:
          "Un frasco frío sobre la llama se empaña con gotitas de agua reales nacidas del calor de la vela.",
        illustrationPrompt:
          "Clear glass bell jar held over a glowing candle flame showing tiny blue water droplets condensing inside the glass and gentle warm air currents rising, watercolor children's book, no text",
        paragraphs: [
          "¿Creerías que el fuego puede fabricar agua? Faraday sostuvo un frasco de vidrio bien frío y seco un poquito arriba de la llama. En pocos segundos, ¡el vidrio se empañó con un montón de gotitas brillantes!",
          "Durante la combustión, la cera calentita se transforma en vapor de agua invisible que sube flotando con el aire caliente. Al chocar contra el vidrio frío, ese vapor vuelve a convertirse en gotitas de agua de verdad.",
        ],
        didYouKnow:
          "El aire caliente pesa menos que el aire frío, por eso la llama siempre apunta hacia arriba como una flecha luminosa.",
      },
      {
        pageNumber: 5,
        heading: "El gas invisible que compartimos con la vela",
        scientificConcept: "Dióxido de carbono y respiración",
        illustrationUrl: "/illustrations/faraday-vela/page-5.svg",
        illustrationCaption:
          "El gas invisible de la vela enturbia el agua de cal y puede apagar otra llamita como un truco de magia.",
        illustrationPrompt:
          "Cozy chemistry desk with a glass flask of milky limewater bubbling, a tilted jar pouring invisible heavy gas to extinguish a small candle flame, and a green leaf emblem, watercolor, no text",
        paragraphs: [
          "Además de agua, la vela fabrica otro gas invisible llamado dióxido de carbono. Como es más pesado que el aire común, Faraday lo juntaba en un frasco y lo volcaba despacio sobre otra vela chiquita… ¡y la llama se apagaba sin que se viera caer nada!",
          "Después hizo pasar ese mismo gas por un frasco con agua de cal transparente y el líquido se volvió blanco como la leche. Lo más maravilloso es que cuando nosotros respiramos y soplamos por una pajita en agua de cal, ¡pasa exactamente lo mismo! Una velita y nuestro cuerpo comparten la misma química de la vida.",
        ],
        didYouKnow:
          "Las plantas verdes usan la luz del sol para atrapar el dióxido de carbono del aire y devolver oxígeno limpio para todos.",
      },
    ],
    glossary: [
      {
        term: "mecha",
        emoji: "🧵",
        simpleDefinition:
          "El cordoncito trenzado de algodón que va por el centro de la vela y sube la cera líquida hasta la llama.",
        example:
          "Sin la mecha, un bloque de cera no podría mantenerse encendido como una vela.",
      },
      {
        term: "capilaridad",
        emoji: "⬆️",
        simpleDefinition:
          "La fuerza suave que hace que un líquido trepe por espacios súper finitos, como los hilitos de una esponja o una mecha.",
        example:
          "Gracias a la capilaridad, la cera derretida sube hasta la llama y el agua sube por los tallos de las flores.",
      },
      {
        term: "oxígeno",
        emoji: "🌬️",
        simpleDefinition:
          "Un gas invisible que está en el aire que respiramos y que el fuego necesita para poder arder.",
        example:
          "Si tapás una vela con un frasco cerrado, se queda sin oxígeno y se apaga.",
      },
      {
        term: "combustión",
        emoji: "🔥",
        simpleDefinition:
          "El cambio químico en el que un combustible, como la cera, se junta con el oxígeno del aire y produce luz, calor y gases nuevos.",
        example:
          "La combustión transforma la cera de la vela en vapor de agua y dióxido de carbono.",
      },
      {
        term: "dióxido de carbono",
        emoji: "🫧",
        simpleDefinition:
          "Un gas invisible que nace cuando arde una vela y también cuando los animales y las personas exhalamos al respirar.",
        example:
          "El dióxido de carbono vuelve blanca el agua de cal y puede apagar una llama.",
      },
    ],
    questions: [
      {
        id: "q-f57-1",
        question:
          "¿Cómo logra subir la cera derretida desde la tacita hasta la llama de la vela?",
        options: [
          "Por la capilaridad, trepando por los hilitos finitos de la mecha",
          "Porque la cera salta como una rana",
          "Porque alguien la empuja con una cuchara invisible",
        ],
        correctIndex: 0,
        explanation:
          "¡Exacto! Los hilitos de algodón de la mecha absorben la cera líquida hacia arriba igual que una esponja chupa agua.",
      },
      {
        id: "q-f57-2",
        question:
          "¿Qué apareció en las paredes del frasco de vidrio frío cuando Faraday lo sostuvo sobre la vela?",
        options: [
          "Copos de nieve de colores",
          "Gotitas de agua formadas a partir del vapor de la llama",
          "Semillas de girasol",
        ],
        correctIndex: 1,
        explanation:
          "¡Muy bien! Aunque parezca increíble, al quemarse la cera produce vapor de agua que se condensa en el vidrio frío.",
      },
      {
        id: "q-f57-3",
        question:
          "¿Qué tienen en común una vela encendida y nosotros cuando respiramos?",
        options: [
          "Los dos necesitamos oxígeno y liberamos dióxido de carbono",
          "Los dos estamos hechos de cera de abejas",
          "Los dos brillamos en la oscuridad",
        ],
        correctIndex: 0,
        explanation:
          "¡Fantástico! Faraday cerró sus charlas mostrando ese lazo hermoso entre la química del fuego y la vida.",
      },
    ],
    familyDiscussion:
      "Si hoy tuvieran que elegir un objeto simple de la cocina o del living para investigarlo como detectives científicos igual que Faraday con su vela, ¿cuál elegirían y qué preguntas le harían?",
  },

  "8-10": {
    id: "demo-faraday-8-10",
    bookTitle: "La historia química de una vela",
    author: "Michael Faraday (1861 · Dominio público)",
    chapterTitle: "Cap. 1: La fábrica química dentro de una llama",
    ageGroup: "8-10",
    narrativeStyle: "aventura",
    artStyle: "cuaderno",
    summary:
      "Descubrí los experimentos reales de Michael Faraday en Londres: por qué la cera no se derrama, cómo funciona la acción capilar, las tres zonas de la llama y los gases invisibles de la combustión.",
    readingMinutes: 6,
    coverAccent: "amber",
    sourceExcerpt: FARADAY_CANDLE_EXCERPT,
    publicDomainSource: FARADAY_PUBLIC_DOMAIN_SOURCE,
    isDemo: true,
    demoVariantGroup: FARADAY_VARIANT_GROUP,
    createdAt: "2026-12-08T12:00:00.000Z",
    pages: [
      {
        pageNumber: 1,
        heading: "Londres, 1860: el mejor laboratorio cabe en una vela",
        scientificConcept: "Química experimental",
        illustrationUrl: "/illustrations/faraday-vela/page-1.svg",
        illustrationCaption:
          "En las célebres conferencias navideñas de la Royal Institution, Faraday convertía una vela en una aventura científica.",
        illustrationPrompt:
          "Warm Victorian lecture hall with kind scientist Michael Faraday demonstrating glowing candles on a wooden desk to curious young audience, naturalist journal watercolor, no text",
        paragraphs: [
          "En el invierno de 1860, el físico y químico británico Michael Faraday subió al escenario de la Royal Institution de Londres frente a cientos de chicos y chicas. Su promesa era audaz: no existe una puerta mejor para entender las leyes de la naturaleza que estudiar una simple vela.",
          "Lejos de ser un objeto aburrido, una vela de cera de abejas o parafina con su mecha trenzada es una verdadera fábrica química portátil. Cada segundo transforma un sólido frío en líquido, luego en gas luminoso y finalmente en sustancias invisibles que escapan al aire.",
        ],
        didYouKnow:
          "Faraday nunca fue a la universidad: empezó de chico como aprendiz encuadernador de libros y aprendió ciencia leyendo los volúmenes que encuadernaba y repitiendo experimentos.",
      },
      {
        pageNumber: 2,
        heading: "La copa perfecta y el truco de la acción capilar",
        scientificConcept: "Capilaridad y corrientes de aire",
        illustrationUrl: "/illustrations/faraday-vela/page-2.svg",
        illustrationCaption:
          "El aire frío moldea una copa sólida de cera y los hilos de algodón elevan el combustible líquido contra la gravedad.",
        illustrationPrompt:
          "Close-up of a glowing candle with a hollow melted wax cup and magnifying bubble showing liquid wax drops climbing up braided cotton wick fibers, naturalist field journal watercolor, no text",
        paragraphs: [
          "Cuando la vela se enciende, el calor derrite la cera del centro y forma una pequeña laguna líquida. ¿Por qué no se rompe la pared exterior? Porque el aire caliente sube alrededor de la llama y atrae una corriente constante de aire fresco desde abajo que enfría el borde y talla una copa sólida perfecta.",
          "Desde esa copa, el combustible líquido debe subir hasta el fuego venciendo la gravedad. El secreto se llama acción capilar: los espacios microscópicos entre las fibras trenzadas de la mecha actúan como diminutos tubos que succionan la cera derretida hacia arriba, exactamente igual que una esponja empapa agua.",
        ],
        didYouKnow:
          "Las mechas modernas se trenzan con una curva suave a propósito: así la punta se inclina hacia el borde caliente de la llama y se consume sola sin formar un carbón largo que ahogue la luz.",
      },
      {
        pageNumber: 3,
        heading: "Radiografía de una llama: tres zonas ocultas",
        scientificConcept: "Zonas de la llama",
        illustrationUrl: "/illustrations/faraday-vela/page-3.svg",
        illustrationCaption:
          "El centro oscuro guarda vapor sin arder; la zona dorada brilla por partículas incandescentes; el borde azul es el más caliente.",
        illustrationPrompt:
          "Cross-section of a luminous candle flame showing dark inner vapor cone, golden glowing luminous zone, faint blue outer mantle, and a glass tube siphoning wax vapor, field journal watercolor, no text",
        paragraphs: [
          "A simple vista la llama parece toda igual, pero Faraday demostró que tiene tres capas muy distintas. Justo pegado a la mecha hay un cono oscuro y relativamente fresco lleno de vapor de cera sin quemar: al meter un fino tubo de vidrio en ese centro, el vapor viaja por el tubo y ¡puede encenderse en la otra punta!",
          "Rodeando ese núcleo está la zona luminosa de color amarillo dorado. Allí miles de millones de partículas microscópicas de carbono se calientan al rojo vivo y producen la luz que vemos. Por último, envolviendo toda la llama hay un velo azulado casi invisible: es la zona más caliente, donde el vapor encuentra abundante oxígeno para quemarse por completo.",
        ],
        didYouKnow:
          "Una llama no quema cera sólida ni cera líquida: lo único que realmente arde en una vela es el vapor invisible de cera mezclado con el aire.",
      },
      {
        pageNumber: 4,
        heading: "Agua nacida del fuego y el motor de la convección",
        scientificConcept: "Condensación y convección",
        illustrationUrl: "/illustrations/faraday-vela/page-4.svg",
        illustrationCaption:
          "Al colocar un frasco frío sobre la llama, el vapor de agua invisible se condensa en gotas y revela la química del combustible.",
        illustrationPrompt:
          "Clear glass bell jar held over a glowing candle flame showing tiny blue water droplets condensing inside the glass and gentle warm air currents rising, field journal watercolor, no text",
        paragraphs: [
          "¿Adónde va la cera que desaparece mientras la vela se achica? Nada se esfuma por arte de magia: solo cambia de forma. Faraday sostuvo un frasco de vidrio frío y seco sobre la llama y sus paredes se cubrieron de niebla y gotitas por condensación.",
          "Ese experimento probó que la cera contiene hidrógeno, que durante la combustión se une al oxígeno del aire para formar vapor de agua. Al mismo tiempo, la convección —el ascenso del aire caliente y la entrada de aire fresco por abajo— mantiene la llama alargada y bien alimentada de oxígeno.",
        ],
        didYouKnow:
          "En una estación espacial sin gravedad, no existe la convección: ¡allí la llama de una vela no es alargada sino una pequeña bolita azul redonda!",
      },
      {
        pageNumber: 5,
        heading: "El gas pesado invisible y el aliento de la vida",
        scientificConcept: "Dióxido de carbono y respiración",
        illustrationUrl: "/illustrations/faraday-vela/page-5.svg",
        illustrationCaption:
          "El dióxido de carbono vuelve lechosa el agua de cal, apaga otra llama al verterse y conecta la vela con nuestra respiración.",
        illustrationPrompt:
          "Cozy chemistry desk with a glass flask of milky limewater bubbling, a tilted jar pouring invisible heavy gas to extinguish a small candle flame, and a green leaf emblem, field journal watercolor, no text",
        paragraphs: [
          "El segundo producto invisible de la vela nace cuando el carbono de la cera se combina con oxígeno: se forma dióxido de carbono. Como este gas es más denso que el aire común, Faraday lo atrapaba en un jarro y lo «volcaba» como agua invisible sobre una vela encendida, apagándola al instante.",
          "Para hacerlo visible a los ojos de los chicos, burbujeó ese gas en agua de cal transparente y el líquido se volvió blanco y turbio. Luego sopló su propio aliento en otro frasco igual… ¡y también se puso blanco! Así demostró que la combustión lenta dentro de nuestro cuerpo sigue las mismas leyes químicas que una vela.",
        ],
        didYouKnow:
          "Si pesaras todos los gases invisibles que produce una vela al consumirse —vapor de agua y dióxido de carbono—, descubrirías que juntos pesan más que la vela original, porque sumaron el peso del oxígeno del aire.",
      },
    ],
    glossary: [
      {
        term: "acción capilar",
        emoji: "⬆️",
        simpleDefinition:
          "Fenómeno por el cual un líquido asciende espontáneamente por conductos o fibras muy estrechas venciendo la gravedad.",
        example:
          "La acción capilar sube la cera líquida por los hilos de la mecha hasta la llama.",
      },
      {
        term: "oxígeno",
        emoji: "🌬️",
        simpleDefinition:
          "Gas invisible presente en el aire (aproximadamente el 21 %) indispensable para la combustión y la respiración.",
        example:
          "En el borde exterior de la llama hay abundante oxígeno para quemar el vapor de cera.",
      },
      {
        term: "condensación",
        emoji: "💧",
        simpleDefinition:
          "Cambio de estado en el que un gas o vapor se enfría y se transforma nuevamente en gotitas líquidas.",
        example:
          "La condensación cubrió de gotitas de agua el frasco frío que Faraday sostuvo sobre la vela.",
      },
      {
        term: "combustión",
        emoji: "🔥",
        simpleDefinition:
          "Reacción química rápida entre un combustible y el oxígeno que libera energía en forma de luz y calor.",
        example:
          "La combustión de la cera produce vapor de agua y dióxido de carbono.",
      },
      {
        term: "convección",
        emoji: "🌪️",
        simpleDefinition:
          "Movimiento de un gas o líquido causado por diferencias de temperatura: el aire caliente asciende y el aire frío ocupa su lugar.",
        example:
          "La convección le da a la llama su forma de lágrima alargada hacia arriba.",
      },
      {
        term: "dióxido de carbono",
        emoji: "🫧",
        simpleDefinition:
          "Gas incoloro más denso que el aire, formado por carbono y oxígeno, que producen las llamas y también nuestra respiración.",
        example:
          "Al burbujear dióxido de carbono en agua de cal transparente, esta se vuelve blanca y turbia.",
      },
    ],
    questions: [
      {
        id: "q-f810-1",
        question:
          "¿Por qué no se derrama la cera derretida por los bordes de una vela bien hecha?",
        options: [
          "Porque la cera del borde está hecha de vidrio",
          "Porque la corriente de aire fresco que sube alrededor enfría la pared exterior y forma una copa sólida",
          "Porque la gravedad no actúa sobre la cera",
        ],
        correctIndex: 1,
        explanation:
          "¡Exacto! El aire fresco que fluye hacia arriba mantiene sólido el borde exterior mientras el centro se derrite.",
      },
      {
        id: "q-f810-2",
        question:
          "¿Qué demostró Faraday al meter un fino tubo de vidrio en el cono oscuro del centro de la llama?",
        options: [
          "Que ese centro oscuro está lleno de vapor de cera sin quemar que puede encenderse en el otro extremo del tubo",
          "Que el centro de la llama está vacío y no tiene nada",
          "Que el vidrio se derrite instantáneamente",
        ],
        correctIndex: 0,
        explanation:
          "¡Brillante experimento! Probó que la cera primero se vaporiza en el centro oscuro y recién arde al mezclarse con oxígeno en el exterior.",
      },
      {
        id: "q-f810-3",
        question:
          "¿Qué pasó cuando Faraday burbujeó el gas de la vela —y luego su propio aliento— en agua de cal?",
        options: [
          "El agua cambió a color verde brillante",
          "En ambos casos el líquido se volvió blanco y turbio, demostrando la presencia de dióxido de carbono",
          "El líquido se congeló de golpe",
        ],
        correctIndex: 1,
        explanation:
          "¡Correcto! Esa prueba química sencilla conectó la llama de una vela con la respiración de los seres vivos.",
      },
    ],
    familyDiscussion:
      "Faraday decía que la ciencia empieza por hacerse preguntas sobre las cosas más comunes que vemos todos los días. ¿Qué fenómeno cotidiano (hervir agua, ver vapor en el espejo del baño, tostarse el pan) te gustaría desarmar paso a paso con experimentos?",
  },

  "11-13": {
    id: "demo-faraday-11-13",
    bookTitle: "La historia química de una vela",
    author: "Michael Faraday (1861 · Dominio público)",
    chapterTitle: "Cap. 1: Física, química y energía en una sola llama",
    ageGroup: "11-13",
    narrativeStyle: "curioso",
    artStyle: "cuaderno",
    summary:
      "Un clásico inolvidable de la divulgación científica: capilaridad, termodinámica de la llama, incandescencia del carbono, conservación de la masa y el puente químico entre la combustión y la respiración celular.",
    readingMinutes: 7,
    coverAccent: "amber",
    sourceExcerpt: FARADAY_CANDLE_EXCERPT,
    publicDomainSource: FARADAY_PUBLIC_DOMAIN_SOURCE,
    isDemo: true,
    demoVariantGroup: FARADAY_VARIANT_GROUP,
    createdAt: "2026-12-08T12:00:00.000Z",
    pages: [
      {
        pageNumber: 1,
        heading: "La obra maestra de la divulgación científica",
        scientificConcept: "Método experimental",
        illustrationUrl: "/illustrations/faraday-vela/page-1.svg",
        illustrationCaption:
          "En 1860–1861, Michael Faraday convirtió una vela común en un curso completo de física y química experimental.",
        illustrationPrompt:
          "Warm Victorian lecture hall with scientist Michael Faraday demonstrating glowing candles on a wooden desk to curious young audience, naturalist field journal watercolor, no text",
        paragraphs: [
          "A fines de 1860, Michael Faraday —uno de los mayores experimentadores de la historia— dictó en la Royal Institution de Londres su célebre ciclo de conferencias navideñas para jóvenes. Su tesis era provocadora: casi todas las grandes leyes físicas y químicas del universo actúan a la vez en una simple vela encendida.",
          "En lugar de empezar por fórmulas abstractas, Faraday guiaba al público a interrogar la materia real: qué ocurre con la cera sólida, por qué la llama mantiene su forma, de dónde sale su luz y qué sucede con los átomos cuando la vela parece desaparecer.",
        ],
        didYouKnow:
          "Las notas taquigráficas de aquellas seis charlas se publicaron en 1861 como «The Chemical History of a Candle» y siguen recomendándose hoy a científicos y docentes de todo el mundo.",
      },
      {
        pageNumber: 2,
        heading: "Equilibrio térmico y transporte por capilaridad",
        scientificConcept: "Capilaridad y flujo de fluidos",
        illustrationUrl: "/illustrations/faraday-vela/page-2.svg",
        illustrationCaption:
          "El aire frío esculpe una copa sólida mientras las fuerzas intermoleculares elevan la cera líquida por la mecha.",
        illustrationPrompt:
          "Close-up of a glowing candle with a hollow melted wax cup and magnifying bubble showing liquid wax drops climbing up braided cotton wick fibers, naturalist field journal watercolor, no text",
        paragraphs: [
          "El primer mecanismo ingenioso es térmico: el calor radiado funde la cera debajo de la mecha, pero el aire frío que asciende por los flancos solidifica el borde externo, esculpiendo una copa natural que impide que el combustible líquido se derrame.",
          "Para alimentar la llama en contra de la gravedad entra en escena la capilaridad. Las moléculas de cera líquida se adhieren a las fibras de celulosa de la mecha trenzada y ascienden por los intersticios microscópicos entre hilos. Al llegar a la zona caliente superior, el líquido se vaporiza antes de que el propio algodón llegue a carbonizarse rápido.",
        ],
        didYouKnow:
          "Las ceras son hidrocarburos: largas cadenas de átomos de carbono e hidrógeno que almacenan energía química en sus enlaces.",
      },
      {
        pageNumber: 3,
        heading: "Anatomía térmica de la llama: vapor, carbono y oxígeno",
        scientificConcept: "Combustión incompleta y completa",
        illustrationUrl: "/illustrations/faraday-vela/page-3.svg",
        illustrationCaption:
          "Tres zonas bien definidas muestran el paso desde vapor sin quemar hasta combustión completa en el manto azul.",
        illustrationPrompt:
          "Cross-section of a luminous candle flame showing dark inner vapor cone, golden glowing luminous zone, faint blue outer mantle, and a glass tube siphoning wax vapor, field journal watercolor, no text",
        paragraphs: [
          "Faraday diseccionó la llama en tres regiones físicas. El cono interior oscuro rodea la mecha y contiene vapor de hidrocarburos a menor temperatura sin oxígeno suficiente para arder; al insertar un tubo de vidrio inclinado, Faraday extrajo ese gas combustible y lo encendió en el extremo opuesto.",
          "En la zona intermedia amarilla ocurre combustión incompleta: el calor descompone el vapor liberando millones de nanopartículas sólidas de carbono que brillan por incandescencia (¡ese es el secreto de la luz dorada de la vela!). Finalmente, en el tenue manto azul exterior el oxígeno abunda, la combustión es completa y la temperatura supera los 1.400 °C.",
        ],
        didYouKnow:
          "Si acercás brevemente una cuchara fría a la zona amarilla brillante, verás depositarse hollín negro: son precisamente las diminutas partículas de carbono que un instante antes estaban brillando.",
      },
      {
        pageNumber: 4,
        heading: "Vapor de agua, convección y conservación de la materia",
        scientificConcept: "Conservación de la masa",
        illustrationUrl: "/illustrations/faraday-vela/page-4.svg",
        illustrationCaption:
          "La condensación en un frasco frío demuestra que los átomos de la vela no desaparecen: se reorganizan en moléculas nuevas.",
        illustrationPrompt:
          "Clear glass bell jar held over a glowing candle flame showing tiny blue water droplets condensing inside the glass and gentle warm air currents rising, field journal watercolor, no text",
        paragraphs: [
          "Cuando una vela se consume, ¿se destruye su materia? Faraday demostró lo contrario siguiendo el principio de conservación de la masa. Al sostener un vaso seco y frío sobre la llama, el vapor invisible se condensa en agua líquida real: el hidrógeno de la cera se ha combinado con oxígeno del aire para formar moléculas de H₂O.",
          "Mientras tanto, la convección gobierna toda la arquitectura de la llama: los gases calientes son menos densos y ascienden en columna, generando una succión continua de aire rico en oxígeno desde la base. Sin gravedad, ese motor convectivo desaparece y la llama adopta una forma esférica tenue.",
        ],
        didYouKnow:
          "Una vela que quema unos pocos gramos de cera produce en realidad más gramos de agua y dióxido de carbono que su propio peso inicial, debido a los átomos de oxígeno que incorpora del aire.",
      },
      {
        pageNumber: 5,
        heading: "Del dióxido de carbono a la química de la respiración",
        scientificConcept: "Combustión y metabolismo",
        illustrationUrl: "/illustrations/faraday-vela/page-5.svg",
        illustrationCaption:
          "El dióxido de carbono precipita carbonato de calcio en agua de cal, igual que el aire que exhalamos al respirar.",
        illustrationPrompt:
          "Cozy chemistry desk with a glass flask of milky limewater bubbling, a tilted jar pouring invisible heavy gas to extinguish a small candle flame, and a green leaf emblem, field journal watercolor, no text",
        paragraphs: [
          "El carbono de la cera, al oxidarse por completo, forma dióxido de carbono (CO₂), un gas incoloro más denso que el aire que puede verterse desde un recipiente para desplazar el oxígeno y sofocar otra llama. Al hacerlo burbujear en agua de cal (hidróxido de calcio disuelto), reacciona formando un precipitado blanco lechoso de carbonato de calcio.",
          "En el gran cierre de su conferencia, Faraday sopló a través de un tubo dentro de agua de cal limpia y obtuvo exactamente el mismo precipitado blanco. Así reveló una verdad profunda: la respiración celular en nuestros tejidos es una oxidación controlada de compuestos de carbono —una «vela lenta y sin llama» que libera energía para mantenernos vivos.",
        ],
        didYouKnow:
          "El ciclo se completa gracias a la fotosíntesis: plantas, algas y cianobacterias usan energía solar para convertir agua y CO₂ nuevamente en moléculas orgánicas y oxígeno.",
      },
    ],
    glossary: [
      {
        term: "capilaridad",
        emoji: "⬆️",
        simpleDefinition:
          "Ascenso espontáneo de un líquido por poros o tubos estrechos debido a las fuerzas de adhesión entre el líquido y las paredes sólidas.",
        example:
          "La capilaridad transporta la cera fundida desde la copa hasta la punta de la mecha sin necesidad de bombas.",
      },
      {
        term: "hidrocarburos",
        emoji: "🧪",
        simpleDefinition:
          "Compuestos orgánicos formados exclusivamente por átomos de carbono e hidrógeno, como la parafina de las velas.",
        example:
          "Al quemarse los hidrocarburos de la cera con oxígeno, se forman agua y dióxido de carbono.",
      },
      {
        term: "incandescencia",
        emoji: "✨",
        simpleDefinition:
          "Emisión de luz visible producida por un material sólido cuando se calienta a temperaturas muy elevadas.",
        example:
          "El resplandor amarillo de una vela proviene de la incandescencia de partículas microscópicas de carbono.",
      },
      {
        term: "conservación de la masa",
        emoji: "⚖️",
        simpleDefinition:
          "Principio fundamental de la química según el cual la materia no se crea ni se destruye en una reacción: solo se reorganizan sus átomos.",
        example:
          "Por conservación de la masa, los átomos de la vela no desaparecen sino que pasan al agua y al dióxido de carbono liberados.",
      },
      {
        term: "convección",
        emoji: "🌪️",
        simpleDefinition:
          "Transferencia de calor y movimiento de fluidos provocada por diferencias de densidad entre zonas calientes (que suben) y frías (que bajan).",
        example:
          "La convección renueva constantemente el oxígeno en la base de la llama.",
      },
      {
        term: "dióxido de carbono",
        emoji: "🫧",
        simpleDefinition:
          "Gas (CO₂) más denso que el aire generado al oxidarse el carbono durante la combustión y la respiración celular.",
        example:
          "El dióxido de carbono enturbia el agua de cal al formar partículas blancas de carbonato de calcio.",
      },
    ],
    questions: [
      {
        id: "q-f1113-1",
        question:
          "¿Qué produce el brillo amarillo intenso en la zona luminosa de la llama de una vela?",
        options: [
          "La incandescencia de millones de partículas microscópicas de carbono calentadas al rojo vivo",
          "El reflejo de la cera sólida en la base",
          "Oxígeno congelado brillando en el aire",
        ],
        correctIndex: 0,
        explanation:
          "¡Exacto! Cuando hay suficiente oxígeno en el borde exterior, ese carbono termina de oxidarse y la llama pasa a ser azul tenue pero mucho más caliente.",
      },
      {
        id: "q-f1113-2",
        question:
          "¿Por qué la suma de los gases producidos por una vela encendida pesa MÁS que la vela original antes de arder?",
        options: [
          "Porque la combustión crea átomos nuevos de la nada",
          "Porque los átomos de la cera se combinan con átomos de oxígeno tomados del aire circundante",
          "Porque el calor hace más pesada la balanza",
        ],
        correctIndex: 1,
        explanation:
          "¡Impecable razonamiento químico! La conservación de la masa se cumple contando tanto la cera como el oxígeno del aire que participó en la reacción.",
      },
      {
        id: "q-f1113-3",
        question:
          "¿Qué gran paralelismo científico demostró Faraday con su experimento final de soplar en agua de cal?",
        options: [
          "Que las velas y las plantas producen exactamente la misma luz",
          "Que nuestra respiración comparte la misma base química que la combustión: oxidar compuestos de carbono consumiendo oxígeno y liberando CO₂",
          "Que el agua de cal sirve como combustible para velas",
        ],
        correctIndex: 1,
        explanation:
          "¡Brillante! Faraday mostró que la química no vive solo en laboratorios: es el mismo lenguaje que anima tanto a una llama como a los seres vivos.",
      },
    ],
    familyDiscussion:
      "Faraday era autodidacta y creía que cualquier idea científica profunda puede explicarse con claridad y experimentos sencillos. ¿Qué tema complejo de física o biología te gustaría poder ver demostrado en vivo sobre una mesa?",
  },
};
