// The web activity and printable guide share these instructions.
export const balloonRoute = 'flying-objects/paper-balloons'
export const balloonArt = 'assets/objects/paper-balloon.svg'
export const balloonGuidePath = (paper, lang) => 'assets/objects/paper-balloons-' + paper + '-' + lang + '.pdf'
/** Photographs of the real places and objects the lesson cites (book/photos.js). `places` follows history.places. */
export const balloonPhotos = {
  opener: 'kamihinokinai-snow',
  buoyancy: 'hot-air-balloon',
  history: 'montgolfier-1783',
  places: ['pingxi-lanterns', 'kamihinokinai-lantern', 'cantoya-balloon', 'betanzos-balloon'],
  today: 'kamifusen',
}
/** Translation state, as each written chapter records it. */
export const balloonReview = { es: 'needs-native-review', ru: 'needs-native-review' }

export const balloonText = {
  "en": {
    "title": "The Art of Floating",
    "name": "Paper balloons",
    "description": "Fold a paper balloon, compare two shapes and discover how balloons rise.",
    "kind": "Origami balloon · puff to fill",
    "contents": "In this lesson",
    "start": "Start folding",
    "print": "Print the folding guide",
    "check": "Check",
    "need": "You need",
    "book": "Paper balloons in the book",
    "actualSize": "Print at 100%",
    "rights": "Drawings and text © Open Flight. Free for home and classroom use.",
    "photoRights": "Each photograph keeps the licence shown in its caption.",
    "foldTitle": "Fold a paper balloon",
    "foldIntro": "Use 1 square of thin origami paper, about 15 cm across. This traditional fold is also called a waterbomb. For this activity, fill it with air[[fold]].",
    "steps": [
      {
        "title": "Make four creases",
        "do": "Fold corner to corner and open. Repeat on the other diagonal. Turn the sheet over. Fold it in half edge to edge in both directions, opening after each fold.",
        "check": "You can see a cross and an X.",
        "fig": "waterbomb-crease"
      },
      {
        "title": "Collapse the square",
        "do": "Turn it over again. Bring the left and right edge midpoints inward and bring the top edge down to the bottom edge. Flatten the layers.",
        "check": "A triangle points away from you. Its wide edge is nearest you.",
        "fig": "waterbomb-collapse"
      },
      {
        "title": "Lift the front corners",
        "do": "Bring the 2 front corners of the wide edge to the top point. Turn the triangle over from side to side and repeat.",
        "check": "You have a diamond with loose tips at the top.",
        "fig": "waterbomb-corners"
      },
      {
        "title": "Make the pockets",
        "do": "Fold the left and right points of the front layer to the centre line. Turn it over from side to side and repeat.",
        "check": "Each face has 2 side flaps. Feel for the pocket opening along the upper edge of each one.",
        "fig": "waterbomb-pockets"
      },
      {
        "title": "Tuck in the loose tips",
        "do": "Bend each loose tip down toward its own side. Open the pocket just below it and slip the tip inside. Repeat on the back.",
        "check": "All 4 tips stay tucked when you loosen your grip.",
        "fig": "waterbomb-tuck"
      },
      {
        "title": "Open the balloon",
        "do": "Gently spread the folded sides. Find the tiny hole at the bottom point and puff into it while holding the sides lightly.",
        "check": "The flat fold opens into a hollow shape.",
        "fig": "waterbomb-inflate"
      }
    ],
    "helper": "If a flap slips or the opening is hard to find, steady the fold and let the builder try the tuck or puff again.",
    "science": {
      "title": "Why a balloon rises",
      "lead": "Air takes up space and has weight. A balloon pushes some of the surrounding air out of the way.",
      "caption": "The up arrow shows buoyancy. The down arrow shows the weight of the whole balloon.",
      "paragraphs": [
        "The upward push is called buoyancy. It equals the weight of the air the balloon pushes aside. The balloon rises when that push is greater than the weight of its skin, the air inside and anything it carries[[buoyancy]].",
        "At about the same pressure, the same volume of warmer air weighs less than cooler air. That difference can help a hot-air balloon rise. An origami balloon filled with room-temperature air still has its paper to carry[[buoyancy]]."
      ],
      "question": "Point to the skin and the air inside. If the skin gets heavier and everything else stays the same, which arrow should grow?"
    },
    "experiment": {
      "title": "How much space fits inside?",
      "caption": "These rims have the same distance around them. Look at how much space each one surrounds.",
      "activity": "Round rim, square rim",
      "steps": [
        "Take 2 equal strips of scrap paper and tape each into a loop with the same small overlap. Leave one round. Flatten the other into 4 equal sides.",
        "Set both rims on squared paper and trace inside each rim. Count whole squares and match partly covered squares into rough wholes. Which rim covers more? Swap the roles of the strips and try again."
      ],
      "explain": "At the same height, a straight tube with more space across its opening has more space inside. Your loops are open at both ends. They let you test shape at the table."
    },
    "history": {
      "title": "From legend to recorded flights",
      "intro": "Can a sheet of paper become a shape that holds air? Around the world, makers have used that idea to send signals, celebrate together and explore the sky.",
      "caption": "A lantern, a rounded balloon and a geometric balloon. These drawings show shapes to compare.",
      "origins": [
        "Chinese tradition credits Zhuge Liang, also called Kongming, with using sky lanterns for messages. This story leaves the date of the first lantern uncertain[[pingxi]].",
        "In Lisbon in 1709, Bartolomeu de Gusmão showed a small hot-air balloon at the royal court[[gusmao]]. In France in 1783, the Montgolfier brothers demonstrated a hot-air balloon. Later that year, two people made a free flight in a balloon built for the brothers[[montgolfier]]."
      ],
      "traditions": "Why people make them",
      "places": [
        {
          "title": "Pingxi, Taiwan",
          "paragraphs": [
            "A local account tells how a lantern signalled that people could return to their villages. Today people write wishes on lanterns for the festival[[pingxi]]."
          ]
        },
        {
          "title": "Kamihinokinai, Japan",
          "paragraphs": [
            "Neighbours work together to draw pictures on large paper balloons for a winter festival. Semboku City records the festival’s revival in 1974 and describes its beginnings as uncertain[[semboku]]."
          ]
        },
        {
          "title": "Paracho, Mexico",
          "paragraphs": [
            "At the Cantoya festival in Michoacán, balloon makers exhibit their work and share their craft in workshops. The festival has welcomed artists from Brazil and Colombia[[cantoya]]."
          ]
        },
        {
          "title": "Betanzos, Spain",
          "paragraphs": [
            "The festival’s history records a paper balloon sent up during a town celebration in 1814. A balloon later became part of the San Roque festivities[[betanzos]]."
          ]
        }
      ],
      "safety": "Festival balloons and sky lanterns are lifted by a flame. Never add a flame to your paper balloon.",
      "question": "Sketch a symbol or scene from a celebration in your own town. Try wrapping the drawing around the balloon shape you chose. Where does the picture meet itself?"
    },
    "future": {
      "title": "Paper balloons today",
      "profiles": [
        {
          "title": "A Japanese paper toy",
          "paragraphs": [
            "A kamifūsen is made from joined pieces of thin paper. Players blow it up through a small hole and gently bat it into the air. Like your fold, it is a toy filled with ordinary air[[kamifusen]]."
          ]
        },
        {
          "title": "A museum that can float",
          "paragraphs": [
            "For Aerocene’s Museo Aero Solar, people join reused plastic bags into a skin that carries drawings and stories. Sunlight warms the air inside, making flight possible without a flame on board[[aerocene]]."
          ]
        },
        {
          "title": "A balloon shaped like an animal",
          "paragraphs": [
            "In Colombia, the Bimana FX team traces its work back to Alejandro Uribe’s solar-balloon experiments. His early sculptures included a whale and a penguin[[bimana]]."
          ]
        }
      ],
      "activity": "Make a paper balloon gallery",
      "project": "Ask each person to draw a local story on a paper balloon. Display them together indoors. Use a flashlight to compare how much light passes through 2 kinds of paper from the same distance. Which paper shows your drawing best?",
      "handling": "Keep the folded balloons indoors and away from heat."
    },
    "sourceLabels": [
      "Taiwan Ministry of the Interior. Pingxi Sky Lantern Festival. taiwangods.moi.gov.tw",
      "Torre do Tombo, Portuguese National Archive. A priestly project to fly. Record PT/TT/MSLIV/1011.",
      "Smithsonian National Air and Space Museum. Du Globe Aerostatique. si.edu/object/nasm_A19680097000",
      "Semboku City. Paper Balloon Festival of Kamihinokinai. city.semboku.akita.jp",
      "Secretaría de Cultura de México. Cantoya Fiesta y Color. sic.cultura.gob.mx, ficha 936.",
      "NASA Glenn Research Center. Buoyancy: Archimedes Principle. grc.nasa.gov",
      "American Museum of Natural History. Thinking in 3-D: Waterbomb Instructions. amnh.org",
      "Aerocene. Museo Aero Solar. aerocene.org/museo-aero-solar",
      "Ichiro Fukumori. Kamifusen, the self-inflating Japanese paper balloon. Physics Today. doi.org/10.1063/PT.3.3437",
      "Fiestas de San Roque de Betanzos. Historia: El Globo. festasdesanroquebetanzos.gal",
      "Bimana FX. Historia de Bimana FX. bimanafx.com/acerca-de-bimana-fx"
    ]
  },
  "es": {
    "title": "El arte de flotar",
    "name": "Globos de papel",
    "description": "Dobla un globo de papel, compara dos formas y descubre cómo se elevan los globos.",
    "kind": "Globo de origami · sopla para llenarlo",
    "contents": "En esta lección",
    "start": "Empieza a doblar",
    "print": "Imprime la guía de plegado",
    "check": "Comprueba",
    "need": "Necesitas",
    "book": "Globos de papel en el libro",
    "actualSize": "Imprime al 100 %",
    "rights": "Dibujos y texto © Open Flight. Uso libre en casa y en el aula.",
    "photoRights": "Cada fotografía conserva la licencia indicada en su pie.",
    "foldTitle": "Dobla un globo de papel",
    "foldIntro": "Usa 1 cuadrado de papel fino de origami, de unos 15 cm de lado. Este modelo tradicional también se llama bomba de agua. En esta actividad lo llenamos de aire[[fold]].",
    "steps": [
      {
        "title": "Marca cuatro pliegues",
        "do": "Dobla de esquina a esquina y abre. Repite en la otra diagonal. Da la vuelta al papel. Dóblalo por la mitad de borde a borde en los dos sentidos y abre después de cada pliegue.",
        "check": "Ves una cruz y una X.",
        "fig": "waterbomb-crease"
      },
      {
        "title": "Cierra el cuadrado",
        "do": "Da la vuelta al papel otra vez. Lleva hacia dentro los puntos medios de los bordes izquierdo y derecho y baja el borde superior hasta el inferior. Aplana las capas.",
        "check": "El triángulo apunta hacia delante. El borde ancho queda cerca de ti.",
        "fig": "waterbomb-collapse"
      },
      {
        "title": "Sube las esquinas delanteras",
        "do": "Lleva las 2 esquinas delanteras del borde ancho hasta la punta de arriba. Da la vuelta al triángulo de lado a lado y repite.",
        "check": "Tienes un rombo con las puntas sueltas arriba.",
        "fig": "waterbomb-corners"
      },
      {
        "title": "Forma los bolsillos",
        "do": "Dobla las puntas izquierda y derecha de la capa delantera hasta la línea central. Da la vuelta al papel de lado a lado y repite.",
        "check": "Cada cara tiene 2 solapas laterales. Busca la abertura del bolsillo en el borde de arriba de cada una.",
        "fig": "waterbomb-pockets"
      },
      {
        "title": "Mete las puntas sueltas",
        "do": "Dobla cada punta suelta hacia abajo por su lado. Abre el bolsillo que queda debajo y mete la punta. Repite en la otra cara.",
        "check": "Las 4 puntas siguen dentro cuando aflojas los dedos.",
        "fig": "waterbomb-tuck"
      },
      {
        "title": "Abre el globo",
        "do": "Separa un poco los lados plegados. Busca el agujerito de la punta de abajo y sopla mientras sujetas los lados sin apretar.",
        "check": "El papel plano se abre y forma un globo hueco.",
        "fig": "waterbomb-inflate"
      }
    ],
    "helper": "Si se sale una solapa o cuesta encontrar el agujero, sujeta el papel mientras quien lo está doblando vuelve a meter la punta o a soplar.",
    "science": {
      "title": "Por qué sube un globo",
      "lead": "El aire ocupa espacio y pesa. Un globo aparta parte del aire que lo rodea.",
      "caption": "La flecha hacia arriba señala el empuje. La flecha hacia abajo señala el peso del globo entero.",
      "paragraphs": [
        "La fuerza hacia arriba se llama empuje. Es igual al peso del aire que el globo desplaza. El globo sube si el empuje supera el peso de la envoltura, del aire de dentro y de todo lo que lleva[[buoyancy]].",
        "A una presión parecida, el mismo volumen de aire más cálido pesa menos que el de aire más frío. Esa diferencia puede hacer subir un globo aerostático. Un globo de origami lleno de aire a temperatura ambiente sigue teniendo que sostener su papel[[buoyancy]]."
      ],
      "question": "Señala la envoltura y el aire de dentro. Si la envoltura pesa más y todo lo demás sigue igual, ¿qué flecha debe crecer?"
    },
    "experiment": {
      "title": "¿Cuánto espacio hay dentro?",
      "caption": "Los dos bordes tienen el mismo perímetro. Fíjate en cuánto espacio rodea cada uno.",
      "activity": "Borde redondo, borde cuadrado",
      "steps": [
        "Toma 2 tiras iguales de papel usado y cierra cada una con cinta, solapando los extremos lo mismo. Deja una redonda. Dobla la otra para formar 4 lados iguales.",
        "Apoya los dos bordes en papel cuadriculado y traza sus contornos por dentro. Cuenta los cuadrados enteros y junta las partes de los incompletos para aproximar el total. ¿Qué borde abarca más? Intercambia las formas de las tiras y repite."
      ],
      "explain": "A la misma altura, un tubo recto con una abertura más amplia tiene más espacio dentro. Tus tubos están abiertos por ambos extremos. Sirven para comparar formas en la mesa."
    },
    "history": {
      "title": "De la leyenda a los vuelos documentados",
      "intro": "¿Puedes convertir una hoja de papel en una forma que contenga aire? En distintas partes del mundo, esta idea ha servido para enviar señales, celebrar en grupo y explorar el cielo.",
      "caption": "Un farol, un globo redondeado y un globo geométrico. Compara las formas de los dibujos.",
      "origins": [
        "La tradición china cuenta que Zhuge Liang, también llamado Kongming, usó faroles voladores para enviar mensajes. El relato deja abierta la fecha del primer farol[[pingxi]].",
        "En Lisboa, en 1709, Bartolomeu de Gusmão mostró un pequeño globo de aire caliente ante la corte. En Francia, en 1783, los hermanos Montgolfier hicieron una demostración con un globo de aire caliente. Ese mismo año, dos personas volaron sin amarras en un globo construido para los hermanos[[gusmao]][[montgolfier]]."
      ],
      "traditions": "Por qué se hacen estos globos",
      "places": [
        {
          "title": "Pingxi, Taiwán",
          "paragraphs": [
            "Según un relato local, un farol avisaba de que ya se podía volver a las aldeas. Hoy, durante la fiesta, la gente escribe sus deseos en los faroles[[pingxi]]."
          ]
        },
        {
          "title": "Kamihinokinai, Japón",
          "paragraphs": [
            "Los vecinos se reúnen para dibujar en grandes globos de papel para una fiesta de invierno. El municipio de Semboku documenta que la fiesta se recuperó en 1974 y que su origen es incierto[[semboku]]."
          ]
        },
        {
          "title": "Paracho, México",
          "paragraphs": [
            "En el festival de Cantoya de Michoacán, los artesanos exponen sus globos y comparten sus técnicas en talleres. El festival ha recibido a artistas de Brasil y Colombia[[cantoya]]."
          ]
        },
        {
          "title": "Betanzos, España",
          "paragraphs": [
            "La historia de las fiestas recoge el lanzamiento de un globo de papel durante una celebración de la ciudad en 1814. Más tarde, el globo se incorporó a las fiestas de San Roque[[betanzos]]."
          ]
        }
      ],
      "safety": "Los globos de las fiestas y los faroles voladores se elevan con una llama. Nunca pongas una llama en tu globo de papel.",
      "question": "Dibuja un símbolo o una escena de una fiesta de tu localidad. Imagina que el dibujo rodea el globo que elegiste. ¿En qué parte se juntan los extremos del dibujo?"
    },
    "future": {
      "title": "Los globos de papel hoy",
      "profiles": [
        {
          "title": "Un juguete japonés",
          "paragraphs": [
            "El kamifūsen se hace uniendo piezas de papel fino. Se infla por un agujerito y se juega dándole toques suaves para que suba. Como tu globo, es un juguete lleno de aire corriente[[kamifusen]]."
          ]
        },
        {
          "title": "Un museo que puede flotar",
          "paragraphs": [
            "En el Museo Aero Solar de Aerocene, los participantes unen bolsas de plástico reutilizadas para crear una envoltura con dibujos e historias. El sol calienta el aire de dentro y permite volar sin llevar una llama a bordo[[aerocene]]."
          ]
        },
        {
          "title": "Un globo con forma de animal",
          "paragraphs": [
            "En Colombia, Bimana FX sitúa el origen de su trabajo en los experimentos de Alejandro Uribe con globos solares. Entre sus primeras esculturas hubo una ballena y un pingüino[[bimana]]."
          ]
        }
      ],
      "activity": "Organiza una exposición de globos",
      "project": "Pide a cada persona que dibuje una historia de su localidad en un globo de papel. Exponedlos juntos dentro de casa o en el aula. Con una linterna, compara cuánta luz pasa por 2 tipos de papel desde la misma distancia. ¿En qué papel se ve mejor tu dibujo?",
      "handling": "Deja los globos de origami en el interior, lejos del calor."
    },
    "sourceLabels": [
      "Ministerio del Interior de Taiwán. Pingxi Sky Lantern Festival. taiwangods.moi.gov.tw",
      "Archivo Nacional Torre do Tombo, Portugal. A priestly project to fly. Registro PT/TT/MSLIV/1011.",
      "Museo Nacional del Aire y el Espacio del Smithsonian. Du Globe Aerostatique. si.edu/object/nasm_A19680097000",
      "Municipio de Semboku. Paper Balloon Festival of Kamihinokinai. city.semboku.akita.jp",
      "Secretaría de Cultura de México. Cantoya Fiesta y Color. sic.cultura.gob.mx, ficha 936.",
      "Centro de Investigación Glenn de la NASA. Buoyancy: Archimedes Principle. grc.nasa.gov",
      "Museo Americano de Historia Natural. Thinking in 3-D: Waterbomb Instructions. amnh.org",
      "Aerocene. Museo Aero Solar. aerocene.org/museo-aero-solar",
      "Ichiro Fukumori. Kamifusen, the self-inflating Japanese paper balloon. Physics Today. doi.org/10.1063/PT.3.3437",
      "Fiestas de San Roque de Betanzos. Historia: El Globo. festasdesanroquebetanzos.gal",
      "Bimana FX. Historia de Bimana FX. bimanafx.com/acerca-de-bimana-fx"
    ]
  },
  "ru": {
    "title": "Искусство парить",
    "name": "Бумажные шары",
    "description": "Сложите бумажный шар, сравните две формы и узнайте, почему воздушные шары поднимаются.",
    "kind": "Шар оригами · надуть воздухом",
    "contents": "В этом уроке",
    "start": "Начать складывать",
    "print": "Распечатать инструкцию",
    "check": "Проверка",
    "need": "Понадобится",
    "book": "Бумажные шары в книге",
    "actualSize": "Печатайте в масштабе 100%",
    "rights": "Текст и рисунки © Open Flight. Бесплатно для дома и класса.",
    "photoRights": "Каждая фотография распространяется на условиях, указанных в подписи к ней.",
    "foldTitle": "Сложите бумажный шар",
    "foldIntro": "Возьмите 1 квадрат тонкой бумаги для оригами со стороной около 15 см. Эту традиционную модель ещё называют водяной бомбочкой. В этом опыте наполните её воздухом[[fold]].",
    "steps": [
      {
        "title": "Наметьте четыре сгиба",
        "do": "Сложите лист угол к углу и разверните. Повторите по другой диагонали. Переверните лист. Сложите его пополам в обоих направлениях, совмещая края и раскрывая после каждого сгиба.",
        "check": "Видны крест и буква X.",
        "fig": "waterbomb-crease"
      },
      {
        "title": "Сложите квадрат в треугольник",
        "do": "Снова переверните лист. Сведите середины левого и правого краёв внутрь и опустите верхний край к нижнему. Пригладьте слои.",
        "check": "Вершина треугольника направлена от вас. Широкий край ближе к вам.",
        "fig": "waterbomb-collapse"
      },
      {
        "title": "Поднимите передние углы",
        "do": "Поднимите 2 передних угла широкого края к верхней вершине. Переверните треугольник слева направо и повторите.",
        "check": "Получился ромб со свободными кончиками наверху.",
        "fig": "waterbomb-corners"
      },
      {
        "title": "Сделайте кармашки",
        "do": "Согните левую и правую вершины переднего слоя к средней линии. Переверните модель слева направо и повторите.",
        "check": "На каждой стороне по 2 боковых клапана. Найдите вход в кармашек вдоль верхнего края каждого клапана.",
        "fig": "waterbomb-pockets"
      },
      {
        "title": "Заправьте свободные кончики",
        "do": "Загните каждый свободный кончик вниз со своей стороны. Откройте кармашек под ним и вставьте туда кончик. Повторите с другой стороны.",
        "check": "Все 4 кончика держатся, если ослабить пальцы.",
        "fig": "waterbomb-tuck"
      },
      {
        "title": "Раскройте шар",
        "do": "Слегка раздвиньте сложенные стороны. Найдите отверстие в нижней вершине и подуйте в него, легко придерживая бока.",
        "check": "Плоская заготовка раскрывается, и внутри появляется полость.",
        "fig": "waterbomb-inflate"
      }
    ],
    "helper": "Если клапан выскальзывает или отверстие трудно найти, придержите бумагу и дайте ребёнку ещё раз заправить кончик или подуть.",
    "science": {
      "title": "Почему шар поднимается",
      "lead": "Воздух занимает место и имеет вес. Шар вытесняет часть воздуха вокруг себя.",
      "caption": "Стрелка вверх показывает выталкивающую силу, стрелка вниз — вес всего шара.",
      "paragraphs": [
        "Воздух толкает шар вверх. Эта выталкивающая сила равна весу вытесненного воздуха. Шар поднимается, если она больше общего веса оболочки, воздуха внутри и всего груза[[buoyancy]].",
        "При примерно одинаковом давлении тёплый воздух весит меньше, чем такой же объём холодного. Эта разница помогает воздушному шару подняться. У шара оригами с воздухом комнатной температуры остаётся вес самой бумаги[[buoyancy]]."
      ],
      "question": "Покажите оболочку и воздух внутри. Если оболочка станет тяжелее, а всё остальное останется прежним, какая стрелка удлинится?"
    },
    "experiment": {
      "title": "Сколько места внутри?",
      "caption": "Длина обоих ободков одинакова. Посмотрите, какую площадь охватывает каждый.",
      "activity": "Круглый и квадратный ободки",
      "steps": [
        "Возьмите 2 одинаковые полоски бумаги и склейте концы каждой скотчем с одинаковым нахлёстом. Одну оставьте круглой. На другой сделайте сгибы, чтобы получить 4 равные стороны.",
        "Поставьте оба ободка на бумагу в клетку и обведите их изнутри. Посчитайте целые клетки и сложите части неполных клеток на глаз. Какая площадь больше? Поменяйте формы полосок и повторите."
      ],
      "explain": "При одинаковой высоте у прямой трубки с большей площадью отверстия больше объём. Ваши трубки открыты с обоих концов. С ними удобно сравнивать формы на столе."
    },
    "history": {
      "title": "От легенды к первым записям о полётах",
      "intro": "Можно ли превратить лист бумаги в оболочку, которая вмещает воздух? В разных странах эта идея помогала подавать сигналы, отмечать праздники и исследовать небо.",
      "caption": "Фонарик, округлый шар и многогранный шар. Сравните их формы на рисунках.",
      "origins": [
        "По китайскому преданию, Чжугэ Лян, которого также звали Кунмином, передавал сообщения с помощью небесных фонариков. Когда появился первый такой фонарик, точно неизвестно[[pingxi]].",
        "В Лиссабоне в 1709 году Бартоломеу ди Гужман показал небольшой шар с горячим воздухом при королевском дворе. Во Франции в 1783 году свой шар показали братья Монгольфье. В том же году на шаре, построенном для братьев, два человека совершили свободный полёт[[gusmao]][[montgolfier]]."
      ],
      "traditions": "Зачем люди делают шары",
      "places": [
        {
          "title": "Пинси, Тайвань",
          "paragraphs": [
            "По местному преданию, фонарик подавал знак, что люди могут вернуться в свои деревни. Сегодня на празднике люди пишут на фонариках пожелания[[pingxi]]."
          ]
        },
        {
          "title": "Камихинокинай, Япония",
          "paragraphs": [
            "К зимнему празднику соседи вместе рисуют на больших бумажных шарах. По сведениям города Сэмбоку, праздник возродили в 1974 году, а когда он возник, точно неизвестно[[semboku]]."
          ]
        },
        {
          "title": "Парачо, Мексика",
          "paragraphs": [
            "На фестивале шаров Кантоя в штате Мичоакан мастера выставляют свои работы и делятся приёмами на занятиях. На фестиваль приезжали мастера из Бразилии и Колумбии[[cantoya]]."
          ]
        },
        {
          "title": "Бетансос, Испания",
          "paragraphs": [
            "В истории местного праздника описан запуск бумажного шара на городском торжестве в 1814 году. Позже запуск стал частью праздника в честь святого Роха[[betanzos]]."
          ]
        }
      ],
      "safety": "Праздничные шары и небесные фонарики поднимает пламя. Никогда не подносите огонь к своему бумажному шару.",
      "question": "Нарисуйте символ или сцену с праздника в вашем городе. Представьте, что рисунок оборачивается вокруг выбранного шара. Где встретятся края рисунка?"
    },
    "future": {
      "title": "Бумажные шары сегодня",
      "profiles": [
        {
          "title": "Японская игрушка",
          "paragraphs": [
            "Шар камифусэн собирают из кусочков тонкой бумаги. Его надувают через маленькое отверстие и лёгкими хлопками подбрасывают вверх. Как и ваш шар, это игрушка с обычным воздухом внутри[[kamifusen]]."
          ]
        },
        {
          "title": "Музей, который может парить",
          "paragraphs": [
            "Для проекта Museo Aero Solar участники Aerocene соединяют использованные пластиковые пакеты в оболочку с рисунками и историями. Солнце нагревает воздух внутри, и конструкция может подняться без пламени на борту[[aerocene]]."
          ]
        },
        {
          "title": "Шар в форме животного",
          "paragraphs": [
            "Колумбийская команда Bimana FX ведёт историю своей работы от опытов Алехандро Урибе с солнечными шарами. Среди его первых скульптур были кит и пингвин[[bimana]]."
          ]
        }
      ],
      "activity": "Устройте выставку бумажных шаров",
      "project": "Предложите каждому нарисовать на бумажном шаре историю о вашем городе. Соберите шары на выставке в помещении. Посветите фонариком с одинакового расстояния на 2 вида бумаги. На какой бумаге рисунок лучше виден?",
      "handling": "Держите бумажные шары в помещении вдали от источников тепла."
    },
    "sourceLabels": [
      "Министерство внутренних дел Тайваня. Pingxi Sky Lantern Festival. taiwangods.moi.gov.tw",
      "Национальный архив Португалии Торре-ду-Томбу. A priestly project to fly. Шифр PT/TT/MSLIV/1011.",
      "Национальный музей авиации и космонавтики Смитсоновского института. Du Globe Aerostatique. si.edu/object/nasm_A19680097000",
      "Город Сэмбоку. Paper Balloon Festival of Kamihinokinai. city.semboku.akita.jp",
      "Министерство культуры Мексики. Cantoya Fiesta y Color. sic.cultura.gob.mx, запись 936.",
      "Исследовательский центр НАСА имени Гленна. Buoyancy: Archimedes Principle. grc.nasa.gov",
      "Американский музей естественной истории. Thinking in 3-D: Waterbomb Instructions. amnh.org",
      "Aerocene. Museo Aero Solar. aerocene.org/museo-aero-solar",
      "Итиро Фукумори. Kamifusen, the self-inflating Japanese paper balloon. Physics Today. doi.org/10.1063/PT.3.3437",
      "Fiestas de San Roque de Betanzos. Historia: El Globo. festasdesanroquebetanzos.gal",
      "Bimana FX. Historia de Bimana FX. bimanafx.com/acerca-de-bimana-fx"
    ]
  }
}

