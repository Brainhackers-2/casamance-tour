import { Location, Activity, Testimonial, Region, Guide, Accommodation, Dish, Drink, RegionDiscovery } from './types';

export const REGIONS: Region[] = ['Basse-Casamance', 'Moyenne-Casamance', 'Haute-Casamance'];

// 1. BANNIÈRES ACCUEIL (HERO) - URLs EXCLUSIVES
export const HERO_SLIDES = [
  {
    image: "https://5afe5a211849786b420d348fdaea7d74.cdn.bubble.io/f1722522911734x967238509210139600/Photo%20Excursion%20-%202024-08-01T162327.398-min.png",
    tag: "Bienvenue au pays de la Teranga",
    title: "La Casamance",
    subtitle: "Le Jardin Secret du Sénégal",
    desc: "De la mangrove sauvage aux traditions séculaires, explorez la région la plus mystique et généreuse du Sénégal."
  },
  {
    image: "https://i.pinimg.com/1200x/06/55/0c/06550cedb991bc5c286c389f9433a7f1.jpg",
    tag: "Détente & Sérénité",
    title: "Cap Skirring",
    subtitle: "Le Paradis Blanc",
    desc: "Évadez-vous sur des kilomètres de sable fin bordés de cocotiers, là où l'océan embrasse la douceur de vivre."
  },
  {
    image: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcRz1EKDLk65cJ5w6LoeRS7hghqpP8Aq7Yb-dc-Djycj-YiWOkLRcrk9zE1USo6Ih5EmGaVKJEXJwa0hm9zfnXX12C0&s=19",
    tag: "Immersion Culturelle",
    title: "Île de Carabane",
    subtitle: "L'Histoire au fil de l'eau",
    desc: "Voyagez dans le temps sur cette île sans voiture, véritable sanctuaire de paix et vestige de l'histoire coloniale."
  },
  {
    image: "https://reseau-iles-casamance.org/wp-content/uploads/2023/12/Pelicans-scaled.jpg",
    tag: "Nature Sauvage",
    title: "Les Bolongs",
    subtitle: "Labyrinthe Aquatique",
    desc: "Glissez silencieusement en pirogue à travers les mangroves pour observer une biodiversité unique au monde."
  }
];

// 2. GALERIE PHOTO
const GALLERY_IMAGE_URLS = [
  "https://pourquoijaimelesenegal.com/images/pjls/sejourner/007-plat-cest-bon-de-la-casamance-article.webp",
  "https://i.ytimg.com/vi/5U7hTImr1PQ/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGHIgVCg2MA8=&rs=AOn4CLA48ikjH98bHb7O83q6Sicuv5dTDA",
  "https://www.sunugox.info/wp-content/uploads/2025/12/IMG_2840-1024x682.jpeg",
  "https://kumakonda.es/wp-content/uploads/2024/05/Casamance-3.jpg.webp",
  "https://guide-ads.com/wp-content/uploads/2024/07/Linitiation-en-Casamance-8-819x1024.jpg",
  "https://live.staticflickr.com/5463/8982841966_062c56c647_b.jpg",
  "https://img.lemde.fr/2022/08/03/0/0/5905/3937/664/0/75/0/8655e85_1659534928750-sei-lection-mangue-le-monde-1-09.jpg",
  "https://i.pinimg.com/736x/84/fa/5c/84fa5c8d320d77d3e4ffc3696c9f4877.jpg",
  "https://i.pinimg.com/736x/0f/3a/58/0f3a58a936fe15dfacb8e0e7c40fe48f.jpg",
  "https://i.pinimg.com/736x/dc/d0/91/dcd091e6c69bcfcf90c243dc56f987d3.jpg",
  "https://i.pinimg.com/1200x/18/88/fb/1888fb771636014a4534f7d7b57cf13b.jpg",
  "https://images2.bovpg.net/r/media/1/5/6/2/3/562386.jpg",
  "https://discover-senegal.com/wp-content/uploads/2019/05/randonnee_en_casamance_0.jpg",
  "https://discover-senegal.com/wp-content/uploads/2019/05/ornithologie_casamance.jpg",
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/04/9b/05/11/getlstd-property-photo.jpg?w=1200&h=-1&s=1",
  "https://www.au-senegal.com/IMG/jpg/campement_aljowe_oussouye_fev_18_17_.jpg",
  "https://www.casamancevtt.com/wp-content/uploads/2023/06/EFOK-LUTTE-BATTEUR.jpg",
  "https://www.destimed.fr/wp-content/uploads/2023/11/P6-1024x819.png",
  "https://static.fram.fr/photos/vacances-senegal/dakar/royal-horizon-baobab-coralia-casamance-authentique--extension-kappa-club-royal-horizon-baobab_756110_pgbighd.jpg",
  "https://images3.bovpg.net/r/media/1/5/7/2/1/57213.jpg",
  "https://i0.wp.com/www.senegal-shuttle.com/wp-content/uploads/2024/03/Music-and-dance.jpg?resize=522%2C295&ssl=1",
  "https://discover-senegal.com/wp-content/uploads/2019/05/jet-ski.jpg"
];

