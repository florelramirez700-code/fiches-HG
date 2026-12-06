// Textes qui changent selon la région du collège (réglage « Région du collège (DRE) ») — liste des passages approuvée
// par l'enseignante le 06/12/2026 (« C'EST BON, JE TE FAIS CONFIANCE ») : groupes V (une version par région),
// S (seulement pour la Maritime) et N (le nom change tout seul). Les retouches neutres (groupes T) sont faites
// directement dans les fichiers de données. Pour la DRE Grand-Lomé, rien ne change.
// Les ethnies de chaque région viennent de nos traces de géographie 5e (g5_1, g5_3, g5_5, g5_7, g5_9).
const VILLE_DRE = { 'Grand-Lomé': 'Lomé', 'Maritime': 'Tsévié', 'Plateaux-Est': 'Atakpamé', 'Plateaux-Ouest': 'Kpalimé', 'Centrale': 'Sokodé', 'Kara': 'Kara', 'Savanes': 'Dapaong' };
const NOM_REGION = { Maritime: 'la région Maritime', Plateaux: 'la région des Plateaux', Centrale: 'la région Centrale', Kara: 'la région de la Kara', Savanes: 'la région des Savanes' };
const ETHNIES_REGION = {
  Plateaux: 'les Éwé, les Adja, les Ifè (Ana), les Akposso, les Akébou, les Ahlon, les Fon, les Mahi, les Kpessi et les Anyanga',
  Centrale: 'les Tem (Kotokoli), les Tchamba, les Anyanga et les Adélé',
  Kara: 'les Kabyè, les Lamba, les Nawdéba (Losso), les Tamberma, les Konkomba et les Bassar',
  Savanes: 'les Moba, les Gourma, les Tchokossi (Anoufom), les Ngangam (Dyè), les Natchaba et les Mossi',
};
// autres ethnies qui vivent dans la région (brassage) : d'après les traces quand elles en parlent (Centrale, Kara), sinon exemples courants
const AUSSI_REGION = {
  Plateaux: 'des Kabyè, des Tem, des Moba, des Mina, des Haoussa, des Peuls…',
  Centrale: 'des Kabyè, des Konkomba, des Nawdéba, des Lamba, des Ana, des Éwé, des Haoussa, des Peuls…',
  Kara: 'des Tem (à Bafilo), des Éwé, des Moba, des Haoussa, des Peuls…',
  Savanes: 'des Kabyè, des Tem, des Éwé, des Haoussa, des Peuls…',
};
const majuscule = s => s.charAt(0).toUpperCase() + s.slice(1);

