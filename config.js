// ============================================================
//  CONFIGURATION : seul fichier à modifier pour personnaliser
//  le nom, les couleurs, les logos, l'accueil et les images.
//  Les images peuvent être des chemins (images/xxx.jpg) ou des liens https://...
// ============================================================
var CFG = {
  name:   'GT GOD PHARMA',
  slogan: 'Glory To God Pharma',

  logo:    'https://jobizfr-spec.github.io/GT-GOD-PHARMA/icon-512.png',
  icon192: 'https://jobizfr-spec.github.io/GT-GOD-PHARMA/icon-192.png',
  icon512: 'https://jobizfr-spec.github.io/GT-GOD-PHARMA/icon-512.png',

  color:  '#1a3a8f',
  accent: '#c9a227',

  base:   'CDF',
  rate:   2800,
  margin: 30,

  hours: ''Lundi au samedi : 8h - 20h'',   // ex : 'Lundi au samedi : 8h - 20h' (affiché sur l'accueil si rempli)

  // Messages qui défilent en haut de l'accueil
  ticker: [
    'Glory To God Pharma · La gestion intelligente de votre pharmacie',
    'Votre santé est notre priorité',
    'Conseil : respectez toujours la posologie prescrite',
    'Vérifiez la date de péremption avant chaque vente',
    'QEVRION SECURE · Cybersécurité, hacking éthique et développement de logiciels'
  ],

  // Diaporama de l'accueil (change toutes les 5 secondes). Modifiez textes et images librement.
  slides: [
    { img: 'https://jobizfr-spec.github.io/GT-GOD-PHARMA/slide-pharmacie.jpg',          tag: 'Notre pharmacie',  title: 'GT GOD PHARMA',                     text: 'Des médicaments de qualité, des conseils fiables et un service attentif pour toute la famille.' },
    { img: 'https://jobizfr-spec.github.io/GT-GOD-PHARMA/slide-medicaments.jpg',        tag: 'Produits',         title: 'Médicaments et soins',              text: 'Médicaments, premiers soins, hygiène, produits pour bébés, compléments et matériel médical.' },
    { img: 'https://jobizfr-spec.github.io/GT-GOD-PHARMA/slide-sante.jpg',              tag: 'Conseil santé',    title: 'Bien se soigner',                   text: 'Suivez la posologie, gardez vos médicaments à l\'abri de la chaleur et demandez conseil à votre pharmacien.' },
    { img: 'https://jobizfr-spec.github.io/GT-GOD-PHARMA/slide-qevrion-securite.jpg',   tag: 'QEVRION SECURE',   title: 'Cybersécurité et hacking éthique',  text: 'Audit de sécurité, tests d\'intrusion, protection des systèmes et sensibilisation des équipes.' },
    { img: 'https://jobizfr-spec.github.io/GT-GOD-PHARMA/slide-qevrion-dev.jpg',        tag: 'QEVRION SECURE',   title: 'Développement de logiciels',        text: 'Applications mobiles et web sur mesure, rapides, sûres et utilisables hors ligne.' }
  ],

  // Présentation de l'entreprise
  company: {
    name:     'QEVRION SECURE',
    tagline:  'Sécurité informatique et solutions logicielles',
    services: ['Cybersécurité', 'Hacking éthique', 'Développement de logiciels', 'Applications mobiles', 'Formation'],
    contact:  ' 'quevrionsecure@gmail.com', • ' +243 982 469 651' ',   // ex : 'contact@qevrion.com · +243 ...'
    logo:     'https://jobizfr-spec.github.io/GT-GOD-PHARMA/qevrion-logo.png'    // lien ou chemin du logo QEVRION (facultatif)
  },

  dbName: 'gtgodpharma'   // NE PAS CHANGER : c'est le nom de la base qui contient vos données
};
