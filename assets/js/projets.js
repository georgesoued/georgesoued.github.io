/* Tous les projets du portfolio.
   Ajouter un projet = copier un bloc { ... }, changer les textes, enregistrer.
   Chaque texte existe en français (fr) et en anglais (en).
   image : capture de l'étude de cas ; vignette (facultatif) : version recadrée pour la carte.
   enLigne : true seulement quand le dépôt est public sur GitHub. */

const DOMAINES = {
  llm:     { fr: "IA générative", en: "Generative AI" },
  ml:      { fr: "Machine learning", en: "Machine learning" },
  series:  { fr: "Séries temporelles", en: "Time series" },
  nlp:     { fr: "NLP et MLOps", en: "NLP and MLOps" }
};

const SECTEURS = {
  banque:  { fr: "Banque", en: "Banking" },
  telecom: { fr: "Télécoms", en: "Telecom" },
  ong:     { fr: "ONG", en: "NGO" },
  mines:   { fr: "Mines", en: "Mining" }
};

const PROJETS = [
  {
    id: "fraude-mobile-money",
    depot: "mobile-money-fraud-detection",
    enLigne: true,
    demo: "",
    domaine: "ml",
    secteurs: ["banque", "telecom"],
    outils: ["Python", "XGBoost", "scikit-learn", "SHAP", "Streamlit"],
    image: "assets/img/momo-demo.webp",
    vignette: "assets/img/momo-carte.webp",
    titre: { fr: "Détection de fraude Mobile Money", en: "Mobile Money fraud detection" },
    resume: {
      fr: "Repère les transactions frauduleuses et explique chaque blocage, indicateur par indicateur.",
      en: "Flags fraudulent transactions and explains every block, feature by feature."
    },
    chiffre: "97,8 %",
    chiffreEn: "97.8%",
    legende: { fr: "du montant frauduleux détecté sur le jeu de test", en: "of the defrauded amount detected on the test set" },
    points: {
      fr: ["6,3 millions de transactions simulées, 3 modèles comparés", "97,2 % des alertes sont de vraies fraudes", "Une fuite de données repérée puis corrigée"],
      en: ["6.3 million simulated transactions, 3 models compared", "97.2% of alerts are real frauds", "A data leak found, then fixed"]
    },
    etude: {
      probleme: {
        fr: "Un compte est piraté, vidé, puis l'argent est retiré chez un agent. L'opérateur ou la banque doit bloquer l'opération sans gêner les clients honnêtes, et pouvoir justifier chaque blocage.",
        en: "An account is hacked, emptied, and the money is withdrawn at an agent. The operator or bank must block the operation without disturbing honest customers, and must be able to justify each block."
      },
      donnees: {
        fr: "PaySim : 6,3 millions de transactions simulées à partir de données réelles d'un opérateur africain, dont 0,13 % de fraudes. Aucune donnée de client réel.",
        en: "PaySim: 6.3 million transactions simulated from an African operator's real data, 0.13% of them fraudulent. No real customer data."
      },
      methode: {
        fr: "Découpage dans le temps (apprendre sur le passé, tester sur le futur), six indicateurs connus avant l'exécution, trois modèles comparés, seuil choisi sur la validation, puis explication SHAP de chaque décision.",
        en: "Time-based split (learn from the past, test on the future), six features known before execution, three models compared, threshold set on validation data, then a SHAP explanation for each decision."
      },
      resultats: {
        fr: "XGBoost atteint 97,2 % de précision et 79,4 % de rappel sur 240 873 transactions jamais vues, avec 85 fausses alertes.",
        en: "XGBoost reaches 97.2% precision and 79.4% recall on 240,873 unseen transactions, with 85 false alerts."
      },
      limites: {
        fr: "Les données sont simulées : les performances seraient à revalider sur de vraies transactions. Il manque des indicateurs de comportement, comme le nombre d'opérations dans la dernière heure.",
        en: "The data is simulated, so performance would need revalidating on real transactions. Behavioural features, such as operations in the last hour, are missing."
      },
      retenu: {
        fr: "Mon premier modèle avait un score parfait. J'ai cherché pourquoi : le simulateur laissait une signature artificielle (montant égal au solde). Je l'ai retirée. Le score baisse, mais il devient crédible.",
        en: "My first model scored perfectly. I looked for the reason: the simulator left an artificial signature (amount equal to balance). I removed it. The score drops, but it becomes credible."
      }
    },
    barres: {
      titre: { fr: "Part des fraudes détectées (rappel), par modèle", en: "Share of frauds detected (recall), by model" },
      lignes: [
        [{ fr: "Régression logistique", en: "Logistic regression" }, 23.6],
        [{ fr: "Random Forest", en: "Random Forest" }, 67.4],
        [{ fr: "XGBoost, retenu", en: "XGBoost, selected" }, 79.4, true]
      ]
    },
    figures: [["assets/img/momo-shap.webp", { fr: "Influence de chaque indicateur sur les décisions du modèle (SHAP).", en: "Influence of each feature on the model's decisions (SHAP)." }]],
    equipe: { fr: "Projet individuel.", en: "Individual project." }
  },
  {
    id: "anomalies-reseau-mobile",
    depot: "telecom-network-anomaly-detection",
    enLigne: false,
    demo: "",
    domaine: "series",
    secteurs: ["telecom", "mines"],
    outils: ["Python", "scikit-learn", "Isolation Forest", "pandas", "Streamlit"],
    image: "assets/img/reseau-detection.webp",
    titre: { fr: "Détection d'anomalies sur un réseau 4G", en: "Anomaly detection on a 4G network" },
    resume: {
      fr: "Surveille 50 antennes simulées, signale pannes, saturations et cellules dormantes, et propose une cause.",
      en: "Monitors 50 simulated cell sites, reports outages, congestion and sleeping cells, and suggests a cause."
    },
    chiffre: "45 / 45",
    chiffreEn: "45 / 45",
    legende: { fr: "incidents de test détectés, 3 fausses alertes en 30 jours (données simulées)", en: "test incidents detected, 3 false alerts in 30 days (simulated data)" },
    points: {
      fr: ["50 antennes et 90 jours simulés, 150 incidents injectés", "Les seuils fixes ne trouvent que 62 % des incidents", "Cause proposée juste pour 52 alertes sur 53"],
      en: ["50 sites and 90 days simulated, 150 injected incidents", "Fixed thresholds find only 62% of incidents", "Suggested cause right for 52 alerts out of 53"]
    },
    etude: {
      probleme: {
        fr: "Une règle fixe (« alerte si le taux de coupure dépasse 2 % ») rate l'antenne qui se dit disponible mais ne sert plus personne, et la dégradation qui monte un peu chaque jour.",
        en: "A fixed rule (“alert if the drop rate exceeds 2%”) misses the site that reports itself available but serves nobody, and the degradation that grows a little each day."
      },
      donnees: {
        fr: "Les données d'un opérateur sont confidentielles. J'ai donc écrit un simulateur : 50 antennes, 90 jours, 108 000 lignes horaires, 6 indicateurs et 150 incidents dont la position est connue.",
        en: "Operator data is confidential, so I wrote a simulator: 50 sites, 90 days, 108,000 hourly rows, 6 indicators and 150 incidents at known positions."
      },
      methode: {
        fr: "Profil normal par antenne, par heure et par type de jour, écart à ce profil (z-score robuste), puis alerte seulement si l'écart dure deux heures. Réglage sur 60 jours, test sur les 30 suivants.",
        en: "A normal profile per site, hour and day type, deviation from that profile (robust z-score), then an alert only if the deviation lasts two hours. Tuned on 60 days, tested on the next 30."
      },
      resultats: {
        fr: "Les 45 incidents de test sont détectés, 95 % des alertes sont justifiées et la cause proposée est juste pour 52 alertes sur 53. Délai médian : 1 h, mais 26 h pour une dégradation lente.",
        en: "All 45 test incidents are detected, 95% of alerts are justified and the suggested cause is right for 52 alerts out of 53. Median delay: 1 h, but 26 h for slow degradation."
      },
      limites: {
        fr: "Les anomalies simulées sont plus nettes que celles d'un vrai réseau. Les scores y seraient plus bas.",
        en: "Simulated anomalies are cleaner than those of a real network. Scores would be lower there."
      },
      retenu: {
        fr: "Le même algorithme passe de 51 % à 100 % d'incidents détectés quand on lui donne les écarts au profil plutôt que les mesures brutes. La préparation des variables a compté plus que l'algorithme.",
        en: "The same algorithm goes from 51% to 100% of incidents detected when given deviations from the profile instead of raw measurements. Feature preparation mattered more than the algorithm."
      }
    },
    barres: {
      titre: { fr: "Part des incidents détectés, par méthode", en: "Share of incidents detected, by method" },
      lignes: [
        [{ fr: "Isolation Forest, mesures brutes", en: "Isolation Forest, raw data" }, 51],
        [{ fr: "Seuils fixes", en: "Fixed thresholds" }, 62],
        [{ fr: "Z-score robuste, retenu", en: "Robust z-score, selected" }, 100, true]
      ]
    },
    figures: [["assets/img/reseau-incidents.webp", { fr: "Les quatre types d'incidents injectés dans le réseau simulé.", en: "The four incident types injected into the simulated network." }]],
    equipe: { fr: "Projet individuel.", en: "Individual project." }
  },
  {
    id: "fraude-sms",
    depot: "sms-fraud-detection",
    enLigne: false,
    demo: "",
    domaine: "nlp",
    secteurs: ["telecom", "banque"],
    outils: ["Python", "PyTorch", "RoBERTa", "scikit-learn", "Kaggle GPU"],
    image: "",
    titre: { fr: "Détection de fraude par SMS", en: "SMS fraud detection (smishing)" },
    resume: {
      fr: "Compare sept modèles et apprend les nouvelles arnaques sans oublier les anciennes.",
      en: "Compares seven models and learns new scams without forgetting the old ones."
    },
    chiffre: "97,6 %",
    chiffreEn: "97.6%",
    legende: { fr: "des arnaques récentes détectées, contre 94,7 % avant la mise à jour", en: "of recent scams detected, up from 94.7% before the update" },
    points: {
      fr: ["7 modèles comparés, de Naive Bayes à RoBERTa", "0,15 % de messages légitimes bloqués sur le test UCI", "Une règle automatique refuse tout modèle qui régresse"],
      en: ["7 models compared, from Naive Bayes to RoBERTa", "0.15% of genuine messages blocked on the UCI test", "An automatic rule rejects any model that regresses"]
    },
    etude: {
      probleme: {
        fr: "Les arnaques par SMS changent sans cesse. Un filtre doit suivre leur évolution sans bloquer les vrais messages, comme les notifications d'une banque.",
        en: "SMS scams keep changing. A filter must keep up without blocking genuine messages such as bank notifications."
      },
      donnees: {
        fr: "Trois bases publiques en anglais : UCI SMS Spam Collection, Mishra et Soni (2022) et Smishtank (2022-2023). Les copies de messages déjà vus sont retirées.",
        en: "Three public English datasets: UCI SMS Spam Collection, Mishra and Soni (2022) and Smishtank (2022-2023). Copies of messages already seen are removed."
      },
      methode: {
        fr: "Messages presque identiques gardés du même côté de la séparation entraînement/test, sept modèles comparés de Naive Bayes à RoBERTa, puis mise à jour en mélangeant nouveaux messages et anciens exemples. Une règle automatique refuse tout modèle qui régresse.",
        en: "Near-identical messages kept on the same side of the train/test split, seven models compared from Naive Bayes to RoBERTa, then updates mixing new messages with old examples. An automatic rule rejects any model that regresses."
      },
      resultats: {
        fr: "RoBERTa obtient un macro-F1 de 0,991 sur le test UCI. Mis à jour sans anciens exemples, il bloquerait 31 % des SMS légitimes : la règle l'a refusé. Avec eux, il en bloque 0,15 %.",
        en: "RoBERTa reaches a macro-F1 of 0.991 on the UCI test. Updated without old examples it would block 31% of genuine messages, and the rule rejected it. With them, it blocks 0.15%."
      },
      limites: {
        fr: "La base UCI est ancienne et réputée facile, et les messages sont en anglais. Sur de vrais SMS francophones, les scores seraient probablement plus bas.",
        en: "The UCI dataset is old and known to be easy, and messages are in English. Scores would probably be lower on real French-language SMS."
      },
      retenu: {
        fr: "Un taux de détection ne veut rien dire seul. Il faut toujours le lire avec la part de messages légitimes bloqués.",
        en: "A detection rate means nothing alone. It must always be read alongside the share of genuine messages blocked."
      }
    },
    barres: {
      titre: { fr: "Arnaques récentes détectées (Smishtank)", en: "Recent scams detected (Smishtank)" },
      lignes: [
        [{ fr: "SVM, avant", en: "SVM, before" }, 84.3],
        [{ fr: "SVM, après", en: "SVM, after" }, 95.6],
        [{ fr: "RoBERTa, avant", en: "RoBERTa, before" }, 94.7],
        [{ fr: "RoBERTa, après", en: "RoBERTa, after" }, 97.6, true]
      ]
    },
    figures: [],
    equipe: {
      fr: "Réalisé avec Serge Brunel Kobi.",
      en: "Built with Serge Brunel Kobi."
    }
  },
  {
    id: "assistant-ia-local",
    depot: "local-llm-rag-assistant",
    enLigne: true,
    demo: "",
    domaine: "llm",
    secteurs: ["banque", "ong", "telecom"],
    outils: ["Python", "Gemma 3 1B", "Ollama", "RAG", "Streamlit"],
    image: "assets/img/rag-apercu.webp",
    vignette: "assets/img/rag-carte.webp",
    fond: "#0b0d12",
    titre: { fr: "Assistant IA local sur documents", en: "Local AI assistant for documents" },
    resume: {
      fr: "Répond à partir de vos PDF, cite la page utilisée et fonctionne sans Internet sur un simple portable.",
      en: "Answers from your PDFs, cites the page it used and runs offline on an ordinary laptop."
    },
    chiffre: "1 089",
    chiffreEn: "1,089",
    legende: { fr: "extraits de 9 documents juridiques indexés, aucune donnée envoyée en ligne", en: "passages from 9 legal documents indexed, no data sent online" },
    points: {
      fr: ["Fonctionne avec 4 Go de mémoire graphique et 8 Go de RAM", "Chaque réponse cite le fichier et la page", "Index de recherche écrit en NumPy"],
      en: ["Runs on 4 GB of graphics memory and 8 GB of RAM", "Every answer cites the file and page", "Search index written in NumPy"]
    },
    etude: {
      probleme: {
        fr: "Les assistants en ligne reçoivent les documents qu'on leur confie, et un modèle seul invente parfois des réponses. C'est gênant pour une banque, une ONG ou une administration.",
        en: "Online assistants receive the documents you give them, and a model alone sometimes makes up answers. That is a problem for a bank, an NGO or a public office."
      },
      donnees: {
        fr: "9 documents juridiques réels, dont le Code du travail, un Acte uniforme OHADA et un cours de droit des TIC.",
        en: "9 real legal documents, including the Labour Code, an OHADA Uniform Act and an ICT law course."
      },
      methode: {
        fr: "Les PDF sont découpés en extraits et indexés. Pour chaque question, l'application cherche les extraits les plus proches et les donne à Gemma 3 1B, qui répond en citant fichier et page (technique appelée RAG).",
        en: "PDFs are split into passages and indexed. For each question the app finds the closest passages and hands them to Gemma 3 1B, which answers citing file and page (a technique called RAG)."
      },
      resultats: {
        fr: "Tout tourne hors ligne sur un portable avec 4 Go de mémoire graphique et 8 Go de RAM. Ajouter un document ne relance pas toute l'indexation.",
        en: "Everything runs offline on a laptop with 4 GB of graphics memory and 8 GB of RAM. Adding a document does not restart the whole indexing."
      },
      limites: {
        fr: "Un modèle de cette taille comprend mal certains passages juridiques longs. La qualité des réponses n'est pas encore mesurée sur un jeu de questions de référence.",
        en: "A model this size misreads some long legal passages. Answer quality is not yet measured on a reference question set."
      },
      retenu: {
        fr: "La base vectorielle prévue, ChromaDB, ne s'installait pas sous Windows. Nous l'avons remplacée par un index maison en NumPy, plus léger et suffisant pour ce volume.",
        en: "ChromaDB, the vector database we had planned, would not install on Windows. We replaced it with our own NumPy index, lighter and sufficient at this scale."
      }
    },
    figures: [["assets/img/rag-architecture.webp", { fr: "De l'indexation des documents à la réponse avec ses sources.", en: "From document indexing to an answer with its sources." }]],
    equipe: {
      fr: "Réalisé en équipe avec Grace Magdala Wendyam Sissao, Fahouk Hounkanrin et Léandre Oloke.",
      en: "Team project with Grace Magdala Wendyam Sissao, Fahouk Hounkanrin and Léandre Oloke."
    }
  }
];