// Règles : [donnée, chemin, ancien texte, nouveau texte]. Le nouveau texte est une fonction (c) => texte, ou null pour ne rien changer ;
// c = { dre, region, ville, nom, ethnies, aussi, maritime }. Le remplacement se fait dans toutes les chaînes du chemin donné.
// Ordre important : les phrases sur la région d'abord, la ville (« à Lomé ») ensuite.
const horsMaritime = f => c => c.maritime ? null : f(c);
const villeSiAutre = c => c.ville === 'Lomé' ? null : 'à ' + c.ville;
const REGLES_REGION = [
  // ---- Fiches 5e : h5_6 « Les peuples et ethnies du Togo » (groupes 1 et 2)
  ['FICHES_DATA_5E', 'h5_6.resume.3.texte', "Notre région est la région Maritime. Ses principales ethnies sont : les Éwé, les Ouatchi, les Adja, les Mina, les Guin, les Pla et les Péda. À Lomé et dans toute la région vivent aussi des Kabyè, des Tem, des Moba, des Haoussa, des Peuls… : on y trouve en fait toutes les ethnies du pays.",
    horsMaritime(c => `Notre région est ${c.nom}. Ses principales ethnies sont : ${c.ethnies}. Dans toute la région vivent aussi ${c.aussi} : on y trouve des gens venus de tout le pays.`)],
  ['FICHES_DATA_5E', 'h5_6.devoirMaison', "notre région, la région Maritime ?", horsMaritime(c => `notre région, ${c.nom} ?`)],
  ['FICHES_DATA_5E', 'h5_6.devoirCorrige', "3- Les Éwé, les Ouatchi, les Adja, les Mina, les Guin, les Pla et les Péda ; à Lomé vivent toutes les ethnies du pays.",
    horsMaritime(c => `3- ${majuscule(c.ethnies)} ; des gens de toutes les ethnies du pays y vivent aussi.`)],
  // ---- Fiches 5e : g5_9 et g5_10, « notre région » seulement pour la Maritime (groupes 4 et 5)
  ['FICHES_DATA_5E', 'g5_9.deroulement.2.activiteEleve', "la région Maritime, notre région (", horsMaritime(() => "la région Maritime (")],
  ['FICHES_DATA_5E', 'g5_9.resume.0.texte', " : c'est notre région, celle de Lomé, la capitale.", horsMaritime(() => " ; c'est celle de Lomé, la capitale.")],
  ['FICHES_DATA_5E', 'g5_10.deroulement.2.activiteEleve', "de notre région, la région Maritime, et ses problèmes", horsMaritime(() => "de la région Maritime et ses problèmes")],
  // ---- Épreuves 5e : h5_6, situation 1 (groupe 8) — réservée aux autres régions que les Savanes (Lamboni vient de Dapaong)
  ['EPREUVES_5E', 'h5_6.sit.0', "À Lomé, dans notre région Maritime, vivent ainsi des Kabyè, des Tem, des Moba, des Haoussa, des Peuls… : on y trouve toutes les ethnies du pays.",
    horsMaritime(c => `Dans notre région, ${c.nom}, vivent ainsi, à côté de ${c.ethnies}, ${c.aussi} : on y trouve des gens venus de tout le pays.`)],
  ['EPREUVES_5E', 'h5_6.sit.0', "toutes les ethnies à Lomé.", horsMaritime(() => "des ethnies venues de tout le pays dans notre région.")],
  ['EPREUVES_5E', 'h5_6.sit.0', "à Lomé", villeSiAutre],
  // ---- h5_6, situation 2 : l'enquête dans la classe (groupe 10)
  ['EPREUVES_5E', 'h5_6.sit.1', "Ensuite, notre région est la région Maritime. Ses principales ethnies sont les Éwé, les Ouatchi, les Adja, les Mina, les Guin, les Pla et les Péda. Mais à Lomé et dans toute la région vivent aussi des Kabyè, des Tem, des Moba, des Haoussa, des Peuls… : notre classe le montre bien.",
    horsMaritime(c => `Ensuite, notre région est ${c.nom}. Ses principales ethnies sont ${c.ethnies}. Mais dans toute la région vivent aussi ${c.aussi} : notre classe le montre bien.`)],
  ['EPREUVES_5E', 'h5_6.sit.1', "Région Maritime : Éwé, Ouatchi, Adja, Mina, Guin, Pla, Péda ; toutes les ethnies à Lomé.", horsMaritime(c => `${majuscule(c.nom)} : ${c.ethnies} ; d'autres ethnies y vivent aussi.`)],
  ['EPREUVES_5E', 'h5_6.sit.1', "ethnies de la région Maritime", horsMaritime(c => 'ethnies de ' + c.nom)],
  ['EPREUVES_5E', 'h5_6.sit.1', "la famille y a toujours vécu", horsMaritime(() => "son père, douanier, y a été affecté")],
  ['EPREUVES_5E', 'h5_6.sit.1', "dans notre classe à Lomé", c => c.ville === 'Lomé' ? null : 'dans notre classe à ' + c.ville],
  ['EPREUVES_5E', 'h5_6.sit.1', "venue à Lomé", c => c.ville === 'Lomé' ? null : 'venue à ' + c.ville],
  ['EPREUVES_5E', 'h5_6.sit.1', "à Lomé", villeSiAutre],
  // ---- h5_6, situation 4 : la lettre à Lucas (groupe 11)
  ['EPREUVES_5E', 'h5_6.sit.3', "Ensuite, ma région administrative est la région Maritime. Ses principales ethnies sont les Éwé, les Ouatchi, les Adja, les Mina, les Guin, les Pla et les Péda. Mais à Lomé et dans toute la région vivent aussi des Kabyè, des Tem, des Moba, des Haoussa, des Peuls… : on y trouve en fait toutes les ethnies du pays.",
    horsMaritime(c => `Ensuite, ma région administrative est ${c.nom}. Ses principales ethnies sont ${c.ethnies}. Mais dans toute la région vivent aussi ${c.aussi} : on y trouve des gens venus de tout le pays.`)],
  ['EPREUVES_5E', 'h5_6.sit.3', "Ethnies de la région Maritime : Éwé, Ouatchi, Adja, Mina, Guin, Pla, Péda ; toutes les ethnies à Lomé.", horsMaritime(c => `Ethnies de ${c.nom} : ${c.ethnies} ; d'autres ethnies y vivent aussi.`)],
  ['EPREUVES_5E', 'h5_6.sit.3', "ethnies de la région Maritime", horsMaritime(c => 'ethnies de ' + c.nom)],
  ['EPREUVES_5E', 'h5_6.sit.3', "son père a trouvé un emploi au port", c => c.ville === 'Lomé' ? null : "son père a trouvé un emploi en ville"],
  ['EPREUVES_5E', 'h5_6.sit.3', "employé au port", c => c.ville === 'Lomé' ? null : "employé en ville"],
  ['EPREUVES_5E', 'h5_6.sit.3', "emploi au port", c => c.ville === 'Lomé' ? null : "emploi en ville"],
  ['EPREUVES_5E', 'h5_6.sit.3', "dans la classe à Lomé", c => c.ville === 'Lomé' ? null : 'dans la classe à ' + c.ville],
  ['EPREUVES_5E', 'h5_6.sit.3', "à Lomé", villeSiAutre],
  // ---- Situations sur deux leçons h5_6 + h5_7 (groupes 13 et 14)
  ['DEUX_LECONS_5E', '16', "Notre région, la région Maritime, a pour principales ethnies les Éwé, les Ouatchi, les Adja, les Mina, les Guin, les Pla et les Péda, mais toutes les ethnies du pays y vivent.",
    horsMaritime(c => `Notre région, ${c.nom}, a pour principales ethnies ${c.ethnies}, mais des gens de toutes les ethnies du pays y vivent.`)],
  ['DEUX_LECONS_5E', '16', "Région Maritime : Éwé, Ouatchi, Adja, Mina, Guin, Pla, Péda ; toutes les ethnies y vivent.", horsMaritime(c => `${majuscule(c.nom)} : ${c.ethnies} ; des gens de toutes les ethnies y vivent.`)],
  ['DEUX_LECONS_5E', '16', "ethnies de la région Maritime", horsMaritime(c => 'ethnies de ' + c.nom)],
  ['DEUX_LECONS_5E', '16', "à Lomé", villeSiAutre],
  ['DEUX_LECONS_5E', '17', "Dans notre région, la région Maritime, vivent surtout des Éwé, des Ouatchi, des Adja, des Mina, des Guin, des Pla et des Péda, mais aussi toutes les ethnies du pays.",
    horsMaritime(c => `Dans notre région, ${c.nom}, vivent surtout ${c.ethnies}, mais aussi des gens de toutes les ethnies du pays.`)],
  ['DEUX_LECONS_5E', '17', "ethnies de la région Maritime", horsMaritime(c => 'ethnies de ' + c.nom)],
  // ---- Épreuves 6e : g1, situation 1 (groupe 31) : la région s'écrit d'après le réglage
  ['EPREUVES_6E', 'g1.sit.0', "les villes et les villages de la région Maritime", horsMaritime(c => 'les villes et les villages de ' + c.nom)],
  ['EPREUVES_6E', 'g1.sit.0', "Les villes et les villages de la région Maritime", horsMaritime(c => 'Les villes et les villages de ' + c.nom)],
];
// Situations réservées à certaines régions (groupes 15 et 25) ou exclues pour une région (h5_6 situation 1 dans les Savanes)
const SITUATIONS_REGION = [
  ['EPREUVES_5E', 'g5_9.sit.0', { regions: ['Maritime'] }],      // Essi, de Bassar, en vacances « chez toi, à Lomé »
  ['DEUX_LECONS_5E', '35', { regions: ['Maritime'] }],           // Pidabi, de Kandé, compare la Kara avec « ma région »
  ['EPREUVES_5E', 'h5_6.sit.0', { regionsExclues: ['Savanes'] }],// Lamboni, venue de Dapaong, nouvelle dans la classe
];

