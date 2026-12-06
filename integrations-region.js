// Intégrations de géographie 5e selon la région de l'élève (réglage « Région / DRE ») — FICHIER FABRIQUÉ, ne pas modifier à la main :
// sources dans Projet-HG/outils/integrations_region/ (int_g5_*_<région>.js), puis node outils/integrations_region/construire_region.js
// Décision de l'enseignante du 06/12/2026 (« (a) Une par région ») : intégration 1 = la région de l'élève + la suivante,
// intégration 2 = les trois autres. Région Maritime (Grand-Lomé, Maritime) : celles de integrations.js, inchangées.
const INTEGRATIONS_REGION = {
 "Plateaux": {
  "int_g5_1": {
   "titre": "Intégration — Régions des Plateaux et des Savanes",
   "niveauMatiere": "5e Géographie",
   "theme": "Connaître les régions économiques de mon pays (1re partie)",
   "leconsRange": "7, 8, 1 et 2",
   "competence": "Traiter des situations de vie liées à la connaissance des régions économiques du Togo",
   "documentation": [
    "Programme et guide d'exécution de géographie, classe de 5e, août 2024",
    "Fiches d'intégration de géographie 5e de l'IESG (Kpalimé)",
    "INSEED, RGPH-5 (2022)"
   ],
   "supportsDidactiques": "Situations d'intégration et leurs documents (message du frère depuis Dapaong, tableau des fêtes de la région des Plateaux, tableau comparatif des Plateaux et des Savanes) ; grille de notation",
   "preRequis": "Les capacités et contenus des leçons sur la région des Plateaux et sur la région des Savanes",
   "methode": "Une situation d'évaluation se traite toujours en 6 étapes :\n\n1- JE LIS attentivement la situation, deux fois.\n\n2- J'ANALYSE la situation en répondant aux questions :\n- Qui ? (les personnages) - Où ? Quand ? (le contexte)\n- Quel est le problème posé ?\n- Quel document m'est donné ? Qu'est-ce qu'il m'apprend ?\n- Qu'est-ce qu'on me demande de faire ? Je souligne dans la consigne les verbes (présenter, citer, expliquer, décrire, montrer…) : chaque verbe annonce une tâche.\n\n3- JE CHERCHE dans le document et dans mes leçons les connaissances utiles pour chaque tâche (je les note au brouillon).\n\n4- JE FAIS MON PLAN au brouillon : introduction, développement (un paragraphe par tâche, dans l'ordre de la consigne), conclusion.\n\n5- JE RÉDIGE ma production :\n- Introduction : je reprends la situation en quelques mots et j'annonce ce que je vais faire.\n- Développement : je traite chaque tâche de la consigne, dans l'ordre, avec des phrases complètes, les mots justes de la leçon et les informations du document.\n- Conclusion : je commence par « En définitive… », je résume ma réponse et je donne un conseil ou un souhait.\n\n6- JE RELIS ma copie avec la grille : ai-je traité toutes les tâches et utilisé le document (pertinence) ? ai-je utilisé les bons mots de la leçon (correction) ? mes idées se suivent-elles (cohérence) ? mon écriture, mon orthographe et ma présentation sont-elles soignées (perfectionnement) ?",
   "situations": [
    {
     "titre": "Situation 1 — traitée avec les élèves",
     "texte": "Ton grand frère Edem, infirmier, vient d'être affecté au centre hospitalier régional de Dapaong. Ta grand-mère, qui vit au village, n'a jamais quitté la région des Plateaux : elle a peur que son petit-fils soit parti « au bout du monde », dans un pays sec où l'on ne trouve rien à manger. Après sa première semaine, Edem a envoyé un message vocal à la famille. Ta grand-mère te demande de lui écrire pour lui expliquer où il est parti et comment on vit là-bas.",
     "amorce": "En t'appuyant sur tes connaissances et sur le document ci-après :",
     "consignes": [
      "Écris à ta grand-mère une lettre dans laquelle tu lui présentes la région des Savanes et les activités économiques qui font vivre ses habitants."
     ],
     "documents": [
      {
       "titre": "Document : le message vocal d'Edem, une semaine après son arrivée",
       "texte": "« Bonjour à tous ! Ne vous inquiétez pas, je suis bien arrivé. Ça ne ressemble pas du tout à chez nous : pas de montagnes ni de forêts, la terre est plate à perte de vue, avec seulement une grande falaise pas très loin de la ville. Les arbres sont espacés : des karités, des nérés, des baobabs. Il fait très sec et, le matin, le vent de l'harmattan apporte la poussière ; mes collègues disent que la pluie ne vient qu'une fois dans l'année. Au marché, il y a de tout : mil, sorgho, oignons, des moutons, des bœufs et des pintades par dizaines. Les femmes préparent le beurre de karité, les hommes portent de beaux batakari, et on m'a déjà fait goûter le fli avec du tchakpalo ! »"
      }
     ],
     "corrige": "Chère grand-mère,\n\nINTRODUCTION\nTu t'inquiètes pour Edem, parti travailler comme infirmier à Dapaong, et tu crois qu'il vit dans un pays sec où l'on ne trouve rien à manger. Je vais te présenter la région des Savanes, où il est parti, puis les activités qui font vivre ses habitants.\n\nDÉVELOPPEMENT\nD'abord, Edem vit tout au nord du pays : la région des Savanes touche le Burkina Faso au nord, le Bénin à l'est, le Ghana à l'ouest, et la région de la Kara au sud. Elle couvre 8 470 km². Dapaong, la ville d'Edem, en est le chef-lieu, et la région est découpée en 7 préfectures : Tône (Dapaong), Cinkassé, Tandjouaré, Oti (Mango), Oti-Sud (Gando), Kpendjal (Mandouri) et Kpendjal-Ouest (Naki-Est). Edem a raison de parler d'une terre plate : on y trouve la plaine de l'Oti et le plateau de Dapaong ; sa « grande falaise » est la cuesta de Bombouaka. Les arbres qu'il a vus, karités, nérés, baobabs et rôniers, sont ceux de la savane, qui a donné son nom à la région. Le climat y est tropical soudanien : la saison des pluies ne dure que de mai-juin à septembre ; le reste de l'année, c'est la saison sèche, avec l'harmattan. Les sols, surtout ferrugineux, sont souvent pauvres, sauf les sols hydromorphes des bas-fonds. Les cours d'eau sont l'Oti et ses affluents, dont le Koumongou. Enfin, 1 143 520 personnes y vivent (RGPH-5, 2022) : les Moba, les Gourma, les Tchokossi (Anoufom), les Ngangam (Dyè), les Natchaba et les Mossi sont les ethnies originaires de la région.\n\nEnsuite, on ne manque pas de nourriture dans cette région, car ses habitants ont beaucoup d'activités. Les paysans cultivent le mil, le sorgho, le maïs et le riz, mais aussi le haricot, l'arachide et le voandzou ; pour la vente, ils produisent le coton, le soja et le karité ; près des points d'eau, ils font pousser des tomates, des carottes, des oignons et des pastèques. Le marché décrit par Edem montre aussi la force de l'élevage : bœufs, moutons, chèvres, chevaux, et surtout des volailles, dont les pintades ; peu de régions du Togo élèvent autant d'animaux. Les marchés de Dapaong, de Mango, de Gando et de Cinkassé, ville frontière avec le Burkina Faso, rendent le commerce très actif. Les artisans tissent les batakari que portent les collègues d'Edem ; d'autres sont forgerons, potiers, vanniers ou sculpteurs. Quelques petites unités transforment le karité et le riz, et une usine égrène le coton : l'industrie reste modeste. Les visiteurs viennent enfin admirer les paysages de savane et la cuesta de Bombouaka, ou voir les peintures rupestres des grottes de Nano, de Sogou et de Namoudjoga : c'est le tourisme.\n\nCONCLUSION\nEn définitive, grand-mère, Edem n'est pas parti au bout du monde : la région des Savanes est une région de plaines au climat sec, mais ses habitants vivent de l'agriculture, de l'élevage, du commerce et de l'artisanat, et il y mange bien. Ne t'inquiète pas, et prie pour qu'il soigne bien les malades de Dapaong.\n\nTon petit-fils (ta petite-fille) qui t'aime.",
     "indices": [
      [
       "Pertinence",
       "Adéquation avec le support",
       "Edem affecté à Dapaong ; la grand-mère inquiète ; le message vocal (relief plat, falaise, arbres, harmattan, une saison des pluies, marché, karité, batakari, fli) exploité"
      ],
      [
       "Pertinence",
       "Adéquation avec la consigne : consigne comprise (même si la réponse est fausse)",
       "Écrire une lettre à la grand-mère ; présenter la région des Savanes ; présenter ses activités économiques"
      ],
      [
       "Pertinence",
       "Justesse de la réponse au regard de la consigne",
       "Localisation, limites, superficie, chef-lieu, préfectures, relief, sols, végétation, climat, cours d'eau, population ; agriculture, élevage, commerce, artisanat, industrie, tourisme"
      ],
      [
       "Correction",
       "Utilisation des outils et des concepts de la discipline",
       "Localisation, limites, superficie, chef-lieu, préfecture, climat tropical soudanien, harmattan, savane, cuesta, population (RGPH-5) ; cultures vivrières et de rente, élevage, commerce, artisanat"
      ],
      [
       "Correction",
       "Justesse des outils et des concepts utilisés",
       "À apprécier par le professeur selon la production de l'élève"
      ],
      [
       "Cohérence",
       "Les étapes de la démarche sont bien enchaînées",
       "Introduction, développement, conclusion ; phrases correctes ; connecteurs logiques"
      ],
      [
       "Cohérence",
       "Conformité des résultats au regard de la démarche",
       "Forme de la lettre (formule d'appel, signature) ; présentation de la région ; activités économiques ; conclusion qui rassure la grand-mère"
      ],
      [
       "Perfectionnement",
       "La compétence linguistique",
       "Originalité de la production ; clarté ; soin ; absence de ratures"
      ],
      [
       "Perfectionnement",
       "Complétude",
       "Devoir achevé"
      ]
     ]
    },
    {
     "titre": "Situation 2 — traitée individuellement",
     "texte": "Dans ton quartier, une coopérative de femmes veut transformer les produits des champs et les vendre. Elle hésite encore sur ce qu'elle va fabriquer et se demande où elle pourra vendre le plus. Sa présidente, qui sait que tu étudies ta région en géographie, te demande de venir parler aux membres à la prochaine réunion.",
     "amorce": "En t'appuyant sur tes connaissances et sur le document ci-après :",
     "consignes": [
      "Rédige l'intervention que tu feras à la réunion : relève deux activités économiques importantes de la région des Plateaux, puis cite deux fêtes traditionnelles de la région où la coopérative pourra vendre ses produits."
     ],
     "documents": [
      {
       "titre": "Document : trois fêtes traditionnelles de la région des Plateaux",
       "texte": "| Fête | Localité | Signification\n| Odon-Itsu | Atakpamé (Ogou) | fête de l'igname\n| Agbogbozan | Notsé (Haho) | souvenir de la migration des Éwé\n| Ovazu | Badou (Wawa) | fête des récoltes des Akposso\nChaque année, ces fêtes attirent les habitants de toute la région, des ressortissants venus des autres villes du Togo et des visiteurs étrangers."
      }
     ],
     "corrige": "Madame la Présidente, chères mamans de la coopérative,\n\nINTRODUCTION\nVotre coopérative veut transformer les produits des champs et les vendre là où il y a le plus d'acheteurs. Je vais vous présenter deux activités économiques importantes de notre région, la région des Plateaux, puis deux fêtes où vous pourrez vendre vos produits.\n\nDÉVELOPPEMENT\nD'abord, l'agriculture est la première activité de la région. Grâce à ses sols, à ses forêts et à son climat tropical guinéen, avec deux saisons des pluies, on y cultive des céréales (maïs, sorgho, riz), des tubercules (igname, manioc, macabo, taro), des légumineuses (haricot, voandzou, soja), des oléagineux (arachide, sésame, noix de palme) et des fruits (banane, ananas, orange) ; dans le Kloto, le Wawa et le Danyi, on produit surtout le café et le cacao, qui font sa réputation, et ailleurs le coton. Vous trouverez donc facilement du manioc pour le gari, des noix de palme pour l'huile ou des ananas pour le jus.\n\nEnsuite, le commerce tient une grande place : chaque semaine, acheteurs et commerçants se pressent aux grands marchés de Kpalimé, d'Atakpamé, d'Anié et d'Agou. Vous pourrez y vendre vos produits transformés. (On peut aussi citer le tourisme, l'artisanat ou l'élevage.)\n\nEnfin, deux fêtes traditionnelles vous permettront de vendre davantage : l'Odon-Itsu, la fête de l'igname, à Atakpamé, et l'Agbogbozan, à Notsé, qui rappelle la migration des Éwé (on peut aussi citer l'Ovazu, fête des récoltes des Akposso, à Badou). Ces fêtes attirent les habitants de toute la région, des ressortissants et des visiteurs étrangers (document).\n\nCONCLUSION\nEn définitive, chères mamans, la coopérative peut transformer les produits de l'agriculture de notre région, les vendre sur les grands marchés et profiter des fêtes traditionnelles, où viennent beaucoup d'acheteurs. Je vous souhaite beaucoup de succès.",
     "indices": [
      [
       "Pertinence",
       "Adéquation avec le support",
       "La coopérative de femmes ; la réunion ; le tableau des trois fêtes (localités, significations, visiteurs) exploité"
      ],
      [
       "Pertinence",
       "Adéquation avec la consigne : consigne comprise (même si la réponse est fausse)",
       "Rédiger une intervention ; relever deux activités économiques de la région des Plateaux ; citer deux fêtes traditionnelles"
      ],
      [
       "Pertinence",
       "Justesse de la réponse au regard de la consigne",
       "Deux activités justes (agriculture, commerce, tourisme, artisanat, élevage…) avec des exemples ; deux fêtes du document bien localisées"
      ],
      [
       "Correction",
       "Utilisation des outils et des concepts de la discipline",
       "Cultures vivrières, cultures de rente, transformation, marché, commerce ; fête traditionnelle"
      ],
      [
       "Correction",
       "Justesse des outils et des concepts utilisés",
       "À apprécier par le professeur selon la production de l'élève"
      ],
      [
       "Cohérence",
       "Les étapes de la démarche sont bien enchaînées",
       "Introduction, développement, conclusion ; phrases correctes ; connecteurs logiques"
      ],
      [
       "Cohérence",
       "Conformité des résultats au regard de la démarche",
       "Forme de l'intervention (adresse aux membres) ; deux activités économiques ; deux fêtes traditionnelles"
      ],
      [
       "Perfectionnement",
       "La compétence linguistique",
       "Originalité de la production ; clarté ; soin ; absence de ratures"
      ],
      [
       "Perfectionnement",
       "Complétude",
       "Devoir achevé"
      ]
     ]
    },
    {
     "titre": "Situation 3 — remédiation",
     "texte": "Ton petit frère, en classe de CM2, a lu dans son livre que la région des Plateaux est « la grande région du café et du cacao ». Il ne comprend pas pourquoi votre tante, qui vit à Dapaong, ne cultive pas de cacao dans son champ comme votre oncle de Badou.",
     "amorce": "En t'appuyant sur tes connaissances et sur le document ci-après :",
     "consignes": [
      "Explique à ton petit frère pourquoi la région des Plateaux est une grande région agricole, où l'on cultive le café et le cacao, alors que la région des Savanes ne le peut pas."
     ],
     "documents": [
      {
       "titre": "Document : deux régions, deux milieux",
       "texte": "| | Région des Plateaux | Région des Savanes\n| Relief | plateaux (Akposso, Danyi, Kloto), montagnes à l'ouest (mont Agou, 986 m), plaines à l'est | surtout plat : plaine de l'Oti, plateau de Dapaong, cuesta de Bombouaka\n| Climat | tropical guinéen : deux saisons des pluies ; plus frais en montagne | tropical soudanien : une seule saison des pluies (mai-juin à septembre), longue saison sèche avec l'harmattan\n| Végétation | forêt dense et humide dans les montagnes de l'ouest ; savanes à l'est | savane (karités, nérés, baobabs, rôniers)\n| Sols | humifères sous les forêts, ferralitiques, ferrugineux lessivés, hydromorphes dans les vallées | surtout ferrugineux, souvent pauvres ; hydromorphes dans les bas-fonds\n| Cultures de rente | café et cacao (Kloto, Wawa, Danyi), coton | coton, soja, karité"
      }
     ],
     "corrige": "La production s'appuie sur le tableau : elle montre que le café et le cacao ont besoin de beaucoup d'eau, de chaleur humide et de bons sols : la région des Plateaux les leur offre, surtout à l'ouest (Kloto, Wawa, Danyi), grâce à son climat tropical guinéen à deux saisons des pluies, à la fraîcheur et à l'humidité des montagnes, à la forêt dense et à ses sols humifères et ferralitiques ; ses plaines et ses vallées (Mono) portent en plus les cultures vivrières, les fruits et le coton : c'est une grande région agricole. Elle explique ensuite que la région des Savanes a un climat tropical soudanien, avec une seule saison des pluies, une longue saison sèche et l'harmattan, une végétation de savane et des sols ferrugineux souvent pauvres : le café et le cacao ne peuvent pas y pousser ; on y cultive plutôt le mil, le sorgho, le coton, le soja et le karité, adaptés au climat sec.",
     "indices": [
      [
       "Pertinence",
       "Adéquation avec le support",
       "La question du petit frère ; la tante de Dapaong et l'oncle de Badou ; le tableau comparatif (relief, climat, végétation, sols, cultures) exploité"
      ],
      [
       "Pertinence",
       "Adéquation avec la consigne : consigne comprise (même si la réponse est fausse)",
       "Expliquer pourquoi les Plateaux sont une grande région agricole (café, cacao) et pourquoi les Savanes ne peuvent pas les cultiver"
      ],
      [
       "Pertinence",
       "Justesse de la réponse au regard de la consigne",
       "Plateaux : deux saisons des pluies, montagnes humides, forêt, sols humifères et ferralitiques ; Savanes : une saison des pluies, harmattan, savane, sols pauvres ; cultures adaptées à chaque milieu"
      ],
      [
       "Correction",
       "Utilisation des outils et des concepts de la discipline",
       "Climat tropical guinéen, climat tropical soudanien, saison des pluies, harmattan, forêt dense, savane, sols humifères, ferralitiques, ferrugineux ; culture de rente"
      ],
      [
       "Correction",
       "Justesse des outils et des concepts utilisés",
       "À apprécier par le professeur selon la production de l'élève"
      ],
      [
       "Cohérence",
       "Les étapes de la démarche sont bien enchaînées",
       "Introduction, développement, conclusion ; phrases correctes ; connecteurs logiques"
      ],
      [
       "Cohérence",
       "Conformité des résultats au regard de la démarche",
       "Conditions naturelles des Plateaux ; conditions naturelles des Savanes ; conclusion sur les cultures adaptées à chaque région"
      ],
      [
       "Perfectionnement",
       "La compétence linguistique",
       "Originalité de la production ; clarté ; soin ; absence de ratures"
      ],
      [
       "Perfectionnement",
       "Complétude",
       "Devoir achevé"
      ]
     ]
    }
   ],
   "questions": [
    {
     "q": "Quelles villes sont les chefs-lieux de la région des Plateaux et de la région des Savanes ?",
     "r": "Atakpamé ; Dapaong."
    },
    {
     "q": "Cite deux cultures de rente de la région des Plateaux.",
     "r": "Le café et le cacao (ou le coton)."
    }
   ],
   "deroulement": [
    {
     "seance": 1,
     "phase": "Remobilisation des prérequis",
     "duree": "3 min",
     "activiteProf": "Prise de contact, contrôle de présence ; pose rapidement une ou deux questions sur les leçons 7, 8, 1 et 2 du thème.",
     "activiteEleve": "Répondent à l'appel et aux questions.",
     "support": "Cahiers de présence et de textes ; tableau"
    },
    {
     "seance": 1,
     "phase": "Présentation de la situation d'intégration",
     "duree": "2 min",
     "activiteProf": "Lit posément la situation et présente le(s) document(s).",
     "activiteEleve": "Suivent attentivement.",
     "support": "Situation d'intégration et document(s) au tableau"
    },
    {
     "seance": 1,
     "phase": "Appropriation de la situation",
     "duree": "5 min",
     "activiteProf": "Relit la situation ; fait relever le problème posé (Quel est le problème ? Que vous demande-t-on ? Quel document ?) ; fait souligner le verbe de la consigne ; organise les groupes.",
     "activiteEleve": "Un élève lit, les autres suivent ; relèvent le problème, la consigne et les informations du document.",
     "support": "Situation d'intégration et document(s)"
    },
    {
     "seance": 1,
     "phase": "Résolution guidée",
     "duree": "20 min",
     "activiteProf": "Traite la situation avec les élèves : analyse au tableau, recherche des connaissances dans les leçons et dans le document, plan (introduction, un paragraphe par tâche, conclusion), rédaction collective.",
     "activiteEleve": "Participent à l'analyse ; proposent des idées et des phrases ; rédigent avec le professeur.",
     "support": "Tableau ; cahiers d'exercices"
    },
    {
     "seance": 1,
     "phase": "Mise en commun",
     "duree": "10 min",
     "activiteProf": "Fait lire quelques propositions de paragraphes ; invite la classe à réagir ; valide et améliore.",
     "activiteEleve": "Lisent, réagissent, complètent.",
     "support": "Productions des élèves"
    },
    {
     "seance": 1,
     "phase": "Institutionnalisation",
     "duree": "8 min",
     "activiteProf": "Écrit au tableau la production modèle (voir le corrigé type) ; présente la grille de notation de la situation (8 points).",
     "activiteEleve": "Recopient la production modèle et la grille.",
     "support": "Tableau ; cahier"
    },
    {
     "seance": 1,
     "phase": "Réinvestissement",
     "duree": "7 min",
     "activiteProf": "Récapitule la démarche suivie.\nÉvaluation (questions sur la consigne de la situation) :\nQ1 : Quelles villes sont les chefs-lieux de la région des Plateaux et de la région des Savanes ?\nQ2 : Cite deux cultures de rente de la région des Plateaux.\nExercice de maison : relire la production modèle ; préparer la situation suivante.",
     "activiteEleve": "Récapitulent ; répondent aux questions.\nRéponses attendues :\nQ1 : Atakpamé ; Dapaong.\nQ2 : Le café et le cacao (ou le coton).\nNotent l'exercice de maison.",
     "support": "Tableau ; cahier d'exercices"
    },
    {
     "seance": 2,
     "phase": "Remobilisation des prérequis",
     "duree": "3 min",
     "activiteProf": "Prise de contact, contrôle de présence ; pose rapidement une ou deux questions sur les leçons 7, 8, 1 et 2 du thème.",
     "activiteEleve": "Répondent à l'appel et aux questions.",
     "support": "Cahiers de présence et de textes ; tableau"
    },
    {
     "seance": 2,
     "phase": "Présentation de la situation d'intégration",
     "duree": "2 min",
     "activiteProf": "Distribue ou écrit au tableau la situation et son (ses) document(s) ; la lit posément.",
     "activiteEleve": "Suivent attentivement.",
     "support": "Situation d'intégration et document(s)"
    },
    {
     "seance": 2,
     "phase": "Appropriation de la situation",
     "duree": "5 min",
     "activiteProf": "S'assure que la consigne est bien comprise, sans donner d'indications sur le contenu de la réponse ; rappelle la grille de notation.",
     "activiteEleve": "Posent des questions de compréhension.",
     "support": "Situation d'intégration ; grille"
    },
    {
     "seance": 2,
     "phase": "Traitement individuel",
     "duree": "35 min",
     "activiteProf": "Fait traiter la situation par chaque élève, seul : analyse et plan au brouillon, puis rédaction ; surveille et rappelle le temps.",
     "activiteEleve": "Traitent seuls la situation et rédigent leur production.",
     "support": "Feuilles de copie ; brouillon"
    },
    {
     "seance": 2,
     "phase": "Ramassage des copies",
     "duree": "3 min",
     "activiteProf": "Ramasse les copies pour les corriger avec la grille.",
     "activiteEleve": "Remettent leur copie.",
     "support": "Copies"
    },
    {
     "seance": 2,
     "phase": "Réinvestissement",
     "duree": "7 min",
     "activiteProf": "Fait dire aux élèves les difficultés rencontrées ; annonce la séance de correction.\nExercice de maison : préparer au brouillon la situation 3.",
     "activiteEleve": "Expriment leurs difficultés ; notent l'exercice de maison.",
     "support": "Cahier d'exercices"
    },
    {
     "seance": 3,
     "phase": "Remobilisation des prérequis",
     "duree": "3 min",
     "activiteProf": "Contrôle de présence ; fait rappeler la situation traitée individuellement et sa consigne.",
     "activiteEleve": "Répondent.",
     "support": "Cahier de présence ; tableau"
    },
    {
     "seance": 3,
     "phase": "Retour des copies et bilan",
     "duree": "7 min",
     "activiteProf": "Rend les copies corrigées avec la grille ; présente les réussites et les erreurs les plus fréquentes, critère par critère.",
     "activiteEleve": "Lisent leurs notes et les remarques.",
     "support": "Copies corrigées ; grille"
    },
    {
     "seance": 3,
     "phase": "Correction collective",
     "duree": "20 min",
     "activiteProf": "Construit avec la classe la production attendue de la situation 2 (voir le corrigé type) : analyse, plan, puis un paragraphe par tâche.",
     "activiteEleve": "Participent ; corrigent leur production.",
     "support": "Tableau ; copies"
    },
    {
     "seance": 3,
     "phase": "Remédiation",
     "duree": "20 min",
     "activiteProf": "Fait traiter la situation 3 en petits groupes par les élèves en difficulté (avec l'aide du professeur) ; les autres améliorent leur copie avec la grille.",
     "activiteEleve": "Traitent la situation de remédiation ou réécrivent leur production.",
     "support": "Situation de remédiation et son document"
    },
    {
     "seance": 3,
     "phase": "Réinvestissement",
     "duree": "5 min",
     "activiteProf": "Récapitule les points à retenir.\nExercice de maison : réécrire sa production en tenant compte des corrections.",
     "activiteEleve": "Notent l'exercice de maison.",
     "support": "Cahier d'exercices"
    }
   ],
   "seancesTitres": [
    "Séance 1 — Situation traitée avec les élèves (situation 1)",
    "Séance 2 — Situation traitée par les élèves individuellement (situation 2)",
    "Séance 3 — Correction et remédiation par le professeur (situation 2)"
   ],
   "nbSeances": 3,
   "region": "Plateaux"
  },
  "int_g5_2": {
   "titre": "Intégration — Régions de la Kara, Centrale et Maritime",
   "niveauMatiere": "5e Géographie",
   "theme": "Connaître les régions économiques de mon pays (2e partie)",
   "leconsRange": "3 à 6, 9 et 10",
   "competence": "Traiter des situations de vie liées à la connaissance des régions économiques du Togo",
   "documentation": [
    "Programme et guide d'exécution de géographie, classe de 5e, août 2024",
    "Fiches d'intégration de géographie 5e de l'IESG (Kpalimé)",
    "INSEED, RGPH-5 (2022)"
   ],
   "supportsDidactiques": "Situations d'intégration et leurs documents (dépliant sur la région Maritime, souhaits des clients d'un guide touristique, témoignage d'un agriculteur de la région Centrale, fiche de révision inachevée) ; grille de notation",
   "preRequis": "Les capacités et contenus des leçons sur la région de la Kara, la région Centrale et la région Maritime",
   "methode": "Une situation d'évaluation se traite toujours en 6 étapes :\n\n1- JE LIS attentivement la situation, deux fois.\n\n2- J'ANALYSE la situation en répondant aux questions :\n- Qui ? (les personnages) - Où ? Quand ? (le contexte)\n- Quel est le problème posé ?\n- Quel document m'est donné ? Qu'est-ce qu'il m'apprend ?\n- Qu'est-ce qu'on me demande de faire ? Je souligne dans la consigne les verbes (présenter, citer, expliquer, décrire, montrer…) : chaque verbe annonce une tâche.\n\n3- JE CHERCHE dans le document et dans mes leçons les connaissances utiles pour chaque tâche (je les note au brouillon).\n\n4- JE FAIS MON PLAN au brouillon : introduction, développement (un paragraphe par tâche, dans l'ordre de la consigne), conclusion.\n\n5- JE RÉDIGE ma production :\n- Introduction : je reprends la situation en quelques mots et j'annonce ce que je vais faire.\n- Développement : je traite chaque tâche de la consigne, dans l'ordre, avec des phrases complètes, les mots justes de la leçon et les informations du document.\n- Conclusion : je commence par « En définitive… », je résume ma réponse et je donne un conseil ou un souhait.\n\n6- JE RELIS ma copie avec la grille : ai-je traité toutes les tâches et utilisé le document (pertinence) ? ai-je utilisé les bons mots de la leçon (correction) ? mes idées se suivent-elles (cohérence) ? mon écriture, mon orthographe et ma présentation sont-elles soignées (perfectionnement) ?",
   "situations": [
    {
     "titre": "Situation 1 — traitée avec les élèves",
     "texte": "Ton cousin Kossi, apprenti mécanicien dans ta ville, vient de trouver un emploi dans une entreprise de transport, à Lomé. Il part dans un mois, mais il ne connaît de la région Maritime que ce qu'on voit à la télévision. Avant son départ, il te demande de lui expliquer où il va vivre et ce que font les gens de cette région.",
     "amorce": "En t'appuyant sur tes connaissances et sur le document ci-après :",
     "consignes": [
      "Écris à ton cousin un message dans lequel tu lui présentes la région Maritime et les activités économiques de ses habitants."
     ],
     "documents": [
      {
       "titre": "Document : extrait d'un dépliant sur la région Maritime",
       "texte": "« Entre l'océan Atlantique et la région des Plateaux, la région Maritime est la porte du Togo sur le monde. Par le port autonome de Lomé et l'aéroport international arrivent et partent les marchandises et les voyageurs. Autour de la capitale, les maraîchers cultivent tomates, choux et gboma ; sur la côte, les pirogues des pêcheurs reviennent chaque matin. Des cimenteries de Tabligbo à la Plateforme industrielle d'Adétikopé, les usines y sont plus nombreuses que partout ailleurs dans le pays. »"
      }
     ],
     "corrige": "Cher Kossi,\n\nINTRODUCTION\nTu vas bientôt partir travailler à Lomé, mais tu ne connais la région Maritime que par la télévision. Je vais te présenter cette région, puis les activités qui font vivre ses habitants.\n\nDÉVELOPPEMENT\nD'abord, tu vas descendre tout au sud du pays. La région Maritime touche notre région des Plateaux au nord ; l'océan Atlantique la borde au sud ; le Bénin se trouve à l'est et le Ghana à l'ouest. Elle ne couvre que 6 100 km² : aucune région n'est plus petite, et la nôtre est presque trois fois plus étendue. Son chef-lieu n'est pas Lomé, mais Tsévié ; ses 8 préfectures sont Golfe (Lomé), Agoè-Nyivé, Zio (Tsévié), Avé (Kévé), Lacs (Aného), Vo (Vogan), Yoto (Tabligbo) et Bas-Mono (Afagnan). Lomé, où tu vas vivre, forme avec ses environs le District autonome du Grand Lomé, dirigé par un gouverneur. Tu n'y verras pas de montagnes comme chez nous : c'est une région basse, avec les cordons littoraux le long de la côte, des plateaux peu élevés comme celui de Tokoin, les vallées du Zio et du Haho et la plaine du Mono. Ses sols conviennent bien à l'agriculture : terre de barre de Tsévié à Kouvé, vertisols au sud de Tabligbo, sols hydromorphes le long des rivières et sols sableux sur la côte. On y trouve la savane guinéenne, des forêts galeries, des mangroves au bord des lagunes, des palmiers à huile et des cocotiers. Le climat est tropical guinéen, comme chez nous, avec deux saisons des pluies et deux saisons sèches, mais il pleut assez peu sur la côte. Le Mono sépare la région du Bénin ; le Zio et le Haho se jettent dans le lac Togo ; il y a aussi les lagunes d'Aného et de Lomé. Enfin, c'est la région la plus peuplée du pays : 3 534 991 habitants (RGPH-5, 2022), dont plus de 2 millions dans le Grand Lomé. Les Éwé, les Ouatchi, les Adja, les Mina, les Guin, les Pla et les Péda en sont originaires, mais à Lomé tu rencontreras des gens de toutes les ethnies du pays.\n\nEnsuite, les habitants de cette région ont des activités très variées. Les paysans cultivent le maïs, le manioc et le riz, le palmier à huile et le cocotier ; autour de Lomé, comme le dit le dépliant, les maraîchers produisent tomates, choux, laitues et gboma. On y élève des porcs, des bovins, des moutons, des chèvres et des volailles, et l'on pratique la pisciculture. Les pêcheurs travaillent en mer, dans les lagunes et dans le lac Togo. C'est là que se concentrent presque toutes les usines du pays : phosphates de Hahotoé et de Kpogamé traités à Kpémé, cimenteries de Lomé et de Tabligbo, aciérie, textile, brasseries et Plateforme industrielle d'Adétikopé. Le commerce est très actif grâce au Grand marché de Lomé et aux marchés de Hédzranawé, de Tsévié et de Vogan, mais surtout grâce au port autonome et à l'aéroport international ; ton entreprise de transport en profitera. Il y a aussi des artisans (sculpteurs, tisserands, potiers, peintres) et des touristes, attirés par les plages, le wharf, le marché des fétiches, la cathédrale de Lomé, la Maison des esclaves d'Agbodrafo, le lac Togo et Togoville.\n\nCONCLUSION\nEn définitive, Kossi, tu vas vivre dans la plus petite mais la plus peuplée des régions du Togo, celle du port, des usines et du grand commerce. Tu y trouveras beaucoup d'occasions de travailler. Bon courage, et reviens nous voir pour l'Odon-Itsu !\n\nTon cousin (ta cousine).",
     "indices": [
      [
       "Pertinence",
       "Adéquation avec le support",
       "Le cousin qui part travailler à Lomé ; le dépliant (océan, port, aéroport, maraîchage, pêche, cimenteries, Plateforme d'Adétikopé) exploité"
      ],
      [
       "Pertinence",
       "Adéquation avec la consigne : consigne comprise (même si la réponse est fausse)",
       "Écrire un message au cousin ; présenter la région Maritime ; présenter ses activités économiques"
      ],
      [
       "Pertinence",
       "Justesse de la réponse au regard de la consigne",
       "Localisation, limites, superficie, chef-lieu (Tsévié), préfectures, Grand Lomé, relief, sols, végétation, climat, cours d'eau, population ; agriculture, élevage, pêche, industrie, commerce, artisanat, tourisme"
      ],
      [
       "Correction",
       "Utilisation des outils et des concepts de la discipline",
       "Localisation, limites, superficie, chef-lieu, préfecture, cordon littoral, plateau, plaine, terre de barre, mangrove, climat tropical guinéen, lagune, population (RGPH-5) ; cultures de rente, maraîchage, pêche, industrie, port, commerce, tourisme"
      ],
      [
       "Correction",
       "Justesse des outils et des concepts utilisés",
       "À apprécier par le professeur selon la production de l'élève"
      ],
      [
       "Cohérence",
       "Les étapes de la démarche sont bien enchaînées",
       "Introduction, développement, conclusion ; phrases correctes ; connecteurs logiques"
      ],
      [
       "Cohérence",
       "Conformité des résultats au regard de la démarche",
       "Forme du message (formule d'appel, signature) ; présentation de la région ; activités économiques ; conclusion"
      ],
      [
       "Perfectionnement",
       "La compétence linguistique",
       "Originalité de la production ; clarté ; soin ; absence de ratures"
      ],
      [
       "Perfectionnement",
       "Complétude",
       "Devoir achevé"
      ]
     ]
    },
    {
     "titre": "Situation 2 — traitée individuellement",
     "texte": "Ton oncle est guide touristique dans ta région. Jusqu'ici, il faisait seulement visiter les cascades et les montagnes des Plateaux. Cette année, il veut proposer à ses clients un grand circuit : monter vers le nord jusqu'à la région de la Kara, en passant par la région Centrale, puis redescendre jusqu'à la côte, dans la région Maritime. Il ne connaît pas bien ces régions et te demande de l'aider à préparer son circuit.",
     "amorce": "En t'appuyant sur tes connaissances et sur le document ci-après :",
     "consignes": [
      "Rédige pour ton oncle une note dans laquelle tu proposes, pour chacune des régions de la Kara, Centrale et Maritime, des sites à visiter et une fête traditionnelle à voir."
     ],
     "documents": [
      {
       "titre": "Document : ce que demandent les clients de l'oncle",
       "texte": "| Client | Ce qu'il souhaite voir\n| Mme Adjo, professeure d'histoire | « des lieux qui racontent l'histoire du pays »\n| M. et Mme Kpatcha | « la nature : des animaux sauvages, des forêts, des paysages »\n| Un groupe d'étudiants | « des fêtes traditionnelles, des danses, des luttes »\n| Une famille venue de l'étranger | « la mer et les plages »"
      }
     ],
     "corrige": "Note pour mon oncle, guide touristique\n\nINTRODUCTION\nTu veux proposer à tes clients un grand circuit dans les régions de la Kara, Centrale et Maritime, mais tu ne les connais pas bien. Pour chacune, je te propose des sites à visiter et une fête traditionnelle, en tenant compte de ce que veulent tes clients.\n\nDÉVELOPPEMENT\nD'abord, dans la région Centrale, M. et Mme Kpatcha trouveront la nature qu'ils cherchent dans le parc national de Fazao-Malfakassa, avec ses forêts et ses montagnes, et dans les forêts sacrées ; à Sokodé, deuxième ville du Togo, on admire le commerce et les belles mosquées. Les étudiants pourront y voir l'Adossa, la fête des couteaux des Tem à Sokodé (ou le Gadao, leur fête des récoltes, ou le Kilikpo à Tchamba).\n\nEnsuite, dans la région de la Kara, Mme Adjo sera intéressée par les hauts fourneaux de Bandjéli et par les tata tamberma du Koutammakou, inscrits au patrimoine mondial de l'UNESCO ; la faille d'Alédjo, la réserve de faune de Sarakawa et le parc de Djamdè plairont aux amis de la nature. Les étudiants assisteront aux Evala, les luttes traditionnelles des jeunes Kabyè, en juillet. L'aéroport international de Niamtougou peut aussi accueillir des clients.\n\nEnfin, dans la région Maritime, la famille venue de l'étranger profitera des plages et du wharf ; Mme Adjo visitera la Maison des esclaves d'Agbodrafo et Togoville, au bord du lac Togo ; à Lomé, on peut voir le Grand marché, le marché des fétiches et la cathédrale. Comme fête, je propose l'Ayizan à Tsévié (ou l'Epé-Ekpé à Glidji, le Yèkè-Yèkè à Aného, l'Adzinukuzan à Vogan).\n\nCONCLUSION\nEn définitive, mon oncle, ton circuit pourra satisfaire tous tes clients : la nature dans la région Centrale, l'histoire et les luttes dans la Kara, la mer et l'histoire dans la région Maritime. Pense seulement à le placer en juillet si tu veux montrer les Evala.",
     "indices": [
      [
       "Pertinence",
       "Adéquation avec le support",
       "L'oncle guide et son projet de circuit ; les souhaits des quatre clients (histoire, nature, fêtes, mer) exploités"
      ],
      [
       "Pertinence",
       "Adéquation avec la consigne : consigne comprise (même si la réponse est fausse)",
       "Rédiger une note ; proposer des sites et une fête traditionnelle pour la Kara, la Centrale et la Maritime"
      ],
      [
       "Pertinence",
       "Justesse de la réponse au regard de la consigne",
       "Sites justes et bien placés dans chaque région (Fazao-Malfakassa, Sokodé ; Bandjéli, Koutammakou, Alédjo, Sarakawa ; plages, Agbodrafo, Togoville…) ; une fête juste par région"
      ],
      [
       "Correction",
       "Utilisation des outils et des concepts de la discipline",
       "Tourisme, site touristique, parc national, réserve de faune, patrimoine mondial ; fête traditionnelle"
      ],
      [
       "Correction",
       "Justesse des outils et des concepts utilisés",
       "À apprécier par le professeur selon la production de l'élève"
      ],
      [
       "Cohérence",
       "Les étapes de la démarche sont bien enchaînées",
       "Introduction, développement, conclusion ; phrases correctes ; connecteurs logiques"
      ],
      [
       "Cohérence",
       "Conformité des résultats au regard de la démarche",
       "Forme de la note ; un paragraphe par région ; conclusion"
      ],
      [
       "Perfectionnement",
       "La compétence linguistique",
       "Originalité de la production ; clarté ; soin ; absence de ratures"
      ],
      [
       "Perfectionnement",
       "Complétude",
       "Devoir achevé"
      ]
     ]
    },
    {
     "titre": "Situation 3 — remédiation",
     "texte": "Ton camarade Abdou vient d'arriver dans ta classe. Sa famille cultivait près de Blitta, dans la région Centrale, mais elle a décidé de s'installer chez vous. Quand on lui demande pourquoi, il répond seulement : « Là-bas, la vie était devenue trop difficile. »",
     "amorce": "En t'appuyant sur tes connaissances et sur le document ci-après :",
     "consignes": [
      "Relève les problèmes socio-économiques de la région Centrale qui peuvent expliquer le départ de la famille d'Abdou."
     ],
     "documents": [
      {
       "titre": "Document : ce que raconte le père d'Abdou",
       "texte": "« Notre champ était au bord de la brousse. Plusieurs fois, des troupeaux sont passés et ont tout piétiné, et l'on s'est disputé avec les éleveurs. À la saison sèche, le feu de brousse est arrivé jusqu'à nos greniers. Les ignames pourrissaient avant qu'on puisse les vendre. Pour soigner les enfants, il fallait marcher très loin. Et mes grands fils, après l'école, ne trouvaient aucun travail. »"
      }
     ],
     "corrige": "La production relève, à l'aide du témoignage, les problèmes socio-économiques de la région Centrale : les conflits entre agriculteurs et éleveurs (troupeaux qui piétinent les champs) ; la dégradation de l'environnement par les feux de brousse et la coupe du bois ; les difficultés de transformation et de conservation des produits agricoles (ignames qui pourrissent) ; le manque d'hôpitaux et d'écoles ; la pauvreté et le chômage des jeunes ; elle ajoute les problèmes fonciers. Elle montre que ces difficultés peuvent pousser des familles à quitter la région.",
     "indices": [
      [
       "Pertinence",
       "Adéquation avec le support",
       "L'arrivée d'Abdou ; le témoignage du père (troupeaux, feux, ignames qui pourrissent, soins éloignés, chômage des fils) exploité"
      ],
      [
       "Pertinence",
       "Adéquation avec la consigne : consigne comprise (même si la réponse est fausse)",
       "Relever les problèmes socio-économiques de la région Centrale"
      ],
      [
       "Pertinence",
       "Justesse de la réponse au regard de la consigne",
       "Conflits agriculteurs-éleveurs, feux de brousse, conservation des récoltes, manque d'hôpitaux et d'écoles, pauvreté, chômage des jeunes, problèmes fonciers"
      ],
      [
       "Correction",
       "Utilisation des outils et des concepts de la discipline",
       "Problème socio-économique, conflit, éleveur, agriculteur, feu de brousse, conservation, chômage, foncier"
      ],
      [
       "Correction",
       "Justesse des outils et des concepts utilisés",
       "À apprécier par le professeur selon la production de l'élève"
      ],
      [
       "Cohérence",
       "Les étapes de la démarche sont bien enchaînées",
       "Introduction, développement, conclusion ; phrases correctes ; connecteurs logiques"
      ],
      [
       "Cohérence",
       "Conformité des résultats au regard de la démarche",
       "Problèmes tirés du document ; problèmes ajoutés ; lien avec le départ de la famille"
      ],
      [
       "Perfectionnement",
       "La compétence linguistique",
       "Originalité de la production ; clarté ; soin ; absence de ratures"
      ],
      [
       "Perfectionnement",
       "Complétude",
       "Devoir achevé"
      ]
     ]
    },
    {
     "titre": "Situation 4 — exercice de maison",
     "texte": "Ton grand frère prépare un concours. Parmi les sujets possibles, il y a « Les régions économiques du Togo ». Il connaît bien la région des Plateaux, mais il confond les chiffres et les activités des régions de la Kara, Centrale et Maritime. Il te demande de l'aider à réviser.",
     "amorce": "En t'appuyant sur tes connaissances et sur le document ci-après :",
     "consignes": [
      "Établis pour ton frère un tableau qui compare les régions de la Kara, Centrale et Maritime : chef-lieu, superficie, population, deux cultures et deux industries ou unités de transformation."
     ],
     "documents": [
      {
       "titre": "Document : la fiche de révision inachevée du grand frère",
       "texte": "| | Région de la Kara | Région Centrale | Région Maritime\n| Chef-lieu | Kara | ? | ? (pas Lomé !)\n| Superficie | ? | 13 317 km² | ?\n| Population (2022) | 985 512 habitants | ? | ?\n| Cultures | coton… | ? | ?\n| Industries | ? | égrenage du coton (Blitta)… | ?"
      }
     ],
     "corrige": "Le tableau complète la fiche : région de la Kara : chef-lieu Kara ; 11 738 km² ; 985 512 habitants ; coton (première culture de rente), igname, maïs, mil, sorgho ; Brasserie BB et aciérie Steel Cube à Kara, cimenterie CIMTOGO (Awandjélo), égrenage du coton, fer de Bandjéli. Région Centrale : chef-lieu Sokodé ; 13 317 km² ; 795 529 habitants ; igname, manioc, maïs, sorgho, coton, soja, anacarde, karité, café, cacao ; égrenage du coton à Blitta, transformation de la noix de cajou à Tchamba. Région Maritime : chef-lieu Tsévié ; 6 100 km² ; 3 534 991 habitants ; maïs, manioc, riz, palmier à huile, cocotier, maraîchage ; phosphates (Hahotoé, Kpogamé, Kpémé), cimenteries (Lomé, Tabligbo), aciérie, textile, brasseries, Plateforme industrielle d'Adétikopé. Le tableau peut se terminer par une phrase qui fait remarquer que la région Maritime, la plus petite, est la plus peuplée et la plus industrielle.",
     "indices": [
      [
       "Pertinence",
       "Adéquation avec le support",
       "Le frère qui prépare un concours ; la fiche inachevée (cases à compléter, rappel « pas Lomé ») exploitée"
      ],
      [
       "Pertinence",
       "Adéquation avec la consigne : consigne comprise (même si la réponse est fausse)",
       "Établir un tableau ; comparer trois régions ; chef-lieu, superficie, population, cultures, industries"
      ],
      [
       "Pertinence",
       "Justesse de la réponse au regard de la consigne",
       "Kara, Sokodé, Tsévié ; 11 738, 13 317, 6 100 km² ; 985 512, 795 529, 3 534 991 habitants ; cultures et industries justes"
      ],
      [
       "Correction",
       "Utilisation des outils et des concepts de la discipline",
       "Chef-lieu, superficie, population (RGPH-5), culture vivrière, culture de rente, industrie, unité de transformation"
      ],
      [
       "Correction",
       "Justesse des outils et des concepts utilisés",
       "À apprécier par le professeur selon la production de l'élève"
      ],
      [
       "Cohérence",
       "Les étapes de la démarche sont bien enchaînées",
       "Introduction, développement, conclusion ; phrases correctes ; connecteurs logiques"
      ],
      [
       "Cohérence",
       "Conformité des résultats au regard de la démarche",
       "Tableau à double entrée bien construit (une colonne par région, une ligne par élément) ; phrase de conclusion"
      ],
      [
       "Perfectionnement",
       "La compétence linguistique",
       "Originalité de la production ; clarté ; soin ; absence de ratures"
      ],
      [
       "Perfectionnement",
       "Complétude",
       "Devoir achevé"
      ]
     ]
    }
   ],
   "questions": [
    {
     "q": "Quel est le chef-lieu de la région Maritime ?",
     "r": "Tsévié (Lomé est la capitale du pays, mais pas le chef-lieu de la région)."
    },
    {
     "q": "Cite deux sites touristiques de la région de la Kara.",
     "r": "Deux parmi : la faille d'Alédjo, les hauts fourneaux de Bandjéli, les tata tamberma du Koutammakou, la réserve de Sarakawa, le parc de Djamdè."
    }
   ],
   "deroulement": [
    {
     "seance": 1,
     "phase": "Remobilisation des prérequis",
     "duree": "3 min",
     "activiteProf": "Prise de contact, contrôle de présence ; pose rapidement une ou deux questions sur les leçons 3 à 6, 9 et 10 du thème.",
     "activiteEleve": "Répondent à l'appel et aux questions.",
     "support": "Cahiers de présence et de textes ; tableau"
    },
    {
     "seance": 1,
     "phase": "Présentation de la situation d'intégration",
     "duree": "2 min",
     "activiteProf": "Lit posément la situation et présente le(s) document(s).",
     "activiteEleve": "Suivent attentivement.",
     "support": "Situation d'intégration et document(s) au tableau"
    },
    {
     "seance": 1,
     "phase": "Appropriation de la situation",
     "duree": "5 min",
     "activiteProf": "Relit la situation ; fait relever le problème posé (Quel est le problème ? Que vous demande-t-on ? Quel document ?) ; fait souligner le verbe de la consigne ; organise les groupes.",
     "activiteEleve": "Un élève lit, les autres suivent ; relèvent le problème, la consigne et les informations du document.",
     "support": "Situation d'intégration et document(s)"
    },
    {
     "seance": 1,
     "phase": "Résolution guidée",
     "duree": "20 min",
     "activiteProf": "Traite la situation avec les élèves : analyse au tableau, recherche des connaissances dans les leçons et dans le document, plan (introduction, un paragraphe par tâche, conclusion), rédaction collective.",
     "activiteEleve": "Participent à l'analyse ; proposent des idées et des phrases ; rédigent avec le professeur.",
     "support": "Tableau ; cahiers d'exercices"
    },
    {
     "seance": 1,
     "phase": "Mise en commun",
     "duree": "10 min",
     "activiteProf": "Fait lire quelques propositions de paragraphes ; invite la classe à réagir ; valide et améliore.",
     "activiteEleve": "Lisent, réagissent, complètent.",
     "support": "Productions des élèves"
    },
    {
     "seance": 1,
     "phase": "Institutionnalisation",
     "duree": "8 min",
     "activiteProf": "Écrit au tableau la production modèle (voir le corrigé type) ; présente la grille de notation de la situation (8 points).",
     "activiteEleve": "Recopient la production modèle et la grille.",
     "support": "Tableau ; cahier"
    },
    {
     "seance": 1,
     "phase": "Réinvestissement",
     "duree": "7 min",
     "activiteProf": "Récapitule la démarche suivie.\nÉvaluation (questions sur la consigne de la situation) :\nQ1 : Quel est le chef-lieu de la région Maritime ?\nQ2 : Cite deux sites touristiques de la région de la Kara.\nExercice de maison : relire la production modèle ; préparer la situation suivante.",
     "activiteEleve": "Récapitulent ; répondent aux questions.\nRéponses attendues :\nQ1 : Tsévié (Lomé est la capitale du pays, mais pas le chef-lieu de la région).\nQ2 : Deux parmi : la faille d'Alédjo, les hauts fourneaux de Bandjéli, les tata tamberma du Koutammakou, la réserve de Sarakawa, le parc de Djamdè.\nNotent l'exercice de maison.",
     "support": "Tableau ; cahier d'exercices"
    },
    {
     "seance": 2,
     "phase": "Remobilisation des prérequis",
     "duree": "3 min",
     "activiteProf": "Prise de contact, contrôle de présence ; pose rapidement une ou deux questions sur les leçons 3 à 6, 9 et 10 du thème.",
     "activiteEleve": "Répondent à l'appel et aux questions.",
     "support": "Cahiers de présence et de textes ; tableau"
    },
    {
     "seance": 2,
     "phase": "Présentation de la situation d'intégration",
     "duree": "2 min",
     "activiteProf": "Distribue ou écrit au tableau la situation et son (ses) document(s) ; la lit posément.",
     "activiteEleve": "Suivent attentivement.",
     "support": "Situation d'intégration et document(s)"
    },
    {
     "seance": 2,
     "phase": "Appropriation de la situation",
     "duree": "5 min",
     "activiteProf": "S'assure que la consigne est bien comprise, sans donner d'indications sur le contenu de la réponse ; rappelle la grille de notation.",
     "activiteEleve": "Posent des questions de compréhension.",
     "support": "Situation d'intégration ; grille"
    },
    {
     "seance": 2,
     "phase": "Traitement individuel",
     "duree": "35 min",
     "activiteProf": "Fait traiter la situation par chaque élève, seul : analyse et plan au brouillon, puis rédaction ; surveille et rappelle le temps.",
     "activiteEleve": "Traitent seuls la situation et rédigent leur production.",
     "support": "Feuilles de copie ; brouillon"
    },
    {
     "seance": 2,
     "phase": "Ramassage des copies",
     "duree": "3 min",
     "activiteProf": "Ramasse les copies pour les corriger avec la grille.",
     "activiteEleve": "Remettent leur copie.",
     "support": "Copies"
    },
    {
     "seance": 2,
     "phase": "Réinvestissement",
     "duree": "7 min",
     "activiteProf": "Fait dire aux élèves les difficultés rencontrées ; annonce la séance de correction.\nExercice de maison : préparer au brouillon la situation 3.",
     "activiteEleve": "Expriment leurs difficultés ; notent l'exercice de maison.",
     "support": "Cahier d'exercices"
    },
    {
     "seance": 3,
     "phase": "Remobilisation des prérequis",
     "duree": "3 min",
     "activiteProf": "Contrôle de présence ; fait rappeler la situation traitée individuellement et sa consigne.",
     "activiteEleve": "Répondent.",
     "support": "Cahier de présence ; tableau"
    },
    {
     "seance": 3,
     "phase": "Retour des copies et bilan",
     "duree": "7 min",
     "activiteProf": "Rend les copies corrigées avec la grille ; présente les réussites et les erreurs les plus fréquentes, critère par critère.",
     "activiteEleve": "Lisent leurs notes et les remarques.",
     "support": "Copies corrigées ; grille"
    },
    {
     "seance": 3,
     "phase": "Correction collective",
     "duree": "20 min",
     "activiteProf": "Construit avec la classe la production attendue de la situation 2 (voir le corrigé type) : analyse, plan, puis un paragraphe par tâche.",
     "activiteEleve": "Participent ; corrigent leur production.",
     "support": "Tableau ; copies"
    },
    {
     "seance": 3,
     "phase": "Remédiation",
     "duree": "20 min",
     "activiteProf": "Fait traiter la situation 3 en petits groupes par les élèves en difficulté (avec l'aide du professeur) ; les autres améliorent leur copie avec la grille.",
     "activiteEleve": "Traitent la situation de remédiation ou réécrivent leur production.",
     "support": "Situation de remédiation et son document"
    },
    {
     "seance": 3,
     "phase": "Réinvestissement",
     "duree": "5 min",
     "activiteProf": "Récapitule les points à retenir.\nExercice de maison : réécrire sa production en tenant compte des corrections ; traiter la situation 4.",
     "activiteEleve": "Notent l'exercice de maison.",
     "support": "Cahier d'exercices"
    }
   ],
   "seancesTitres": [
    "Séance 1 — Situation traitée avec les élèves (situation 1)",
    "Séance 2 — Situation traitée par les élèves individuellement (situation 2)",
    "Séance 3 — Correction et remédiation par le professeur (situation 2)"
   ],
   "nbSeances": 3,
   "region": "Plateaux"
  }
 },
 "Centrale": {
  "int_g5_1": {
   "titre": "Intégration — Région Centrale et région des Savanes",
   "niveauMatiere": "5e Géographie",
   "theme": "Connaître les régions économiques de mon pays (1re partie)",
   "leconsRange": "5, 6, 1 et 2",
   "competence": "Traiter des situations de vie liées à la connaissance des régions économiques du Togo",
   "documentation": [
    "Programme et guide d'exécution de géographie, classe de 5e, août 2024",
    "Fiches d'intégration de géographie 5e de l'IESG (Kpalimé)",
    "INSEED, RGPH-5 (2022)"
   ],
   "supportsDidactiques": "Situations d'intégration et leurs documents (carnet de route d'un chauffeur entre Sokodé et Cinkassé, tableau des fêtes de la région Centrale, tableau comparatif de la région Centrale et de la région des Savanes) ; grille de notation",
   "preRequis": "Les capacités et contenus des leçons sur la région Centrale et sur la région des Savanes",
   "methode": "Une situation d'évaluation se traite toujours en 6 étapes :\n\n1- JE LIS attentivement la situation, deux fois.\n\n2- J'ANALYSE la situation en répondant aux questions :\n- Qui ? (les personnages) - Où ? Quand ? (le contexte)\n- Quel est le problème posé ?\n- Quel document m'est donné ? Qu'est-ce qu'il m'apprend ?\n- Qu'est-ce qu'on me demande de faire ? Je souligne dans la consigne les verbes (présenter, citer, expliquer, décrire, montrer…) : chaque verbe annonce une tâche.\n\n3- JE CHERCHE dans le document et dans mes leçons les connaissances utiles pour chaque tâche (je les note au brouillon).\n\n4- JE FAIS MON PLAN au brouillon : introduction, développement (un paragraphe par tâche, dans l'ordre de la consigne), conclusion.\n\n5- JE RÉDIGE ma production :\n- Introduction : je reprends la situation en quelques mots et j'annonce ce que je vais faire.\n- Développement : je traite chaque tâche de la consigne, dans l'ordre, avec des phrases complètes, les mots justes de la leçon et les informations du document.\n- Conclusion : je commence par « En définitive… », je résume ma réponse et je donne un conseil ou un souhait.\n\n6- JE RELIS ma copie avec la grille : ai-je traité toutes les tâches et utilisé le document (pertinence) ? ai-je utilisé les bons mots de la leçon (correction) ? mes idées se suivent-elles (cohérence) ? mon écriture, mon orthographe et ma présentation sont-elles soignées (perfectionnement) ?",
   "situations": [
    {
     "titre": "Situation 1 — traitée avec les élèves",
     "texte": "Ton oncle Issifou est chauffeur de camion. Chaque mois, il charge des marchandises à Sokodé et les conduit jusqu'à Cinkassé, tout au nord du pays. Dans ta classe, presque personne n'est jamais allé plus loin que Kara. Le responsable du journal de l'école, qui a lu le carnet de route de ton oncle, veut un article qui fasse découvrir cette région aux élèves.",
     "amorce": "En t'appuyant sur tes connaissances et sur le document ci-après :",
     "consignes": [
      "Écris l'article pour le journal de l'école : présente la région des Savanes et les activités économiques qui font vivre ses habitants."
     ],
     "documents": [
      {
       "titre": "Document : quelques notes du carnet de route de l'oncle Issifou",
       "texte": "« Après Kara, on entre dans la région des Savanes : le pays devient plat.\n— Dapaong : je décharge les cartons au grand marché. Sur la route, des karités et des baobabs, très espacés. En janvier, l'harmattan cache le soleil toute la matinée.\n— Mango : on traverse la plaine de l'Oti. Des troupeaux de bœufs et de moutons au bord de la route.\n— Cinkassé : la frontière du Burkina Faso. Des camions de partout, des commerçants qui achètent et qui vendent.\nAu retour, je rapporte du riz, du soja, des pintades et du beurre de karité pour les clients de Sokodé. »"
      }
     ],
     "corrige": "LA RÉGION DES SAVANES, LE NORD QUE NOUS CONNAISSONS MAL\n\nINTRODUCTION\nBeaucoup d'entre nous ne sont jamais allés plus loin que Kara. Pourtant, chaque mois, l'oncle Issifou conduit son camion de Sokodé jusqu'à Cinkassé. En suivant son carnet de route, cet article vous fait découvrir la région des Savanes, puis les activités qui font vivre ses habitants.\n\nDÉVELOPPEMENT\nPremièrement, la région des Savanes se trouve à l'extrême nord du Togo. Elle est limitée au nord par le Burkina Faso, au sud par la région de la Kara, à l'est par le Bénin et à l'ouest par le Ghana. Sa superficie est de 8 470 km², bien moins que celle de notre région. Son chef-lieu est Dapaong, et elle compte 7 préfectures : Tône (Dapaong), Cinkassé, Tandjouaré, Oti (Mango), Oti-Sud (Gando), Kpendjal (Mandouri) et Kpendjal-Ouest (Naki-Est). Comme l'a noté l'oncle Issifou, le relief y est surtout plat : la plaine de l'Oti et le plateau de Dapaong, que domine la cuesta de Bombouaka. Les karités et les baobabs qu'il voit le long de la route, avec les nérés et les rôniers, forment la savane. Le climat est tropical soudanien, comme chez nous, mais la saison des pluies y est plus courte : elle va seulement de mai-juin à septembre ; pendant la longue saison sèche souffle l'harmattan, qui cache le soleil. Les sols sont surtout ferrugineux et souvent pauvres, sauf dans les bas-fonds. L'Oti et ses affluents, comme le Koumongou, arrosent la région, mais certaines rivières ne coulent qu'en saison des pluies. Enfin, la région compte 1 143 520 habitants (RGPH-5, 2022) ; les Moba, les Gourma, les Tchokossi (Anoufom), les Ngangam (Dyè), les Natchaba et les Mossi en sont originaires.\n\nDeuxièmement, les habitants vivent de nombreuses activités. Ils cultivent des céréales (mil, sorgho, maïs, riz) et des légumineuses (haricot, arachide, voandzou) ; ils vendent le coton, le soja et le karité, et produisent aussi des tomates, des carottes, des oignons et des pastèques. Les troupeaux vus à Mango le montrent : c'est l'une des premières régions d'élevage du pays, avec des bœufs, des moutons, des chèvres, des chevaux et beaucoup de volailles, surtout des pintades. Le commerce est très actif sur les marchés de Dapaong, de Mango, de Gando et de Cinkassé, ville frontière où se croisent les camions. Les artisans tissent les batakari, forgent, façonnent des poteries, tressent des paniers et sculptent. L'industrie reste faible : une usine d'égrenage du coton et de petites unités qui transforment le karité et le riz. Le tourisme attire enfin des visiteurs vers les paysages de savane, la cuesta de Bombouaka et les grottes de Nano, de Sogou et de Namoudjoga, ornées de peintures rupestres.\n\nCONCLUSION\nEn définitive, la région des Savanes, au bout de la route de l'oncle Issifou, est une région plate et sèche, mais vivante : agriculture, élevage, commerce, artisanat et tourisme y font vivre plus d'un million d'habitants. La prochaine fois que vous verrez passer un camion vers le nord, vous saurez où il va !",
     "indices": [
      [
       "Pertinence",
       "Adéquation avec le support",
       "L'oncle chauffeur entre Sokodé et Cinkassé ; les camarades qui ne connaissent pas le nord ; le carnet de route (relief plat, karités, baobabs, harmattan, Oti, troupeaux, marchés, frontière, produits rapportés) exploité"
      ],
      [
       "Pertinence",
       "Adéquation avec la consigne : consigne comprise (même si la réponse est fausse)",
       "Rédiger un article pour le journal de l'école ; présenter la région des Savanes ; présenter ses activités économiques"
      ],
      [
       "Pertinence",
       "Justesse de la réponse au regard de la consigne",
       "Localisation, limites, superficie, chef-lieu, préfectures, relief, sols, végétation, climat, cours d'eau, population ; agriculture, élevage, commerce, artisanat, industrie, tourisme"
      ],
      [
       "Correction",
       "Utilisation des outils et des concepts de la discipline",
       "Localisation, limites, superficie, chef-lieu, préfecture, climat tropical soudanien, harmattan, savane, cuesta, plaine, population (RGPH-5) ; cultures vivrières et de rente, élevage, commerce, artisanat, tourisme"
      ],
      [
       "Correction",
       "Justesse des outils et des concepts utilisés",
       "À apprécier par le professeur selon la production de l'élève"
      ],
      [
       "Cohérence",
       "Les étapes de la démarche sont bien enchaînées",
       "Introduction, développement, conclusion ; phrases correctes ; connecteurs logiques"
      ],
      [
       "Cohérence",
       "Conformité des résultats au regard de la démarche",
       "Forme de l'article (titre, adresse aux camarades) ; présentation de la région ; activités économiques ; conclusion"
      ],
      [
       "Perfectionnement",
       "La compétence linguistique",
       "Originalité de la production ; clarté ; soin ; absence de ratures"
      ],
      [
       "Perfectionnement",
       "Complétude",
       "Devoir achevé"
      ]
     ]
    },
    {
     "titre": "Situation 2 — traitée individuellement",
     "texte": "L'association des parents d'élèves de ton collège veut financer la cantine scolaire. Elle a décidé de fabriquer et de vendre un produit de la région, mais ses membres ne sont pas d'accord sur le choix du produit ni sur les occasions de le vendre. Le président a demandé qu'un(e) élève de 5e vienne leur présenter les richesses de la région à la prochaine assemblée.",
     "amorce": "En t'appuyant sur tes connaissances et sur le document ci-après :",
     "consignes": [
      "Rédige le mot que tu adresseras à l'assemblée des parents : relève deux activités économiques importantes de la région Centrale, puis cite deux fêtes traditionnelles où l'association pourra vendre son produit."
     ],
     "documents": [
      {
       "titre": "Document : trois fêtes traditionnelles de la région Centrale",
       "texte": "| Fête | Localité | Ce qu'elle célèbre\n| Adossa | Sokodé (Tem) | la fête des couteaux\n| Gadao | Sokodé (Tem) | la fête des récoltes\n| Kilikpo | Tchamba | une grande fête traditionnelle des Tchamba\nCes fêtes rassemblent les habitants des villages voisins, les ressortissants revenus des autres régions et de nombreux visiteurs."
      }
     ],
     "corrige": "Monsieur le Président, chers parents,\n\nINTRODUCTION\nPour financer la cantine, vous voulez fabriquer et vendre un produit de notre région, mais vous hésitez sur le produit et sur les occasions de le vendre. Je vais vous présenter deux activités économiques importantes de la région Centrale, puis deux fêtes traditionnelles où vous pourrez vendre.\n\nDÉVELOPPEMENT\nD'abord, l'agriculture fait vivre la plupart des habitants. Les tubercules (igname, manioc, taro) y ont une grande place, à côté des céréales (maïs, sorgho, riz) et des légumineuses (arachide, haricot, voandzou). On cultive aussi pour la vente le coton, le soja, l'anacarde, le karité, le café et le cacao, ainsi que des tomates, des carottes et des oignons. Une usine égrène déjà le coton à Blitta et une autre transforme la noix de cajou à Tchamba : l'association pourrait elle aussi transformer le manioc en gari, ou travailler le soja ou le karité.\n\nEnsuite, le commerce est dynamique : les marchés de Sokodé, la deuxième ville du Togo, de Tchamba, de Sotouboua et d'Aouda attirent beaucoup d'acheteurs : vous pourrez y écouler votre produit. (On peut aussi citer l'élevage, l'artisanat ou le tourisme.)\n\nEnfin, deux fêtes traditionnelles vous offriront de bonnes occasions de vente : l'Adossa, la fête des couteaux des Tem à Sokodé, et le Gadao, leur fête des récoltes (on peut aussi citer le Kilikpo à Tchamba). D'après le document, ces fêtes rassemblent les villages voisins, les ressortissants et de nombreux visiteurs : ce sont autant de clients.\n\nCONCLUSION\nEn définitive, chers parents, l'agriculture de notre région vous fournira la matière première, ses marchés et ses fêtes traditionnelles vous apporteront des acheteurs : la cantine pourra ainsi être financée. Je vous remercie.",
     "indices": [
      [
       "Pertinence",
       "Adéquation avec le support",
       "L'association des parents ; le financement de la cantine ; le désaccord sur le produit ; le tableau des trois fêtes (localités, ce qu'elles célèbrent, visiteurs) exploité"
      ],
      [
       "Pertinence",
       "Adéquation avec la consigne : consigne comprise (même si la réponse est fausse)",
       "Rédiger un mot pour l'assemblée des parents ; relever deux activités économiques de la région Centrale ; citer deux fêtes traditionnelles"
      ],
      [
       "Pertinence",
       "Justesse de la réponse au regard de la consigne",
       "Deux activités justes (agriculture, commerce, élevage, artisanat, tourisme…) avec des exemples ; deux fêtes du document bien localisées"
      ],
      [
       "Correction",
       "Utilisation des outils et des concepts de la discipline",
       "Cultures vivrières, cultures de rente, transformation, usine, marché, commerce ; fête traditionnelle"
      ],
      [
       "Correction",
       "Justesse des outils et des concepts utilisés",
       "À apprécier par le professeur selon la production de l'élève"
      ],
      [
       "Cohérence",
       "Les étapes de la démarche sont bien enchaînées",
       "Introduction, développement, conclusion ; phrases correctes ; connecteurs logiques"
      ],
      [
       "Cohérence",
       "Conformité des résultats au regard de la démarche",
       "Forme du mot (adresse au président et aux parents, remerciement) ; deux activités économiques ; deux fêtes traditionnelles"
      ],
      [
       "Perfectionnement",
       "La compétence linguistique",
       "Originalité de la production ; clarté ; soin ; absence de ratures"
      ],
      [
       "Perfectionnement",
       "Complétude",
       "Devoir achevé"
      ]
     ]
    },
    {
     "titre": "Situation 3 — remédiation",
     "texte": "Ta cousine Lamini, qui vit à Mango, est venue passer les vacances chez vous. Elle affirme : « Chez nous et chez vous, c'est pareil : le même climat, la même savane, le même coton ! » Ton frère n'est pas d'accord, mais il ne sait pas comment lui répondre.",
     "amorce": "En t'appuyant sur tes connaissances et sur le document ci-après :",
     "consignes": [
      "Montre à ta cousine ce que la région Centrale et la région des Savanes ont en commun, puis ce qui les distingue."
     ],
     "documents": [
      {
       "titre": "Document : la région Centrale et la région des Savanes",
       "texte": "| | Région Centrale | Région des Savanes\n| Superficie et population | 13 317 km² ; 795 529 habitants | 8 470 km² ; 1 143 520 habitants\n| Relief | montagnes (Fazao-Malfakassa, massif du Tchaoudjo), plateau de Sokodé, plaines du Mô et du Mono | surtout plat : plaine de l'Oti, plateau de Dapaong, cuesta de Bombouaka\n| Climat | tropical soudanien : pluies d'avril à octobre | tropical soudanien : pluies de mai-juin à septembre, longue saison sèche avec l'harmattan\n| Végétation | savane, forêts claires et forêts galeries, parc national de Fazao-Malfakassa | savane (karités, nérés, baobabs, rôniers)\n| Cultures de rente | coton, soja, anacarde, karité, café, cacao | coton, soja, karité"
      }
     ],
     "corrige": "La production s'appuie sur le tableau. Elle reconnaît d'abord que la cousine a en partie raison : les deux régions ont un climat tropical soudanien, une végétation de savane, et toutes deux cultivent le coton, le soja et le karité ; on y élève aussi des bovins, des ovins et des volailles. Elle montre ensuite ce qui les distingue : la région Centrale est plus grande (13 317 km² contre 8 470 km²) mais moins peuplée (795 529 habitants contre 1 143 520) ; elle a des montagnes (Fazao-Malfakassa, massif du Tchaoudjo) et un plateau, alors que la région des Savanes est surtout plate ; sa saison des pluies est plus longue (d'avril à octobre, contre mai-juin à septembre) ; elle a des forêts et un parc national à côté de la savane ; c'est pourquoi on peut y cultiver aussi l'anacarde, le café et le cacao. Elle conclut que les deux régions se ressemblent, mais ne sont pas pareilles.",
     "indices": [
      [
       "Pertinence",
       "Adéquation avec le support",
       "L'affirmation de la cousine de Mango ; le tableau comparatif (superficie, population, relief, climat, végétation, cultures) exploité"
      ],
      [
       "Pertinence",
       "Adéquation avec la consigne : consigne comprise (même si la réponse est fausse)",
       "Montrer ce que les deux régions ont en commun ; montrer ce qui les distingue"
      ],
      [
       "Pertinence",
       "Justesse de la réponse au regard de la consigne",
       "En commun : climat tropical soudanien, savane, coton, soja, karité ; différences : superficie, population, relief, durée de la saison des pluies, forêts et parc, anacarde, café, cacao"
      ],
      [
       "Correction",
       "Utilisation des outils et des concepts de la discipline",
       "Superficie, population, relief, montagne, plateau, plaine, climat tropical soudanien, saison des pluies, harmattan, savane, forêt galerie, parc national, culture de rente"
      ],
      [
       "Correction",
       "Justesse des outils et des concepts utilisés",
       "À apprécier par le professeur selon la production de l'élève"
      ],
      [
       "Cohérence",
       "Les étapes de la démarche sont bien enchaînées",
       "Introduction, développement, conclusion ; phrases correctes ; connecteurs logiques"
      ],
      [
       "Cohérence",
       "Conformité des résultats au regard de la démarche",
       "Points communs ; différences ; conclusion qui répond à la cousine"
      ],
      [
       "Perfectionnement",
       "La compétence linguistique",
       "Originalité de la production ; clarté ; soin ; absence de ratures"
      ],
      [
       "Perfectionnement",
       "Complétude",
       "Devoir achevé"
      ]
     ]
    }
   ],
   "questions": [
    {
     "q": "Quelles villes sont les chefs-lieux de la région Centrale et de la région des Savanes ?",
     "r": "Sokodé ; Dapaong."
    },
    {
     "q": "Cite deux cultures de rente de la région Centrale.",
     "r": "Deux parmi : le coton, le soja, l'anacarde, le karité, le café, le cacao."
    }
   ],
   "deroulement": [
    {
     "seance": 1,
     "phase": "Remobilisation des prérequis",
     "duree": "3 min",
     "activiteProf": "Prise de contact, contrôle de présence ; pose rapidement une ou deux questions sur les leçons 5, 6, 1 et 2 du thème.",
     "activiteEleve": "Répondent à l'appel et aux questions.",
     "support": "Cahiers de présence et de textes ; tableau"
    },
    {
     "seance": 1,
     "phase": "Présentation de la situation d'intégration",
     "duree": "2 min",
     "activiteProf": "Lit posément la situation et présente le(s) document(s).",
     "activiteEleve": "Suivent attentivement.",
     "support": "Situation d'intégration et document(s) au tableau"
    },
    {
     "seance": 1,
     "phase": "Appropriation de la situation",
     "duree": "5 min",
     "activiteProf": "Relit la situation ; fait relever le problème posé (Quel est le problème ? Que vous demande-t-on ? Quel document ?) ; fait souligner le verbe de la consigne ; organise les groupes.",
     "activiteEleve": "Un élève lit, les autres suivent ; relèvent le problème, la consigne et les informations du document.",
     "support": "Situation d'intégration et document(s)"
    },
    {
     "seance": 1,
     "phase": "Résolution guidée",
     "duree": "20 min",
     "activiteProf": "Traite la situation avec les élèves : analyse au tableau, recherche des connaissances dans les leçons et dans le document, plan (introduction, un paragraphe par tâche, conclusion), rédaction collective.",
     "activiteEleve": "Participent à l'analyse ; proposent des idées et des phrases ; rédigent avec le professeur.",
     "support": "Tableau ; cahiers d'exercices"
    },
    {
     "seance": 1,
     "phase": "Mise en commun",
     "duree": "10 min",
     "activiteProf": "Fait lire quelques propositions de paragraphes ; invite la classe à réagir ; valide et améliore.",
     "activiteEleve": "Lisent, réagissent, complètent.",
     "support": "Productions des élèves"
    },
    {
     "seance": 1,
     "phase": "Institutionnalisation",
     "duree": "8 min",
     "activiteProf": "Écrit au tableau la production modèle (voir le corrigé type) ; présente la grille de notation de la situation (8 points).",
     "activiteEleve": "Recopient la production modèle et la grille.",
     "support": "Tableau ; cahier"
    },
    {
     "seance": 1,
     "phase": "Réinvestissement",
     "duree": "7 min",
     "activiteProf": "Récapitule la démarche suivie.\nÉvaluation (questions sur la consigne de la situation) :\nQ1 : Quelles villes sont les chefs-lieux de la région Centrale et de la région des Savanes ?\nQ2 : Cite deux cultures de rente de la région Centrale.\nExercice de maison : relire la production modèle ; préparer la situation suivante.",
     "activiteEleve": "Récapitulent ; répondent aux questions.\nRéponses attendues :\nQ1 : Sokodé ; Dapaong.\nQ2 : Deux parmi : le coton, le soja, l'anacarde, le karité, le café, le cacao.\nNotent l'exercice de maison.",
     "support": "Tableau ; cahier d'exercices"
    },
    {
     "seance": 2,
     "phase": "Remobilisation des prérequis",
     "duree": "3 min",
     "activiteProf": "Prise de contact, contrôle de présence ; pose rapidement une ou deux questions sur les leçons 5, 6, 1 et 2 du thème.",
     "activiteEleve": "Répondent à l'appel et aux questions.",
     "support": "Cahiers de présence et de textes ; tableau"
    },
    {
     "seance": 2,
     "phase": "Présentation de la situation d'intégration",
     "duree": "2 min",
     "activiteProf": "Distribue ou écrit au tableau la situation et son (ses) document(s) ; la lit posément.",
     "activiteEleve": "Suivent attentivement.",
     "support": "Situation d'intégration et document(s)"
    },
    {
     "seance": 2,
     "phase": "Appropriation de la situation",
     "duree": "5 min",
     "activiteProf": "S'assure que la consigne est bien comprise, sans donner d'indications sur le contenu de la réponse ; rappelle la grille de notation.",
     "activiteEleve": "Posent des questions de compréhension.",
     "support": "Situation d'intégration ; grille"
    },
    {
     "seance": 2,
     "phase": "Traitement individuel",
     "duree": "35 min",
     "activiteProf": "Fait traiter la situation par chaque élève, seul : analyse et plan au brouillon, puis rédaction ; surveille et rappelle le temps.",
     "activiteEleve": "Traitent seuls la situation et rédigent leur production.",
     "support": "Feuilles de copie ; brouillon"
    },
    {
     "seance": 2,
     "phase": "Ramassage des copies",
     "duree": "3 min",
     "activiteProf": "Ramasse les copies pour les corriger avec la grille.",
     "activiteEleve": "Remettent leur copie.",
     "support": "Copies"
    },
    {
     "seance": 2,
     "phase": "Réinvestissement",
     "duree": "7 min",
     "activiteProf": "Fait dire aux élèves les difficultés rencontrées ; annonce la séance de correction.\nExercice de maison : préparer au brouillon la situation 3.",
     "activiteEleve": "Expriment leurs difficultés ; notent l'exercice de maison.",
     "support": "Cahier d'exercices"
    },
    {
     "seance": 3,
     "phase": "Remobilisation des prérequis",
     "duree": "3 min",
     "activiteProf": "Contrôle de présence ; fait rappeler la situation traitée individuellement et sa consigne.",
     "activiteEleve": "Répondent.",
     "support": "Cahier de présence ; tableau"
    },
    {
     "seance": 3,
     "phase": "Retour des copies et bilan",
     "duree": "7 min",
     "activiteProf": "Rend les copies corrigées avec la grille ; présente les réussites et les erreurs les plus fréquentes, critère par critère.",
     "activiteEleve": "Lisent leurs notes et les remarques.",
     "support": "Copies corrigées ; grille"
    },
    {
     "seance": 3,
     "phase": "Correction collective",
     "duree": "20 min",
     "activiteProf": "Construit avec la classe la production attendue de la situation 2 (voir le corrigé type) : analyse, plan, puis un paragraphe par tâche.",
     "activiteEleve": "Participent ; corrigent leur production.",
     "support": "Tableau ; copies"
    },
    {
     "seance": 3,
     "phase": "Remédiation",
     "duree": "20 min",
     "activiteProf": "Fait traiter la situation 3 en petits groupes par les élèves en difficulté (avec l'aide du professeur) ; les autres améliorent leur copie avec la grille.",
     "activiteEleve": "Traitent la situation de remédiation ou réécrivent leur production.",
     "support": "Situation de remédiation et son document"
    },
    {
     "seance": 3,
     "phase": "Réinvestissement",
     "duree": "5 min",
     "activiteProf": "Récapitule les points à retenir.\nExercice de maison : réécrire sa production en tenant compte des corrections.",
     "activiteEleve": "Notent l'exercice de maison.",
     "support": "Cahier d'exercices"
    }
   ],
   "seancesTitres": [
    "Séance 1 — Situation traitée avec les élèves (situation 1)",
    "Séance 2 — Situation traitée par les élèves individuellement (situation 2)",
    "Séance 3 — Correction et remédiation par le professeur (situation 2)"
   ],
   "nbSeances": 3,
   "region": "Centrale"
  },
  "int_g5_2": {
   "titre": "Intégration — Régions de la Kara, des Plateaux et Maritime",
   "niveauMatiere": "5e Géographie",
   "theme": "Connaître les régions économiques de mon pays (2e partie)",
   "leconsRange": "3, 4 et 7 à 10",
   "competence": "Traiter des situations de vie liées à la connaissance des régions économiques du Togo",
   "documentation": [
    "Programme et guide d'exécution de géographie, classe de 5e, août 2024",
    "Fiches d'intégration de géographie 5e de l'IESG (Kpalimé)",
    "INSEED, RGPH-5 (2022)"
   ],
   "supportsDidactiques": "Situations d'intégration et leurs documents (lettre d'un directeur d'école de Badou, informations recueillies auprès de transporteurs, témoignage d'un jeune parti à Lomé, programme d'une semaine culturelle) ; grille de notation",
   "preRequis": "Les capacités et contenus des leçons sur la région de la Kara, la région des Plateaux et la région Maritime",
   "methode": "Une situation d'évaluation se traite toujours en 6 étapes :\n\n1- JE LIS attentivement la situation, deux fois.\n\n2- J'ANALYSE la situation en répondant aux questions :\n- Qui ? (les personnages) - Où ? Quand ? (le contexte)\n- Quel est le problème posé ?\n- Quel document m'est donné ? Qu'est-ce qu'il m'apprend ?\n- Qu'est-ce qu'on me demande de faire ? Je souligne dans la consigne les verbes (présenter, citer, expliquer, décrire, montrer…) : chaque verbe annonce une tâche.\n\n3- JE CHERCHE dans le document et dans mes leçons les connaissances utiles pour chaque tâche (je les note au brouillon).\n\n4- JE FAIS MON PLAN au brouillon : introduction, développement (un paragraphe par tâche, dans l'ordre de la consigne), conclusion.\n\n5- JE RÉDIGE ma production :\n- Introduction : je reprends la situation en quelques mots et j'annonce ce que je vais faire.\n- Développement : je traite chaque tâche de la consigne, dans l'ordre, avec des phrases complètes, les mots justes de la leçon et les informations du document.\n- Conclusion : je commence par « En définitive… », je résume ma réponse et je donne un conseil ou un souhait.\n\n6- JE RELIS ma copie avec la grille : ai-je traité toutes les tâches et utilisé le document (pertinence) ? ai-je utilisé les bons mots de la leçon (correction) ? mes idées se suivent-elles (cohérence) ? mon écriture, mon orthographe et ma présentation sont-elles soignées (perfectionnement) ?",
   "situations": [
    {
     "titre": "Situation 1 — traitée avec les élèves",
     "texte": "Ta grande sœur Fousséna vient de réussir son concours d'institutrice. Elle est affectée dans une école primaire de Badou, dans la région des Plateaux. Elle n'y est jamais allée et toute la famille s'inquiète : « Que va-t-elle manger ? Fait-il froid là-bas ? » Le directeur de l'école lui a envoyé une lettre. Ta sœur te demande de l'aider à se préparer.",
     "amorce": "En t'appuyant sur tes connaissances et sur le document ci-après :",
     "consignes": [
      "Rédige pour ta sœur un petit guide qui présente la région des Plateaux et les activités économiques de ses habitants."
     ],
     "documents": [
      {
       "titre": "Document : extrait de la lettre du directeur de l'école de Badou",
       "texte": "« Mademoiselle, soyez la bienvenue. Prévoyez un pull : ici, nous sommes dans les montagnes, et les matinées sont fraîches. Il pleut beaucoup, et la forêt est partout autour de la ville. La plupart des parents de nos élèves cultivent le café et le cacao, mais aussi l'igname, le manioc et la banane. Le dimanche, vous pourrez aller voir la cascade d'Akrowa. Et si vous arrivez avant la fin de l'année, vous assisterez à l'Ovazu, la fête des récoltes des Akposso. »"
      }
     ],
     "corrige": "PETIT GUIDE DE LA RÉGION DES PLATEAUX POUR FOUSSÉNA\n\nINTRODUCTION\nTu vas enseigner à Badou, dans la région des Plateaux, et la famille se demande comment tu vas y vivre. Ce petit guide te présente d'abord la région, puis les activités qui font vivre ses habitants.\n\nDÉVELOPPEMENT\n1. Où vas-tu vivre ? Badou n'est pas si loin : la région des Plateaux commence juste au sud de notre région Centrale et descend jusqu'à la région Maritime ; le Bénin la borde à l'est, le Ghana à l'ouest. Ses 16 975 km² en font la région la plus étendue du pays. Son chef-lieu est Atakpamé. Elle compte 12 préfectures ; Badou est le chef-lieu du Wawa ; les autres sont l'Ogou (Atakpamé), l'Anié, le Haho (Notsé), l'Amou (Amlamé), le Kpélé (Adéta), le Danyi (Danyi-Apéyémé), l'Agou (Agou-Gadzépé), l'Est-Mono (Elavagnon), le Moyen-Mono (Tohoun), l'Akébou (Kougnonhou) et le Kloto (Kpalimé). Elle doit son nom à ses plateaux (Akposso, Danyi, Kloto) ; à l'ouest, où se trouve Badou, s'élèvent des montagnes : les monts du Kloto, les monts Haïto et le mont Agou (986 m), le plus haut sommet du Togo ; à l'est s'étendent des plaines. Le directeur a raison : le climat est tropical guinéen, avec deux saisons des pluies et deux saisons sèches, et il fait plus frais en montagne. Une forêt dense et humide couvre les montagnes de l'ouest, sur des sols humifères ; à l'est, ce sont des savanes. Le Mono et ses affluents, le Zio et le Haho arrosent la région, qui a aussi de belles chutes d'eau. Enfin, 1 635 946 personnes y vivent (RGPH-5, 2022), ce qui en fait la deuxième région la plus peuplée ; les Éwé, les Adja, les Ifè (Ana), les Akposso, les Akébou, les Ahlon, les Fon, les Mahi, les Kpessi et les Anyanga en sont originaires.\n\n2. Que font les habitants ? L'agriculture est très riche : céréales (maïs, sorgho, riz), tubercules (igname, manioc, macabo, taro), légumineuses, oléagineux et fruits (banane, ananas, orange) ; dans le Wawa, le Kloto et le Danyi, on cultive surtout le café et le cacao, comme les parents de tes élèves ; ailleurs, le coton. On élève des bovins, des porcs, des chèvres, des moutons et des volailles, et l'on pratique l'aquaculture à Elavagnon. L'industrie est peu développée : égrenage du coton à Talo et à Notsé, sucrerie d'Anié, unités de transformation. Le commerce est très actif aux marchés de Kpalimé, d'Atakpamé, d'Anié et d'Agou. Les artisans tissent, font de la poterie, du batik, forgent et sculptent. Enfin, les touristes viennent pour le climat doux et les paysages : mont Agou, cascades de Kpimé et d'Akrowa, mur d'Agbogbo à Notsé, barrage de Nangbéto, château Viale…\n\nCONCLUSION\nEn définitive, Fousséna, tu vas vivre dans une région verte et fraîche, où l'on ne manque pas de nourriture et où l'on cultive le café et le cacao. Emporte un pull, va voir la cascade d'Akrowa, et ne manque pas l'Ovazu !",
     "indices": [
      [
       "Pertinence",
       "Adéquation avec le support",
       "La sœur affectée à Badou ; l'inquiétude de la famille ; la lettre du directeur (montagnes, fraîcheur, pluie, forêt, café, cacao, cultures vivrières, cascade d'Akrowa, Ovazu) exploitée"
      ],
      [
       "Pertinence",
       "Adéquation avec la consigne : consigne comprise (même si la réponse est fausse)",
       "Rédiger un petit guide ; présenter la région des Plateaux ; présenter ses activités économiques"
      ],
      [
       "Pertinence",
       "Justesse de la réponse au regard de la consigne",
       "Localisation, limites, superficie, chef-lieu, préfectures, relief, sols, végétation, climat, cours d'eau, population ; agriculture, élevage, industrie, commerce, artisanat, tourisme"
      ],
      [
       "Correction",
       "Utilisation des outils et des concepts de la discipline",
       "Localisation, limites, superficie, chef-lieu, préfecture, plateau, montagne, climat tropical guinéen, forêt dense, sols humifères, population (RGPH-5) ; cultures vivrières et de rente, aquaculture, industrie, commerce, tourisme"
      ],
      [
       "Correction",
       "Justesse des outils et des concepts utilisés",
       "À apprécier par le professeur selon la production de l'élève"
      ],
      [
       "Cohérence",
       "Les étapes de la démarche sont bien enchaînées",
       "Introduction, développement, conclusion ; phrases correctes ; connecteurs logiques"
      ],
      [
       "Cohérence",
       "Conformité des résultats au regard de la démarche",
       "Forme du guide (titre, parties) ; présentation de la région ; activités économiques ; conclusion qui rassure"
      ],
      [
       "Perfectionnement",
       "La compétence linguistique",
       "Originalité de la production ; clarté ; soin ; absence de ratures"
      ],
      [
       "Perfectionnement",
       "Complétude",
       "Devoir achevé"
      ]
     ]
    },
    {
     "titre": "Situation 2 — traitée individuellement",
     "texte": "Le groupement agricole de ton village a eu une très bonne récolte d'ignames et de soja. Ses membres veulent vendre une partie de leurs produits hors de la région Centrale, mais ils ne savent pas où aller. Ils se demandent aussi ce qu'ils pourraient rapporter des autres régions pour le revendre au village. Le secrétaire du groupement, ton père, te demande de les aider.",
     "amorce": "En t'appuyant sur tes connaissances et sur le document ci-après :",
     "consignes": [
      "Rédige pour le groupement une note dans laquelle tu présentes, pour chacune des régions de la Kara, des Plateaux et Maritime, les grands marchés et les principaux produits qu'on peut y trouver."
     ],
     "documents": [
      {
       "titre": "Document : ce que le groupement a appris en interrogeant des transporteurs",
       "texte": "« Vers le nord, les commerçants de Kara achètent bien l'igname, et on trouve sur place du coton, des porcs et le fer de Bandjéli. Vers le sud, les marchés de Kpalimé et d'Atakpamé sont pleins de café, de cacao et de fruits. Plus bas, à Lomé, les clients sont très nombreux ; on peut y acheter du poisson, de l'huile de palme, du ciment et toutes les marchandises arrivées par le port. »"
      }
     ],
     "corrige": "Note au groupement agricole\n\nINTRODUCTION\nNotre groupement veut vendre ses ignames et son soja hors de la région Centrale et rapporter des produits au village. Je vous présente, pour chacune des régions de la Kara, des Plateaux et Maritime, les grands marchés et les principaux produits qu'on peut y trouver.\n\nDÉVELOPPEMENT\nD'abord, au nord, la région de la Kara a des marchés très animés, comme ceux de Kara et de Kétao. On y trouve des céréales, des ignames du Bassar et du Dankpen, du coton, première culture de rente, des porcs et des volailles ; ses usines produisent de la bière et de l'acier à Kara, du ciment à Awandjélo, et le fer est exploité à Bandjéli.\n\nEnsuite, au sud de notre région, la région des Plateaux a les grands marchés de Kpalimé, d'Atakpamé, d'Anié et d'Agou. On y trouve le café et le cacao du Kloto, du Wawa et du Danyi, du maïs, des tubercules, des fruits (banane, ananas, orange), des légumes, du sucre d'Anié et des objets d'artisanat.\n\nEnfin, la région Maritime a le Grand marché de Lomé et les marchés de Hédzranawé, de Tsévié et de Vogan ; c'est la région la plus peuplée, avec le plus d'acheteurs. On y trouve du poisson de mer, des lagunes et du lac Togo, de l'huile de palme, des noix de coco, des légumes, du ciment de Tabligbo et de Lomé, et toutes les marchandises importées par le port autonome de Lomé.\n\nCONCLUSION\nEn définitive, le groupement peut vendre ses ignames et son soja dans les trois régions, surtout à Lomé où les clients sont nombreux, et rapporter du cacao, du poisson ou du ciment. Je vous conseille de commencer par le marché le plus proche et de bien conserver vos récoltes pendant le voyage.",
     "indices": [
      [
       "Pertinence",
       "Adéquation avec le support",
       "La bonne récolte du groupement ; vendre hors de la région et rapporter des produits ; les informations des transporteurs (Kara, Kpalimé, Atakpamé, Lomé, produits) exploitées"
      ],
      [
       "Pertinence",
       "Adéquation avec la consigne : consigne comprise (même si la réponse est fausse)",
       "Rédiger une note ; présenter les grands marchés et les produits de la Kara, des Plateaux et de la Maritime"
      ],
      [
       "Pertinence",
       "Justesse de la réponse au regard de la consigne",
       "Marchés justes de chaque région (Kara, Kétao ; Kpalimé, Atakpamé, Anié, Agou ; Grand marché de Lomé, Hédzranawé, Tsévié, Vogan) ; produits agricoles et industriels justes"
      ],
      [
       "Correction",
       "Utilisation des outils et des concepts de la discipline",
       "Commerce, marché, culture vivrière, culture de rente, élevage, pêche, industrie, port, importation"
      ],
      [
       "Correction",
       "Justesse des outils et des concepts utilisés",
       "À apprécier par le professeur selon la production de l'élève"
      ],
      [
       "Cohérence",
       "Les étapes de la démarche sont bien enchaînées",
       "Introduction, développement, conclusion ; phrases correctes ; connecteurs logiques"
      ],
      [
       "Cohérence",
       "Conformité des résultats au regard de la démarche",
       "Forme de la note ; un paragraphe par région ; conclusion avec un conseil"
      ],
      [
       "Perfectionnement",
       "La compétence linguistique",
       "Originalité de la production ; clarté ; soin ; absence de ratures"
      ],
      [
       "Perfectionnement",
       "Complétude",
       "Devoir achevé"
      ]
     ]
    },
    {
     "titre": "Situation 3 — remédiation",
     "texte": "Ton grand frère, qui a terminé l'école, veut partir à Lomé. « Là-bas, dit-il, il y a la mer, le port et les usines : on trouve du travail tout de suite et on n'a plus aucun souci. » Ta mère te demande de l'aider à lui montrer que la vie dans la région Maritime n'est pas si simple.",
     "amorce": "En t'appuyant sur tes connaissances et sur le document ci-après :",
     "consignes": [
      "Relève à ton frère les problèmes socio-économiques de la région Maritime."
     ],
     "documents": [
      {
       "titre": "Document : le témoignage d'un jeune parti à Lomé",
       "texte": "« Je suis arrivé à Lomé il y a trois ans. Je n'ai toujours pas trouvé de vrai travail : je fais des petits boulots. Le loyer est cher, et dans mon quartier il n'y a pas assez d'eau potable. Le soir, on a peur des voleurs. Mon oncle, qui habite au bord de la mer, a vu les vagues emporter une partie de son terrain. »"
      }
     ],
     "corrige": "La production relève, à l'aide du témoignage, les problèmes socio-économiques de la région Maritime : la pauvreté et le chômage des jeunes ; le manque d'eau potable ; l'insécurité (braquages, vols) ; l'érosion côtière, la mer qui avance et détruit les terres et les maisons ; elle ajoute les problèmes fonciers, les conflits entre éleveurs et agriculteurs, les difficultés de conservation et de transformation des produits agricoles, le manque de dispensaires et d'écoles. Elle conclut que la vie n'y est pas aussi facile que le croit le grand frère.",
     "indices": [
      [
       "Pertinence",
       "Adéquation avec le support",
       "Le frère qui veut partir à Lomé ; le témoignage (chômage, loyer, eau, voleurs, mer qui emporte le terrain) exploité"
      ],
      [
       "Pertinence",
       "Adéquation avec la consigne : consigne comprise (même si la réponse est fausse)",
       "Relever les problèmes socio-économiques de la région Maritime"
      ],
      [
       "Pertinence",
       "Justesse de la réponse au regard de la consigne",
       "Chômage des jeunes, pauvreté, eau potable, insécurité, érosion côtière, foncier, conflits éleveurs-agriculteurs, conservation des récoltes, dispensaires et écoles"
      ],
      [
       "Correction",
       "Utilisation des outils et des concepts de la discipline",
       "Problème socio-économique, chômage, pauvreté, insécurité, érosion côtière, foncier"
      ],
      [
       "Correction",
       "Justesse des outils et des concepts utilisés",
       "À apprécier par le professeur selon la production de l'élève"
      ],
      [
       "Cohérence",
       "Les étapes de la démarche sont bien enchaînées",
       "Introduction, développement, conclusion ; phrases correctes ; connecteurs logiques"
      ],
      [
       "Cohérence",
       "Conformité des résultats au regard de la démarche",
       "Problèmes tirés du document ; problèmes ajoutés ; conclusion qui répond au frère"
      ],
      [
       "Perfectionnement",
       "La compétence linguistique",
       "Originalité de la production ; clarté ; soin ; absence de ratures"
      ],
      [
       "Perfectionnement",
       "Complétude",
       "Devoir achevé"
      ]
     ]
    },
    {
     "titre": "Situation 4 — exercice de maison",
     "texte": "Ton collège organise une semaine culturelle. Chaque classe de 5e doit tenir un stand sur une partie du pays ; ta classe a reçu les régions de la Kara, des Plateaux et Maritime. Ton groupe est chargé de l'affiche du stand.",
     "amorce": "En t'appuyant sur tes connaissances et sur le document ci-après :",
     "consignes": [
      "Prépare le texte de l'affiche : présente, pour chacune des régions de la Kara, des Plateaux et Maritime, deux fêtes traditionnelles et une spécialité culinaire."
     ],
     "documents": [
      {
       "titre": "Document : le programme de la semaine culturelle",
       "texte": "| Jour | Activité au stand des trois régions\n| Lundi | exposition : les fêtes et les rites\n| Mercredi | dégustation : un plat ou une boisson de chaque région\n| Vendredi | concours : « Quelle fête, dans quelle ville ? »"
      }
     ],
     "corrige": "L'affiche présente, région par région : la région de la Kara : les Evala (luttes traditionnelles des jeunes Kabyè, en juillet), le D'pontr à Bassar ou le Sinkaring dans la Binah (fêtes des moissons), l'Akpéma, le Sintou-Djandjaagou à Niamtougou ; spécialité : la pâte à la sauce gombo ou aux feuilles avec la viande de porc, ou la boisson locale, le tchoukoutou. La région des Plateaux : l'Odon-Itsu (fête de l'igname) à Atakpamé, l'Agbogbozan à Notsé (souvenir de la migration des Éwé), l'Ovazu à Badou (fête des récoltes des Akposso) ; spécialité : le djenkoumé, ou le haricot au gari et à l'huile de palme. La région Maritime : l'Ayizan à Tsévié, l'Epé-Ekpé à Glidji, le Yèkè-Yèkè à Aného, l'Adzinukuzan à Vogan ; spécialité : le pinon avec du poisson ou du crabe. Chaque fête est placée dans la bonne ville, pour préparer le concours du vendredi.",
     "indices": [
      [
       "Pertinence",
       "Adéquation avec le support",
       "La semaine culturelle et le stand des trois régions ; le programme (fêtes et rites, dégustation, concours « quelle fête, dans quelle ville ? ») exploité"
      ],
      [
       "Pertinence",
       "Adéquation avec la consigne : consigne comprise (même si la réponse est fausse)",
       "Préparer le texte d'une affiche ; deux fêtes et une spécialité pour chacune des trois régions"
      ],
      [
       "Pertinence",
       "Justesse de la réponse au regard de la consigne",
       "Fêtes justes et bien localisées (Evala, D'pontr… ; Odon-Itsu, Agbogbozan, Ovazu ; Ayizan, Epé-Ekpé, Yèkè-Yèkè, Adzinukuzan) ; spécialités justes"
      ],
      [
       "Correction",
       "Utilisation des outils et des concepts de la discipline",
       "Fête traditionnelle, rite, fête des moissons, fête des récoltes, spécialité culinaire, activités culturelles"
      ],
      [
       "Correction",
       "Justesse des outils et des concepts utilisés",
       "À apprécier par le professeur selon la production de l'élève"
      ],
      [
       "Cohérence",
       "Les étapes de la démarche sont bien enchaînées",
       "Introduction, développement, conclusion ; phrases correctes ; connecteurs logiques"
      ],
      [
       "Cohérence",
       "Conformité des résultats au regard de la démarche",
       "Affiche organisée par région (titre, rubriques) ; fêtes ; spécialités"
      ],
      [
       "Perfectionnement",
       "La compétence linguistique",
       "Originalité de la production ; clarté ; soin ; absence de ratures"
      ],
      [
       "Perfectionnement",
       "Complétude",
       "Devoir achevé"
      ]
     ]
    }
   ],
   "questions": [
    {
     "q": "Quelle est la plus vaste des régions du Togo ? Quel est son chef-lieu ?",
     "r": "La région des Plateaux (16 975 km²) ; Atakpamé."
    },
    {
     "q": "Cite deux unités industrielles de la région de la Kara.",
     "r": "Deux parmi : la Brasserie BB et l'aciérie Steel Cube à Kara, la cimenterie CIMTOGO à Awandjélo, l'usine d'égrenage du coton, l'exploitation du fer à Bandjéli."
    }
   ],
   "deroulement": [
    {
     "seance": 1,
     "phase": "Remobilisation des prérequis",
     "duree": "3 min",
     "activiteProf": "Prise de contact, contrôle de présence ; pose rapidement une ou deux questions sur les leçons 3, 4 et 7 à 10 du thème.",
     "activiteEleve": "Répondent à l'appel et aux questions.",
     "support": "Cahiers de présence et de textes ; tableau"
    },
    {
     "seance": 1,
     "phase": "Présentation de la situation d'intégration",
     "duree": "2 min",
     "activiteProf": "Lit posément la situation et présente le(s) document(s).",
     "activiteEleve": "Suivent attentivement.",
     "support": "Situation d'intégration et document(s) au tableau"
    },
    {
     "seance": 1,
     "phase": "Appropriation de la situation",
     "duree": "5 min",
     "activiteProf": "Relit la situation ; fait relever le problème posé (Quel est le problème ? Que vous demande-t-on ? Quel document ?) ; fait souligner le verbe de la consigne ; organise les groupes.",
     "activiteEleve": "Un élève lit, les autres suivent ; relèvent le problème, la consigne et les informations du document.",
     "support": "Situation d'intégration et document(s)"
    },
    {
     "seance": 1,
     "phase": "Résolution guidée",
     "duree": "20 min",
     "activiteProf": "Traite la situation avec les élèves : analyse au tableau, recherche des connaissances dans les leçons et dans le document, plan (introduction, un paragraphe par tâche, conclusion), rédaction collective.",
     "activiteEleve": "Participent à l'analyse ; proposent des idées et des phrases ; rédigent avec le professeur.",
     "support": "Tableau ; cahiers d'exercices"
    },
    {
     "seance": 1,
     "phase": "Mise en commun",
     "duree": "10 min",
     "activiteProf": "Fait lire quelques propositions de paragraphes ; invite la classe à réagir ; valide et améliore.",
     "activiteEleve": "Lisent, réagissent, complètent.",
     "support": "Productions des élèves"
    },
    {
     "seance": 1,
     "phase": "Institutionnalisation",
     "duree": "8 min",
     "activiteProf": "Écrit au tableau la production modèle (voir le corrigé type) ; présente la grille de notation de la situation (8 points).",
     "activiteEleve": "Recopient la production modèle et la grille.",
     "support": "Tableau ; cahier"
    },
    {
     "seance": 1,
     "phase": "Réinvestissement",
     "duree": "7 min",
     "activiteProf": "Récapitule la démarche suivie.\nÉvaluation (questions sur la consigne de la situation) :\nQ1 : Quelle est la plus vaste des régions du Togo ? Quel est son chef-lieu ?\nQ2 : Cite deux unités industrielles de la région de la Kara.\nExercice de maison : relire la production modèle ; préparer la situation suivante.",
     "activiteEleve": "Récapitulent ; répondent aux questions.\nRéponses attendues :\nQ1 : La région des Plateaux (16 975 km²) ; Atakpamé.\nQ2 : Deux parmi : la Brasserie BB et l'aciérie Steel Cube à Kara, la cimenterie CIMTOGO à Awandjélo, l'usine d'égrenage du coton, l'exploitation du fer à Bandjéli.\nNotent l'exercice de maison.",
     "support": "Tableau ; cahier d'exercices"
    },
    {
     "seance": 2,
     "phase": "Remobilisation des prérequis",
     "duree": "3 min",
     "activiteProf": "Prise de contact, contrôle de présence ; pose rapidement une ou deux questions sur les leçons 3, 4 et 7 à 10 du thème.",
     "activiteEleve": "Répondent à l'appel et aux questions.",
     "support": "Cahiers de présence et de textes ; tableau"
    },
    {
     "seance": 2,
     "phase": "Présentation de la situation d'intégration",
     "duree": "2 min",
     "activiteProf": "Distribue ou écrit au tableau la situation et son (ses) document(s) ; la lit posément.",
     "activiteEleve": "Suivent attentivement.",
     "support": "Situation d'intégration et document(s)"
    },
    {
     "seance": 2,
     "phase": "Appropriation de la situation",
     "duree": "5 min",
     "activiteProf": "S'assure que la consigne est bien comprise, sans donner d'indications sur le contenu de la réponse ; rappelle la grille de notation.",
     "activiteEleve": "Posent des questions de compréhension.",
     "support": "Situation d'intégration ; grille"
    },
    {
     "seance": 2,
     "phase": "Traitement individuel",
     "duree": "35 min",
     "activiteProf": "Fait traiter la situation par chaque élève, seul : analyse et plan au brouillon, puis rédaction ; surveille et rappelle le temps.",
     "activiteEleve": "Traitent seuls la situation et rédigent leur production.",
     "support": "Feuilles de copie ; brouillon"
    },
    {
     "seance": 2,
     "phase": "Ramassage des copies",
     "duree": "3 min",
     "activiteProf": "Ramasse les copies pour les corriger avec la grille.",
     "activiteEleve": "Remettent leur copie.",
     "support": "Copies"
    },
    {
     "seance": 2,
     "phase": "Réinvestissement",
     "duree": "7 min",
     "activiteProf": "Fait dire aux élèves les difficultés rencontrées ; annonce la séance de correction.\nExercice de maison : préparer au brouillon la situation 3.",
     "activiteEleve": "Expriment leurs difficultés ; notent l'exercice de maison.",
     "support": "Cahier d'exercices"
    },
    {
     "seance": 3,
     "phase": "Remobilisation des prérequis",
     "duree": "3 min",
     "activiteProf": "Contrôle de présence ; fait rappeler la situation traitée individuellement et sa consigne.",
     "activiteEleve": "Répondent.",
     "support": "Cahier de présence ; tableau"
    },
    {
     "seance": 3,
     "phase": "Retour des copies et bilan",
     "duree": "7 min",
     "activiteProf": "Rend les copies corrigées avec la grille ; présente les réussites et les erreurs les plus fréquentes, critère par critère.",
     "activiteEleve": "Lisent leurs notes et les remarques.",
     "support": "Copies corrigées ; grille"
    },
    {
     "seance": 3,
     "phase": "Correction collective",
     "duree": "20 min",
     "activiteProf": "Construit avec la classe la production attendue de la situation 2 (voir le corrigé type) : analyse, plan, puis un paragraphe par tâche.",
     "activiteEleve": "Participent ; corrigent leur production.",
     "support": "Tableau ; copies"
    },
    {
     "seance": 3,
     "phase": "Remédiation",
     "duree": "20 min",
     "activiteProf": "Fait traiter la situation 3 en petits groupes par les élèves en difficulté (avec l'aide du professeur) ; les autres améliorent leur copie avec la grille.",
     "activiteEleve": "Traitent la situation de remédiation ou réécrivent leur production.",
     "support": "Situation de remédiation et son document"
    },
    {
     "seance": 3,
     "phase": "Réinvestissement",
     "duree": "5 min",
     "activiteProf": "Récapitule les points à retenir.\nExercice de maison : réécrire sa production en tenant compte des corrections ; traiter la situation 4.",
     "activiteEleve": "Notent l'exercice de maison.",
     "support": "Cahier d'exercices"
    }
   ],
   "seancesTitres": [
    "Séance 1 — Situation traitée avec les élèves (situation 1)",
    "Séance 2 — Situation traitée par les élèves individuellement (situation 2)",
    "Séance 3 — Correction et remédiation par le professeur (situation 2)"
   ],
   "nbSeances": 3,
   "region": "Centrale"
  }
 },
 "Kara": {
  "int_g5_1": {
   "titre": "Intégration — Région de la Kara et région des Savanes",
   "niveauMatiere": "5e Géographie",
   "theme": "Connaître les régions économiques de mon pays (1re partie)",
   "leconsRange": "3, 4, 1 et 2",
   "competence": "Traiter des situations de vie liées à la connaissance des régions économiques du Togo",
   "documentation": [
    "Programme et guide d'exécution de géographie, classe de 5e, août 2024",
    "Fiches d'intégration de géographie 5e de l'IESG (Kpalimé)",
    "INSEED, RGPH-5 (2022)"
   ],
   "supportsDidactiques": "Situations d'intégration et leurs documents (programme d'une sortie pédagogique dans la région des Savanes, tableau des fêtes de la région de la Kara, tableau comparatif des paysages de la Kara et des Savanes) ; grille de notation",
   "preRequis": "Les capacités et contenus des leçons sur la région de la Kara et sur la région des Savanes",
   "methode": "Une situation d'évaluation se traite toujours en 6 étapes :\n\n1- JE LIS attentivement la situation, deux fois.\n\n2- J'ANALYSE la situation en répondant aux questions :\n- Qui ? (les personnages) - Où ? Quand ? (le contexte)\n- Quel est le problème posé ?\n- Quel document m'est donné ? Qu'est-ce qu'il m'apprend ?\n- Qu'est-ce qu'on me demande de faire ? Je souligne dans la consigne les verbes (présenter, citer, expliquer, décrire, montrer…) : chaque verbe annonce une tâche.\n\n3- JE CHERCHE dans le document et dans mes leçons les connaissances utiles pour chaque tâche (je les note au brouillon).\n\n4- JE FAIS MON PLAN au brouillon : introduction, développement (un paragraphe par tâche, dans l'ordre de la consigne), conclusion.\n\n5- JE RÉDIGE ma production :\n- Introduction : je reprends la situation en quelques mots et j'annonce ce que je vais faire.\n- Développement : je traite chaque tâche de la consigne, dans l'ordre, avec des phrases complètes, les mots justes de la leçon et les informations du document.\n- Conclusion : je commence par « En définitive… », je résume ma réponse et je donne un conseil ou un souhait.\n\n6- JE RELIS ma copie avec la grille : ai-je traité toutes les tâches et utilisé le document (pertinence) ? ai-je utilisé les bons mots de la leçon (correction) ? mes idées se suivent-elles (cohérence) ? mon écriture, mon orthographe et ma présentation sont-elles soignées (perfectionnement) ?",
   "situations": [
    {
     "titre": "Situation 1 — traitée avec les élèves",
     "texte": "Ton professeur de géographie organise pour ta classe une sortie pédagogique de trois jours dans la région des Savanes. Avant le départ, le professeur réunit les parents pour leur présenter le voyage. Certains hésitent à laisser partir leurs enfants dans une région qu'ils ne connaissent pas. Le professeur confie à ton groupe la présentation de la région que les élèves vont découvrir.",
     "amorce": "En t'appuyant sur tes connaissances et sur le document ci-après :",
     "consignes": [
      "Rédige l'exposé que ton groupe présentera aux parents : présente la région des Savanes et les activités économiques de ses habitants."
     ],
     "documents": [
      {
       "titre": "Document : le programme de la sortie pédagogique",
       "texte": "| Jour | Étape | Ce que les élèves observeront\n| 1er jour | Mango | la plaine de l'Oti ; l'élevage des bœufs, des moutons et des chèvres\n| 2e jour | Dapaong | le grand marché ; un atelier de tissage de batakari ; la préparation du beurre de karité\n| 3e jour | Nano | les grottes aux peintures rupestres ; la savane à karités, nérés et baobabs\nConseil aux parents : prévoir un vêtement chaud pour le matin et un foulard contre la poussière de l'harmattan."
      }
     ],
     "corrige": "Chers parents,\n\nINTRODUCTION\nVos enfants vont partir trois jours dans la région des Savanes, et certains d'entre vous s'inquiètent de les envoyer dans une région qu'ils ne connaissent pas. Notre groupe va vous présenter cette région, puis les activités qui font vivre ses habitants.\n\nDÉVELOPPEMENT\nPremièrement, la région des Savanes est notre voisine du nord : elle occupe l'extrême nord du Togo. Elle est limitée au sud par notre région, la région de la Kara, au nord par le Burkina Faso, à l'est par le Bénin et à l'ouest par le Ghana. Elle s'étend sur 8 470 km². Dapaong, où nous passerons le deuxième jour, en est le chef-lieu ; ses 7 préfectures sont Tône (Dapaong), Cinkassé, Tandjouaré, Oti (Mango), Oti-Sud (Gando), Kpendjal (Mandouri) et Kpendjal-Ouest (Naki-Est). Contrairement à notre région de montagnes, son relief est surtout plat : la plaine de l'Oti, que nous verrons à Mango, le plateau de Dapaong et la cuesta, une falaise, de Bombouaka. La végétation est la savane, avec des karités, des nérés, des baobabs et des rôniers. Le climat est tropical soudanien : une seule saison des pluies, de mai-juin à septembre, et une longue saison sèche où souffle l'harmattan ; c'est pourquoi le programme conseille un vêtement chaud et un foulard. Les sols sont surtout ferrugineux et souvent pauvres, sauf les sols hydromorphes des bas-fonds. L'Oti et ses affluents, dont le Koumongou, arrosent la région. Enfin, la région compte 1 143 520 habitants (RGPH-5, 2022) ; les Moba, les Gourma, les Tchokossi (Anoufom), les Ngangam (Dyè), les Natchaba et les Mossi en sont originaires.\n\nDeuxièmement, nos enfants y verront des habitants très actifs. L'agriculture produit des céréales (mil, sorgho, maïs, riz), des légumineuses (haricot, arachide, voandzou), des cultures de rente (coton, soja, karité) et des légumes (tomate, carotte, oignon, pastèque). L'élevage, qu'ils observeront à Mango, est l'un des plus importants du pays : bœufs, moutons, chèvres, chevaux, et de nombreuses volailles comme les pintades. Le commerce anime les marchés de Dapaong, de Cinkassé à la frontière du Burkina Faso, de Mango et de Gando. L'artisanat est riche : tissage des batakari, forge, poterie, vannerie, sculpture. L'industrie reste peu développée : une usine d'égrenage du coton et de petites unités qui transforment le karité et le riz. Le tourisme, enfin, attire des visiteurs vers la cuesta de Bombouaka, les paysages de savane et les grottes de Nano, de Sogou et de Namoudjoga, avec leurs peintures rupestres.\n\nCONCLUSION\nEn définitive, chers parents, la région des Savanes est une région plate et sèche, mais riche de son agriculture, de son élevage, de son commerce, de son artisanat et de ses sites touristiques. Ce voyage permettra à vos enfants de voir de leurs yeux ce qu'ils apprennent en classe.",
     "indices": [
      [
       "Pertinence",
       "Adéquation avec le support",
       "La sortie pédagogique ; les parents qui hésitent ; le programme (Mango, Dapaong, Nano ; plaine de l'Oti, élevage, marché, batakari, karité, grottes, savane, harmattan) exploité"
      ],
      [
       "Pertinence",
       "Adéquation avec la consigne : consigne comprise (même si la réponse est fausse)",
       "Rédiger un exposé pour les parents ; présenter la région des Savanes ; présenter ses activités économiques"
      ],
      [
       "Pertinence",
       "Justesse de la réponse au regard de la consigne",
       "Localisation, limites, superficie, chef-lieu, préfectures, relief, sols, végétation, climat, cours d'eau, population ; agriculture, élevage, commerce, artisanat, industrie, tourisme"
      ],
      [
       "Correction",
       "Utilisation des outils et des concepts de la discipline",
       "Localisation, limites, superficie, chef-lieu, préfecture, climat tropical soudanien, harmattan, savane, cuesta, plaine, population (RGPH-5) ; cultures vivrières et de rente, élevage, commerce, artisanat, tourisme"
      ],
      [
       "Correction",
       "Justesse des outils et des concepts utilisés",
       "À apprécier par le professeur selon la production de l'élève"
      ],
      [
       "Cohérence",
       "Les étapes de la démarche sont bien enchaînées",
       "Introduction, développement, conclusion ; phrases correctes ; connecteurs logiques"
      ],
      [
       "Cohérence",
       "Conformité des résultats au regard de la démarche",
       "Forme de l'exposé (adresse aux parents) ; présentation de la région ; activités économiques ; conclusion qui rassure les parents"
      ],
      [
       "Perfectionnement",
       "La compétence linguistique",
       "Originalité de la production ; clarté ; soin ; absence de ratures"
      ],
      [
       "Perfectionnement",
       "Complétude",
       "Devoir achevé"
      ]
     ]
    },
    {
     "titre": "Situation 2 — traitée individuellement",
     "texte": "Des élèves d'un collège de Lomé, en voyage d'études dans le nord du pays, passent une journée dans ton collège. Ils ne connaissent la région de la Kara que par les livres. Le directeur te charge de les accueillir et de leur parler de ta région.",
     "amorce": "En t'appuyant sur tes connaissances et sur le document ci-après :",
     "consignes": [
      "Rédige le mot de bienvenue que tu leur adresseras : relève deux activités économiques importantes de la région de la Kara, puis cite deux fêtes traditionnelles qui font la fierté de la région."
     ],
     "documents": [
      {
       "titre": "Document : quatre fêtes traditionnelles de la région de la Kara",
       "texte": "| Fête | Localité ou peuple | Ce qu'elle célèbre\n| Evala | les Kabyè (juillet) | les luttes traditionnelles des jeunes\n| D'pontr | Bassar | les moissons\n| Sinkaring | Binah | les moissons\n| Sintou-Djandjaagou | Niamtougou | une grande fête traditionnelle\nPendant ces fêtes, les ressortissants reviennent au village et de nombreux visiteurs viennent y assister."
      }
     ],
     "corrige": "Chers camarades de Lomé,\n\nINTRODUCTION\nBienvenue dans notre collège ! Vous ne connaissez notre région que par les livres. Je vais vous présenter deux activités économiques importantes de notre région, la région de la Kara, puis deux fêtes traditionnelles qui font sa fierté.\n\nDÉVELOPPEMENT\nD'abord, l'agriculture occupe la plus grande partie des habitants. Nos paysans cultivent des céréales (maïs, mil, sorgho, riz), des légumineuses (haricot, voandzou, soja), des tubercules comme l'igname et le manioc, surtout dans le Bassar et le Dankpen, et des oléagineux (arachide, sésame, noix de palme dans le Doufelgou). Le coton est notre première culture de rente, et les cultures maraîchères se développent.\n\nEnsuite, notre région attire des touristes : la faille d'Alédjo, les hauts fourneaux de Bandjéli, les tata tamberma du Koutammakou, inscrits au patrimoine mondial de l'UNESCO, la réserve de faune de Sarakawa et le parc de Djamdè. L'aéroport international de Niamtougou et les agences de voyage aident les visiteurs à venir. (On peut aussi citer le commerce des marchés de Kara et de Kétao, l'industrie, l'élevage ou l'artisanat.)\n\nEnfin, nos fêtes traditionnelles font notre fierté : les Evala, en juillet, où les jeunes Kabyè s'affrontent dans des luttes traditionnelles, et le D'pontr, fête des moissons à Bassar (on peut aussi citer le Sinkaring dans la Binah ou le Sintou-Djandjaagou à Niamtougou). D'après le document, elles font revenir les ressortissants et attirent de nombreux visiteurs.\n\nCONCLUSION\nEn définitive, chers camarades, l'agriculture, le tourisme et les fêtes traditionnelles font la richesse de la région de la Kara. Revenez en juillet pour les Evala : vous serez nos invités !",
     "indices": [
      [
       "Pertinence",
       "Adéquation avec le support",
       "Les élèves de Lomé en voyage d'études ; le tableau des quatre fêtes (peuples, localités, ce qu'elles célèbrent, visiteurs) exploité"
      ],
      [
       "Pertinence",
       "Adéquation avec la consigne : consigne comprise (même si la réponse est fausse)",
       "Rédiger un mot de bienvenue ; relever deux activités économiques de la région de la Kara ; citer deux fêtes traditionnelles"
      ],
      [
       "Pertinence",
       "Justesse de la réponse au regard de la consigne",
       "Deux activités justes (agriculture, tourisme, commerce, industrie, élevage, artisanat…) avec des exemples ; deux fêtes du document bien localisées"
      ],
      [
       "Correction",
       "Utilisation des outils et des concepts de la discipline",
       "Cultures vivrières, culture de rente, tourisme, patrimoine mondial, réserve de faune ; fête traditionnelle"
      ],
      [
       "Correction",
       "Justesse des outils et des concepts utilisés",
       "À apprécier par le professeur selon la production de l'élève"
      ],
      [
       "Cohérence",
       "Les étapes de la démarche sont bien enchaînées",
       "Introduction, développement, conclusion ; phrases correctes ; connecteurs logiques"
      ],
      [
       "Cohérence",
       "Conformité des résultats au regard de la démarche",
       "Forme du mot de bienvenue (adresse aux visiteurs, accueil) ; deux activités économiques ; deux fêtes traditionnelles"
      ],
      [
       "Perfectionnement",
       "La compétence linguistique",
       "Originalité de la production ; clarté ; soin ; absence de ratures"
      ],
      [
       "Perfectionnement",
       "Complétude",
       "Devoir achevé"
      ]
     ]
    },
    {
     "titre": "Situation 3 — remédiation",
     "texte": "Ta petite sœur revient de vacances chez votre tante, à Dapaong. Elle te demande : « Pourquoi chez nous il y a des montagnes partout et chez tata tout est plat ? Et pourquoi là-bas il ne pleut presque jamais ? »",
     "amorce": "En t'appuyant sur tes connaissances et sur le document ci-après :",
     "consignes": [
      "Explique à ta petite sœur les différences de paysage naturel entre la région de la Kara et la région des Savanes."
     ],
     "documents": [
      {
       "titre": "Document : deux paysages du nord du Togo",
       "texte": "| | Région de la Kara | Région des Savanes\n| Relief | massif kabyè, monts Défalé, plateau de Niamtougou, mont Alédjo (chaîne de l'Atakora) ; plaine de l'Oti et vallée de la Kara à l'ouest | surtout plat : plaine de l'Oti, plateau de Dapaong, cuesta de Bombouaka\n| Climat | tropical soudanien : pluies d'avril à octobre ; harmattan de novembre à mars | tropical soudanien : pluies de mai-juin à septembre ; longue saison sèche avec l'harmattan\n| Végétation | savane ; forêts galeries au bord des rivières | savane (karités, nérés, baobabs, rôniers)\n| Sols | peu fertiles : ferrugineux lessivés, minéraux peu évolués | surtout ferrugineux, souvent pauvres ; hydromorphes dans les bas-fonds\n| Cours d'eau | l'Oti et ses affluents, la Kara, le Kéran, le Koumongou | l'Oti et ses affluents (dont le Koumongou) ; rivières qui ne coulent qu'en saison des pluies"
      }
     ],
     "corrige": "La production s'appuie sur le tableau. Elle explique d'abord le relief : la région de la Kara est traversée par la chaîne de l'Atakora (massif kabyè, monts Défalé, plateau de Niamtougou, mont Alédjo), même si elle a aussi la plaine de l'Oti et la vallée de la Kara à l'ouest ; la région des Savanes est surtout plate (plaine de l'Oti, plateau de Dapaong), avec seulement la cuesta de Bombouaka. Elle explique ensuite le climat : les deux régions ont un climat tropical soudanien, mais la saison des pluies dure plus longtemps dans la Kara (d'avril à octobre) que dans les Savanes (de mai-juin à septembre), où la saison sèche et l'harmattan sont plus longs ; il y pleut donc moins souvent, mais il y pleut. Elle peut ajouter que les deux régions ont la savane et des sols plutôt pauvres, et que certaines rivières des Savanes ne coulent qu'en saison des pluies. Elle conclut que les deux régions du nord ne se ressemblent pas tout à fait.",
     "indices": [
      [
       "Pertinence",
       "Adéquation avec le support",
       "Les questions de la petite sœur (montagnes, pluie) ; le tableau comparatif (relief, climat, végétation, sols, cours d'eau) exploité"
      ],
      [
       "Pertinence",
       "Adéquation avec la consigne : consigne comprise (même si la réponse est fausse)",
       "Expliquer les différences de paysage naturel entre la région de la Kara et la région des Savanes"
      ],
      [
       "Pertinence",
       "Justesse de la réponse au regard de la consigne",
       "Kara : chaîne de l'Atakora, pluies d'avril à octobre ; Savanes : relief plat, pluies de mai-juin à septembre, longue saison sèche ; points communs (savane, sols pauvres)"
      ],
      [
       "Correction",
       "Utilisation des outils et des concepts de la discipline",
       "Relief, massif, mont, plateau, plaine, cuesta, chaîne de l'Atakora, climat tropical soudanien, saison des pluies, harmattan, savane, forêt galerie, sols ferrugineux"
      ],
      [
       "Correction",
       "Justesse des outils et des concepts utilisés",
       "À apprécier par le professeur selon la production de l'élève"
      ],
      [
       "Cohérence",
       "Les étapes de la démarche sont bien enchaînées",
       "Introduction, développement, conclusion ; phrases correctes ; connecteurs logiques"
      ],
      [
       "Cohérence",
       "Conformité des résultats au regard de la démarche",
       "Le relief ; le climat ; conclusion qui répond à la petite sœur"
      ],
      [
       "Perfectionnement",
       "La compétence linguistique",
       "Originalité de la production ; clarté ; soin ; absence de ratures"
      ],
      [
       "Perfectionnement",
       "Complétude",
       "Devoir achevé"
      ]
     ]
    }
   ],
   "questions": [
    {
     "q": "Quelles villes sont les chefs-lieux de la région de la Kara et de la région des Savanes ?",
     "r": "Kara ; Dapaong."
    },
    {
     "q": "Quelle est la première culture de rente de la région de la Kara ?",
     "r": "Le coton."
    }
   ],
   "deroulement": [
    {
     "seance": 1,
     "phase": "Remobilisation des prérequis",
     "duree": "3 min",
     "activiteProf": "Prise de contact, contrôle de présence ; pose rapidement une ou deux questions sur les leçons 3, 4, 1 et 2 du thème.",
     "activiteEleve": "Répondent à l'appel et aux questions.",
     "support": "Cahiers de présence et de textes ; tableau"
    },
    {
     "seance": 1,
     "phase": "Présentation de la situation d'intégration",
     "duree": "2 min",
     "activiteProf": "Lit posément la situation et présente le(s) document(s).",
     "activiteEleve": "Suivent attentivement.",
     "support": "Situation d'intégration et document(s) au tableau"
    },
    {
     "seance": 1,
     "phase": "Appropriation de la situation",
     "duree": "5 min",
     "activiteProf": "Relit la situation ; fait relever le problème posé (Quel est le problème ? Que vous demande-t-on ? Quel document ?) ; fait souligner le verbe de la consigne ; organise les groupes.",
     "activiteEleve": "Un élève lit, les autres suivent ; relèvent le problème, la consigne et les informations du document.",
     "support": "Situation d'intégration et document(s)"
    },
    {
     "seance": 1,
     "phase": "Résolution guidée",
     "duree": "20 min",
     "activiteProf": "Traite la situation avec les élèves : analyse au tableau, recherche des connaissances dans les leçons et dans le document, plan (introduction, un paragraphe par tâche, conclusion), rédaction collective.",
     "activiteEleve": "Participent à l'analyse ; proposent des idées et des phrases ; rédigent avec le professeur.",
     "support": "Tableau ; cahiers d'exercices"
    },
    {
     "seance": 1,
     "phase": "Mise en commun",
     "duree": "10 min",
     "activiteProf": "Fait lire quelques propositions de paragraphes ; invite la classe à réagir ; valide et améliore.",
     "activiteEleve": "Lisent, réagissent, complètent.",
     "support": "Productions des élèves"
    },
    {
     "seance": 1,
     "phase": "Institutionnalisation",
     "duree": "8 min",
     "activiteProf": "Écrit au tableau la production modèle (voir le corrigé type) ; présente la grille de notation de la situation (8 points).",
     "activiteEleve": "Recopient la production modèle et la grille.",
     "support": "Tableau ; cahier"
    },
    {
     "seance": 1,
     "phase": "Réinvestissement",
     "duree": "7 min",
     "activiteProf": "Récapitule la démarche suivie.\nÉvaluation (questions sur la consigne de la situation) :\nQ1 : Quelles villes sont les chefs-lieux de la région de la Kara et de la région des Savanes ?\nQ2 : Quelle est la première culture de rente de la région de la Kara ?\nExercice de maison : relire la production modèle ; préparer la situation suivante.",
     "activiteEleve": "Récapitulent ; répondent aux questions.\nRéponses attendues :\nQ1 : Kara ; Dapaong.\nQ2 : Le coton.\nNotent l'exercice de maison.",
     "support": "Tableau ; cahier d'exercices"
    },
    {
     "seance": 2,
     "phase": "Remobilisation des prérequis",
     "duree": "3 min",
     "activiteProf": "Prise de contact, contrôle de présence ; pose rapidement une ou deux questions sur les leçons 3, 4, 1 et 2 du thème.",
     "activiteEleve": "Répondent à l'appel et aux questions.",
     "support": "Cahiers de présence et de textes ; tableau"
    },
    {
     "seance": 2,
     "phase": "Présentation de la situation d'intégration",
     "duree": "2 min",
     "activiteProf": "Distribue ou écrit au tableau la situation et son (ses) document(s) ; la lit posément.",
     "activiteEleve": "Suivent attentivement.",
     "support": "Situation d'intégration et document(s)"
    },
    {
     "seance": 2,
     "phase": "Appropriation de la situation",
     "duree": "5 min",
     "activiteProf": "S'assure que la consigne est bien comprise, sans donner d'indications sur le contenu de la réponse ; rappelle la grille de notation.",
     "activiteEleve": "Posent des questions de compréhension.",
     "support": "Situation d'intégration ; grille"
    },
    {
     "seance": 2,
     "phase": "Traitement individuel",
     "duree": "35 min",
     "activiteProf": "Fait traiter la situation par chaque élève, seul : analyse et plan au brouillon, puis rédaction ; surveille et rappelle le temps.",
     "activiteEleve": "Traitent seuls la situation et rédigent leur production.",
     "support": "Feuilles de copie ; brouillon"
    },
    {
     "seance": 2,
     "phase": "Ramassage des copies",
     "duree": "3 min",
     "activiteProf": "Ramasse les copies pour les corriger avec la grille.",
     "activiteEleve": "Remettent leur copie.",
     "support": "Copies"
    },
    {
     "seance": 2,
     "phase": "Réinvestissement",
     "duree": "7 min",
     "activiteProf": "Fait dire aux élèves les difficultés rencontrées ; annonce la séance de correction.\nExercice de maison : préparer au brouillon la situation 3.",
     "activiteEleve": "Expriment leurs difficultés ; notent l'exercice de maison.",
     "support": "Cahier d'exercices"
    },
    {
     "seance": 3,
     "phase": "Remobilisation des prérequis",
     "duree": "3 min",
     "activiteProf": "Contrôle de présence ; fait rappeler la situation traitée individuellement et sa consigne.",
     "activiteEleve": "Répondent.",
     "support": "Cahier de présence ; tableau"
    },
    {
     "seance": 3,
     "phase": "Retour des copies et bilan",
     "duree": "7 min",
     "activiteProf": "Rend les copies corrigées avec la grille ; présente les réussites et les erreurs les plus fréquentes, critère par critère.",
     "activiteEleve": "Lisent leurs notes et les remarques.",
     "support": "Copies corrigées ; grille"
    },
    {
     "seance": 3,
     "phase": "Correction collective",
     "duree": "20 min",
     "activiteProf": "Construit avec la classe la production attendue de la situation 2 (voir le corrigé type) : analyse, plan, puis un paragraphe par tâche.",
     "activiteEleve": "Participent ; corrigent leur production.",
     "support": "Tableau ; copies"
    },
    {
     "seance": 3,
     "phase": "Remédiation",
     "duree": "20 min",
     "activiteProf": "Fait traiter la situation 3 en petits groupes par les élèves en difficulté (avec l'aide du professeur) ; les autres améliorent leur copie avec la grille.",
     "activiteEleve": "Traitent la situation de remédiation ou réécrivent leur production.",
     "support": "Situation de remédiation et son document"
    },
    {
     "seance": 3,
     "phase": "Réinvestissement",
     "duree": "5 min",
     "activiteProf": "Récapitule les points à retenir.\nExercice de maison : réécrire sa production en tenant compte des corrections.",
     "activiteEleve": "Notent l'exercice de maison.",
     "support": "Cahier d'exercices"
    }
   ],
   "seancesTitres": [
    "Séance 1 — Situation traitée avec les élèves (situation 1)",
    "Séance 2 — Situation traitée par les élèves individuellement (situation 2)",
    "Séance 3 — Correction et remédiation par le professeur (situation 2)"
   ],
   "nbSeances": 3,
   "region": "Kara"
  },
  "int_g5_2": {
   "titre": "Intégration — Régions Centrale, des Plateaux et Maritime",
   "niveauMatiere": "5e Géographie",
   "theme": "Connaître les régions économiques de mon pays (2e partie)",
   "leconsRange": "5 à 10",
   "competence": "Traiter des situations de vie liées à la connaissance des régions économiques du Togo",
   "documentation": [
    "Programme et guide d'exécution de géographie, classe de 5e, août 2024",
    "Fiches d'intégration de géographie 5e de l'IESG (Kpalimé)",
    "INSEED, RGPH-5 (2022)"
   ],
   "supportsDidactiques": "Situations d'intégration et leurs documents (questions d'une commerçante qui s'installe à Sokodé, plan d'une exposition sur les paysages, plainte d'un planteur de cacao, fiche de révision à compléter) ; grille de notation",
   "preRequis": "Les capacités et contenus des leçons sur la région Centrale, la région des Plateaux et la région Maritime",
   "methode": "Une situation d'évaluation se traite toujours en 6 étapes :\n\n1- JE LIS attentivement la situation, deux fois.\n\n2- J'ANALYSE la situation en répondant aux questions :\n- Qui ? (les personnages) - Où ? Quand ? (le contexte)\n- Quel est le problème posé ?\n- Quel document m'est donné ? Qu'est-ce qu'il m'apprend ?\n- Qu'est-ce qu'on me demande de faire ? Je souligne dans la consigne les verbes (présenter, citer, expliquer, décrire, montrer…) : chaque verbe annonce une tâche.\n\n3- JE CHERCHE dans le document et dans mes leçons les connaissances utiles pour chaque tâche (je les note au brouillon).\n\n4- JE FAIS MON PLAN au brouillon : introduction, développement (un paragraphe par tâche, dans l'ordre de la consigne), conclusion.\n\n5- JE RÉDIGE ma production :\n- Introduction : je reprends la situation en quelques mots et j'annonce ce que je vais faire.\n- Développement : je traite chaque tâche de la consigne, dans l'ordre, avec des phrases complètes, les mots justes de la leçon et les informations du document.\n- Conclusion : je commence par « En définitive… », je résume ma réponse et je donne un conseil ou un souhait.\n\n6- JE RELIS ma copie avec la grille : ai-je traité toutes les tâches et utilisé le document (pertinence) ? ai-je utilisé les bons mots de la leçon (correction) ? mes idées se suivent-elles (cohérence) ? mon écriture, mon orthographe et ma présentation sont-elles soignées (perfectionnement) ?",
   "situations": [
    {
     "titre": "Situation 1 — traitée avec les élèves",
     "texte": "Ta mère vend des pagnes au marché de ta ville, au nord du pays. Elle a décidé d'ouvrir une deuxième boutique à Sokodé, dans la région Centrale, où elle passera une partie de la semaine. Avant de se lancer, elle a écrit sur un papier les questions qu'elle se pose. Elle te demande d'y répondre, puisque tu étudies les régions du Togo en géographie.",
     "amorce": "En t'appuyant sur tes connaissances et sur le document ci-après :",
     "consignes": [
      "Rédige pour ta mère un texte qui répond à ses questions en lui présentant la région Centrale et les activités économiques de ses habitants."
     ],
     "documents": [
      {
       "titre": "Document : les questions de ta mère",
       "texte": "« 1. Où se trouve exactement cette région, et est-elle grande ?\n2. Comment est le pays : montagnes, forêts, rivières ? Quand pleut-il ?\n3. Combien de gens y vivent, et qui sont-ils ?\n4. De quoi vivent les habitants ? Ont-ils de l'argent pour acheter mes pagnes ?\n5. Y a-t-il de grands marchés ? »"
      }
     ],
     "corrige": "Chère maman,\n\nINTRODUCTION\nTu veux ouvrir une boutique à Sokodé et tu te poses beaucoup de questions sur la région Centrale. Je vais te présenter cette région, puis les activités qui font vivre ses habitants.\n\nDÉVELOPPEMENT\nD'abord, pour répondre à tes trois premières questions : comme son nom l'indique, la région Centrale est au milieu du pays, entre la région de la Kara au nord et celle des Plateaux au sud ; à l'est, c'est le Bénin, à l'ouest, le Ghana. Oui, elle est assez grande : 13 317 km². Son chef-lieu est justement Sokodé, la deuxième ville du Togo. Elle compte 5 préfectures : Tchaoudjo (Sokodé), Tchamba, Sotouboua, Blitta et Mô (Djarkpanga). Le pays est varié : des montagnes à l'ouest (chaîne de Fazao-Malfakassa) et le massif du Tchaoudjo, le plateau de Sokodé, des collines au nord et des plaines, celles du Mô et du Mono. La savane domine, mais il y a aussi des forêts claires, des forêts galeries et le parc national de Fazao-Malfakassa. Les sols sont surtout ferrugineux, avec des vertisols. Le climat est tropical soudanien : il pleut d'avril à octobre, et la saison sèche va de novembre à mars. Le Mô, l'Anié et le Mono, qui naît dans la région, l'arrosent. Enfin, 795 529 personnes y vivent (RGPH-5, 2022) : les Tem (Kotokoli), les Tchamba, les Anyanga et les Adélé en sont originaires, et l'on y trouve aussi des Kabyè, des Konkomba, des Nawdéba, des Lamba et des Ana.\n\nEnsuite, pour tes deux dernières questions : les habitants vivent surtout de l'agriculture. Ils cultivent beaucoup de tubercules (igname, manioc, taro), des céréales (maïs, sorgho, riz) et des légumineuses (arachide, haricot, voandzou) ; ils vendent le coton, le soja, l'anacarde, le karité, le café et le cacao, et produisent des tomates, des carottes et des oignons. Ils élèvent des moutons, des chèvres, des porcs, des bovins, souvent confiés aux Peuls, et des volailles. L'industrie est peu développée : égrenage du coton à Blitta, transformation de la noix de cajou à Tchamba, petites unités à Sokodé. Les artisans tissent, forgent, font de la poterie, de la sculpture et de la vannerie. Le commerce est dynamique : les marchés de Sokodé, de Tchamba, de Sotouboua et d'Aouda attirent beaucoup d'acheteurs, et c'est là que tu vendras tes pagnes. Enfin, des touristes viennent voir le parc de Fazao-Malfakassa, les forêts sacrées et les belles mosquées de Sokodé.\n\nCONCLUSION\nEn définitive, maman, la région Centrale est une grande région agricole et commerçante, et Sokodé est une ville très animée : tes pagnes y trouveront des clients, surtout au moment des récoltes et des fêtes comme l'Adossa. Je te souhaite beaucoup de succès.\n\nTon enfant qui t'aime.",
     "indices": [
      [
       "Pertinence",
       "Adéquation avec le support",
       "La mère qui ouvre une boutique à Sokodé ; les cinq questions (localisation, paysage, pluies, population, activités, marchés) exploitées"
      ],
      [
       "Pertinence",
       "Adéquation avec la consigne : consigne comprise (même si la réponse est fausse)",
       "Rédiger un texte pour la mère ; présenter la région Centrale ; présenter ses activités économiques"
      ],
      [
       "Pertinence",
       "Justesse de la réponse au regard de la consigne",
       "Localisation, limites, superficie, chef-lieu, préfectures, relief, sols, végétation, climat, cours d'eau, population ; agriculture, élevage, industrie, artisanat, commerce, tourisme"
      ],
      [
       "Correction",
       "Utilisation des outils et des concepts de la discipline",
       "Localisation, limites, superficie, chef-lieu, préfecture, montagne, plateau, plaine, savane, parc national, climat tropical soudanien, population (RGPH-5) ; cultures vivrières et de rente, élevage, industrie, commerce, tourisme"
      ],
      [
       "Correction",
       "Justesse des outils et des concepts utilisés",
       "À apprécier par le professeur selon la production de l'élève"
      ],
      [
       "Cohérence",
       "Les étapes de la démarche sont bien enchaînées",
       "Introduction, développement, conclusion ; phrases correctes ; connecteurs logiques"
      ],
      [
       "Cohérence",
       "Conformité des résultats au regard de la démarche",
       "Forme du texte (formule d'appel, signature) ; réponses aux questions dans l'ordre ; présentation de la région ; activités économiques ; conclusion"
      ],
      [
       "Perfectionnement",
       "La compétence linguistique",
       "Originalité de la production ; clarté ; soin ; absence de ratures"
      ],
      [
       "Perfectionnement",
       "Complétude",
       "Devoir achevé"
      ]
     ]
    },
    {
     "titre": "Situation 2 — traitée individuellement",
     "texte": "Le club environnement de ton collège prépare une exposition intitulée « Les beaux paysages du centre et du sud du Togo ». Les élèves de ta région, au nord du pays, connaissent mal ces paysages. C'est à toi que revient la rédaction du panneau d'accueil, placé à l'entrée.",
     "amorce": "En t'appuyant sur tes connaissances et sur le document ci-après :",
     "consignes": [
      "Rédige le texte d'entrée de l'exposition : décris un paysage naturel remarquable et des sites touristiques de chacune des régions Centrale, des Plateaux et Maritime."
     ],
     "documents": [
      {
       "titre": "Document : le plan de l'exposition",
       "texte": "| Salle | Thème | Photos prévues\n| Salle 1 | Région Centrale : montagnes et forêts | un parc national, une forêt sacrée\n| Salle 2 | Région des Plateaux : montagnes, cascades, histoire | un sommet, deux cascades, un barrage, un château\n| Salle 3 | Région Maritime : la mer, le lac et les lagunes | une plage, un lac, une mangrove"
      }
     ],
     "corrige": "INTRODUCTION\nChers visiteurs, beaucoup d'entre nous ne connaissent pas les paysages du centre et du sud du pays. Cette exposition vous fait découvrir, région par région, un paysage naturel remarquable et des sites touristiques.\n\nDÉVELOPPEMENT\nD'abord, la salle 1 vous conduit dans la région Centrale. À l'ouest s'élève la chaîne de Fazao-Malfakassa, couverte de forêts : c'est là que se trouve le parc national de Fazao-Malfakassa. Les forêts sacrées et la ville de Sokodé, avec ses belles mosquées, attirent aussi les visiteurs.\n\nEnsuite, la salle 2 présente la région des Plateaux, la plus vaste du pays. Dans ses montagnes de l'ouest, au climat frais, couvertes de forêt dense et humide, se dresse le mont Agou (986 m), le plus haut sommet du Togo. On y admire les cascades de Kpimé et d'Akrowa, le barrage de Nangbéto, le château Viale, le mur d'Agbogbo à Notsé, le cimetière allemand de Wahala et les ruines de la station radio de Kamina.\n\nEnfin, la salle 3 vous emmène dans la région Maritime, au bord de l'océan Atlantique. C'est une région basse, avec ses cordons littoraux, le lac Togo, les lagunes d'Aného et de Lomé et leurs mangroves, les palmiers à huile et les cocotiers. Les touristes y visitent les plages et le wharf, Togoville au bord du lac Togo, la Maison des esclaves d'Agbodrafo, le Grand marché, le marché des fétiches et la cathédrale de Lomé.\n\nCONCLUSION\nEn définitive, des montagnes boisées de la région Centrale à la mer de la région Maritime, en passant par les cascades des Plateaux, le Togo offre des paysages très variés. Protégeons-les et faisons-les connaître !",
     "indices": [
      [
       "Pertinence",
       "Adéquation avec le support",
       "L'exposition du club environnement ; le plan des trois salles (thèmes, photos prévues) exploité"
      ],
      [
       "Pertinence",
       "Adéquation avec la consigne : consigne comprise (même si la réponse est fausse)",
       "Rédiger le texte d'entrée ; décrire un paysage naturel et des sites touristiques de la Centrale, des Plateaux et de la Maritime"
      ],
      [
       "Pertinence",
       "Justesse de la réponse au regard de la consigne",
       "Fazao-Malfakassa, forêts sacrées, Sokodé ; mont Agou, cascades de Kpimé et d'Akrowa, Nangbéto, château Viale… ; côte, lac Togo, lagunes, mangroves, plages, Togoville, Agbodrafo…"
      ],
      [
       "Correction",
       "Utilisation des outils et des concepts de la discipline",
       "Paysage naturel, relief, montagne, forêt dense, parc national, cascade, cordon littoral, lagune, mangrove ; tourisme, site touristique"
      ],
      [
       "Correction",
       "Justesse des outils et des concepts utilisés",
       "À apprécier par le professeur selon la production de l'élève"
      ],
      [
       "Cohérence",
       "Les étapes de la démarche sont bien enchaînées",
       "Introduction, développement, conclusion ; phrases correctes ; connecteurs logiques"
      ],
      [
       "Cohérence",
       "Conformité des résultats au regard de la démarche",
       "Adresse aux visiteurs ; un paragraphe par salle et par région ; conclusion"
      ],
      [
       "Perfectionnement",
       "La compétence linguistique",
       "Originalité de la production ; clarté ; soin ; absence de ratures"
      ],
      [
       "Perfectionnement",
       "Complétude",
       "Devoir achevé"
      ]
     ]
    },
    {
     "titre": "Situation 3 — remédiation",
     "texte": "Ton oncle cultive le cacao dans la région des Plateaux. Au téléphone, il se plaint : « Les gens croient que nous sommes riches parce que notre région est verte et qu'il y pleut beaucoup. Ils ne savent pas tout ce que nous endurons ! » Ton cousin, qui vit avec vous dans le nord, ne comprend pas de quoi il parle.",
     "amorce": "En t'appuyant sur tes connaissances et sur le document ci-après :",
     "consignes": [
      "Explique à ton cousin les problèmes socio-économiques de la région des Plateaux."
     ],
     "documents": [
      {
       "titre": "Document : ce que raconte l'oncle",
       "texte": "« Pendant la saison des pluies, la piste qui mène à mon village devient impraticable : les camions ne viennent plus chercher le cacao. Une partie de la récolte s'abîme faute de bons magasins. Chaque année, on coupe encore des arbres de la forêt, et la terre s'appauvrit. Pour les soins, il faut aller à la ville, et l'école du village manque de maîtres. »"
      }
     ],
     "corrige": "La production explique, à l'aide du témoignage, les problèmes socio-économiques de la région des Plateaux : les pistes rurales impraticables en saison des pluies, qui empêchent d'écouler les récoltes ; les difficultés de transformation et de conservation des récoltes ; l'appauvrissement des terres et la déforestation ; le manque d'écoles et d'hôpitaux ; elle ajoute la pauvreté, le manque d'eau potable, l'insécurité, les conflits entre agriculteurs et éleveurs et les problèmes fonciers. Elle montre ainsi qu'une région verte et arrosée peut avoir de grandes difficultés.",
     "indices": [
      [
       "Pertinence",
       "Adéquation avec le support",
       "La plainte de l'oncle planteur de cacao ; le cousin qui ne comprend pas ; le témoignage (piste impraticable, récolte qui s'abîme, déforestation, soins, école) exploité"
      ],
      [
       "Pertinence",
       "Adéquation avec la consigne : consigne comprise (même si la réponse est fausse)",
       "Expliquer les problèmes socio-économiques de la région des Plateaux"
      ],
      [
       "Pertinence",
       "Justesse de la réponse au regard de la consigne",
       "Pistes impraticables, conservation des récoltes, appauvrissement des terres, déforestation, écoles et hôpitaux ; pauvreté, eau potable, insécurité, conflits, foncier"
      ],
      [
       "Correction",
       "Utilisation des outils et des concepts de la discipline",
       "Problème socio-économique, piste rurale, conservation, déforestation, appauvrissement des terres, foncier"
      ],
      [
       "Correction",
       "Justesse des outils et des concepts utilisés",
       "À apprécier par le professeur selon la production de l'élève"
      ],
      [
       "Cohérence",
       "Les étapes de la démarche sont bien enchaînées",
       "Introduction, développement, conclusion ; phrases correctes ; connecteurs logiques"
      ],
      [
       "Cohérence",
       "Conformité des résultats au regard de la démarche",
       "Problèmes tirés du document ; problèmes ajoutés ; conclusion qui répond au cousin"
      ],
      [
       "Perfectionnement",
       "La compétence linguistique",
       "Originalité de la production ; clarté ; soin ; absence de ratures"
      ],
      [
       "Perfectionnement",
       "Complétude",
       "Devoir achevé"
      ]
     ]
    },
    {
     "titre": "Situation 4 — exercice de maison",
     "texte": "Ta grande sœur prépare l'examen d'entrée dans une école de commerce. On lui a dit qu'une question pourrait porter sur les régions du centre et du sud du Togo, qu'elle connaît mal. Elle a commencé une fiche de révision, mais elle n'a pas eu le temps de la finir.",
     "amorce": "En t'appuyant sur tes connaissances et sur le document ci-après :",
     "consignes": [
      "Établis pour ta sœur un tableau qui compare les régions Centrale, des Plateaux et Maritime : chef-lieu, superficie, population, deux cultures de rente et une activité qui fait la particularité de chaque région."
     ],
     "documents": [
      {
       "titre": "Document : la fiche de révision commencée par ta sœur",
       "texte": "| | Région Centrale | Région des Plateaux | Région Maritime\n| Chef-lieu | Sokodé | ? | ?\n| Superficie | ? | ? (la plus vaste) | ? (la plus petite)\n| Population (2022) | ? | ? | ? (la plus peuplée)\n| Cultures de rente | ? | ? | ?\n| Particularité | ? | tourisme de montagne… | ?"
      }
     ],
     "corrige": "Le tableau complète la fiche : région Centrale : chef-lieu Sokodé ; 13 317 km² ; 795 529 habitants ; coton, soja, anacarde, karité, café, cacao ; particularité : grande place des tubercules, élevage de bovins par les Peuls, transformation de la noix de cajou à Tchamba, parc de Fazao-Malfakassa. Région des Plateaux : chef-lieu Atakpamé ; 16 975 km², la plus vaste ; 1 635 946 habitants ; café, cacao, coton ; particularité : café et cacao du Kloto, du Wawa et du Danyi, tourisme de montagne (mont Agou, cascades). Région Maritime : chef-lieu Tsévié ; 6 100 km², la plus petite ; 3 534 991 habitants, la plus peuplée ; palmier à huile, cocotier ; particularité : la plupart des industries du pays, le port autonome de Lomé, la pêche. Une phrase de conclusion peut relever que la région la plus petite est la plus peuplée.",
     "indices": [
      [
       "Pertinence",
       "Adéquation avec le support",
       "La sœur qui prépare un examen ; la fiche commencée (cases à compléter, indications « la plus vaste », « la plus petite », « la plus peuplée ») exploitée"
      ],
      [
       "Pertinence",
       "Adéquation avec la consigne : consigne comprise (même si la réponse est fausse)",
       "Établir un tableau ; comparer trois régions ; chef-lieu, superficie, population, cultures de rente, particularité"
      ],
      [
       "Pertinence",
       "Justesse de la réponse au regard de la consigne",
       "Sokodé, Atakpamé, Tsévié ; 13 317, 16 975, 6 100 km² ; 795 529, 1 635 946, 3 534 991 habitants ; cultures de rente et particularités justes"
      ],
      [
       "Correction",
       "Utilisation des outils et des concepts de la discipline",
       "Chef-lieu, superficie, population (RGPH-5), culture de rente, industrie, port, tourisme"
      ],
      [
       "Correction",
       "Justesse des outils et des concepts utilisés",
       "À apprécier par le professeur selon la production de l'élève"
      ],
      [
       "Cohérence",
       "Les étapes de la démarche sont bien enchaînées",
       "Introduction, développement, conclusion ; phrases correctes ; connecteurs logiques"
      ],
      [
       "Cohérence",
       "Conformité des résultats au regard de la démarche",
       "Tableau à double entrée bien construit ; phrase de conclusion"
      ],
      [
       "Perfectionnement",
       "La compétence linguistique",
       "Originalité de la production ; clarté ; soin ; absence de ratures"
      ],
      [
       "Perfectionnement",
       "Complétude",
       "Devoir achevé"
      ]
     ]
    }
   ],
   "questions": [
    {
     "q": "Quelle est la deuxième ville du Togo ? Dans quelle région se trouve-t-elle ?",
     "r": "Sokodé, chef-lieu de la région Centrale."
    },
    {
     "q": "Cite deux fêtes traditionnelles de la région Maritime.",
     "r": "Deux parmi : l'Ayizan (Tsévié), l'Epé-Ekpé (Glidji), le Yèkè-Yèkè (Aného), l'Adzinukuzan (Vogan)."
    }
   ],
   "deroulement": [
    {
     "seance": 1,
     "phase": "Remobilisation des prérequis",
     "duree": "3 min",
     "activiteProf": "Prise de contact, contrôle de présence ; pose rapidement une ou deux questions sur les leçons 5 à 10 du thème.",
     "activiteEleve": "Répondent à l'appel et aux questions.",
     "support": "Cahiers de présence et de textes ; tableau"
    },
    {
     "seance": 1,
     "phase": "Présentation de la situation d'intégration",
     "duree": "2 min",
     "activiteProf": "Lit posément la situation et présente le(s) document(s).",
     "activiteEleve": "Suivent attentivement.",
     "support": "Situation d'intégration et document(s) au tableau"
    },
    {
     "seance": 1,
     "phase": "Appropriation de la situation",
     "duree": "5 min",
     "activiteProf": "Relit la situation ; fait relever le problème posé (Quel est le problème ? Que vous demande-t-on ? Quel document ?) ; fait souligner le verbe de la consigne ; organise les groupes.",
     "activiteEleve": "Un élève lit, les autres suivent ; relèvent le problème, la consigne et les informations du document.",
     "support": "Situation d'intégration et document(s)"
    },
    {
     "seance": 1,
     "phase": "Résolution guidée",
     "duree": "20 min",
     "activiteProf": "Traite la situation avec les élèves : analyse au tableau, recherche des connaissances dans les leçons et dans le document, plan (introduction, un paragraphe par tâche, conclusion), rédaction collective.",
     "activiteEleve": "Participent à l'analyse ; proposent des idées et des phrases ; rédigent avec le professeur.",
     "support": "Tableau ; cahiers d'exercices"
    },
    {
     "seance": 1,
     "phase": "Mise en commun",
     "duree": "10 min",
     "activiteProf": "Fait lire quelques propositions de paragraphes ; invite la classe à réagir ; valide et améliore.",
     "activiteEleve": "Lisent, réagissent, complètent.",
     "support": "Productions des élèves"
    },
    {
     "seance": 1,
     "phase": "Institutionnalisation",
     "duree": "8 min",
     "activiteProf": "Écrit au tableau la production modèle (voir le corrigé type) ; présente la grille de notation de la situation (8 points).",
     "activiteEleve": "Recopient la production modèle et la grille.",
     "support": "Tableau ; cahier"
    },
    {
     "seance": 1,
     "phase": "Réinvestissement",
     "duree": "7 min",
     "activiteProf": "Récapitule la démarche suivie.\nÉvaluation (questions sur la consigne de la situation) :\nQ1 : Quelle est la deuxième ville du Togo ? Dans quelle région se trouve-t-elle ?\nQ2 : Cite deux fêtes traditionnelles de la région Maritime.\nExercice de maison : relire la production modèle ; préparer la situation suivante.",
     "activiteEleve": "Récapitulent ; répondent aux questions.\nRéponses attendues :\nQ1 : Sokodé, chef-lieu de la région Centrale.\nQ2 : Deux parmi : l'Ayizan (Tsévié), l'Epé-Ekpé (Glidji), le Yèkè-Yèkè (Aného), l'Adzinukuzan (Vogan).\nNotent l'exercice de maison.",
     "support": "Tableau ; cahier d'exercices"
    },
    {
     "seance": 2,
     "phase": "Remobilisation des prérequis",
     "duree": "3 min",
     "activiteProf": "Prise de contact, contrôle de présence ; pose rapidement une ou deux questions sur les leçons 5 à 10 du thème.",
     "activiteEleve": "Répondent à l'appel et aux questions.",
     "support": "Cahiers de présence et de textes ; tableau"
    },
    {
     "seance": 2,
     "phase": "Présentation de la situation d'intégration",
     "duree": "2 min",
     "activiteProf": "Distribue ou écrit au tableau la situation et son (ses) document(s) ; la lit posément.",
     "activiteEleve": "Suivent attentivement.",
     "support": "Situation d'intégration et document(s)"
    },
    {
     "seance": 2,
     "phase": "Appropriation de la situation",
     "duree": "5 min",
     "activiteProf": "S'assure que la consigne est bien comprise, sans donner d'indications sur le contenu de la réponse ; rappelle la grille de notation.",
     "activiteEleve": "Posent des questions de compréhension.",
     "support": "Situation d'intégration ; grille"
    },
    {
     "seance": 2,
     "phase": "Traitement individuel",
     "duree": "35 min",
     "activiteProf": "Fait traiter la situation par chaque élève, seul : analyse et plan au brouillon, puis rédaction ; surveille et rappelle le temps.",
     "activiteEleve": "Traitent seuls la situation et rédigent leur production.",
     "support": "Feuilles de copie ; brouillon"
    },
    {
     "seance": 2,
     "phase": "Ramassage des copies",
     "duree": "3 min",
     "activiteProf": "Ramasse les copies pour les corriger avec la grille.",
     "activiteEleve": "Remettent leur copie.",
     "support": "Copies"
    },
    {
     "seance": 2,
     "phase": "Réinvestissement",
     "duree": "7 min",
     "activiteProf": "Fait dire aux élèves les difficultés rencontrées ; annonce la séance de correction.\nExercice de maison : préparer au brouillon la situation 3.",
     "activiteEleve": "Expriment leurs difficultés ; notent l'exercice de maison.",
     "support": "Cahier d'exercices"
    },
    {
     "seance": 3,
     "phase": "Remobilisation des prérequis",
     "duree": "3 min",
     "activiteProf": "Contrôle de présence ; fait rappeler la situation traitée individuellement et sa consigne.",
     "activiteEleve": "Répondent.",
     "support": "Cahier de présence ; tableau"
    },
    {
     "seance": 3,
     "phase": "Retour des copies et bilan",
     "duree": "7 min",
     "activiteProf": "Rend les copies corrigées avec la grille ; présente les réussites et les erreurs les plus fréquentes, critère par critère.",
     "activiteEleve": "Lisent leurs notes et les remarques.",
     "support": "Copies corrigées ; grille"
    },
    {
     "seance": 3,
     "phase": "Correction collective",
     "duree": "20 min",
     "activiteProf": "Construit avec la classe la production attendue de la situation 2 (voir le corrigé type) : analyse, plan, puis un paragraphe par tâche.",
     "activiteEleve": "Participent ; corrigent leur production.",
     "support": "Tableau ; copies"
    },
    {
     "seance": 3,
     "phase": "Remédiation",
     "duree": "20 min",
     "activiteProf": "Fait traiter la situation 3 en petits groupes par les élèves en difficulté (avec l'aide du professeur) ; les autres améliorent leur copie avec la grille.",
     "activiteEleve": "Traitent la situation de remédiation ou réécrivent leur production.",
     "support": "Situation de remédiation et son document"
    },
    {
     "seance": 3,
     "phase": "Réinvestissement",
     "duree": "5 min",
     "activiteProf": "Récapitule les points à retenir.\nExercice de maison : réécrire sa production en tenant compte des corrections ; traiter la situation 4.",
     "activiteEleve": "Notent l'exercice de maison.",
     "support": "Cahier d'exercices"
    }
   ],
   "seancesTitres": [
    "Séance 1 — Situation traitée avec les élèves (situation 1)",
    "Séance 2 — Situation traitée par les élèves individuellement (situation 2)",
    "Séance 3 — Correction et remédiation par le professeur (situation 2)"
   ],
   "nbSeances": 3,
   "region": "Kara"
  }
 },
 "Savanes": {
  "int_g5_1": {
   "titre": "Intégration — Régions des Savanes et de la Kara",
   "niveauMatiere": "5e Géographie",
   "theme": "Connaître les régions économiques de mon pays (1re partie)",
   "leconsRange": "1, 2, 3 et 4",
   "competence": "Traiter des situations de vie liées à la connaissance des régions économiques du Togo",
   "documentation": [
    "Programme et guide d'exécution de géographie, classe de 5e, août 2024",
    "Fiches d'intégration de géographie 5e de l'IESG (Kpalimé)",
    "INSEED, RGPH-5 (2022)"
   ],
   "supportsDidactiques": "Situations d'intégration et leurs documents (notes d'un père muté à Kara, tableau des fêtes et des produits de la région des Savanes, tableau comparatif des Savanes et de la Kara) ; grille de notation",
   "preRequis": "Les capacités et contenus des leçons sur la région des Savanes et sur la région de la Kara",
   "methode": "Une situation d'évaluation se traite toujours en 6 étapes :\n\n1- JE LIS attentivement la situation, deux fois.\n\n2- J'ANALYSE la situation en répondant aux questions :\n- Qui ? (les personnages) - Où ? Quand ? (le contexte)\n- Quel est le problème posé ?\n- Quel document m'est donné ? Qu'est-ce qu'il m'apprend ?\n- Qu'est-ce qu'on me demande de faire ? Je souligne dans la consigne les verbes (présenter, citer, expliquer, décrire, montrer…) : chaque verbe annonce une tâche.\n\n3- JE CHERCHE dans le document et dans mes leçons les connaissances utiles pour chaque tâche (je les note au brouillon).\n\n4- JE FAIS MON PLAN au brouillon : introduction, développement (un paragraphe par tâche, dans l'ordre de la consigne), conclusion.\n\n5- JE RÉDIGE ma production :\n- Introduction : je reprends la situation en quelques mots et j'annonce ce que je vais faire.\n- Développement : je traite chaque tâche de la consigne, dans l'ordre, avec des phrases complètes, les mots justes de la leçon et les informations du document.\n- Conclusion : je commence par « En définitive… », je résume ma réponse et je donne un conseil ou un souhait.\n\n6- JE RELIS ma copie avec la grille : ai-je traité toutes les tâches et utilisé le document (pertinence) ? ai-je utilisé les bons mots de la leçon (correction) ? mes idées se suivent-elles (cohérence) ? mon écriture, mon orthographe et ma présentation sont-elles soignées (perfectionnement) ?",
   "situations": [
    {
     "titre": "Situation 1 — traitée avec les élèves",
     "texte": "Ton père, agent des eaux et forêts, vient d'être muté à Kara, et toute la famille va s'y installer à la rentrée prochaine. Tes petits frères pleurent : ils ont peur de quitter leurs amis pour une ville « où l'on ne connaît personne et où l'on ne mange pas comme chez nous ». Ton père a rapporté de son premier séjour quelques notes. Il te demande de présenter la nouvelle région à toute la famille, un soir, après le repas.",
     "amorce": "En t'appuyant sur tes connaissances et sur le document ci-après :",
     "consignes": [
      "Rédige la présentation que tu feras à ta famille : présente la région de la Kara et les activités qui font vivre ses habitants."
     ],
     "documents": [
      {
       "titre": "Document : les notes du père après son premier séjour à Kara",
       "texte": "« — Beaucoup de montagnes autour de la ville ; au loin, de grandes collines couvertes de savane, et des arbres serrés le long des rivières.\n— Il pleut plus longtemps que chez nous : les collègues disent d'avril à octobre.\n— Grand marché à Kara, et un autre très célèbre à Kétao.\n— Des champs d'ignames et de coton ; on élève beaucoup de porcs.\n— En ville : une brasserie et une aciérie.\n— En juillet, les jeunes Kabyè font les luttes Evala ; on m'a fait goûter le tchoukoutou. »"
      }
     ],
     "corrige": "Chère famille,\n\nINTRODUCTION\nNous allons bientôt nous installer à Kara, et mes petits frères ont peur de partir dans une région où l'on ne connaît personne. En m'aidant des notes de papa, je vais vous présenter la région de la Kara, puis les activités qui font vivre ses habitants.\n\nDÉVELOPPEMENT\nTout d'abord, nous n'allons pas loin : la région de la Kara est juste au sud de la nôtre. Elle occupe le nord du Togo et elle est limitée au nord par notre région, la région des Savanes, au sud par la région Centrale, à l'est par le Bénin et à l'ouest par le Ghana. Elle couvre 11 738 km², plus que notre région. Son chef-lieu est Kara, la ville où nous allons vivre, et elle a 7 préfectures : Kozah (Kara), Kéran (Kandé), Doufelgou (Niamtougou), Assoli (Bafilo), Binah (Pagouda), Bassar (Bassar) et Dankpen (Guérin-Kouka). Les montagnes que papa a vues appartiennent à la chaîne de l'Atakora : le massif kabyè, les monts Défalé, le plateau de Niamtougou et le mont Alédjo ; à l'ouest s'étendent la plaine de l'Oti et la vallée de la Kara. La végétation est la savane, avec des forêts galeries au bord des rivières : ce sont les arbres serrés de ses notes. Le climat est tropical soudanien comme chez nous, mais il pleut plus longtemps, d'avril à octobre ; de novembre à mars souffle l'harmattan. Les sols sont peu fertiles : surtout ferrugineux lessivés. Les cours d'eau sont l'Oti et ses affluents, la Kara, le Kéran et le Koumongou. Enfin, 985 512 personnes y vivent (RGPH-5, 2022) : les Kabyè, les Lamba, les Nawdéba (Losso), les Tamberma, les Konkomba et les Bassar en sont originaires, et des Tem vivent à Bafilo.\n\nEnsuite, les habitants de la Kara ont beaucoup d'activités. Les paysans cultivent des céréales (maïs, mil, sorgho, riz), des légumineuses, de l'arachide et du sésame, et des ignames, surtout dans le Bassar et le Dankpen ; le coton est la première culture de rente. On élève des porcs, comme l'a remarqué papa, mais aussi des bovins, des moutons, des chèvres et des volailles, et l'on pratique la pisciculture. L'industrie existe : la brasserie BB et l'aciérie Steel Cube à Kara, la cimenterie CIMTOGO à Awandjélo, l'égrenage du coton et le fer de Bandjéli. Le commerce est très développé dans les grands marchés de Kara et de Kétao. Les artisans sont forgerons, potiers (à Tcharè), sculpteurs ou tisserands. Enfin, les touristes visitent la faille d'Alédjo, les hauts fourneaux de Bandjéli, les tata tamberma du Koutammakou, patrimoine mondial de l'UNESCO, la réserve de Sarakawa et le parc de Djamdè ; ils arrivent par l'aéroport international de Niamtougou.\n\nCONCLUSION\nEn définitive, chère famille, la région de la Kara, notre voisine aux nombreuses montagnes, où l'agriculture, l'élevage, l'industrie, le commerce, l'artisanat et le tourisme font vivre près d'un million d'habitants. Nous y mangerons bien, nous y verrons les luttes Evala, et nous nous y ferons vite de nouveaux amis.",
     "indices": [
      [
       "Pertinence",
       "Adéquation avec le support",
       "Le père muté à Kara ; les petits frères qui ont peur ; les notes (montagnes, savane, arbres le long des rivières, pluies d'avril à octobre, marchés de Kara et Kétao, ignames, coton, porcs, brasserie, aciérie, Evala, tchoukoutou) exploitées"
      ],
      [
       "Pertinence",
       "Adéquation avec la consigne : consigne comprise (même si la réponse est fausse)",
       "Rédiger une présentation pour la famille ; présenter la région de la Kara ; présenter ses activités économiques"
      ],
      [
       "Pertinence",
       "Justesse de la réponse au regard de la consigne",
       "Localisation, limites, superficie, chef-lieu, préfectures, relief, sols, végétation, climat, cours d'eau, population ; agriculture, élevage, industrie, commerce, artisanat, tourisme"
      ],
      [
       "Correction",
       "Utilisation des outils et des concepts de la discipline",
       "Localisation, limites, superficie, chef-lieu, préfecture, chaîne de l'Atakora, massif, climat tropical soudanien, harmattan, savane, forêt galerie, population (RGPH-5) ; culture de rente, élevage, pisciculture, industrie, commerce, tourisme"
      ],
      [
       "Correction",
       "Justesse des outils et des concepts utilisés",
       "À apprécier par le professeur selon la production de l'élève"
      ],
      [
       "Cohérence",
       "Les étapes de la démarche sont bien enchaînées",
       "Introduction, développement, conclusion ; phrases correctes ; connecteurs logiques"
      ],
      [
       "Cohérence",
       "Conformité des résultats au regard de la démarche",
       "Forme de la présentation (adresse à la famille) ; présentation de la région ; activités économiques ; conclusion qui rassure les petits frères"
      ],
      [
       "Perfectionnement",
       "La compétence linguistique",
       "Originalité de la production ; clarté ; soin ; absence de ratures"
      ],
      [
       "Perfectionnement",
       "Complétude",
       "Devoir achevé"
      ]
     ]
    },
    {
     "titre": "Situation 2 — traitée individuellement",
     "texte": "Une journaliste d'un magazine pour la jeunesse prépare un numéro sur les régions du Togo. De passage dans ta ville, elle veut interroger un(e) élève de 5e. Elle te pose deux questions : « Qu'est-ce qui fait vivre les gens d'ici ? » et « Quelles fêtes faut-il venir voir dans ta région ? »",
     "amorce": "En t'appuyant sur tes connaissances et sur le document ci-après :",
     "consignes": [
      "Rédige tes réponses à la journaliste : relève deux activités économiques importantes de la région des Savanes, puis cite deux fêtes traditionnelles de la région."
     ],
     "documents": [
      {
       "titre": "Document : quelques richesses de la région des Savanes",
       "texte": "| Fête ou danse | Localité | Ce qu'on y voit\n| Tingban Paab | Dapaong | la fête des moissons la plus célébrée de la région\n| Kurubi | Mango | une grande fête traditionnelle\n| Danse des Kondé | — | une danse traditionnelle de la région\nPendant ces fêtes, on partage le fli (couscous moba), la pâte de sorgho et le tchakpalo (bière de mil) avec les visiteurs."
      }
     ],
     "corrige": "INTRODUCTION\nMadame, vous voulez savoir ce qui fait vivre les gens de notre région et quelles fêtes il faut venir voir. Je vais vous présenter deux activités économiques importantes de la région des Savanes, puis deux de ses fêtes traditionnelles.\n\nDÉVELOPPEMENT\nPremière question : ce qui fait vivre les gens d'ici, c'est d'abord l'agriculture. Malgré la longue saison sèche, les paysans cultivent le mil, le sorgho, le maïs et le riz, le haricot, l'arachide et le voandzou ; pour la vente, ils produisent le coton, le soja et le karité, et près des points d'eau, des tomates, des carottes, des oignons et des pastèques. C'est ensuite l'élevage : notre région est l'une des premières régions d'élevage du pays, avec des bœufs, des moutons, des chèvres, des chevaux et beaucoup de volailles, surtout des pintades. (On peut aussi citer le commerce des marchés de Dapaong, de Cinkassé, de Mango et de Gando, l'artisanat des batakari ou le tourisme des grottes de Nano.)\n\nDeuxième question : il faut venir voir le Tingban Paab à Dapaong, la fête des moissons la plus célébrée de la région, et le Kurubi à Mango (on peut aussi citer la danse des Kondé). Comme le montre le document, on y partage le fli, la pâte de sorgho et le tchakpalo avec les visiteurs.\n\nCONCLUSION\nEn définitive, madame, l'agriculture et l'élevage font vivre notre région, et ses fêtes traditionnelles accueillent tous les visiteurs. Venez nous voir au moment du Tingban Paab !",
     "indices": [
      [
       "Pertinence",
       "Adéquation avec le support",
       "La journaliste et ses deux questions ; le tableau (fêtes, localités, plats et boisson partagés avec les visiteurs) exploité"
      ],
      [
       "Pertinence",
       "Adéquation avec la consigne : consigne comprise (même si la réponse est fausse)",
       "Rédiger des réponses à la journaliste ; relever deux activités économiques de la région des Savanes ; citer deux fêtes traditionnelles"
      ],
      [
       "Pertinence",
       "Justesse de la réponse au regard de la consigne",
       "Deux activités justes (agriculture, élevage, commerce, artisanat, tourisme…) avec des exemples ; deux fêtes du document bien localisées"
      ],
      [
       "Correction",
       "Utilisation des outils et des concepts de la discipline",
       "Cultures vivrières, cultures de rente, cultures maraîchères, élevage, marché ; fête des moissons, fête traditionnelle"
      ],
      [
       "Correction",
       "Justesse des outils et des concepts utilisés",
       "À apprécier par le professeur selon la production de l'élève"
      ],
      [
       "Cohérence",
       "Les étapes de la démarche sont bien enchaînées",
       "Introduction, développement, conclusion ; phrases correctes ; connecteurs logiques"
      ],
      [
       "Cohérence",
       "Conformité des résultats au regard de la démarche",
       "Forme des réponses (adresse à la journaliste, une réponse par question) ; deux activités économiques ; deux fêtes traditionnelles"
      ],
      [
       "Perfectionnement",
       "La compétence linguistique",
       "Originalité de la production ; clarté ; soin ; absence de ratures"
      ],
      [
       "Perfectionnement",
       "Complétude",
       "Devoir achevé"
      ]
     ]
    },
    {
     "titre": "Situation 3 — remédiation",
     "texte": "Ton cousin, qui vit à Bassar, est venu passer quelques jours chez vous. En voyant les champs, il s'étonne : « Chez nous, il y a des usines, des montagnes et même du fer ; ici, tout est plat et il n'y a presque pas d'usines. Pourtant, vous êtes plus nombreux que nous ! »",
     "amorce": "En t'appuyant sur tes connaissances et sur le document ci-après :",
     "consignes": [
      "Explique à ton cousin ce qui différencie la région des Savanes de la région de la Kara."
     ],
     "documents": [
      {
       "titre": "Document : la région des Savanes et la région de la Kara",
       "texte": "| | Région des Savanes | Région de la Kara\n| Superficie et population | 8 470 km² ; 1 143 520 habitants | 11 738 km² ; 985 512 habitants\n| Relief | surtout plat : plaine de l'Oti, plateau de Dapaong, cuesta de Bombouaka | montagnes de l'Atakora (massif kabyè, monts Défalé, mont Alédjo), plateau de Niamtougou ; plaine de l'Oti à l'ouest\n| Saison des pluies | de mai-juin à septembre | d'avril à octobre\n| Industrie | peu développée : égrenage du coton, petites unités (karité, riz) | peu développée, mais : brasserie et aciérie à Kara, cimenterie à Awandjélo, égrenage du coton, fer de Bandjéli\n| Élevage | l'une des premières régions d'élevage (bovins, ovins, caprins, équins, pintades) | porcs, bovins, ovins, caprins, volailles ; pisciculture"
      }
     ],
     "corrige": "La production s'appuie sur le tableau. Elle montre d'abord que la région des Savanes est plus petite (8 470 km² contre 11 738 km²) mais plus peuplée (1 143 520 habitants contre 985 512) : le cousin a raison sur ce point. Elle explique ensuite que la région des Savanes est surtout plate (plaine de l'Oti, plateau de Dapaong), alors que la région de la Kara a les montagnes de l'Atakora, et que la saison des pluies y est plus courte (de mai-juin à septembre, contre avril à octobre). Elle précise que l'industrie est peu développée dans les deux régions, mais que la Kara a quelques usines (brasserie, aciérie, cimenterie) et du fer à Bandjéli, alors que les Savanes n'ont que l'égrenage du coton et de petites unités de transformation. Elle montre enfin que la région des Savanes a d'autres richesses : c'est l'une des premières régions d'élevage du pays.",
     "indices": [
      [
       "Pertinence",
       "Adéquation avec le support",
       "Les remarques du cousin de Bassar (usines, montagnes, fer, population) ; le tableau comparatif exploité"
      ],
      [
       "Pertinence",
       "Adéquation avec la consigne : consigne comprise (même si la réponse est fausse)",
       "Expliquer ce qui différencie la région des Savanes de la région de la Kara"
      ],
      [
       "Pertinence",
       "Justesse de la réponse au regard de la consigne",
       "Superficie et population ; relief plat / montagnes de l'Atakora ; saison des pluies plus courte ; industrie ; élevage"
      ],
      [
       "Correction",
       "Utilisation des outils et des concepts de la discipline",
       "Superficie, population, relief, plaine, plateau, montagne, saison des pluies, industrie, usine, élevage"
      ],
      [
       "Correction",
       "Justesse des outils et des concepts utilisés",
       "À apprécier par le professeur selon la production de l'élève"
      ],
      [
       "Cohérence",
       "Les étapes de la démarche sont bien enchaînées",
       "Introduction, développement, conclusion ; phrases correctes ; connecteurs logiques"
      ],
      [
       "Cohérence",
       "Conformité des résultats au regard de la démarche",
       "Population ; milieu naturel ; activités ; conclusion qui répond au cousin"
      ],
      [
       "Perfectionnement",
       "La compétence linguistique",
       "Originalité de la production ; clarté ; soin ; absence de ratures"
      ],
      [
       "Perfectionnement",
       "Complétude",
       "Devoir achevé"
      ]
     ]
    }
   ],
   "questions": [
    {
     "q": "Quelles villes sont les chefs-lieux de la région des Savanes et de la région de la Kara ?",
     "r": "Dapaong ; Kara."
    },
    {
     "q": "Cite deux cultures de rente de la région des Savanes.",
     "r": "Deux parmi : le coton, le soja, le karité."
    }
   ],
   "deroulement": [
    {
     "seance": 1,
     "phase": "Remobilisation des prérequis",
     "duree": "3 min",
     "activiteProf": "Prise de contact, contrôle de présence ; pose rapidement une ou deux questions sur les leçons 1, 2, 3 et 4 du thème.",
     "activiteEleve": "Répondent à l'appel et aux questions.",
     "support": "Cahiers de présence et de textes ; tableau"
    },
    {
     "seance": 1,
     "phase": "Présentation de la situation d'intégration",
     "duree": "2 min",
     "activiteProf": "Lit posément la situation et présente le(s) document(s).",
     "activiteEleve": "Suivent attentivement.",
     "support": "Situation d'intégration et document(s) au tableau"
    },
    {
     "seance": 1,
     "phase": "Appropriation de la situation",
     "duree": "5 min",
     "activiteProf": "Relit la situation ; fait relever le problème posé (Quel est le problème ? Que vous demande-t-on ? Quel document ?) ; fait souligner le verbe de la consigne ; organise les groupes.",
     "activiteEleve": "Un élève lit, les autres suivent ; relèvent le problème, la consigne et les informations du document.",
     "support": "Situation d'intégration et document(s)"
    },
    {
     "seance": 1,
     "phase": "Résolution guidée",
     "duree": "20 min",
     "activiteProf": "Traite la situation avec les élèves : analyse au tableau, recherche des connaissances dans les leçons et dans le document, plan (introduction, un paragraphe par tâche, conclusion), rédaction collective.",
     "activiteEleve": "Participent à l'analyse ; proposent des idées et des phrases ; rédigent avec le professeur.",
     "support": "Tableau ; cahiers d'exercices"
    },
    {
     "seance": 1,
     "phase": "Mise en commun",
     "duree": "10 min",
     "activiteProf": "Fait lire quelques propositions de paragraphes ; invite la classe à réagir ; valide et améliore.",
     "activiteEleve": "Lisent, réagissent, complètent.",
     "support": "Productions des élèves"
    },
    {
     "seance": 1,
     "phase": "Institutionnalisation",
     "duree": "8 min",
     "activiteProf": "Écrit au tableau la production modèle (voir le corrigé type) ; présente la grille de notation de la situation (8 points).",
     "activiteEleve": "Recopient la production modèle et la grille.",
     "support": "Tableau ; cahier"
    },
    {
     "seance": 1,
     "phase": "Réinvestissement",
     "duree": "7 min",
     "activiteProf": "Récapitule la démarche suivie.\nÉvaluation (questions sur la consigne de la situation) :\nQ1 : Quelles villes sont les chefs-lieux de la région des Savanes et de la région de la Kara ?\nQ2 : Cite deux cultures de rente de la région des Savanes.\nExercice de maison : relire la production modèle ; préparer la situation suivante.",
     "activiteEleve": "Récapitulent ; répondent aux questions.\nRéponses attendues :\nQ1 : Dapaong ; Kara.\nQ2 : Deux parmi : le coton, le soja, le karité.\nNotent l'exercice de maison.",
     "support": "Tableau ; cahier d'exercices"
    },
    {
     "seance": 2,
     "phase": "Remobilisation des prérequis",
     "duree": "3 min",
     "activiteProf": "Prise de contact, contrôle de présence ; pose rapidement une ou deux questions sur les leçons 1, 2, 3 et 4 du thème.",
     "activiteEleve": "Répondent à l'appel et aux questions.",
     "support": "Cahiers de présence et de textes ; tableau"
    },
    {
     "seance": 2,
     "phase": "Présentation de la situation d'intégration",
     "duree": "2 min",
     "activiteProf": "Distribue ou écrit au tableau la situation et son (ses) document(s) ; la lit posément.",
     "activiteEleve": "Suivent attentivement.",
     "support": "Situation d'intégration et document(s)"
    },
    {
     "seance": 2,
     "phase": "Appropriation de la situation",
     "duree": "5 min",
     "activiteProf": "S'assure que la consigne est bien comprise, sans donner d'indications sur le contenu de la réponse ; rappelle la grille de notation.",
     "activiteEleve": "Posent des questions de compréhension.",
     "support": "Situation d'intégration ; grille"
    },
    {
     "seance": 2,
     "phase": "Traitement individuel",
     "duree": "35 min",
     "activiteProf": "Fait traiter la situation par chaque élève, seul : analyse et plan au brouillon, puis rédaction ; surveille et rappelle le temps.",
     "activiteEleve": "Traitent seuls la situation et rédigent leur production.",
     "support": "Feuilles de copie ; brouillon"
    },
    {
     "seance": 2,
     "phase": "Ramassage des copies",
     "duree": "3 min",
     "activiteProf": "Ramasse les copies pour les corriger avec la grille.",
     "activiteEleve": "Remettent leur copie.",
     "support": "Copies"
    },
    {
     "seance": 2,
     "phase": "Réinvestissement",
     "duree": "7 min",
     "activiteProf": "Fait dire aux élèves les difficultés rencontrées ; annonce la séance de correction.\nExercice de maison : préparer au brouillon la situation 3.",
     "activiteEleve": "Expriment leurs difficultés ; notent l'exercice de maison.",
     "support": "Cahier d'exercices"
    },
    {
     "seance": 3,
     "phase": "Remobilisation des prérequis",
     "duree": "3 min",
     "activiteProf": "Contrôle de présence ; fait rappeler la situation traitée individuellement et sa consigne.",
     "activiteEleve": "Répondent.",
     "support": "Cahier de présence ; tableau"
    },
    {
     "seance": 3,
     "phase": "Retour des copies et bilan",
     "duree": "7 min",
     "activiteProf": "Rend les copies corrigées avec la grille ; présente les réussites et les erreurs les plus fréquentes, critère par critère.",
     "activiteEleve": "Lisent leurs notes et les remarques.",
     "support": "Copies corrigées ; grille"
    },
    {
     "seance": 3,
     "phase": "Correction collective",
     "duree": "20 min",
     "activiteProf": "Construit avec la classe la production attendue de la situation 2 (voir le corrigé type) : analyse, plan, puis un paragraphe par tâche.",
     "activiteEleve": "Participent ; corrigent leur production.",
     "support": "Tableau ; copies"
    },
    {
     "seance": 3,
     "phase": "Remédiation",
     "duree": "20 min",
     "activiteProf": "Fait traiter la situation 3 en petits groupes par les élèves en difficulté (avec l'aide du professeur) ; les autres améliorent leur copie avec la grille.",
     "activiteEleve": "Traitent la situation de remédiation ou réécrivent leur production.",
     "support": "Situation de remédiation et son document"
    },
    {
     "seance": 3,
     "phase": "Réinvestissement",
     "duree": "5 min",
     "activiteProf": "Récapitule les points à retenir.\nExercice de maison : réécrire sa production en tenant compte des corrections.",
     "activiteEleve": "Notent l'exercice de maison.",
     "support": "Cahier d'exercices"
    }
   ],
   "seancesTitres": [
    "Séance 1 — Situation traitée avec les élèves (situation 1)",
    "Séance 2 — Situation traitée par les élèves individuellement (situation 2)",
    "Séance 3 — Correction et remédiation par le professeur (situation 2)"
   ],
   "nbSeances": 3,
   "region": "Savanes"
  },
  "int_g5_2": {
   "titre": "Intégration — Régions Centrale, des Plateaux et Maritime",
   "niveauMatiere": "5e Géographie",
   "theme": "Connaître les régions économiques de mon pays (2e partie)",
   "leconsRange": "5 à 10",
   "competence": "Traiter des situations de vie liées à la connaissance des régions économiques du Togo",
   "documentation": [
    "Programme et guide d'exécution de géographie, classe de 5e, août 2024",
    "Fiches d'intégration de géographie 5e de l'IESG (Kpalimé)",
    "INSEED, RGPH-5 (2022)"
   ],
   "supportsDidactiques": "Situations d'intégration et leurs documents (questions d'une commerçante qui s'installe à Sokodé, plan d'une exposition sur les paysages, plainte d'un planteur de cacao, fiche de révision à compléter) ; grille de notation",
   "preRequis": "Les capacités et contenus des leçons sur la région Centrale, la région des Plateaux et la région Maritime",
   "methode": "Une situation d'évaluation se traite toujours en 6 étapes :\n\n1- JE LIS attentivement la situation, deux fois.\n\n2- J'ANALYSE la situation en répondant aux questions :\n- Qui ? (les personnages) - Où ? Quand ? (le contexte)\n- Quel est le problème posé ?\n- Quel document m'est donné ? Qu'est-ce qu'il m'apprend ?\n- Qu'est-ce qu'on me demande de faire ? Je souligne dans la consigne les verbes (présenter, citer, expliquer, décrire, montrer…) : chaque verbe annonce une tâche.\n\n3- JE CHERCHE dans le document et dans mes leçons les connaissances utiles pour chaque tâche (je les note au brouillon).\n\n4- JE FAIS MON PLAN au brouillon : introduction, développement (un paragraphe par tâche, dans l'ordre de la consigne), conclusion.\n\n5- JE RÉDIGE ma production :\n- Introduction : je reprends la situation en quelques mots et j'annonce ce que je vais faire.\n- Développement : je traite chaque tâche de la consigne, dans l'ordre, avec des phrases complètes, les mots justes de la leçon et les informations du document.\n- Conclusion : je commence par « En définitive… », je résume ma réponse et je donne un conseil ou un souhait.\n\n6- JE RELIS ma copie avec la grille : ai-je traité toutes les tâches et utilisé le document (pertinence) ? ai-je utilisé les bons mots de la leçon (correction) ? mes idées se suivent-elles (cohérence) ? mon écriture, mon orthographe et ma présentation sont-elles soignées (perfectionnement) ?",
   "situations": [
    {
     "titre": "Situation 1 — traitée avec les élèves",
     "texte": "Ta mère vend des pagnes au marché de ta ville, au nord du pays. Elle a décidé d'ouvrir une deuxième boutique à Sokodé, dans la région Centrale, où elle passera une partie de la semaine. Avant de se lancer, elle a écrit sur un papier les questions qu'elle se pose. Elle te demande d'y répondre, puisque tu étudies les régions du Togo en géographie.",
     "amorce": "En t'appuyant sur tes connaissances et sur le document ci-après :",
     "consignes": [
      "Rédige pour ta mère un texte qui répond à ses questions en lui présentant la région Centrale et les activités économiques de ses habitants."
     ],
     "documents": [
      {
       "titre": "Document : les questions de ta mère",
       "texte": "« 1. Où se trouve exactement cette région, et est-elle grande ?\n2. Comment est le pays : montagnes, forêts, rivières ? Quand pleut-il ?\n3. Combien de gens y vivent, et qui sont-ils ?\n4. De quoi vivent les habitants ? Ont-ils de l'argent pour acheter mes pagnes ?\n5. Y a-t-il de grands marchés ? »"
      }
     ],
     "corrige": "Chère maman,\n\nINTRODUCTION\nTu veux ouvrir une boutique à Sokodé et tu te poses beaucoup de questions sur la région Centrale. Je vais te présenter cette région, puis les activités qui font vivre ses habitants.\n\nDÉVELOPPEMENT\nD'abord, pour répondre à tes trois premières questions : comme son nom l'indique, la région Centrale est au milieu du pays, entre la région de la Kara au nord et celle des Plateaux au sud ; à l'est, c'est le Bénin, à l'ouest, le Ghana. Oui, elle est assez grande : 13 317 km². Son chef-lieu est justement Sokodé, la deuxième ville du Togo. Elle compte 5 préfectures : Tchaoudjo (Sokodé), Tchamba, Sotouboua, Blitta et Mô (Djarkpanga). Le pays est varié : des montagnes à l'ouest (chaîne de Fazao-Malfakassa) et le massif du Tchaoudjo, le plateau de Sokodé, des collines au nord et des plaines, celles du Mô et du Mono. La savane domine, mais il y a aussi des forêts claires, des forêts galeries et le parc national de Fazao-Malfakassa. Les sols sont surtout ferrugineux, avec des vertisols. Le climat est tropical soudanien : il pleut d'avril à octobre, et la saison sèche va de novembre à mars. Le Mô, l'Anié et le Mono, qui naît dans la région, l'arrosent. Enfin, 795 529 personnes y vivent (RGPH-5, 2022) : les Tem (Kotokoli), les Tchamba, les Anyanga et les Adélé en sont originaires, et l'on y trouve aussi des Kabyè, des Konkomba, des Nawdéba, des Lamba et des Ana.\n\nEnsuite, pour tes deux dernières questions : les habitants vivent surtout de l'agriculture. Ils cultivent beaucoup de tubercules (igname, manioc, taro), des céréales (maïs, sorgho, riz) et des légumineuses (arachide, haricot, voandzou) ; ils vendent le coton, le soja, l'anacarde, le karité, le café et le cacao, et produisent des tomates, des carottes et des oignons. Ils élèvent des moutons, des chèvres, des porcs, des bovins, souvent confiés aux Peuls, et des volailles. L'industrie est peu développée : égrenage du coton à Blitta, transformation de la noix de cajou à Tchamba, petites unités à Sokodé. Les artisans tissent, forgent, font de la poterie, de la sculpture et de la vannerie. Le commerce est dynamique : les marchés de Sokodé, de Tchamba, de Sotouboua et d'Aouda attirent beaucoup d'acheteurs, et c'est là que tu vendras tes pagnes. Enfin, des touristes viennent voir le parc de Fazao-Malfakassa, les forêts sacrées et les belles mosquées de Sokodé.\n\nCONCLUSION\nEn définitive, maman, la région Centrale est une grande région agricole et commerçante, et Sokodé est une ville très animée : tes pagnes y trouveront des clients, surtout au moment des récoltes et des fêtes comme l'Adossa. Je te souhaite beaucoup de succès.\n\nTon enfant qui t'aime.",
     "indices": [
      [
       "Pertinence",
       "Adéquation avec le support",
       "La mère qui ouvre une boutique à Sokodé ; les cinq questions (localisation, paysage, pluies, population, activités, marchés) exploitées"
      ],
      [
       "Pertinence",
       "Adéquation avec la consigne : consigne comprise (même si la réponse est fausse)",
       "Rédiger un texte pour la mère ; présenter la région Centrale ; présenter ses activités économiques"
      ],
      [
       "Pertinence",
       "Justesse de la réponse au regard de la consigne",
       "Localisation, limites, superficie, chef-lieu, préfectures, relief, sols, végétation, climat, cours d'eau, population ; agriculture, élevage, industrie, artisanat, commerce, tourisme"
      ],
      [
       "Correction",
       "Utilisation des outils et des concepts de la discipline",
       "Localisation, limites, superficie, chef-lieu, préfecture, montagne, plateau, plaine, savane, parc national, climat tropical soudanien, population (RGPH-5) ; cultures vivrières et de rente, élevage, industrie, commerce, tourisme"
      ],
      [
       "Correction",
       "Justesse des outils et des concepts utilisés",
       "À apprécier par le professeur selon la production de l'élève"
      ],
      [
       "Cohérence",
       "Les étapes de la démarche sont bien enchaînées",
       "Introduction, développement, conclusion ; phrases correctes ; connecteurs logiques"
      ],
      [
       "Cohérence",
       "Conformité des résultats au regard de la démarche",
       "Forme du texte (formule d'appel, signature) ; réponses aux questions dans l'ordre ; présentation de la région ; activités économiques ; conclusion"
      ],
      [
       "Perfectionnement",
       "La compétence linguistique",
       "Originalité de la production ; clarté ; soin ; absence de ratures"
      ],
      [
       "Perfectionnement",
       "Complétude",
       "Devoir achevé"
      ]
     ]
    },
    {
     "titre": "Situation 2 — traitée individuellement",
     "texte": "Le club environnement de ton collège prépare une exposition intitulée « Les beaux paysages du centre et du sud du Togo ». Les élèves de ta région, au nord du pays, connaissent mal ces paysages. C'est à toi que revient la rédaction du panneau d'accueil, placé à l'entrée.",
     "amorce": "En t'appuyant sur tes connaissances et sur le document ci-après :",
     "consignes": [
      "Rédige le texte d'entrée de l'exposition : décris un paysage naturel remarquable et des sites touristiques de chacune des régions Centrale, des Plateaux et Maritime."
     ],
     "documents": [
      {
       "titre": "Document : le plan de l'exposition",
       "texte": "| Salle | Thème | Photos prévues\n| Salle 1 | Région Centrale : montagnes et forêts | un parc national, une forêt sacrée\n| Salle 2 | Région des Plateaux : montagnes, cascades, histoire | un sommet, deux cascades, un barrage, un château\n| Salle 3 | Région Maritime : la mer, le lac et les lagunes | une plage, un lac, une mangrove"
      }
     ],
     "corrige": "INTRODUCTION\nChers visiteurs, beaucoup d'entre nous ne connaissent pas les paysages du centre et du sud du pays. Cette exposition vous fait découvrir, région par région, un paysage naturel remarquable et des sites touristiques.\n\nDÉVELOPPEMENT\nD'abord, la salle 1 vous conduit dans la région Centrale. À l'ouest s'élève la chaîne de Fazao-Malfakassa, couverte de forêts : c'est là que se trouve le parc national de Fazao-Malfakassa. Les forêts sacrées et la ville de Sokodé, avec ses belles mosquées, attirent aussi les visiteurs.\n\nEnsuite, la salle 2 présente la région des Plateaux, la plus vaste du pays. Dans ses montagnes de l'ouest, au climat frais, couvertes de forêt dense et humide, se dresse le mont Agou (986 m), le plus haut sommet du Togo. On y admire les cascades de Kpimé et d'Akrowa, le barrage de Nangbéto, le château Viale, le mur d'Agbogbo à Notsé, le cimetière allemand de Wahala et les ruines de la station radio de Kamina.\n\nEnfin, la salle 3 vous emmène dans la région Maritime, au bord de l'océan Atlantique. C'est une région basse, avec ses cordons littoraux, le lac Togo, les lagunes d'Aného et de Lomé et leurs mangroves, les palmiers à huile et les cocotiers. Les touristes y visitent les plages et le wharf, Togoville au bord du lac Togo, la Maison des esclaves d'Agbodrafo, le Grand marché, le marché des fétiches et la cathédrale de Lomé.\n\nCONCLUSION\nEn définitive, des montagnes boisées de la région Centrale à la mer de la région Maritime, en passant par les cascades des Plateaux, le Togo offre des paysages très variés. Protégeons-les et faisons-les connaître !",
     "indices": [
      [
       "Pertinence",
       "Adéquation avec le support",
       "L'exposition du club environnement ; le plan des trois salles (thèmes, photos prévues) exploité"
      ],
      [
       "Pertinence",
       "Adéquation avec la consigne : consigne comprise (même si la réponse est fausse)",
       "Rédiger le texte d'entrée ; décrire un paysage naturel et des sites touristiques de la Centrale, des Plateaux et de la Maritime"
      ],
      [
       "Pertinence",
       "Justesse de la réponse au regard de la consigne",
       "Fazao-Malfakassa, forêts sacrées, Sokodé ; mont Agou, cascades de Kpimé et d'Akrowa, Nangbéto, château Viale… ; côte, lac Togo, lagunes, mangroves, plages, Togoville, Agbodrafo…"
      ],
      [
       "Correction",
       "Utilisation des outils et des concepts de la discipline",
       "Paysage naturel, relief, montagne, forêt dense, parc national, cascade, cordon littoral, lagune, mangrove ; tourisme, site touristique"
      ],
      [
       "Correction",
       "Justesse des outils et des concepts utilisés",
       "À apprécier par le professeur selon la production de l'élève"
      ],
      [
       "Cohérence",
       "Les étapes de la démarche sont bien enchaînées",
       "Introduction, développement, conclusion ; phrases correctes ; connecteurs logiques"
      ],
      [
       "Cohérence",
       "Conformité des résultats au regard de la démarche",
       "Adresse aux visiteurs ; un paragraphe par salle et par région ; conclusion"
      ],
      [
       "Perfectionnement",
       "La compétence linguistique",
       "Originalité de la production ; clarté ; soin ; absence de ratures"
      ],
      [
       "Perfectionnement",
       "Complétude",
       "Devoir achevé"
      ]
     ]
    },
    {
     "titre": "Situation 3 — remédiation",
     "texte": "Ton oncle cultive le cacao dans la région des Plateaux. Au téléphone, il se plaint : « Les gens croient que nous sommes riches parce que notre région est verte et qu'il y pleut beaucoup. Ils ne savent pas tout ce que nous endurons ! » Ton cousin, qui vit avec vous dans le nord, ne comprend pas de quoi il parle.",
     "amorce": "En t'appuyant sur tes connaissances et sur le document ci-après :",
     "consignes": [
      "Explique à ton cousin les problèmes socio-économiques de la région des Plateaux."
     ],
     "documents": [
      {
       "titre": "Document : ce que raconte l'oncle",
       "texte": "« Pendant la saison des pluies, la piste qui mène à mon village devient impraticable : les camions ne viennent plus chercher le cacao. Une partie de la récolte s'abîme faute de bons magasins. Chaque année, on coupe encore des arbres de la forêt, et la terre s'appauvrit. Pour les soins, il faut aller à la ville, et l'école du village manque de maîtres. »"
      }
     ],
     "corrige": "La production explique, à l'aide du témoignage, les problèmes socio-économiques de la région des Plateaux : les pistes rurales impraticables en saison des pluies, qui empêchent d'écouler les récoltes ; les difficultés de transformation et de conservation des récoltes ; l'appauvrissement des terres et la déforestation ; le manque d'écoles et d'hôpitaux ; elle ajoute la pauvreté, le manque d'eau potable, l'insécurité, les conflits entre agriculteurs et éleveurs et les problèmes fonciers. Elle montre ainsi qu'une région verte et arrosée peut avoir de grandes difficultés.",
     "indices": [
      [
       "Pertinence",
       "Adéquation avec le support",
       "La plainte de l'oncle planteur de cacao ; le cousin qui ne comprend pas ; le témoignage (piste impraticable, récolte qui s'abîme, déforestation, soins, école) exploité"
      ],
      [
       "Pertinence",
       "Adéquation avec la consigne : consigne comprise (même si la réponse est fausse)",
       "Expliquer les problèmes socio-économiques de la région des Plateaux"
      ],
      [
       "Pertinence",
       "Justesse de la réponse au regard de la consigne",
       "Pistes impraticables, conservation des récoltes, appauvrissement des terres, déforestation, écoles et hôpitaux ; pauvreté, eau potable, insécurité, conflits, foncier"
      ],
      [
       "Correction",
       "Utilisation des outils et des concepts de la discipline",
       "Problème socio-économique, piste rurale, conservation, déforestation, appauvrissement des terres, foncier"
      ],
      [
       "Correction",
       "Justesse des outils et des concepts utilisés",
       "À apprécier par le professeur selon la production de l'élève"
      ],
      [
       "Cohérence",
       "Les étapes de la démarche sont bien enchaînées",
       "Introduction, développement, conclusion ; phrases correctes ; connecteurs logiques"
      ],
      [
       "Cohérence",
       "Conformité des résultats au regard de la démarche",
       "Problèmes tirés du document ; problèmes ajoutés ; conclusion qui répond au cousin"
      ],
      [
       "Perfectionnement",
       "La compétence linguistique",
       "Originalité de la production ; clarté ; soin ; absence de ratures"
      ],
      [
       "Perfectionnement",
       "Complétude",
       "Devoir achevé"
      ]
     ]
    },
    {
     "titre": "Situation 4 — exercice de maison",
     "texte": "Ta grande sœur prépare l'examen d'entrée dans une école de commerce. On lui a dit qu'une question pourrait porter sur les régions du centre et du sud du Togo, qu'elle connaît mal. Elle a commencé une fiche de révision, mais elle n'a pas eu le temps de la finir.",
     "amorce": "En t'appuyant sur tes connaissances et sur le document ci-après :",
     "consignes": [
      "Établis pour ta sœur un tableau qui compare les régions Centrale, des Plateaux et Maritime : chef-lieu, superficie, population, deux cultures de rente et une activité qui fait la particularité de chaque région."
     ],
     "documents": [
      {
       "titre": "Document : la fiche de révision commencée par ta sœur",
       "texte": "| | Région Centrale | Région des Plateaux | Région Maritime\n| Chef-lieu | Sokodé | ? | ?\n| Superficie | ? | ? (la plus vaste) | ? (la plus petite)\n| Population (2022) | ? | ? | ? (la plus peuplée)\n| Cultures de rente | ? | ? | ?\n| Particularité | ? | tourisme de montagne… | ?"
      }
     ],
     "corrige": "Le tableau complète la fiche : région Centrale : chef-lieu Sokodé ; 13 317 km² ; 795 529 habitants ; coton, soja, anacarde, karité, café, cacao ; particularité : grande place des tubercules, élevage de bovins par les Peuls, transformation de la noix de cajou à Tchamba, parc de Fazao-Malfakassa. Région des Plateaux : chef-lieu Atakpamé ; 16 975 km², la plus vaste ; 1 635 946 habitants ; café, cacao, coton ; particularité : café et cacao du Kloto, du Wawa et du Danyi, tourisme de montagne (mont Agou, cascades). Région Maritime : chef-lieu Tsévié ; 6 100 km², la plus petite ; 3 534 991 habitants, la plus peuplée ; palmier à huile, cocotier ; particularité : la plupart des industries du pays, le port autonome de Lomé, la pêche. Une phrase de conclusion peut relever que la région la plus petite est la plus peuplée.",
     "indices": [
      [
       "Pertinence",
       "Adéquation avec le support",
       "La sœur qui prépare un examen ; la fiche commencée (cases à compléter, indications « la plus vaste », « la plus petite », « la plus peuplée ») exploitée"
      ],
      [
       "Pertinence",
       "Adéquation avec la consigne : consigne comprise (même si la réponse est fausse)",
       "Établir un tableau ; comparer trois régions ; chef-lieu, superficie, population, cultures de rente, particularité"
      ],
      [
       "Pertinence",
       "Justesse de la réponse au regard de la consigne",
       "Sokodé, Atakpamé, Tsévié ; 13 317, 16 975, 6 100 km² ; 795 529, 1 635 946, 3 534 991 habitants ; cultures de rente et particularités justes"
      ],
      [
       "Correction",
       "Utilisation des outils et des concepts de la discipline",
       "Chef-lieu, superficie, population (RGPH-5), culture de rente, industrie, port, tourisme"
      ],
      [
       "Correction",
       "Justesse des outils et des concepts utilisés",
       "À apprécier par le professeur selon la production de l'élève"
      ],
      [
       "Cohérence",
       "Les étapes de la démarche sont bien enchaînées",
       "Introduction, développement, conclusion ; phrases correctes ; connecteurs logiques"
      ],
      [
       "Cohérence",
       "Conformité des résultats au regard de la démarche",
       "Tableau à double entrée bien construit ; phrase de conclusion"
      ],
      [
       "Perfectionnement",
       "La compétence linguistique",
       "Originalité de la production ; clarté ; soin ; absence de ratures"
      ],
      [
       "Perfectionnement",
       "Complétude",
       "Devoir achevé"
      ]
     ]
    }
   ],
   "questions": [
    {
     "q": "Quelle est la deuxième ville du Togo ? Dans quelle région se trouve-t-elle ?",
     "r": "Sokodé, chef-lieu de la région Centrale."
    },
    {
     "q": "Cite deux fêtes traditionnelles de la région Maritime.",
     "r": "Deux parmi : l'Ayizan (Tsévié), l'Epé-Ekpé (Glidji), le Yèkè-Yèkè (Aného), l'Adzinukuzan (Vogan)."
    }
   ],
   "deroulement": [
    {
     "seance": 1,
     "phase": "Remobilisation des prérequis",
     "duree": "3 min",
     "activiteProf": "Prise de contact, contrôle de présence ; pose rapidement une ou deux questions sur les leçons 5 à 10 du thème.",
     "activiteEleve": "Répondent à l'appel et aux questions.",
     "support": "Cahiers de présence et de textes ; tableau"
    },
    {
     "seance": 1,
     "phase": "Présentation de la situation d'intégration",
     "duree": "2 min",
     "activiteProf": "Lit posément la situation et présente le(s) document(s).",
     "activiteEleve": "Suivent attentivement.",
     "support": "Situation d'intégration et document(s) au tableau"
    },
    {
     "seance": 1,
     "phase": "Appropriation de la situation",
     "duree": "5 min",
     "activiteProf": "Relit la situation ; fait relever le problème posé (Quel est le problème ? Que vous demande-t-on ? Quel document ?) ; fait souligner le verbe de la consigne ; organise les groupes.",
     "activiteEleve": "Un élève lit, les autres suivent ; relèvent le problème, la consigne et les informations du document.",
     "support": "Situation d'intégration et document(s)"
    },
    {
     "seance": 1,
     "phase": "Résolution guidée",
     "duree": "20 min",
     "activiteProf": "Traite la situation avec les élèves : analyse au tableau, recherche des connaissances dans les leçons et dans le document, plan (introduction, un paragraphe par tâche, conclusion), rédaction collective.",
     "activiteEleve": "Participent à l'analyse ; proposent des idées et des phrases ; rédigent avec le professeur.",
     "support": "Tableau ; cahiers d'exercices"
    },
    {
     "seance": 1,
     "phase": "Mise en commun",
     "duree": "10 min",
     "activiteProf": "Fait lire quelques propositions de paragraphes ; invite la classe à réagir ; valide et améliore.",
     "activiteEleve": "Lisent, réagissent, complètent.",
     "support": "Productions des élèves"
    },
    {
     "seance": 1,
     "phase": "Institutionnalisation",
     "duree": "8 min",
     "activiteProf": "Écrit au tableau la production modèle (voir le corrigé type) ; présente la grille de notation de la situation (8 points).",
     "activiteEleve": "Recopient la production modèle et la grille.",
     "support": "Tableau ; cahier"
    },
    {
     "seance": 1,
     "phase": "Réinvestissement",
     "duree": "7 min",
     "activiteProf": "Récapitule la démarche suivie.\nÉvaluation (questions sur la consigne de la situation) :\nQ1 : Quelle est la deuxième ville du Togo ? Dans quelle région se trouve-t-elle ?\nQ2 : Cite deux fêtes traditionnelles de la région Maritime.\nExercice de maison : relire la production modèle ; préparer la situation suivante.",
     "activiteEleve": "Récapitulent ; répondent aux questions.\nRéponses attendues :\nQ1 : Sokodé, chef-lieu de la région Centrale.\nQ2 : Deux parmi : l'Ayizan (Tsévié), l'Epé-Ekpé (Glidji), le Yèkè-Yèkè (Aného), l'Adzinukuzan (Vogan).\nNotent l'exercice de maison.",
     "support": "Tableau ; cahier d'exercices"
    },
    {
     "seance": 2,
     "phase": "Remobilisation des prérequis",
     "duree": "3 min",
     "activiteProf": "Prise de contact, contrôle de présence ; pose rapidement une ou deux questions sur les leçons 5 à 10 du thème.",
     "activiteEleve": "Répondent à l'appel et aux questions.",
     "support": "Cahiers de présence et de textes ; tableau"
    },
    {
     "seance": 2,
     "phase": "Présentation de la situation d'intégration",
     "duree": "2 min",
     "activiteProf": "Distribue ou écrit au tableau la situation et son (ses) document(s) ; la lit posément.",
     "activiteEleve": "Suivent attentivement.",
     "support": "Situation d'intégration et document(s)"
    },
    {
     "seance": 2,
     "phase": "Appropriation de la situation",
     "duree": "5 min",
     "activiteProf": "S'assure que la consigne est bien comprise, sans donner d'indications sur le contenu de la réponse ; rappelle la grille de notation.",
     "activiteEleve": "Posent des questions de compréhension.",
     "support": "Situation d'intégration ; grille"
    },
    {
     "seance": 2,
     "phase": "Traitement individuel",
     "duree": "35 min",
     "activiteProf": "Fait traiter la situation par chaque élève, seul : analyse et plan au brouillon, puis rédaction ; surveille et rappelle le temps.",
     "activiteEleve": "Traitent seuls la situation et rédigent leur production.",
     "support": "Feuilles de copie ; brouillon"
    },
    {
     "seance": 2,
     "phase": "Ramassage des copies",
     "duree": "3 min",
     "activiteProf": "Ramasse les copies pour les corriger avec la grille.",
     "activiteEleve": "Remettent leur copie.",
     "support": "Copies"
    },
    {
     "seance": 2,
     "phase": "Réinvestissement",
     "duree": "7 min",
     "activiteProf": "Fait dire aux élèves les difficultés rencontrées ; annonce la séance de correction.\nExercice de maison : préparer au brouillon la situation 3.",
     "activiteEleve": "Expriment leurs difficultés ; notent l'exercice de maison.",
     "support": "Cahier d'exercices"
    },
    {
     "seance": 3,
     "phase": "Remobilisation des prérequis",
     "duree": "3 min",
     "activiteProf": "Contrôle de présence ; fait rappeler la situation traitée individuellement et sa consigne.",
     "activiteEleve": "Répondent.",
     "support": "Cahier de présence ; tableau"
    },
    {
     "seance": 3,
     "phase": "Retour des copies et bilan",
     "duree": "7 min",
     "activiteProf": "Rend les copies corrigées avec la grille ; présente les réussites et les erreurs les plus fréquentes, critère par critère.",
     "activiteEleve": "Lisent leurs notes et les remarques.",
     "support": "Copies corrigées ; grille"
    },
    {
     "seance": 3,
     "phase": "Correction collective",
     "duree": "20 min",
     "activiteProf": "Construit avec la classe la production attendue de la situation 2 (voir le corrigé type) : analyse, plan, puis un paragraphe par tâche.",
     "activiteEleve": "Participent ; corrigent leur production.",
     "support": "Tableau ; copies"
    },
    {
     "seance": 3,
     "phase": "Remédiation",
     "duree": "20 min",
     "activiteProf": "Fait traiter la situation 3 en petits groupes par les élèves en difficulté (avec l'aide du professeur) ; les autres améliorent leur copie avec la grille.",
     "activiteEleve": "Traitent la situation de remédiation ou réécrivent leur production.",
     "support": "Situation de remédiation et son document"
    },
    {
     "seance": 3,
     "phase": "Réinvestissement",
     "duree": "5 min",
     "activiteProf": "Récapitule les points à retenir.\nExercice de maison : réécrire sa production en tenant compte des corrections ; traiter la situation 4.",
     "activiteEleve": "Notent l'exercice de maison.",
     "support": "Cahier d'exercices"
    }
   ],
   "seancesTitres": [
    "Séance 1 — Situation traitée avec les élèves (situation 1)",
    "Séance 2 — Situation traitée par les élèves individuellement (situation 2)",
    "Séance 3 — Correction et remédiation par le professeur (situation 2)"
   ],
   "nbSeances": 3,
   "region": "Savanes"
  }
 }
};