export const GALLERY_ITEMS = [
  { id: 1, title: "Vie au Port", desc: "Ziguinchor s'éveille.", img: "https://i.pinimg.com/1200x/54/f2/7f/54f27fd4414f4d555cf34a4f395daca3.jpg" },
  { id: 2, title: "Horizon Marin", desc: "Le sable doré du Cap.", img: "https://www.exclusif.net/photo/art/grande/61740584-44929669.jpg?v=1642625328" },
  { id: 3, title: "Forêt Sacrée", desc: "Secrets d'Oussouye.", img: "https://www.echoscommunication.org/wp-content/uploads/2023/01/0E0O1224_Matar-Ndour.jpg" },
  { id: 4, title: "Architecture", desc: "L'impluvium ancestral.", img: "https://sunujotaay.com/wp-content/uploads/2025/01/telechargement-46-1.jpg" },
  { id: 5, title: "Fin de Journée", desc: "Lueurs sur le fleuve.", img: "https://www.au-senegal.com/IMG/jpg/casamance-enchant2-4.jpg" },
  { id: 6, title: "Savoir-Faire", desc: "Tissage traditionnel.", img: "https://i.pinimg.com/1200x/0f/8d/a4/0f8da490bb8d12eb444a773e6e8cafea.jpg" },
  { id: 7, title: "Terre de Riz", desc: "Les plaines fertiles.", img: "https://www.mycasamance.com/wp-content/uploads/2021/08/5-LA-CASAMANCE-GENEREUSE-ET-AUTHENTIQUE-PAR-NATURE-1.jpg" },
  { id: 8, title: "Échanges", desc: "Le grand marché.", img: "https://teranganews.sn/wp-content/uploads/2017/09/march%C3%A9-diaob%C3%A9.jpg" },
  ...GALLERY_IMAGE_URLS.map((url, i) => ({
    id: i + 9,
    title: `Instantané ${i + 9}`,
    desc: `Casamance authentique n°${i + 9}`,
    img: url
  }))
];

