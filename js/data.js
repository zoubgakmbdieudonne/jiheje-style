/* Tenues Jiheje Style. Noms et descriptions repris du catalogue de la marque.
   photo : tenue détourée · video : tenue portée et filmée · coupe : photo cadrée à mi-jambe */
const TARIF = 20000;               // F CFA, tarif unique du catalogue
const EURO = 655.957;              // parité fixe
const WHATSAPP = '2250709450269';

const COULEURS = {
  bleu: ['Bleu', 't8756'], vert: ['Vert', 't9123'], jaune: ['Jaune', 't9115'], orange: ['Orange', 't8762'],
  rouge: ['Rouge', 't8685'], rose: ['Rose', 't6682'], violet: ['Violet', 't8026'], noir: ['Noir', 't8968'], blanc: ['Blanc', 'tblanc']
};
const TYPES = { ensemble: 'Ensembles', drape: 'Drapés', veste: 'Vestes et gilets', salopette: 'Salopettes' };

const TENUES = [
  { id: '6682', ref: 'JIH-29', nom: 'Ensemble fuchsia à foulard', type: 'ensemble', c: ['rose'], o: ['soiree', 'ceremonie'], video: 1, d: "Un fuchsia lumineux à motifs, un foulard noué au col et des manches courtes, pour illuminer votre journée." },
  { id: '9109', ref: 'JIH-52', nom: 'Ensemble drapé bleu et rose', type: 'drape', c: ['bleu', 'violet'], o: ['soiree', 'ceremonie'], fond: '#dfe0f7', d: "Un drapé devant et un effet marbré bleu et rose, pour une tenue unique et très féminine." },
  { id: '6688', ref: 'JIH-30', nom: 'Ensemble bleu ciel à foulard', type: 'ensemble', c: ['bleu'], o: ['bureau', 'ceremonie'], video: 1, d: "Un haut bleu ciel à foulard et un bas à motifs assorti, pour une tenue douce et très élégante." },
  { id: '9115', ref: 'JIH-53', nom: 'Ensemble drapé jaune et vert', type: 'drape', c: ['jaune', 'vert'], o: ['sortie'], fond: '#eef3c0', d: "Un drapé devant et des motifs jaune et vert lumineux, pour une tenue pleine de soleil." },
  { id: '9119', ref: 'JIH-54', nom: 'Ensemble drapé orange et beige', type: 'drape', c: ['orange'], o: ['soiree', 'ceremonie'], fond: '#f5dccd', d: "Un drapé devant et des motifs orange et beige, pour une élégance chaleureuse." },
  { id: '6684', ref: 'JIH-16', nom: 'Tenue à pois, col vert anis', type: 'ensemble', c: ['vert', 'jaune'], o: ['sortie'], video: 1, d: "Des motifs à pois, un col vert anis et une ceinture assortie, pour une tenue fraîche et pleine de vie." },
  { id: '8756', ref: 'JIH-46', nom: 'Ensemble vert et bleu', type: 'ensemble', c: ['bleu', 'vert'], o: ['sortie'], coupe: 1, fond: '#d3e6f3', d: "Un haut vert à poches et un bas bleu à motifs, pour une tenue fraîche et colorée." },
  { id: '1483', ref: 'JIH-22', nom: 'Ensemble orange à motifs', type: 'ensemble', c: ['orange'], o: ['sortie', 'bureau'], video: 1, d: "Un orange éclatant à motifs et des manches longues, pour une tenue qui se remarque dès l'entrée." },
  { id: '9139', ref: 'JIH-57', nom: 'Ensemble bleu nuit et turquoise', type: 'ensemble', c: ['bleu'], o: ['bureau', 'soiree'], fond: '#cfe4e6', d: "Du bleu nuit, des reflets turquoise et des boutons à la taille, pour une tenue originale et confortable." },
  { id: '8762', ref: 'JIH-47', nom: 'Ensemble orange et violet', type: 'ensemble', c: ['orange', 'violet'], o: ['sortie'], coupe: 1, fond: '#f8dcc2', d: "Un haut violet à poches et un bas orange à motifs, pour une tenue qui ne passe pas inaperçue." },
  { id: '5463', ref: 'JIH-12', nom: 'Ensemble bleu à volants', type: 'ensemble', c: ['bleu', 'vert'], o: ['sortie', 'ceremonie'], video: 1, d: "Un bleu lumineux, des volants à la taille et aux manches : une tenue féminine, parfaite pour vos sorties." },
  { id: '9135', ref: 'JIH-56', nom: 'Veste bordeaux et pantalon blanc', type: 'veste', c: ['rouge'], o: ['bureau'], fond: '#ecd6d6', d: "Une veste bordeaux à double boutonnage, cintrée, avec un pantalon blanc, pour une allure soignée." },
  { id: '8986', ref: 'JIH-50', nom: 'Gilet vert et pantalon blanc', type: 'veste', c: ['vert'], o: ['bureau'], fond: '#d5e2d3', d: "Un gilet vert à motifs, évasé à la taille, avec un pantalon blanc, pour une silhouette élégante." },
  { id: '5467', ref: 'JIH-28', nom: 'Ensemble rouge à motifs', type: 'ensemble', c: ['rouge'], o: ['soiree', 'sortie'], video: 1, d: "Des motifs clairs sur fond rouge et des manches évasées, pour une tenue pétillante et féminine." },
  { id: '8026', ref: 'JIH-02', nom: 'Ensemble drapé violet et vert', type: 'drape', c: ['violet', 'vert'], o: ['soiree', 'bureau'], coupe: 1, fond: '#e6d6ef', d: "Un beau drapé devant et un mélange de violet et de vert, pour une allure raffinée du matin au soir." },
  { id: '8871', ref: 'JIH-40', nom: 'Ensemble noir à cercles bleus', type: 'ensemble', c: ['noir', 'bleu'], o: ['bureau', 'soiree'], fond: '#d6deee', d: "De grands cercles bleus sur fond noir et une ceinture à la taille, pour une silhouette bien dessinée." },
  { id: '5564', ref: 'JIH-13', nom: 'Gilet bleu et vert', type: 'veste', c: ['vert', 'bleu'], o: ['bureau', 'sortie'], video: 1, d: "Un gilet bleu et vert à double boutonnage, présenté avec un haut clair, pour une touche de couleur." },
  { id: '3536', ref: 'JIH-09', nom: 'Salopette bordeaux à motifs', type: 'salopette', c: ['rouge'], o: ['sortie'], fond: '#f0dad3', d: "Une salopette bordeaux à motifs, présentée avec une chemise blanche, pour un look jeune et soigné." },
  { id: '9123', ref: 'JIH-55', nom: 'Ensemble vert multicolore à ceinture', type: 'ensemble', c: ['vert'], o: ['ceremonie', 'sortie'], fond: '#d2e9e0', d: "Des motifs multicolores sur fond vert, un nœud au col et une ceinture, pour une tenue complète et soignée." },
  { id: '0748', ref: 'JIH-06', nom: 'Tenue veste grise et bas rouge', type: 'veste', c: ['rouge', 'noir'], o: ['bureau'], video: 1, d: "Une veste grise à manches bouffantes, croisée devant, avec un bas rouge à motifs : une tenue de caractère." },
  { id: '8024', ref: 'JIH-01', nom: 'Ensemble drapé bleu et jaune', type: 'drape', c: ['bleu', 'jaune'], o: ['ceremonie'], coupe: 1, fond: '#f4edc2', d: "Un drapé élégant sur la poitrine et des couleurs vives, bleu et jaune, qui attirent tous les regards." },
  { id: '8069', ref: 'JIH-03', nom: 'Ensemble drapé noir et doré', type: 'drape', c: ['noir'], o: ['soiree'], coupe: 1, fond: '#e6e2d3', d: "Des rayures sombres, des touches dorées et un drapé devant : une tenue chic, facile à porter en soirée." },
  { id: '8857', ref: 'JIH-38', nom: 'Gilet doré et pantalon moutarde', type: 'veste', c: ['jaune'], o: ['bureau', 'sortie'], fond: '#efe3c6', d: "Un gilet à motifs dorés, cintré à la taille, avec un pantalon moutarde assorti." },
  { id: '1028', ref: 'JIH-07', nom: 'Ensemble noir et blanc à motifs', type: 'ensemble', c: ['noir'], o: ['bureau', 'sortie'], video: 1, d: "Des motifs noir et blanc et une coupe ample, pour être à l'aise et élégante toute la journée." },
  { id: '8685', ref: 'JIH-44', nom: 'Ensemble rouge et beige', type: 'ensemble', c: ['rouge'], o: ['sortie', 'ceremonie'], coupe: 1, fond: '#f3d9d0', d: "Un haut à poches et un bas à motifs, rouge et beige, pour une tenue chaleureuse et coordonnée." },
  { id: '8072', ref: 'JIH-04', nom: 'Ensemble noir et cuivré', type: 'drape', c: ['noir', 'orange'], o: ['soiree'], coupe: 1, fond: '#ddddea', d: "Des motifs cuivrés sur fond noir et une taille bien marquée, pour une présence forte et élégante." },
  { id: '2119', ref: 'JIH-08', nom: 'Ensemble veste ouverte noir et ivoire', type: 'veste', c: ['noir'], o: ['sortie'], video: 1, d: "Une veste ouverte à manches courtes et un bas assorti, noir et ivoire, pour un style moderne et décontracté." },
  { id: '8693', ref: 'JIH-45', nom: 'Haut noir et blanc, pantalon bleu', type: 'ensemble', c: ['noir', 'bleu'], o: ['bureau'], fond: '#d8dfe8', d: "Un haut noir et blanc à manches courtes avec un pantalon bleu évasé, pour un look moderne." },
  { id: '8968', ref: 'JIH-48', nom: 'Chemise blanche et bas noir à motifs', type: 'ensemble', c: ['noir'], o: ['bureau'], cadre: 1, d: "Une chemise blanche et un bas noir à motifs blancs, pour une élégance classique et sûre." },
  { id: '5212', ref: 'JIH-27', nom: 'Ensemble orange et vert', type: 'ensemble', c: ['orange', 'vert'], o: ['ceremonie', 'sortie'], coupe: 1, fond: '#f6e0bd', d: "De l'orange, du vert et une taille cintrée, pour une tenue vive et bien coupée." },
  { id: '8670', ref: 'JIH-33', nom: 'Tenue bleue et noire zippée', type: 'ensemble', c: ['bleu', 'noir'], o: ['bureau', 'soiree'], video: 1, d: "Du bleu et du noir, un zip devant et des manches à grands motifs, pour un style audacieux." },
  { id: '8073', ref: 'JIH-05', nom: 'Ensemble noir et turquoise', type: 'drape', c: ['noir', 'bleu'], o: ['soiree'], coupe: 1, fond: '#d5e6e6', d: "Des reflets turquoise sur fond noir et une coupe fluide, pour un style chic et original." },
  { id: '7915', ref: 'JIH-42', nom: 'Gilet blanc et ceinture orange', type: 'veste', c: ['blanc', 'orange'], o: ['bureau', 'sortie'], video: 1, d: "Un gilet blanc à double boutonnage et une ceinture orange, pour une touche de couleur chaleureuse." },
  { id: '4884', ref: 'JIH-23', nom: 'Ensemble prune et blanc', type: 'ensemble', c: ['violet'], o: ['sortie', 'ceremonie'], coupe: 1, fond: '#f1d9ec', d: "Des motifs blancs sur fond prune, un col chemise et des poches à rabat, pour une allure affirmée." },
  { id: '6687', ref: 'JIH-18', nom: 'Tenue à pois, col vert menthe', type: 'ensemble', c: ['vert', 'rouge'], o: ['sortie', 'ceremonie'], video: 1, d: "Des motifs à pois, un col vert menthe et des manches courtes, pour une tenue gaie et féminine." },
  { id: '9103', ref: 'JIH-51', nom: 'Ensemble drapé bleu et vert', type: 'drape', c: ['bleu', 'vert'], o: ['ceremonie', 'soiree'], coupe: 1, fond: '#d0e8e6', d: "Un drapé devant, des manches longues et des tons bleu et vert, pour une allure très raffinée." },
  { id: '5337', ref: 'JIH-11', nom: 'Tenue en jean à bretelles et ceinture à motifs', type: 'salopette', c: ['bleu', 'orange'], o: ['sortie'], video: 2, d: "Un style jean à bretelles, boutonné devant, relevé par une ceinture et des poches à motifs colorés." },
  { id: '8668', ref: 'JIH-31', nom: 'Tenue noire à motifs bleu et blanc', type: 'ensemble', c: ['noir', 'bleu'], o: ['bureau', 'ceremonie'], video: 1, d: "Des motifs bleu et blanc sur fond noir et des boutons dorés, pour une allure chic et moderne." },
  { id: '4093', ref: 'JIH-10', nom: 'Haut violet, bleu et jaune', type: 'ensemble', c: ['violet', 'bleu', 'jaune'], o: ['sortie'], coupe: 1, fond: '#f5ecc0', d: "Des motifs violet, bleu et jaune, un col en V et une taille cintrée qui met la silhouette en valeur." },
  { id: '6685', ref: 'JIH-17', nom: 'Tenue à pois, col bleu ciel', type: 'ensemble', c: ['bleu'], o: ['sortie', 'ceremonie'], video: 1, d: "Des motifs à pois, un col bleu ciel et une ceinture assortie, pour une tenue douce et lumineuse." },
  { id: '8698', ref: 'JIH-36', nom: 'Ensemble drapé noir et violet', type: 'drape', c: ['noir', 'violet'], o: ['soiree'], coupe: 1, fond: '#e5d8ec', d: "Un drapé devant et un mélange de noir et de violet, pour une tenue de soirée remarquée." },
  { id: '7914', ref: 'JIH-41', nom: 'Gilet blanc et ceinture rouge', type: 'veste', c: ['blanc', 'rouge'], o: ['bureau', 'sortie'], video: 1, d: "Un gilet blanc à double boutonnage et une ceinture rouge, pour une tenue nette et moderne." },
  { id: '5866', ref: 'JIH-14', nom: 'Tenue en jean, col rayé beige', type: 'ensemble', c: ['bleu'], o: ['bureau', 'sortie'], coupe: 1, fond: '#eee4d2', d: "Un style jean croisé, boutons dorés et col rayé beige, avec une taille bien dessinée." },
  { id: '5027', ref: 'JIH-25', nom: 'Ensemble prune à carreaux', type: 'ensemble', c: ['violet', 'bleu'], o: ['ceremonie', 'sortie'], coupe: 1, fond: '#f3dcd8', d: "Des carreaux colorés sur fond prune et des manches évasées, pour une tenue pleine de caractère." },
  { id: '8669', ref: 'JIH-32', nom: 'Veste noire à boutons dorés', type: 'veste', c: ['noir'], o: ['bureau', 'ceremonie'], video: 1, d: "Une veste noire à motifs clairs, col large et boutons dorés, pour une allure de femme sûre d'elle." },
  { id: '8754', ref: 'JIH-37', nom: 'Chemise bleu marine et vert olive', type: 'drape', c: ['bleu', 'vert'], o: ['bureau', 'soiree'], coupe: 1, fond: '#e6ead0', d: "Une chemise bleu marine et vert olive à motifs, avec une coupe ample et confortable." },
  { id: '7751', ref: 'JIH-20', nom: 'Veste noire à motifs bleus', type: 'veste', c: ['noir', 'bleu'], o: ['bureau', 'soiree'], video: 2, d: "Une veste noire croisée, relevée par un grand col et des poignets à motifs bleus." },
  { id: '8863', ref: 'JIH-39', nom: 'Ensemble bleu indigo à motifs', type: 'ensemble', c: ['bleu'], o: ['sortie', 'ceremonie'], coupe: 1, fond: '#dadcf2', d: "Des motifs clairs sur fond bleu indigo et une coupe fluide, pour être élégante sans effort." },
  { id: '6858', ref: 'JIH-19', nom: 'Ensemble bordeaux et bleu', type: 'ensemble', c: ['rouge', 'bleu'], o: ['bureau', 'ceremonie'], video: 2, d: "Du bordeaux et du bleu, un joli nœud au col et des manches longues, pour une élégance originale." },
  { id: '4934', ref: 'JIH-24', nom: 'Ensemble marron et jaune', type: 'ensemble', c: ['violet', 'jaune'], o: ['sortie', 'ceremonie'], coupe: 1, fond: '#eee8c4', d: "Du marron et du jaune, une taille cintrée et des boutons dorés, pour un style chaleureux et élégant." },
  { id: '8672', ref: 'JIH-34', nom: 'Haut gris croisé sans manches', type: 'ensemble', c: ['bleu'], o: ['bureau', 'sortie'], video: 1, d: "Un haut gris sans manches, croisé devant, facile à assortir au bureau comme en sortie." },
  { id: '5869', ref: 'JIH-15', nom: 'Tenue en jean, col rayé rouge', type: 'ensemble', c: ['bleu', 'rouge'], o: ['bureau', 'sortie'], video: 2, d: "Un style jean croisé, boutons dorés et col rayé rouge, avec une taille bien dessinée." },
  { id: '8998', ref: 'JIH-43', nom: 'Veste kaki à motifs et pantalon blanc', type: 'veste', c: ['noir', 'blanc'], o: ['bureau'], fond: '#e8e3d2', d: "Une veste kaki à motifs, cintrée à la taille, avec un pantalon blanc : chic et facile à porter." },
  { id: '5106', ref: 'JIH-26', nom: 'Ensemble prune et doré', type: 'ensemble', c: ['violet'], o: ['soiree', 'ceremonie'], video: 2, d: "Des motifs dorés sur fond prune et des manches évasées, pour une élégance discrète." },
  { id: '8676', ref: 'JIH-35', nom: 'Veste grise et chemise blanche', type: 'veste', c: ['noir', 'blanc'], o: ['bureau'], video: 1, d: "Une veste grise à détails clairs, présentée avec une chemise blanche, pour un style professionnel soigné." },
  { id: '8981', ref: 'JIH-49', nom: 'Ensemble bleu nuit et vert', type: 'ensemble', c: ['bleu', 'vert'], o: ['soiree', 'bureau'], coupe: 1, fond: '#d3e4e4', d: "Du bleu nuit, des touches de vert et un col à motifs, pour une tenue chic et discrète." },
  { id: '7607', ref: 'JIH-21', nom: 'Tenue noire à fleurs blanches', type: 'ensemble', c: ['noir'], o: ['bureau', 'sortie'], video: 2, d: "Une tenue noire à surpiqûres blanches, avec un empiècement à fleurs : sobre et originale à la fois." }
];

/* Podium : la tenue, le champ de couleur, la largeur/hauteur de l'image détourée */
const PODIUM = [
  { id: '6682', fond: '#f6c3d3' }, { id: '6684', fond: '#dbe88f' }, { id: '6688', fond: '#b9d9f2' },
  { id: '1483', fond: '#ffc58f' }, { id: '6685', fond: '#a9e0e6' }
];

/* Moments repris de la présentation de la marque : sorties, soirées, fêtes, plus le bureau */
const MOMENTS = [
  { id: 'bureau', t: 'Au bureau', d: "Des coupes nettes qui vous tiennent droite du matin à la dernière réunion." },
  { id: 'soiree', t: 'En soirée', d: "Des drapés et des tissus qui prennent bien la lumière." },
  { id: 'ceremonie', t: 'En cérémonie', d: "Des ensembles complets, faits pour les photos de famille." },
  { id: 'sortie', t: 'En sortie', d: "De la couleur, de l'aisance, et l'envie de rester plus longtemps." }
];
