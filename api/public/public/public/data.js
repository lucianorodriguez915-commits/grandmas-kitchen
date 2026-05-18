const DB = {
  Italy: {
    flag: '🇮🇹',
    regions: {
      Sicilia: {
        name: 'Pasta alla Norma', nameEN: 'Pasta alla Norma',
        emoji: '🍆', tags: ['veg'],
        origin: 'Catania, Sicilia', time: 45,
        diff: { es: 'Media', en: 'Medium' },
        story: {
          es: 'Esta pasta lleva el nombre de la ópera "Norma" de Bellini. Cuenta la leyenda que un escritor catanés, al probarla, exclamó "È una Norma!" comparándola con la obra maestra del compositor. Ogni nonna siciliana tiene su versione segreta.',
          en: 'This pasta is named after Bellini\'s opera "Norma." Legend has it that a Catanese writer, upon tasting it, exclaimed "È una Norma!" — comparing it to the composer\'s masterpiece. Every Sicilian grandma has her secret version.'
        },
        ingredients: [
          { amt: '400 g', name: { es: 'pasta rigatoni', en: 'rigatoni pasta' }, alt: null },
          { amt: '2', name: { es: 'berenjenas medianas', en: 'medium eggplants' }, alt: { es: 'Podés reemplazar por zucchini si no encontrás berenjenas de buena calidad.', en: 'You can substitute with zucchini if you can\'t find good-quality eggplants.' } },
          { amt: '400 g', name: { es: 'tomates perita', en: 'plum tomatoes' }, alt: { es: 'Tomates en lata (passata) funcionan igual de bien.', en: 'Canned tomatoes (passata) work just as well.' } },
          { amt: '100 g', name: { es: 'ricota salata rallada', en: 'grated ricotta salata' }, alt: { es: 'Queso de cabra seco o ricota común bien escurrida con sal.', en: 'Dry goat cheese or well-drained fresh ricotta with salt.' } },
          { amt: '4', name: { es: 'dientes de ajo', en: 'garlic cloves' }, alt: null },
          { amt: 'c/n', name: { es: 'albahaca fresca', en: 'fresh basil' }, alt: { es: 'Orégano seco si no hay albahaca.', en: 'Dried oregano if no basil available.' } },
        ],
        steps: {
          es: ['Cortá las berenjenas en cubos, espolvoreá con sal gruesa y dejá reposar 20 min. Secá con papel.', 'Freí las berenjenas en aceite abundante hasta dorarlas. Reservá.', 'Sofreí el ajo picado, agregá los tomates troceados y cocinás 15–20 min.', 'Cociná la pasta al dente. Guardá un cucharón del agua de cocción.', 'Mezclá pasta, salsa, berenjenas y agua de cocción. Servís con ricota rallada y albahaca.'],
          en: ['Cut eggplants into cubes, sprinkle with coarse salt and let rest 20 min. Pat dry.', 'Fry eggplants in plenty of oil until golden. Set aside.', 'Sauté minced garlic, add chopped tomatoes and cook 15–20 min.', 'Cook pasta al dente. Save a ladle of cooking water.', 'Toss pasta with sauce, eggplant and cooking water. Serve with ricotta and basil.']
        }
      },
      Toscana: {
        name: 'Ribollita', nameEN: 'Ribollita',
        emoji: '🥣', tags: ['veg', 'vegan', 'tacc'],
        origin: 'Florencia, Toscana', time: 90,
        diff: { es: 'Fácil', en: 'Easy' },
        story: {
          es: 'Ribollita significa "re-hervida". Era la sopa de los campesinos toscanos que recalentaban las sobras del día anterior. El pan duro era parte esencial — una filosofía de no desperdiciar nada.',
          en: 'Ribollita means "re-boiled." It was the soup of Tuscan peasants who reheated the previous day\'s leftovers. Stale bread was essential — a philosophy of wasting nothing.'
        },
        ingredients: [
          { amt: '200 g', name: { es: 'pan toscano duro', en: 'stale Tuscan bread' }, alt: { es: 'Cualquier pan rústico del día anterior.', en: 'Any rustic day-old bread.' } },
          { amt: '400 g', name: { es: 'porotos cannellini', en: 'cannellini beans' }, alt: { es: 'Alubias blancas o cualquier legumbre blanca cocida.', en: 'White beans or any cooked white legume.' } },
          { amt: '½', name: { es: 'repollo negro (cavolo nero)', en: 'Tuscan kale (cavolo nero)' }, alt: { es: 'Kale, acelga o espinaca son buenos sustitutos.', en: 'Kale, chard or spinach are good substitutes.' } },
          { amt: '2', name: { es: 'zanahorias', en: 'carrots' }, alt: null },
          { amt: '1', name: { es: 'cebolla', en: 'onion' }, alt: null },
        ],
        steps: {
          es: ['Hacé un sofrito con cebolla, zanahoria y apio en aceite generoso, 10 min a fuego bajo.', 'Agregá tomates troceados y cociná 10 min más.', 'Sumá las verduras de hoja y los porotos. Cubrí con agua y cociná 40 min.', 'Incorporá el pan en trozos. Revolvé hasta que se deshaga parcialmente.', 'Mejor al día siguiente: recalentala lentamente y servís con aceite de oliva crudo.'],
          en: ['Make a soffritto with onion, carrot and celery in generous oil, 10 min on low heat.', 'Add chopped tomatoes and cook 10 more minutes.', 'Add leafy greens and beans. Cover with water and cook 40 min.', 'Add bread in pieces. Stir until partially dissolved.', 'Best the next day: reheat slowly and serve with raw olive oil.']
        }
      },
    }
  },
  Japan: {
    flag: '🇯🇵',
    regions: {
      Osaka: {
        name: 'Takoyaki', nameEN: 'Takoyaki',
        emoji: '🐙', tags: [],
        origin: 'Osaka, Kansai', time: 30,
        diff: { es: 'Media', en: 'Medium' },
        story: {
          es: 'Osaka se llama "la cocina de Japón". El takoyaki fue inventado en 1935 y hoy es el snack de cualquier esquina de Namba. Las mejores versiones son crocantes por fuera, líquidas por dentro.',
          en: 'Osaka is called "Japan\'s kitchen." Takoyaki was invented in 1935 and is now found on every corner of Namba. The best versions are crispy outside, liquid inside.'
        },
        ingredients: [
          { amt: '200 g', name: { es: 'harina de trigo', en: 'wheat flour' }, alt: null },
          { amt: '2', name: { es: 'huevos', en: 'eggs' }, alt: null },
          { amt: '600 ml', name: { es: 'dashi (caldo de bonito)', en: 'dashi (bonito stock)' }, alt: { es: 'Caldo de pollo suave o agua con pizca de salsa de soja.', en: 'Light chicken stock or water with a dash of soy sauce.' } },
          { amt: '150 g', name: { es: 'pulpo cocido en cubos', en: 'cooked octopus, diced' }, alt: { es: 'Camarones cocidos picados o trozos de surimi.', en: 'Chopped cooked shrimp or surimi pieces.' } },
          { amt: 'c/n', name: { es: 'mayonesa japonesa (Kewpie)', en: 'Japanese mayo (Kewpie)' }, alt: { es: 'Mayonesa común — la japonesa es más suave y dulce.', en: 'Regular mayo — Japanese mayo is softer and slightly sweeter.' } },
        ],
        steps: {
          es: ['Mezclá harina, huevos y dashi hasta obtener masa líquida sin grumos.', 'Calentá la takoyaki-ki (plancha con moldes) bien engrasada.', 'Llenás los moldes con masa, ponés pulpo y cubrís con más masa.', 'Cuando los bordes cuajen, girás cada bolita 90° con un palillo — es la técnica clave.', 'Seguís girando hasta que queden esferas doradas. Servís con salsas y katsuobushi.'],
          en: ['Mix flour, eggs and dashi into a smooth batter.', 'Heat a well-greased takoyaki pan (hemispherical molds).', 'Fill molds with batter, add octopus, cover with more batter.', 'When edges set, turn each ball 90° with a skewer — this is the key technique.', 'Keep turning until golden spheres form. Serve with sauces and katsuobushi.']
        }
      },
    }
  },
  Mexico: {
    flag: '🇲🇽',
    regions: {
      Oaxaca: {
        name: 'Mole Negro', nameEN: 'Black Mole',
        emoji: '🫙', tags: ['tacc'],
        origin: 'Valles Centrales, Oaxaca', time: 180,
        diff: { es: 'Avanzada', en: 'Advanced' },
        story: {
          es: 'Oaxaca es la tierra de los siete moles. El negro es el más complejo: lleva más de 30 ingredientes y puede tomar días. Cada familia guarda su receta celosamente — es el plato de las bodas y fiestas grandes.',
          en: 'Oaxaca is the land of seven moles. The black mole is the most complex, with over 30 ingredients. Every family guards their recipe jealously — it\'s the dish for weddings and big celebrations.'
        },
        ingredients: [
          { amt: '6', name: { es: 'chiles mulato secos', en: 'dried mulato chiles' }, alt: { es: 'Mitad chile ancho + mitad chile pasilla como combinación más cercana.', en: 'Half ancho + half pasilla chile is the closest combination.' } },
          { amt: '1', name: { es: 'tortilla quemada', en: 'charred tortilla' }, alt: { es: 'Pan tostado al punto casi negro — da el color y amargor característico.', en: 'Toast bread until nearly black — gives the characteristic color and bitterness.' } },
          { amt: '50 g', name: { es: 'chocolate amargo (cacao oaxaqueño)', en: 'bitter chocolate (Oaxacan cacao)' }, alt: { es: 'Chocolate al 70% o cacao puro sin azúcar.', en: '70% dark chocolate or pure unsweetened cacao.' } },
          { amt: '1', name: { es: 'pollo entero trozado', en: 'whole chicken, cut up' }, alt: null },
        ],
        steps: {
          es: ['Desvenás y tostás los chiles en comal seco hasta que humeen. Hidratás en agua caliente 20 min.', 'Quemás la tortilla directamente en la llama hasta carbonizar. Reservás.', 'Sofreís cebolla, ajo y tomates. Tostás por separado semillas de ajonjolí y pepitas.', 'Licuás en etapas hasta obtener salsa muy fina. Freís en olla con manteca caliente 15 min.', 'Agregás caldo, chocolate y sal. Cociná 1.5 horas a fuego muy suave. Incorporás el pollo los últimos 20 min.'],
          en: ['Devein and toast chiles on dry comal until they smoke. Soak in hot water 20 min.', 'Char the tortilla directly over flame until carbonized. Set aside.', 'Sauté onion, garlic and tomatoes. Toast sesame seeds and pepitas separately.', 'Blend in stages until very smooth sauce. Fry in pot with hot lard 15 min.', 'Add stock, chocolate and salt. Cook 1.5 hours on very low heat. Add chicken last 20 min.']
        }
      },
    }
  },
  Argentina: {
    flag: '🇦🇷',
    regions: {
      'Buenos Aires': {
        name: 'Milanesa a la Napolitana', nameEN: 'Milanese Napolitana',
        emoji: '🥩', tags: [],
        origin: 'Buenos Aires', time: 35,
        diff: { es: 'Fácil', en: 'Easy' },
        story: {
          es: 'La milanesa llegó con los inmigrantes italianos, pero los porteños le agregaron salsa de tomate, jamón y queso — algo inexistente en Italia. La "napolitana" es 100% invención argentina: un orgulloso malentendido culinario.',
          en: 'The milanesa came with Italian immigrants, but porteños added tomato sauce, ham and cheese — something that doesn\'t exist in Italy. The "napolitana" is 100% Argentine invention: a proud culinary misunderstanding.'
        },
        ingredients: [
          { amt: '4', name: { es: 'bisteces de nalga o peceto', en: 'beef cutlets (top round)' }, alt: null },
          { amt: '2', name: { es: 'huevos', en: 'eggs' }, alt: null },
          { amt: '200 g', name: { es: 'pan rallado', en: 'breadcrumbs' }, alt: { es: 'Panko japonés para más crocante.', en: 'Japanese panko for extra crunch.' } },
          { amt: '4 fetas', name: { es: 'jamón cocido', en: 'cooked ham' }, alt: null },
          { amt: '4 fetas', name: { es: 'queso mozzarella o cuartirolo', en: 'mozzarella or mild melting cheese' }, alt: { es: 'Cualquier queso de buena fusión: fontina, provolone, Port Salut.', en: 'Any good melting cheese: fontina, provolone, Port Salut.' } },
          { amt: '200 g', name: { es: 'salsa de tomate', en: 'tomato sauce' }, alt: null },
        ],
        steps: {
          es: ['Pasás la carne por huevo batido con ajo y perejil, luego por pan rallado. Apretás bien.', 'Freís en aceite abundante y caliente 3–4 min por lado hasta que estén doradas.', 'Colocás las milanesas en fuente para horno. Ponés encima salsa de tomate.', 'Cubrís con una feta de jamón y una de queso.', 'Gratinás en el horno hasta que el queso burbujee y se dore. Servís inmediatamente.'],
          en: ['Coat beef in beaten egg with garlic and parsley, then in breadcrumbs. Press firmly.', 'Fry in plenty of hot oil 3–4 min per side until golden.', 'Place milanesas in a baking dish. Spoon tomato sauce on top.', 'Cover each with a slice of ham and a slice of cheese.', 'Broil until cheese bubbles and browns. Serve immediately.']
        }
      },
      Córdoba: {
        name: 'Chanfaina Cordobesa', nameEN: 'Córdoba Chanfaina',
        emoji: '🍲', tags: ['tacc'],
        origin: 'Sierras de Córdoba', time: 60,
        diff: { es: 'Media', en: 'Medium' },
        story: {
          es: 'La chanfaina es un guiso de achuras traído por inmigrantes españoles, adoptado con maíz y pimientos locales. Comida de campo, de los días de matanza, cuando no se desperdiciaba nada del animal.',
          en: 'Chanfaina is an offal stew brought by Spanish immigrants, adopted with local corn and peppers. It\'s farm food, from slaughter days, when nothing of the animal went to waste.'
        },
        ingredients: [
          { amt: '500 g', name: { es: 'menudencias (riñón, corazón, hígado)', en: 'offal (kidney, heart, liver)' }, alt: { es: 'Podés usar solo un tipo, o reemplazar el hígado por carne de cerdo.', en: 'You can use just one type, or substitute liver with pork.' } },
          { amt: '2', name: { es: 'cebollas', en: 'onions' }, alt: null },
          { amt: '200 g', name: { es: 'choclo desgranado', en: 'corn kernels' }, alt: { es: 'Maíz en lata escurrido funciona perfectamente.', en: 'Drained canned corn works perfectly.' } },
          { amt: '2', name: { es: 'pimientos rojos', en: 'red bell peppers' }, alt: null },
        ],
        steps: {
          es: ['Lavás bien las achuras con agua fría y limón. Cortás en cubos — cada una tiene diferente tiempo de cocción.', 'Sofreís cebolla y pimiento hasta transparentar. Agregás tomate troceado.', 'Incorporás primero el corazón (tarda más), luego el riñón, al final el hígado (solo 5–7 min).', 'Sumás el choclo y las especias. Cociná 15 min a fuego suave.', 'Servís con pan crujiente o arroz blanco.'],
          en: ['Wash offal well with cold water and lemon. Cut into cubes — each has a different cooking time.', 'Sauté onion and pepper until soft. Add chopped tomato.', 'Add heart first (longest), then kidney, liver last (only 5–7 min).', 'Add corn and spices. Cook 15 min on low heat.', 'Serve with crusty bread or white rice.']
        }
      },
    }
  },
  Morocco: {
    flag: '🇲🇦',
    regions: {
      Marrakech: {
        name: 'Tagine de Pollo', nameEN: 'Chicken Tagine',
        emoji: '🫕', tags: ['tacc'],
        origin: 'Marrakech, Tensift-Al Haouz', time: 75,
        diff: { es: 'Fácil', en: 'Easy' },
        story: {
          es: 'El tagine es tanto la cazuela de barro como el guiso. El limón encurtido es uno de los ingredientes más importantes de la cocina marroquí — cada abuela tiene su barreño de limones curtiéndose en sal durante semanas.',
          en: 'The tagine is both the clay pot and the stew. Preserved lemon is one of the most important ingredients in Moroccan cooking — every grandmother has her barrel of lemons curing in salt for weeks.'
        },
        ingredients: [
          { amt: '1', name: { es: 'pollo trozado', en: 'whole chicken, cut up' }, alt: null },
          { amt: '2', name: { es: 'limones encurtidos', en: 'preserved lemons' }, alt: { es: 'Hacelos vos: limones en cuartos cubiertos de sal gruesa en frasco, 3 semanas. O ralladura + jugo fresco.', en: 'Make your own: quartered lemons covered in coarse salt in a jar, 3 weeks. Or use fresh zest + juice.' } },
          { amt: '1 cdita.', name: { es: 'ras el hanout', en: 'ras el hanout' }, alt: { es: 'Mezcla casera: canela + cúrcuma + coriandro + comino + jengibre + pimienta.', en: 'Homemade mix: cinnamon + turmeric + coriander + cumin + ginger + pepper.' } },
          { amt: '200 g', name: { es: 'aceitunas verdes', en: 'green olives' }, alt: { es: 'Aceitunas mixtas funcionan bien.', en: 'Mixed olives work well.' } },
        ],
        steps: {
          es: ['Marinás el pollo con ras el hanout, sal, pimienta y aceite. Mínimo 30 min.', 'Sofreís cebolla en anillos en el tagine hasta transparentar.', 'Agregás el pollo y dorás por todos lados. Sumás un vaso de agua o caldo.', 'Cociná tapado a fuego muy suave 45 min. Incorporás el limón y las aceitunas los últimos 15 min.', 'Servís con cuscús o pan khobz, con cilantro fresco.'],
          en: ['Marinate chicken with ras el hanout, salt, pepper and oil. At least 30 min.', 'Sauté sliced onion rings in the tagine until soft.', 'Add chicken and brown on all sides. Add a glass of water or stock.', 'Cook covered on very low heat 45 min. Add lemon and olives last 15 min.', 'Serve with couscous or khobz bread, with fresh cilantro.']
        }
      },
    }
  },
  India: {
    flag: '🇮🇳',
    regions: {
      Punjab: {
        name: 'Dal Makhani', nameEN: 'Dal Makhani',
        emoji: '🫘', tags: ['veg'],
        origin: 'Amritsar, Punjab', time: 120,
        diff: { es: 'Media', en: 'Medium' },
        story: {
          es: 'El dal makhani es el alma de la cocina punjabí. Originalmente se cocinaba toda la noche en barro al calor de las brasas moribundas. La cremosidad viene de la manteca y la crema — un plato que el norte de India considera casi sagrado.',
          en: 'Dal makhani is the soul of Punjabi cooking. Originally it cooked overnight in clay pots over dying embers. Its creaminess comes from butter and cream — a dish northern India considers almost sacred.'
        },
        ingredients: [
          { amt: '250 g', name: { es: 'lentejas negras (urad dal)', en: 'black lentils (urad dal)' }, alt: { es: 'Lentejas pardas o marrones — el color cambia pero el sabor es similar.', en: 'Brown lentils — color changes but flavor is similar.' } },
          { amt: '100 g', name: { es: 'porotos rojos (kidney beans)', en: 'kidney beans' }, alt: null },
          { amt: '50 g', name: { es: 'manteca', en: 'butter' }, alt: null },
          { amt: '100 ml', name: { es: 'crema de leche', en: 'heavy cream' }, alt: { es: 'Crema de coco para versión sin lácteos.', en: 'Coconut cream for dairy-free version.' } },
          { amt: '1 cdita.', name: { es: 'garam masala', en: 'garam masala' }, alt: { es: 'Mezcla de coriandro + comino + cardamomo + canela en polvo.', en: 'Mix of coriander + cumin + cardamom + cinnamon powder.' } },
        ],
        steps: {
          es: ['Remojás las lentejas y porotos toda la noche. Cociná en olla a presión 30–40 min.', 'En otra olla, sofreís cebolla en manteca hasta dorar. Agregás jengibre, ajo y especias.', 'Sumás tomates triturados y cocinás 15 min hasta que la salsa espese.', 'Incorporás las lentejas cocidas a la salsa. Mezclás bien y cociná 30 min a fuego suave.', 'Terminás con manteca y crema. Removés y servís con naan o arroz basmati.'],
          en: ['Soak lentils and beans overnight. Cook in pressure cooker 30–40 min.', 'In another pot, sauté onion in butter until golden. Add ginger, garlic and spices.', 'Add crushed tomatoes and cook 15 min until sauce thickens.', 'Add cooked lentils to the sauce. Mix well and cook 30 min on low heat.', 'Finish with butter and cream. Stir and serve with naan or basmati rice.']
        }
      },
    }
  },
};