// 3. DESTINATIONS (LOCATIONS)
export const LOCATIONS: Location[] = [
  // Basse-Casamance
  { id: 'b1', name: 'Cap Skirring', region: 'Basse-Casamance', city: 'Oussouye', category: 'Plage', description: 'Une des plus belles plages d\'Afrique de l\'Ouest.', image: 'https://i.pinimg.com/1200x/81/54/3d/81543d7cd858bdb1cc52e473339be7e9.jpg' },
  { id: 'b2', name: 'Île de Carabane', region: 'Basse-Casamance', city: 'Oussouye', category: 'Historique', description: 'Une île historique sans voitures.', image: 'https://teranga-decouvertes.com/wp-content/uploads/2024/06/The-Island-of-Carabane.webp' },
  { id: 'b3', name: 'Oussouye Ville', region: 'Basse-Casamance', city: 'Oussouye', category: 'Culture', description: 'Le cœur du royaume Diola.', image: 'https://i.pinimg.com/1200x/03/2d/09/032d09e4f77e2f030a9a5095357abad0.jpg' },
  { id: 'b4', name: 'Ziguinchor', region: 'Basse-Casamance', city: 'Ziguinchor', category: 'Historique', description: 'Architecture coloniale et port.', image: 'https://i.pinimg.com/736x/ab/67/48/ab67482ac9ef039606a3f26f6cf82f83.jpg' },
  { id: 'b5', name: 'Elinkine', region: 'Basse-Casamance', city: 'Oussouye', category: 'Nature', description: 'Port de pêche traditionnel.', image: 'https://cocoplage-elinkine.com/wp-content/uploads/2025/12/20251205_104156-scaled.jpg' },
  { id: 'b6', name: 'Niomoune', region: 'Basse-Casamance', city: 'Casamance', category: 'Nature', description: 'Village insulaire au bout du monde.', image: 'https://i.la-croix.com/836x/smart/2016/06/03/1200766219/flo2492_1.jpg' },
  
  // Moyenne-Casamance
  { id: 'm1', name: 'Sédhiou', region: 'Moyenne-Casamance', city: 'Sédhiou', category: 'Culture', description: 'Berceau de la kora et de l\'histoire Mandingue.', image: 'https://www.au-senegal.com/IMG/jpg/banta_baatoo_lodge_sedhiou_24_.jpg' },
  { id: 'm2', name: 'Marsassoum', region: 'Moyenne-Casamance', city: 'Marsassoum', category: 'Nature', description: 'Pont iconique sur les bolongs.', image: 'https://lesechos-congobrazza.com/images/2021/PONT_1.jpg' },
  { id: 'm3', name: 'Forêt de Boffa', region: 'Moyenne-Casamance', city: 'Boffa Bayot', category: 'Nature', description: 'Forêt dense et luxuriante.', image: 'https://i0.wp.com/www.senegal-shuttle.com/wp-content/uploads/2024/03/Noir-Lune-Blog-Banniere-3.png?fit=2240%2C1260&ssl=1' },
  { id: 'm4', name: 'Goudomp', region: 'Moyenne-Casamance', city: 'Goudomp', category: 'Culture', description: 'Cité des Balantes.', image: 'https://photosvideossn.com/wp-content/uploads/2021/02/rn6-1.png?w=1821&h=768&crop=1' },
  { id: 'm5', name: 'Bambali', region: 'Moyenne-Casamance', city: 'Bambali', category: 'Culture', description: 'Village de champions et traditions.', image: 'https://upload.wikimedia.org/wikipedia/commons/4/42/Bambali.png' },
  { id: 'm6', name: 'Diendé', region: 'Moyenne-Casamance', city: 'Diendé', category: 'Nature', description: 'Paysages riverains calmes.', image: 'https://static1.mclcm.net/iod/images/v2/69/citytheque/localite_104_160/420x177_80_300_000000x10x0.jpg' },

  // Haute-Casamance
  { id: 'h1', name: 'Kolda', region: 'Haute-Casamance', city: 'Kolda', category: 'Culture', description: 'Capitale du Fouladou.', image: 'https://www.koldanews.com/wp-content/uploads/2020/04/kd-ville.jpg' },
  { id: 'h2', name: 'Vélingara', region: 'Haute-Casamance', city: 'Vélingara', category: 'Culture', description: 'Carrefour commercial et marchés.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Gambia_Sankandi_0005.jpg/760px-Mapcarta.jpg' },
  { id: 'h3', name: 'Savane Medina', region: 'Haute-Casamance', city: 'Medina Yoro Foulah', category: 'Nature', description: 'Espaces sauvages et faune.', image: 'https://igfm.sn/data/igfm/2022/04/accrochage_2924.png' },
  { id: 'h4', name: 'Niokolo Koba', region: 'Haute-Casamance', city: 'Kolda Region', category: 'Nature', description: 'Parc National du Niokolo-Koba.', image: 'https://i.pinimg.com/1200x/8b/92/ba/8b92ba49c5e1bb24b7d2bd2043095f41.jpg' },
  { id: 'h5', name: 'Soutouré', region: 'Haute-Casamance', city: 'Kolda', category: 'Historique', description: 'Vestiges archéologiques.', image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/KounkaneWedding.jpg/760px-Mapcarta.jpg' },
  { id: 'h6', name: 'Vallée du Fouladou', region: 'Haute-Casamance', city: 'Kolda', category: 'Nature', description: 'Beauté pastorale.', image: 'https://senegaldates.com/images/page/t%C3%A9l%C3%A9chargement.jpg' }
];

// 4. GASTRONOMIE (PLATS)
export const DISHES: Dish[] = [
  { id: 'd1', name: 'Caldou', region: 'Basse-Casamance', price: '1 500 FCFA', description: 'Poisson noble poché au citron vert et oseille.', ingredients: ['Poisson', 'Citron Vert', 'Oseille'], recipe: ['Mariner le poisson', 'Bouillir l\'eau', 'Cuire le poisson', 'Servir avec riz'], image: 'https://i.pinimg.com/736x/b3/07/11/b30711683b676af52178840b895f05d6.jpg' },
  { id: 'd2', name: 'Soupou Kandja', region: 'Moyenne-Casamance', price: '3 500 FCFA', description: 'Ragoût de gombo sacré à l\'huile de palme.', ingredients: ['Gombo', 'Huile de Palme', 'Crevettes'], recipe: ['Hacher gombo', 'Cuire à l\'eau', 'Ajouter huile', 'Mijoter avec poisson'], image: 'https://i.pinimg.com/1200x/30/2a/a1/302aa11d2233dd3ba0a6b5072f6d9cab.jpg' },
  { id: 'd3', name: 'Etodjie', region: 'Basse-Casamance', price: '1 500 FCFA', description: 'Riz étuvé à la vapeur de bois de palétuvier.', ingredients: ['Riz', 'Poisson séché'], recipe: ['Laver riz', 'Vapeur bois sacré', 'Mélanger poisson'], image: 'https://i.pinimg.com/736x/5d/73/2a/5d732af9c73f327bf54ee07cec062b50.jpg' },
  { id: 'd4', name: 'Yassa poisson', region: 'Basse-Casamance', price: '2 000 FCFA', description: 'Poisson mariné à l\'oignon et citron, grillé au feu de bois.', ingredients: ['Poisson', 'Oignons', 'Citron', 'Piment'], recipe: ['Griller poisson', 'Mijoter sauce oignon'], image: 'https://i.pinimg.com/736x/41/59/7b/41597b1a22371d48ce0d8547d45a407e.jpg' },
  { id: 'd5', name: 'Mafe', region: 'Haute-Casamance', price: '2 000 FCFA', description: 'Sauce arachide onctueuse au boeuf.', ingredients: ['Pâte arachide', 'Viande'], recipe: ['Cuire viande', 'Ajouter arachide'], image: 'https://i.pinimg.com/736x/93/ac/a7/93aca7100e0743f30beed09c9ef86cea.jpg' },
  { id: 'd6', name: 'Poisson braisé', region: 'Basse-Casamance', price: '5 000 FCFA', description: 'Assortiment de poissons frais grillés aux épices locales.', ingredients: ['Poisson frais', 'Épices', 'Ail'], recipe: ['Assaisonner poisson', 'Braiser sur charbon'], image: 'https://i.pinimg.com/736x/cd/bd/03/cdbd033a58d587711be697b27e8f7be2.jpg' },
  { id: 'd7', name: "C'est bon", region: 'Basse-Casamance', price: '4 000 FCFA', description: "Un délice typique composé de riz et d'une sauce onctueuse aux légumes et poisson.", ingredients: ['Riz', 'Poisson', 'Légumes'], recipe: ['Cuire le riz', 'Préparer la sauce légumes', 'Mélanger délicatement'], image: 'https://i.pinimg.com/736x/c6/d8/f9/c6d8f99823fd9fc4bee490e7c302cfb8.jpg' },
  { id: 'd8', name: 'Fouti', region: 'Moyenne-Casamance', price: '1 500 FCFA', description: "Riz blanc accompagné d'une purée de gombo et d'huile de palme pure.", ingredients: ['Riz', 'Gombo', 'Huile de palme'], recipe: ['Cuire le riz à la vapeur', 'Écraser le gombo cuit', 'Napper d\'huile de palme'], image: 'https://i.pinimg.com/736x/4e/b9/ed/4eb9ed1cdb2022617b7d708dea4a194c.jpg' },
  { id: 'd9', name: 'Domoda', region: 'Haute-Casamance', price: '2 500 FCFA', description: "Ragoût savoureux à la pâte d'arachide avec des boulettes de viande ou du poisson.", ingredients: ['Pâte d\'arachide', 'Viande ou Poisson', 'Tomate'], recipe: ['Diluer la pâte d\'arachide', 'Faire mijoter les protéines', 'Réduire la sauce'], image: 'https://i.ytimg.com/vi/fbxYgiYMS4Q/sddefault.jpg' }
];

// 5. BOISSONS
export const DRINKS: Drink[] = [
  { id: 'dr1', name: 'Jus de ditakh', price: '1 500 FCFA', description: 'Nectar vert velouté aux notes de noisette.', benefits: 'Riche en Vitamine C.', recipe: ['Peler fruits', 'Tremper pulpe', 'Extraire jus', 'Filtrer'], image: 'https://i.pinimg.com/1200x/a9/6c/08/a96c0887d89f229da7600b7659b244e9.jpg' },
  { id: 'dr2', name: 'Jus de bissap', price: '1 200 FCFA', description: 'Infusion de fleurs d\'hibiscus sauvage.', benefits: 'Désaltérant et relaxant.', recipe: ['Infuser fleurs', 'Ajouter sucre', 'Refroidir'], image: 'https://i.pinimg.com/736x/7f/b3/f7/7fb3f72ddddbac0d0c38550823971e2e.jpg' },
  { id: 'dr3', name: 'Jus de bouye', price: '1 500 FCFA', description: 'Jus onctueux de fruit du baobab.', benefits: 'Apport massif de calcium.', recipe: ['Mixer pulpe', 'Sucre de canne', 'Muscade'], image: 'https://i.pinimg.com/736x/25/63/53/256353a10cfbc8894457629b4de16908.jpg' },
  { id: 'dr4', name: 'Jus de madd', price: '2 000 FCFA', description: 'Nectar acidulé de fruits de liane.', benefits: 'Tonique naturel.', recipe: ['Préparer fruit', 'Infuser', 'Sucrer'], image: 'https://www.makedasnfood.com/cdn/shop/files/Photoroom_20240530_003348_1.jpg?v=1762021504&width=1100' },
  { id: 'dr5', name: 'Jus de gingembre', price: '1 200 FCFA', description: 'Extraction de racine de gingembre frais.', benefits: 'Énergisant puissant.', recipe: ['Râper gingembre', 'Presser', 'Ajouter menthe'], image: 'https://i.pinimg.com/736x/89/32/2b/89322befe877520769f334de3bab349e.jpg' },
  { id: 'dr6', name: 'Jus de tamarin', price: '1 000 FCFA', description: 'Jus de tamarin récolté en brousse.', benefits: 'Digestion légère.', recipe: ['Faire tremper', 'Filtrer', 'Miel'], image: 'https://i.pinimg.com/736x/db/a7/98/dba7984f92e659529ca04c9b1cbe4b50.jpg' },
  { id: 'dr7', name: 'Jus de corossol', price: '2 000 FCFA', description: 'Lait de corossol des jardins tropicaux.', benefits: 'Riche en antioxydants.', recipe: ['Mixer pulpe', 'Lait de coco', 'Vanille'], image: 'https://i.pinimg.com/736x/cd/2e/36/cd2e36fba3db9a0673ece6951875dbad.jpg' },
  { id: 'dr8', name: 'Jus de citronnade', price: '1 000 FCFA', description: 'Citrons verts de Casamance et menthe fraîche.', benefits: 'Fraîcheur absolue.', recipe: ['Presser citron', 'Menthe pilée', 'Eau de bolong'], image: 'https://i.pinimg.com/736x/d3/25/23/d3252349bbac03334549ddf72656b2d2.jpg' },
  { id: 'dr9', name: 'Jus de goyave', price: '2 000 FCFA', description: 'Nectar de goyaves roses juteuses et parfumées.', benefits: 'Booste le système immunitaire.', recipe: ['Laver goyaves', 'Couper en dés', 'Mixer et filtrer', 'Servir frais'], image: 'https://i.pinimg.com/1200x/0d/62/5c/0d625c42445c868795b9aa94fa935235.jpg' }
];

// 6. ACTIVITÉS
const CATEGORY_NAMES: Record<string, string[]> = {
  Sport: [
    'Kayak', 'Surf', 'balade à vélo', 'Randonnée cycliste', 'Paddle', 'Lutte traditionnelle',
    'Arts martiaux', 'Roller', 'Basketball', 'Arts martiaux', 'Fitness', 'Natation'
  ],
  Culture: [
    'Danse traditionnelle', 'Masque et rituel', 'Kumpo', 'Masques et symboles',
    'cultive de champs', 'coutumes traditionnelle', 'Musique traditionnelle',
    'Cérémonie et partage', 'circoncision traditionnelle', 'Diola', 'Art sacré', 'Femme du bois sacre'
  ],
  Nature: [
    'Observation ornithologique', 'Safari Bolongs', 'Nature : Expérience 3', 'Nature : Expérience 4',
    'Immersion Forêt Sacrée', 'Rizière ancestrale', 'Balade en pirogue', 'Découverte faune',
    'Parc Niokolo Koba', 'Eco-randonnée', 'Rencontre villageoise', 'Nature sauvage'
  ]
};

const CATEGORY_DESCRIPTIONS: Record<string, string[]> = {
  Sport: [
    'Explorez les eaux paisibles de la Casamance.',
    'Laissez-vous porter par l’énergie de l’océan.',
    'Explorez les sentiers boisés à vélo.',
    'parcourez la casamance en vivez un accueil local.',
    'Une immersion sportive entre nature et tradition.',
    'Vivez l’intensité d’un sport ancestral',
    'Plongez dans la discipline et la puissance des arts martiaux locaux.',
    'Une activité ludique et dynamique pour petits et grands.',
    'Partagez la passion du jeu dans une ambiance locale.',
    'Une immersion dans l’art du combat casamançais.',
    'Entraînement physique en plein air.',
    'Détente et sport dans les eaux cristallines.'
  ],
  Culture: [
    'Découvrez les rythmes et mouvements ancestraux.',
    'Plongez dans le mystère des masques et rituels locaux.',
    'Vivez l’expérience magique de la danse du Kumpo.',
    'Une exploration des symboles et masques traditionnels.',
    'Participez au travail collectif dans les champs fertiles.',
    'Imprégnez-vous des coutumes et sagesses locales.',
    'Vibrez au son des instruments traditionnels.',
    'Un moment privilégié de rencontre et de partage.',
    'Découvrez les secrets de l’initiation traditionnelle.',
    'Immersion dans le quotidien et la culture Diola.',
    'Explorez les dimensions spirituelles de l’art local.',
    'Comprenez le rôle sacré des femmes dans la société.'
  ],
  Nature: [
    'Observez la biodiversité exceptionnelle dans les mangroves.',
    'Naviguez au fil de l’eau dans un labyrinthe de palétuviers.',
    'Vivez l’expérience magique de la danse mystique du Kumpo au cœur des bois sacrés.',
    'Découvrez les rythmes envoûtants de la danse traditionnelle casamançaise.',
    'Plongez dans l’atmosphère spirituelle de la forêt profonde.',
    'Apprenez les méthodes de culture de riz héritées des ancêtres.',
    'Glissez silencieusement en pirogue pour une rencontre avec le fleuve.',
    'Une expédition pour observer les espèces animales endémiques.',
    'Explorez l’un des plus grands parcs nationaux d’Afrique de l’Ouest.',
    'Parcourez les sentiers écologiques en respectant l’environnement.',
    'Partagez des moments authentiques avec les habitants des villages insulaires.',
    'Ressentez la puissance de la nature sauvage et préservée.'
  ]
};

export const ACTIVITIES: Activity[] = (['Sport', 'Culture', 'Nature', 'Gastronomie'] as const).flatMap(type => 
  Array.from({ length: 12 }).map((_, i) => {
    let baseImg = "";
    if (type === 'Sport') {
      const sportImgs = [
        'https://5afe5a211849786b420d348fdaea7d74.cdn.bubble.io/f1727184099796x367687588499140860/Photo%20Excursion%20-%202024-09-24T152021.565.png',
        'https://i.pinimg.com/1200x/44/ca/66/44ca6684899a8492b3322c9d96183c29.jpg',
        'https://www.casamancevtt.com/wp-content/uploads/2022/09/image.png',
        'https://www.koldanews.com/wp-content/uploads/2024/11/IMG_20241121_180403-scaled.jpg',
        'https://www.au-senegal.com/IMG/webp/casamance_enchante6-2.webp',
        'https://www.shutterstock.com/image-photo/senegal-september-19-men-traditional-260nw-189084812.jpg',
        'https://cdn.shortpixel.ai/spai/q_glossy+w_1055+to_auto+ret_img/wiwsport.com/wp-content/uploads/2018/09/boxe-fran%C3%A7aise.jpg',
        'https://lesoleil.sn/wp-content/uploads/2025/07/IMG_8149.jpg',
        'https://lequotidien.sn/wp-content/uploads/2025/01/CEMT-BASKET.jpg',
        'https://www.macommune.info/wp-content/uploads/2025/10/pka-besancon-1200x766.jpg',
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEMZAMVuM4tG9bCpiteuMc3IUPkRYvzxbVPA&s',
        'https://s.rfi.fr/media/display/a050611a-10ba-11ea-a87f-005056bf7c53/w:1024/p:16x9/rfi5_0.jpg'
      ];
      baseImg = sportImgs[i];
    } else if (type === 'Culture') {
      const cultureImgs = [
        'https://discover-senegal.com/wp-content/uploads/2019/10/Les-Dioulas.jpg',
        'https://casamanceaupresent.com/wp-content/uploads/2017/09/Culture-Diola.jpg',
        'https://kumakonda.es/wp-content/uploads/2024/05/Casamance-7.jpg.webp',
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_xZuyWbzS_V_WGBztV0TE11WCQxiCgyvhHA&s',
        'https://images.ladepeche.fr/api/v1/images/view/5e17fad83e454620cc117750/large/image.jpg?v=1',
        'https://casamanceaupresent.com/wp-content/uploads/2025/06/WhatsApp-Image-2025-06-16-at-10.37.40-1024x1013.jpeg',
        'https://i.ytimg.com/vi/aQQukBBed7c/hq720.jpg?sqp=-oaymwE8CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGIwBIFEoFTAP&rs=AOn4CLB6bNvg5ac-nf4RWTfJ6c8y44_9sg',
        'https://www.koldanews.com/wp-content/uploads/2024/03/filles.jpg',
        'https://www.koldanews.com/wp-content/uploads/2017/09/circoncis.jpg',
        'https://sunugox.info/wp-content/uploads/2024/12/IMG_4218.jpeg',
        'https://c8.alamy.com/compfr/bpy0p4/l-artisanat-au-marche-artisanal-ziguinchor-casamance-senegal-bpy0p4.jpg',
        'https://senegaldates.com/uploads/posts/576923122_844587618396552_6274630745232022790_n-1-1024x1024-1.webp'
      ];
      baseImg = cultureImgs[i];
    } else if (type === 'Nature') {
      const natureImgs = [
        'https://i.pinimg.com/736x/34/4c/d1/344cd1991401f53c486486381b353d23.jpg',
        'https://i.pinimg.com/736x/61/d4/eb/61d4eb702717eacca6da06c45327dece.jpg',
        'https://journals.openedition.org/eps/docannexe/image/8250/img-3-small580.jpg',
        'https://senegalwildlife.wordpress.com/wp-content/uploads/2017/05/squaccoheron_kolda_20170517_img_2193.jpg?w=436&h=320',
        'https://www.guidesulysse.com/imageswebp/destinations/iStock-965488648.webp',
        'https://gizc.org/wp-content/uploads/2020/03/2002070445v-c-s-e1583766214289.jpg',
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3AU12VkRstMPXuAKBsNVaHq0jIaAIobg4Qw&s',
        'https://mycasamance.com/wp-content/uploads/2021/09/UNE-FAUNE-ET-DES-ESPECES-ORNITHOLOGIQUES-VARIEES-PICTURE-40.jpg',
        'https://www.senenews.com/wp-content/uploads/2020/10/lionn.jpg',
        'https://static.dw.com/image/15980597_605.jpg',
        'https://www.au-senegal.com/local/cache-vignettes/L748xH500/diembering_casamance_senegal_5_-a2f57.jpg?1763474668',
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT_NdY_am6_HG6JuainLq-C3b_TIemqfQA5QA&s'
      ];
      baseImg = natureImgs[i];
    } else {
      baseImg = `https://picsum.photos/seed/act-unique-ref-${type.toLowerCase()}-${i}/600/400`;
    }

    const name = CATEGORY_NAMES[type]?.[i] || `${type} : Expérience ${i + 1}`;
    const description = CATEGORY_DESCRIPTIONS[type]?.[i] || `Immersion authentique ${type.toLowerCase()} au cœur de la Casamance.`;
    
    return {
        id: `act-${type.toLowerCase()}-${i}`,
        name: name,
        type: type,
        region: i % 3 === 0 ? 'Basse-Casamance' : i % 3 === 1 ? 'Moyenne-Casamance' : 'Haute-Casamance',
        description: description,
        price: 5000 + (i * 2000),
        image: baseImg
    };
  })
);

// 7. GUIDES - MISE À JOUR EXHAUSTIVE SELON CAHIER DES CHARGES
export const GUIDES: Guide[] = [
  { 
    id: 'g5', 
    name: 'JEAN PHILIP BASSENE', 
    region: 'Basse-Casamance', 
    languages: ['Français', 'Wolof', 'Anglais', 'Diola'], 
    specialty: ['Nature'], 
    experience: '5 ans', 
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTHU6iUAsUv3RTQWAg54o6HHvK6gxIzz7BAwQ&s' 
  },
  { 
    id: 'g6', 
    name: 'Pierre Sambou', 
    region: 'Basse-Casamance', 
    languages: ['Français', 'Diola', 'Anglais'], 
    specialty: ['Culture'], 
    experience: '6 ans', 
    image: 'https://guideyourtrip.com/wp-content/uploads/2024/02/guide-senegal-pierre-sambou.jpg' 
  },
  { 
    id: 'g7', 
    name: 'Isidore Akibo Diatta', 
    region: 'Basse-Casamance', 
    languages: ['Français', 'Diola', 'Espagnol'], 
    specialty: ['Nature'], 
    experience: '6 ans', 
    image: 'https://guideyourtrip.com/wp-content/uploads/2023/10/guide-senegal-isidore-akibo-diatta.jpg' 
  },
  { 
    id: 'g8', 
    name: 'Boubacar Cisse', 
    region: 'Moyenne-Casamance', 
    languages: ['Français', 'Mandingue', 'Anglais'], 
    specialty: ['Sport'], 
    experience: '4 ans', 
    image: 'https://guideyourtrip.com/wp-content/uploads/2023/10/guide-senegal-boubakar-cisse.jpg' 
  },
  { 
    id: 'g9', 
    name: 'Joel Diatta', 
    region: 'Basse-Casamance', 
    languages: ['Français', 'Wolof', 'Anglais'], 
    specialty: ['Culture'], 
    experience: '7 ans', 
    image: 'https://guideyourtrip.com/wp-content/uploads/2023/11/guide-senegal-joel-diatta.webp' 
  },
  { 
    id: 'g1', 
    name: 'Salif Diallo', 
    region: 'Haute-Casamance', 
    languages: ['Français', 'Peulh', 'Espagnol'], 
    specialty: ['Nature'], 
    experience: '3 ans', 
    image: 'https://5afe5a211849786b420d348fdaea7d74.cdn.bubble.io/cdn-cgi/image/w=384,h=384,f=auto,dpr=1.5,fit=contain/f1702304215951x417759787327301400/Guide%20%2850%29.png' 
  },
  { 
    id: 'g2', 
    name: 'Omar Mané', 
    region: 'Moyenne-Casamance', 
    languages: ['Français', 'Anglais', 'Mandingue'], 
    specialty: ['Nature'], 
    experience: '4 ans', 
    image: 'https://5afe5a211849786b420d348fdaea7d74.cdn.bubble.io/cdn-cgi/image/w=384,h=384,f=auto,dpr=1.5,fit=contain/f1719235820768x906551349415056400/Guide%20%2813%29.png' 
  },
  { 
    id: 'g3', 
    name: 'Abdoulaye Diop', 
    region: 'Haute-Casamance', 
    languages: ['Français', 'Anglais', 'Peulh'], 
    specialty: ['Culture'], 
    experience: '5 ans', 
    image: 'https://5afe5a211849786b420d348fdaea7d74.cdn.bubble.io/cdn-cgi/image/w=384,h=384,f=auto,dpr=1.5,fit=contain/f1681303285769x181460361521952770/Guide%20%281%29.png' 
  },
  { 
    id: 'g4', 
    name: 'Moussa Sané', 
    region: 'Moyenne-Casamance', 
    languages: ['Français', 'Wolof', 'Mandingue'], 
    specialty: ['Culture'], 
    experience: '4 ans', 
    image: 'https://5afe5a211849786b420d348fdaea7d74.cdn.bubble.io/cdn-cgi/image/w=384,h=384,f=auto,dpr=1.5,fit=contain/f1672865951325x262380053466145570/Olivier%20%28Se%CC%81ne%CC%81gal%29.png' 
  }
];

// 8. HÉBERGEMENTS - IMAGE URL MAPPING
const HOTEL_IMAGE_URLS = [
  "https://www.au-senegal.com/IMG/jpg/pero.jpg",
  "https://cdn-zen.readytotrip.com/t/1024x768/content/a1/dc/a1dceb56a5f0f7c328efe510f44d6cd5b1d8cab2.jpeg",
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0e/ae/c4/80/hotel-aubert.jpg?w=900&h=500&s=1",
  "https://www.au-senegal.com/local/cache-gd2/3f/e8440a8a016312dc979e613997a470.jpg?1742903739",
  "https://static-cf.readytotrip.com/upload/information_system_24/1/6/1/item_1612058/photo_22434081.jpg",
  "https://samahotel.sn/wp-content/uploads/2022/02/WhatsApp-Image-2022-12-21-at-08.50.02.jpeg",
  "https://www.voyagesaquaterra.com/club-med-cap-skirring-senegal-4-fr.jpg",
  "https://lh3.googleusercontent.com/proxy/debd60twtCjPlwQzrgGfywcMKmJIR0lt6YjYZQJ8Ic-FAXO3PsvoFAO1pFD5pdu-5dXfYd5MpGxPeh4VOTe5HYxbpEtfhkcNqOBP10kQioul94eJ-cb682CXosPzczs",
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/16/55/ef/98/photo2jpg.jpg?w=900&h=500&s=1",
  "https://www.banta-batoo-lodge.com/IMG/jpg/banta_baatoo_lodge_sedhiou_1_.jpg",
  "https://cf.bstatic.com/xdata/images/hotel/max1024x768/420289436.jpg?k=ffe87454d47c945a198718a8606530d16a1a1111c7c0cf9d7f0e71c709d71616&o=",
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/31/dc/af/22/view-from-the-ocean.jpg?w=1200&h=-1&s=1"
];

const CAMPEMENT_IMAGE_URLS = [
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0a/2f/91/39/campement-solidaire-de.jpg?w=1200&h=-1&s=1",
  "https://q-xx.bstatic.com/xdata/images/hotel/max1920x1080/511874559.webp?k=de6c7160fcca323c9767e9b7dd6404acad663a30cdbef8b33ac3708878e07ec2&o=",
  "https://q-xx.bstatic.com/xdata/images/hotel/max500/750486183.jpg?k=1ab4f95871d3552aefa0c86779e0034d756085c269ee09e4494e35dc6f6a0238&o=",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR50LLy3-_U5nIgV-YAvzeAOBTvzVw3n9OD8g&s",
  "https://www.au-senegal.com/IMG/jpg/la-palmeraie_2_.jpg",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSF4V_blkibsSkD-70mfQ10LIf19e7XYztXEA&s",
  "https://www.au-senegal.com/IMG/jpg/ad901002017eb5db675b5c3b1f219dc3.jpg",
  "https://cf.bstatic.com/xdata/images/hotel/max500/350981497.jpg?k=02da1ef5fe69fab5f8dc6ecc0f5bea45de69218b978f524357e035f99fc270b2&o=&hp=1",
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/09/6e/fc/58/camping-casamance.jpg?w=900&h=500&s=1",
  "https://www.au-senegal.com/local/cache-vignettes/L600xH315/2368c9a792a0164b1a83d69f8c6d40-1f96a.jpg",
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/21/74/f4/ff/l-entree-du-campement.jpg?w=1200&h=-1&s=1",
  "https://cdn.hotelsmotor.com/255/25487/Campement_Kunja_Kafoutine-Ziguinchor-Senegal13_large.webp"
];

const ECOLODGE_IMAGE_URLS = [
  "https://www.lepapayer.com/pictures/ecolodge-le-papayer-5.jpg",
  "https://www.lepapayer.com/pictures/ecolodge-hotel-lepapayer-terrasse-ok.jpg",
  "https://www.cap-skirring.voyage/images/restaurant-ecolodge-sembene-ousmane.jpg?crc=3889602431",
  "https://www.lepapayer.com/pictures/lepapayer-ecolodge-intrance.jpg",
  "https://images.trvl-media.com/lodging/16000000/15730000/15722900/15722887/ece6cd66.jpg?impolicy=resizecrop&rw=575&rh=575&ra=fill",
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/28/11/50/30/exterieur-case-tankoano.jpg?w=1200&h=-1&s=1",
  "https://a0.muscache.com/im/pictures/2b5d0a83-384e-4534-8a49-0398cb9d7b11.jpg",
  "https://q-xx.bstatic.com/xdata/images/hotel/max500/478078898.jpg?k=d551fbc8fdc1b2711186790b68c9aca4e47ddd56a1dea8f73376ed66f6efb147&o=",
  "https://q-xx.bstatic.com/xdata/images/hotel/max500/480198900.jpg?k=0f660698427de8750994eb435157b19591b89c11bc25f143b0e582da8e9bd0b0&o=",
  "https://res.cloudinary.com/lastminute/image/upload/w_340,h_260,c_lfill,q_auto,f_auto,g_auto/omsopgwdqjlvaxfndu9e.jpg",
  "https://q-xx.bstatic.com/xdata/images/hotel/max500/109402854.jpg?k=b2ef635cd90c916fe8b22f0890650393c17016792a83e8d47476df0da9285da2&o=",
  "https://ecolodgedesimal.com/IMG/jpg/chambres-vacances-senegal-213-2.jpg"
];

const HOTEL_NAMES = [
  'Hotel Le Perroquet-Ziguinchor',
  'Hôtel Kadiandoumagne-Ziguinchor',
  'HOTEL AUBERT-Ziguinchor',
  'Hotel Le Firdou-Kolda',
  'Hotel Le Flamboyant-Ziguinchor',
  'Hotel Motel Le Regal-CAP SKIRRING',
  'Hotel du Palmier',
  'Hotel de la Mangrove',
  'Hotel du Bolong',
  'Hotel Le Bantabatoo-Sédhiou',
  'Hôtel Le Relais de Kolda',
  'Hotel-Sédhiou'
];

export const ACCOMMODATIONS: Accommodation[] = (['Hôtel', 'Campement', 'Éco-Lodge'] as const).flatMap(type => 
  Array.from({ length: 12 }).map((_, i) => {
    let image = "";
    let name = "";
    let region: Region = i % 3 === 0 ? 'Basse-Casamance' : i % 3 === 1 ? 'Moyenne-Casamance' : 'Haute-Casamance';

    if (type === 'Hôtel') {
        image = HOTEL_IMAGE_URLS[i];
        name = HOTEL_NAMES[i];
        if (name.includes('Ziguinchor') || name.includes('CAP SKIRRING')) region = 'Basse-Casamance';
        else if (name.includes('Sédhiou')) region = 'Moyenne-Casamance';
        else if (name.includes('Kolda')) region = 'Haute-Casamance';
    } else if (type === 'Campement') {
        image = CAMPEMENT_IMAGE_URLS[i];
        name = `${type} ${['du Fleuve', 'de la Plage', 'du Roi', 'Soleil', 'Escale', 'Teranga', 'Palmier', 'Mangrove', 'Bolong', 'Evasion', 'Sérénité', 'Authentique'][i]}`;
    } else if (type === 'Éco-Lodge') {
        image = ECOLODGE_IMAGE_URLS[i];
        name = `${type} ${['du Fleuve', 'de la Plage', 'du Roi', 'Soleil', 'Escale', 'Teranga', 'Palmier', 'Mangrove', 'Bolong', 'Evasion', 'Sérénité', 'Authentique'][i]}`;
    }

    return {
      id: `acc-${type.toLowerCase()}-${i}`,
      name: name,
      type: type,
      region: region,
      priceRange: `${15000 + i * 5000} - ${35000 + i * 5000} FCFA`,
      features: ['Confort Local', 'Vue Panoramique', 'Restaurant'],
      rating: 4 + (i % 2),
      image: image
    };
  })
);

export const TESTIMONIALS: Testimonial[] = [
  { id: 't1', author: 'Amadou Fall', content: 'Un séjour inoubliable à Cap Skirring.', rating: 5, date: '12 Mars 2024', avatar: 'https://i.pravatar.cc/150?u=amadou' }
];

// 9. DÉCOUVERTE RÉGIONALE
export const DISCOVERY_REGIONS: RegionDiscovery[] = [
  {
    id: 'basse',
    dbName: 'Basse-Casamance',
    title: "Basse-Casamance",
    subtitle: "Ziguinchor, Oussouye, Cap Skirring",
    mainDescription: "La partie la plus emblématique, célèbre pour ses bolongs serpentant dans la mangrove, ses forêts de palmiers et les plages infinies de Cap Skirring. C'est le sanctuaire de la culture Diola.",
    mainImages: [
      "https://i.pinimg.com/736x/94/c6/dd/94c6dd025080754314c97360e5b33546.jpg",
      "https://i.pinimg.com/1200x/81/54/3d/81543d7cd858bdb1cc52e473339be7e9.jpg",
      "https://teranga-decouvertes.com/wp-content/uploads/2024/06/The-Island-of-Carabane.webp"
    ],
    iconName: 'Waves',
    features: [
      { name: "Culture Diola", description: "Découvrez les villages traditionnels et l'organisation sociale unique de ce peuple fier." },
      { name: "Labyrinthe Aquatique", description: "Explorez les centaines de chenaux (bolongs) en pirogue ou en kayak." }
    ]
  },
  {
    id: 'moyenne',
    dbName: 'Moyenne-Casamance',
    title: "Moyenne-Casamance",
    subtitle: "Sédhiou et le Balantacounda",
    mainDescription: "Le cœur historique et spirituel de la région. Bordée par le majestueux fleuve, la Moyenne-Casamance est une terre de forêts denses et de traditions mandingues séculaires.",
    mainImages: [
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/11/0e/88/8a/au-bord-de-la-casamance.jpg?w=600&h=400&s=1",
      "https://www.au-senegal.com/IMG/jpg/banta_baatoo_lodge_sedhiou_24_.jpg",
      "https://lesechos-congobrazza.com/images/2021/PONT_1.jpg"
    ],
    iconName: 'TreePine',
    features: [
      { name: "Patrimoine Mandingue", description: "Vibre au son de la Kora et des récits des grands griots de Sédhiou." },
      { name: "Biodiversité Forestière", description: "Une faune et une flore denses protégées par des bois sacrés." }
    ]
  },
  {
    id: 'haute',
    dbName: 'Haute-Casamance',
    title: "Haute-Casamance",
    subtitle: "Kolda et le Fouladou",
    mainDescription: "Berceau de la culture Peule, le Fouladou offre des paysages contrastés et une hospitalité légendaire. Découvrez les paysages de savane, les traditions d'élevage et l'artisanat peul dans cette région authentique.",
    mainImages: [
      "https://www.voyage-senegal.info/medias/2022/09/monuments-region-kolda-village-ancestral-velingara-1.jpg",
      "https://www.koldanews.com/wp-content/uploads/2020/04/kd-ville.jpg",
      "https://igfm.sn/data/igfm/2022/04/accrochage_2924.png"
    ],
    iconName: 'Mountain',
    features: [
      { name: "Le Fouladou", description: "Plongez dans l'histoire des anciens royaumes peuls et leur artisanat." },
      { name: "Marchés Colorés", description: "Des carrefours d'échanges dynamiques aux frontières de la Guinée." }
    ]
  }
];