const sources = [
  {
    "id": "pingxi",
    "url": "https://taiwangods.moi.gov.tw/html/landscape_EN/1_0011.aspx?i=6"
  },
  {
    "id": "gusmao",
    "url": "https://tesourosdigitaiseuropeus.dglab.gov.pt/2021/06/18/edt3-a-priestly-project-to-fly/"
  },
  {
    "id": "montgolfier",
    "url": "https://www.si.edu/object/nasm_A19680097000"
  },
  {
    "id": "semboku",
    "url": "https://www.city.semboku.akita.jp/en/sightseeing/spot/06_kamifuusen.html"
  },
  {
    "id": "cantoya",
    "url": "https://sic.cultura.gob.mx/ficha.php?table=festival&table_id=936"
  },
  {
    "id": "buoyancy",
    "url": "https://www.grc.nasa.gov/www/k-12/WindTunnel/Activities/buoy_Archimedes.html"
  },
  {
    "id": "fold",
    "url": "https://www.amnh.org/content/download/262065/4454040/file/waterbomb-origami.pdf"
  },
  {
    "id": "aerocene",
    "url": "https://aerocene.org/museo-aero-solar/"
  },
  {
    "id": "kamifusen",
    "url": "https://doi.org/10.1063/PT.3.3437"
  },
  {
    "id": "betanzos",
    "url": "https://festasdesanroquebetanzos.gal/es/historia/"
  },
  {
    "id": "bimana",
    "url": "https://www.bimanafx.com/acerca-de-bimana-fx/"
  }
]

export const balloonReferences = lang => ({
  id: 'paper-balloons',
  references: sources.map((source, index) => ({ ...source, label: balloonText[lang].sourceLabels[index] })),
})