const donneeRegion = nom => { try{ return eval(nom); }catch(e){ return undefined; } }; // les données sont des const globales
const suivreChemin = (racine, chemin) => chemin.split('.').reduce((o, k) => o == null ? o : o[k], racine);
const ORIGINAUX_REGION = new Map(); // valeur d'origine de chaque chemin touché (copie), pour pouvoir changer de région
function remplacerDans(v, a, b){
  if(typeof v === 'string') return v.split(a).join(b);
  if(Array.isArray(v)){ v.forEach((x, i) => { v[i] = remplacerDans(x, a, b); }); return v; }
  if(v && typeof v === 'object'){ Object.keys(v).forEach(k => { v[k] = remplacerDans(v[k], a, b); }); return v; }
  return v;
}
function ecrireChemin(racine, chemin, valeur){
  const k = chemin.split('.'), dernier = k.pop(), parent = k.reduce((o, x) => o[x], racine);
  parent[dernier] = valeur;
}
function appliquerTextesRegion(dre){
  const region = regionDe(dre);
  const c = { dre, region, ville: VILLE_DRE[dre] || 'Lomé', nom: NOM_REGION[region], ethnies: ETHNIES_REGION[region], aussi: AUSSI_REGION[region], maritime: region === 'Maritime' };
  // 1. remettre les textes d'origine
  const chemins = [...new Set(REGLES_REGION.map(r => r[0] + '|' + r[1]))];
  chemins.forEach(cle => {
    const [nom, chemin] = cle.split('|'), racine = donneeRegion(nom), v = racine && suivreChemin(racine, chemin);
    if(v === undefined) return;
    if(!ORIGINAUX_REGION.has(cle)) ORIGINAUX_REGION.set(cle, JSON.stringify(v));
    ecrireChemin(racine, chemin, JSON.parse(ORIGINAUX_REGION.get(cle)));
  });
  // 2. appliquer les règles de la région
  REGLES_REGION.forEach(([nom, chemin, a, f]) => {
    const racine = donneeRegion(nom), v = racine && suivreChemin(racine, chemin), b = f(c);
    if(v === undefined || b === null || b === undefined) return;
    ecrireChemin(racine, chemin, remplacerDans(v, a, b));
  });
  // 3. situations réservées
  SITUATIONS_REGION.forEach(([nom, chemin, marque]) => { const racine = donneeRegion(nom), s = racine && suivreChemin(racine, chemin); if(s) Object.assign(s, marque); });
}
// Une situation peut-elle sortir pour la région du collège ?
const situationPourRegion = s => { const r = regionEleve(); return (!s.regions || s.regions.includes(r)) && !(s.regionsExclues || []).includes(r); };
