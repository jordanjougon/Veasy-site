import { APP_1_8 } from "@/lib/app-version";
import type { Textos } from "./pt-BR";

const fr: Textos = {
  metadata: {
    home: {
      title: "Veasy — Le visa vacances-travail (PVT) pour la France, pas à pas",
      description:
        "Vivez et travaillez en France jusqu'à 12 mois avec le visa vacances-travail (PVT). Veasy vous montre les 14 documents, quoi préparer et quand. Gratuit pour commencer, sur iPhone et Android.",
    },
    pvtFrance: {
      title: "PVT France (visa vacances-travail) : conditions, documents et délais — Veasy",
      description:
        "Le guide du PVT France pour les Brésiliens : qui peut le demander, les 14 documents, le prix, les délais et les erreurs les plus fréquentes.",
    },
    commentCaMarche: {
      title: "Comment préparer son dossier de visa vacances-travail — Veasy",
      description:
        "Voyez comment Veasy organise une demande de PVT France : documents prioritaires, vérification point par point, planning et jour du rendez-vous.",
    },
    telecharger: {
      title: "Télécharger Veasy — Checklist PVT France sur iPhone et Android",
      description:
        "Téléchargez Veasy, gratuit pour commencer. La liste des documents du PVT France, le planning et le Mode découverte pour tout regarder sans créer de compte.",
    },
  },

  nav: {
    pular: "Aller au contenu",
    marca: "Veasy, accueil",
    principal: "Navigation principale",
    menu: "Menu",
    como: "Comment ça marche",
    visto: "Le visa PVT",
    posso: "Puis-je partir ?",
    baixarApp: "Télécharger l'app",
    baixar: "Télécharger",
    idioma: "Langue du site",
    rodape: "Pied de page",
    privacidade: "Confidentialité",
    termos: "Conditions d'utilisation",
  },

  lojas: { appStore: "Disponible sur l'", googlePlay: "Disponible sur" },

  inicio: {
    abertura: "Ouverture",
    persiana: "Lever le store du hublot",
    h1: "Et si vous viviez en France ?",
    guia: "Le visa vacances-travail (PVT) permet aux Brésiliens de 18 à 30 ans d'y vivre et d'y travailler jusqu'à 12 mois. Veasy vous montre quoi préparer, et quand.",
    nota: "Gratuit pour commencer. Explorez sans créer de compte.",
    definicaoTitulo: "Vivre, voyager et travailler avec un seul visa",
    definicaoAntes: "PVT veut dire ",
    definicaoDepois: " : un accord entre le Brésil et la France pour les jeunes qui veulent vivre un temps dans l'autre pays.",
    definicaoContrato:
      "Pas besoin de contrat avant de partir. Vous arrivez, vous vous installez et vous travaillez pour financer votre séjour.",
    bilheteTitulo: "Les règles tiennent sur un billet",
    brasil: "Brésil",
    franca: "France",
    regras: [
      ["Séjour", "12 mois maximum"],
      ["Âge", "18 à 30 ans"],
      ["Travail", "Autorisé"],
      ["Enfants à charge", "Non admis"],
      ["Frais de visa", "Gratuit"],
      ["Somme à justifier", "2 500 €"],
      ["Places par an", "Environ 500"],
      ["Combien de fois", "Une seule"],
    ],
    fonteAntes: "Vérifié en décembre 2026 : ",
    fonteDecreto: "Décret 9.342/2018",
    fonteE: " et ",
    fonteGoverno: "gouvernement français",

    possoTitulo: "Pouvez\u2060-\u2060vous partir ?",
    possoGuia: "Cinq réponses. À chacune, l'avion se rapproche de Paris.",
    possoNota: "Règles pour un passeport brésilien. L'app gère aussi neuf autres nationalités.",

    papeisTitulo: "14 documents, chacun à son heure",
    papeisGuia: "Certains ne valent que 3 mois. Demandés trop tôt, ils sont à refaire.",

    painelTitulo: "Veasy met tout dans l'ordre",
    painelGuia: "Quel mois voulez-vous partir ? Le panneau utilise les mêmes délais que l'app.",
    painelMeses: "Mois de départ",
    painelDica: "Touchez une ligne pour voir ce que le document doit contenir.",
    painelApp: APP_1_8
      ? "Dans l'app, les rappels arrivent 30 jours avant, 7 jours avant et la veille du rendez-vous. Et chaque lundi, un document à préparer."
      : "Dans l'app, vous notez la date de votre rendez-vous et les documents se rangent par échéance : ce mois-ci, le mois prochain, plus près du jour J.",
    painelBotao: APP_1_8 ? "Recevoir les rappels dans l'app" : "Créer mon planning",

    carimboTitulo: "Posez votre premier tampon",
    carimboAntes: "Page précédente",
    carimboDepois: "Page suivante",
    carimboFimTitulo: "Maintenant, le vôtre",
    carimboFimTexto: "Commencez par le passeport : trois points à vérifier et rien à envoyer.",

    // \u2060 : pas de coupure au trait d'union
    consultaTitulo: "Le jour du rendez\u2060-\u2060vous, vous savez quoi emporter",
    consultaGuia: APP_1_8
      ? "Vous réservez votre créneau sur le site du consulat et vous le notez dans Veasy. L'app en fait cette carte, avec l'adresse d'un côté et la liste de l'autre. Avant le jour J, vous répétez au guichet depuis chez vous : les papiers à donner, les empreintes, puis une question."
      : "Vous réservez votre créneau sur le site du consulat et vous le notez dans Veasy. L'app garde la date et l'adresse, et montre quoi emporter le jour J.",
    consultaTexto:
      "La demande se fait au Brésil, à São Paulo, Rio de Janeiro ou Brasília, selon votre lieu de résidence. La réponse prend en général 2 à 4 semaines.",

    ofertaTitulo: "Commencez gratuitement, aujourd'hui",
    ofertaLista: APP_1_8
      ? [
          "La liste des 14 documents, chacun expliqué",
          "Le planning, selon la date du départ ou du rendez-vous",
          "Les rappels sur votre téléphone",
          "Le carnet de tampons et la carte du rendez-vous",
          "La déclaration de retour, déjà remplie et prête à signer",
          "Une première analyse de document par Veasy IA",
          "La répétition du rendez-vous, jusqu'à la première question",
          "Le Mode découverte, pour tout regarder sans créer de compte",
        ]
      : [
          "La liste des 14 documents, chacun expliqué",
          "La vérification point par point avant le rendez-vous",
          "Le planning, selon la date de votre rendez-vous",
          "Vos fichiers rangés au même endroit",
          "Le Mode découverte, pour tout regarder sans créer de compte",
        ],
    premiumTitulo: "Veasy Premium, si vous le souhaitez",
    premiumTexto: APP_1_8
      ? "Veasy IA lit votre passeport, votre relevé bancaire, votre assurance et votre lettre, et vous dit quoi corriger. Elle vérifie aussi la photo, le CV et vos devis d'assurance. Vous répétez tout le rendez-vous, avec le bilan de vos réponses. Les lettres pour le médecin et pour votre hôte sont prêtes à signer. Vous êtes aussi aidé sur le formulaire France-Visas et vous réunissez le dossier dans un seul PDF. Un seul paiement pour 12 mois, sans renouvellement automatique, au prix affiché avant l'achat."
      : "Veasy IA vérifie votre photo, votre lettre de motivation et votre CV. Vous êtes aussi aidé pour remplir le formulaire France-Visas. Abonnement mensuel ou de 3 mois, au prix affiché dans le store avant l'achat.",

    duvidasTitulo: "Avant de télécharger",
    duvidasAntes: "Les premières questions qu'on se pose. Les autres sont dans le ",
    duvidasLink: "guide du visa",
    duvidasDepois: ".",
    perguntas: [
      {
        p: "L'app est-elle payante ?",
        r: APP_1_8
          ? "Préparer son dossier est gratuit : liste, explications, planning, rappels, carnet et carte du rendez-vous. La première analyse de document et le début de la répétition le sont aussi. Le Premium est facultatif."
          : "Préparer son dossier est gratuit : liste, explications, vérification des points, planning et fichiers. Le Premium est facultatif.",
      },
      { p: "Faut-il parler français ?", r: "Un certificat de français aide, mais il n'est pas obligatoire. La lettre de motivation et le CV, eux, doivent être en français." },
      { p: "Puis-je travailler dès mon arrivée ?", r: "Oui. Le visa autorise un travail temporaire pour financer le séjour, sans contrat signé avant le départ." },
      { p: "Et si je veux rester plus de 12 mois ?", r: "Le PVT ne peut pas être prolongé. Pour rester en France, il faut demander un autre type de visa avant l'échéance." },
      { p: "Veasy est-il officiel ?", r: "Non. C'est une app indépendante, qui suit les règles publiques de France-Visas et de l'accord entre le Brésil et la France. C'est le consulat qui décide du visa." },
    ],
  },

  como: {
    h1: "Du premier document au jour du rendez-vous",
    guia: "Faites défiler la page : le téléphone montre chaque écran de l'app.",
    telas: APP_1_8
      ? [
          { tela: "inicio", t: "Elle vous dit par où commencer", p: "Vous ouvrez l'app et vous voyez une seule chose : le prochain document. Le reste est rangé dans l'ordre, à faire maintenant ou plus près du rendez-vous." },
          { tela: "documento", t: "Chaque document a ses points à vérifier", p: "Validité, langue, signature, format de la photo : Veasy liste ce qui doit être juste et vous confirmez point par point. Pour le passeport, il y en a trois, et rien à envoyer. Si vous le voulez, Veasy IA peut aussi le lire." },
          { tela: "caderno", t: "Une fois prêt, il reçoit un tampon", p: "Le carnet de départ montre ce qui est fait et ce qui manque. Vous le feuilletez, vous touchez une case vide et le document s'ouvre." },
          { tela: "planejamento", t: "Les dates s'adaptent à vous", p: "Indiquez le mois du départ et l'app estime le rendez-vous. Quand vous avez un vrai créneau, les dates changent toutes seules." },
          { tela: "consulta", t: "Le jour J, il ne manque rien", p: "L'adresse, l'heure et la liste à emporter tiennent sur une carte. Les rappels arrivent 30 jours avant, 7 jours avant et la veille. Et pour arriver tranquille, vous répétez le rendez-vous chez vous." },
        ]
      : [
          { tela: "inicio", t: "Elle vous dit par où commencer", p: "L'app montre votre étape et les documents prioritaires : le passeport et la pièce d'identité. Une fois les deux prêts, c'est le moment de chercher un créneau au consulat." },
          { tela: "documento", t: "Chaque document a ses points à vérifier", p: "Validité, langue, signature : Veasy liste ce qui doit être juste et vous confirmez point par point. Pour le passeport, il y en a trois, et rien à envoyer." },
          { tela: "dossie", t: "Tout reste au même endroit", p: "Envoyez une photo ou un PDF de chaque document. Vous voyez ce qui est complété, ce qu'il faut corriger, et vous partagez les fichiers quand vous en avez besoin." },
          { tela: "planejamento", t: "Les dates suivent votre rendez-vous", p: "Notez le jour du rendez-vous et l'app range ce qu'il faut préparer ce mois-ci et le mois prochain. Aucun document n'expire avant l'heure." },
          { tela: "consulta", t: "Le jour J, il ne manque rien", p: "La date, l'heure et l'adresse restent dans le planning, avec la liste de ce qu'il faut apporter au consulat." },
        ],
    cuidadoTitulo: "Ce que deviennent vos documents",
    cuidado: [
      ["Ils restent dans un espace privé.", "La connexion est chiffrée et les autres utilisateurs n'ont pas accès à vos fichiers."],
      ["L'IA ne lit que ce que vous lui envoyez.", "L'analyse est facultative. Quand vous la demandez, le fichier est transmis à Anthropic, l'entreprise d'IA que nous utilisons."],
      ["Vous effacez quand vous voulez.", "Le compte se supprime dans l'app, depuis votre profil."],
    ],
    duvidasTitulo: "À propos de l'app",
    perguntas: [
      { p: "Faut-il créer un compte ?", r: "Seulement pour enregistrer. Le Mode découverte montre les documents et le planning sans e-mail ni mot de passe." },
      {
        p: "Veasy prend-il le rendez-vous à ma place ?",
        r: APP_1_8
          ? "Non. Vous réservez sur le site du consulat et vous notez la date dans l'app. Ensuite, le planning et les rappels suivent la vraie date."
          : "Non. Vous réservez sur le site du consulat et vous notez la date dans l'app. Ensuite, le planning suit la vraie date.",
      },
      {
        p: "Qu'apporte le Premium ?",
        r: APP_1_8
          ? "Le contrôle du dossier : 60 analyses pour comparer aux règles du visa votre passeport, votre relevé bancaire, votre assurance, votre lettre et vos devis d'assurance. La répétition complète du rendez-vous, avec le bilan de vos réponses. Les lettres pour le médecin et pour votre hôte, prêtes à signer. Veasy IA vérifie aussi la photo, la lettre de motivation et le CV, jusqu'à 30 fois par mois. S'ajoutent l'aide sur le formulaire France-Visas et le dossier réuni dans un PDF à imprimer. Vous payez une seule fois pour 12 mois : rien ne se renouvelle automatiquement."
          : "Veasy IA vérifie la photo, la lettre de motivation et le CV, jusqu'à 30 analyses par mois. Le Premium aide aussi à remplir le formulaire France-Visas. L'abonnement se renouvelle seul et se résilie à tout moment.",
      },
      ...(APP_1_8
        ? [
            { p: "Veasy IA peut-elle se tromper ?", r: "Oui. Elle lit les dates, les noms et les montants, et Veasy signale ce qu'il n'a pas pu vérifier. Relisez toujours vos documents : c'est le consulat qui décide." },
            { p: "La répétition montre-t-elle les vraies questions du consulat ?", r: "Non, ce sont des exemples pour vous entraîner. Le jour J, on peut vous demander autre chose, ou ne rien vous demander. Vos réponses ne sont ni écoutées ni envoyées." },
          ]
        : []),
      { p: "L'app fonctionne-t-elle pour d'autres nationalités ?", r: "Oui. L'app prépare le PVT France avec un passeport du Brésil, d'Argentine, d'Australie, du Canada, du Chili, de Colombie, d'Équateur, du Mexique, du Pérou ou d'Uruguay." },
    ],
  },

  visto: {
    h1: "Le visa PVT pour la France, en clair",
    guia: "Qui peut le demander, quoi réunir, combien de temps ça prend. Et où vérifier chaque règle.",
    quemTitulo: "Qui peut le demander",
    quemTexto:
      "Le programme est né d'un accord entre les deux pays, en vigueur au Brésil depuis 2018. Il permet de vivre un temps en France et de travailler pour financer son séjour. On peut aussi étudier, tant que ce n'est pas l'activité principale.",
    quemLink: "Faire le test en cinq questions",
    quemLista: [
      "Avoir de 18 à 30 ans le jour de la demande",
      "Avoir un passeport brésilien valide et habiter au Brésil",
      "N'avoir jamais utilisé le PVT en France",
      "Partir sans enfants ni autres personnes à charge",
      "Justifier de 2 500 €, en plus du prix du billet",
      "Être assuré pour tout le séjour",
    ],
    etapasTitulo: "Du premier document au départ",
    etapas: [
      ["3 mois avant le rendez-vous", "Passeport, pièce d'identité, lettre de motivation, CV et déclaration de retour. Aucun ne dépend de la date du rendez-vous."],
      ["2 mois avant", "Casier judiciaire et certificat médical. Les deux doivent avoir moins de 3 mois le jour du rendez-vous."],
      ["1 mois avant", "Relevés bancaires et justificatif de domicile. Une semaine plus tard, les photos."],
      ["2 dernières semaines", "Formulaire France-Visas, hébergement et assurance."],
      ["Rendez-vous", "Vous remettez le dossier au consulat. La réponse prend en général 2 à 4 semaines."],
      ["Départ", "En France, ni validation en ligne ni visite à l'OFII : le visa suffit pendant toute sa validité."],
    ],
    etapasNota: "Le consulat fixe les dates de rendez-vous. Cherchez un créneau tôt, même s'il vous reste des documents à faire.",
    docsTitulo: "Les 14 documents",
    docsGuia: "Touchez un document pour voir ce qui doit être juste.",
    errosTitulo: "Ce qui bloque le plus souvent",
    erros: [
      ["S'y prendre trop tôt.", "Casier, certificat médical et relevés doivent être récents. Si le rendez-vous est dans cinq mois, ils expirent avant."],
      ["Une assurance incomplète.", "L'accord demande une couverture maladie, maternité, invalidité, hospitalisation et rapatriement. Certaines assurances voyage en oublient deux."],
      ["Un certificat trop vague.", "Le médecin doit écrire que vous pouvez exercer une activité professionnelle, pas seulement que vous pouvez voyager."],
      ["L'argent mélangé.", "Le prix du billet s'ajoute aux 2 500 €. Les deux justificatifs sont à votre nom."],
    ],
    duvidasTitulo: "Questions sur le visa",
    duvidasAntes: "Le dernier mot revient toujours à ",
    duvidasDepois: " et à votre consulat.",
    perguntas: [
      { p: "Où faire la demande ?", r: "Au Brésil, auprès des services consulaires français de São Paulo, Rio de Janeiro ou Brasília, selon votre lieu de résidence. La première étape est le formulaire France-Visas." },
      { p: "Combien ça coûte ?", r: "Le visa est gratuit pour les Brésiliens. Il faut justifier de 2 500 € pour le début du séjour, plus le prix du billet. L'assurance, les photos et le certificat médical restent à votre charge." },
      { p: "Combien de temps pour avoir une réponse ?", r: "Le traitement prend en général 2 à 4 semaines. Mieux vaut déposer la demande avec de la marge avant le voyage." },
      { p: "Combien y a-t-il de places ?", r: "Environ 500 par an. Cherchez donc un créneau au consulat le plus tôt possible." },
      { p: "Puis-je étudier avec ce visa ?", r: "Oui, tant que les études ne sont pas l'activité principale. Pour étudier à temps plein, il faut un visa étudiant." },
      { p: "Puis-je voyager en Europe ?", r: "Oui. Avec un visa valide, vous circulez dans l'espace Schengen pour de courts séjours touristiques." },
      { p: "J'ai déjà fait un PVT dans un autre pays. Puis-je demander celui de la France ?", r: "Oui. Avoir participé au programme d'un autre pays n'empêche pas la demande. Il faut seulement n'avoir jamais utilisé le PVT français." },
    ],
  },

  baixar: {
    h1: "Votre dossier dans la poche",
    guia: "Gratuit pour commencer, sur iPhone et Android. En portugais, français, anglais et espagnol.",
    qrAria: "QR code vers veasy.pro",
    qrTitulo: "Vous êtes sur ordinateur ?",
    qrTexto: "Visez avec l'appareil photo de votre téléphone pour y ouvrir le site de Veasy.",
    primeirosTitulo: "Vos deux premières minutes",
    primeiros: [
      ["Choisissez votre passeport.", "L'app charge la bonne liste pour votre nationalité."],
      ["Regardez sans créer de compte.", "Le Mode découverte montre les documents et le planning."],
      [
        "Créez un compte pour enregistrer.",
        APP_1_8 ? "Le carnet, les rappels et la carte du rendez-vous sont alors à vous." : "Le dossier et le planning sont alors à vous.",
      ],
    ],
  },

  fim: {
    titulo: "Commencez par le passeport. Le reste suit, dans l'ordre.",
    aviso:
      "Veasy est une app indépendante. Elle ne fait partie ni de France-Visas, ni des consulats, ni du gouvernement français. Elle aide à préparer le dossier ; c'est le consulat qui décide du visa.",
    barra: "Gratuit pour commencer",
  },

  cenas: {
    dossie: "Mon dossier",
    pastaConta: "<b>{n}</b> sur 14 dans la pochette",
    juntar: "Tout ranger",
    espalhar: "Tout ressortir",

    datas: {
      meses: ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"],
      curtos: ["JAN", "FÉV", "MAR", "AVR", "MAI", "JUN", "JUL", "AOÛ", "SEP", "OCT", "NOV", "DÉC"],
      semana: ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"],
      primeiro: "1er",
      dia: "{d} {mes}",
      longa: "{d} {mes} {ano}",
      mesAno: "{mes} {ano}",
      mesCurto: "{mes}. {ano}",
      carimbo: "{d} {mes}. {ano}",
      hora: "09:30",
    },

    painel: {
      colunas: ["Préparer", "Document", "Validité"],
      agora: "À FAIRE",
      vale: "{n} MOIS MAX",
      linhaAgora: "{doc} : à préparer maintenant. Voir ce qu'il doit contenir",
      linhaDesde: "{doc} : à préparer à partir du {data}. Voir ce qu'il doit contenir",
      apertado: "<b>Le délai est court pour {partida}.</b> Cherchez un créneau au consulat dès maintenant et commencez les documents sans attendre.",
      estimativa: "<b>Départ en {partida}, rendez-vous vers {mes}.</b> C'est une estimation : n'attendez pas cette date pour chercher un créneau au consulat.",
    },

    ficha: {
      fechar: "Fermer",
      agora: "Vous pouvez le préparer maintenant.",
      desde: "À préparer à partir du {data}.",
      vale: "Valable {n} mois.",
      meses: "{n} mois",
      menosDe: "Moins de {n} mois le jour du rendez-vous",
      botao: "Le préparer dans l'app",
    },

    teste: {
      voltar: "Retour",
      avanco: "Avancement du test",
      conta: "{n} sur 5",
      idade: "Quel âge avez-vous ?",
      idadeAjuda: "C'est l'âge le jour de la demande qui compte.",
      menos: "Un an de moins",
      mais: "Un an de plus",
      idadeAria: "Votre âge",
      continuar: "Continuer",
      sim: "Oui",
      nao: "Non",
      perguntas: [
        ["Est-ce votre premier PVT en France ?", "Le programme d'un autre pays ne compte pas.", "Le PVT français ne s'utilise qu'une fois dans la vie."],
        ["Partez-vous sans enfants ni autres personnes à charge ?", "Le visa est individuel.", "L'accord ne permet pas d'emmener des personnes à charge."],
        ["Habitez-vous au Brésil ?", "La demande se fait au consulat de votre lieu de résidence.", "Selon l'accord, un Brésilien fait sa demande au Brésil. Si vous habitez dans un autre pays, contactez le consulat de France avant de commencer."],
        ["Voulez-vous rester 12 mois au maximum ?", "C'est la durée maximale, et elle ne peut pas être prolongée.", "Le PVT dure 12 mois au maximum. Pour rester plus longtemps, il faut un autre type de visa."],
      ],
      carimbo: "Éligible",
      passouTitulo: "Vous remplissez les critères",
      passouTexto: "Il reste à réunir les documents, dans le bon ordre.",
      passouAviso: "Ce test est indicatif. C'est le consulat qui décide du visa.",
      passouBotao: "Voir les 14 documents",
      refazer: "Refaire le test",
      naoTitulo: "Pour l'instant, ce visa n'est pas pour vous",
      jovem: "Vous pourrez le demander à partir de 18 ans.",
      velho: "L'accord s'arrête à 30 ans. D'autres visas existent, comme le visa étudiant ou le visa de travail.",
      naoAvisoAntes: "Ce test est indicatif. Vérifiez votre situation sur ",
    },

    carimbo: {
      primeiro: APP_1_8
        ? "Dans l'app, chaque document prêt reçoit un tampon. Touchez pour poser le premier."
        : "Un document prêt, c'est un pas de plus. Touchez pour tamponner le premier.",
      mais: APP_1_8
        ? "Encore un ? Dans l'app, vous tamponnez quand le document est vraiment prêt."
        : "Encore un ? Dans l'app, vous confirmez point par point avant de considérer un document comme prêt.",
      completo: APP_1_8
        ? "Le carnet est complet. Dans l'app, il se remplit avec vos vrais documents, chacun au bon moment."
        : "Le carnet est complet. Dans l'app, vous faites de même avec vos vrais documents, chacun au bon moment.",
      carimbar: "Tamponner : {doc}",
      inteiro: "Voir le carnet complet",
      recomecar: "Recommencer",
      pronto: "PRÊT",
      capa: "Carnet<br>de départ",
      rota: "Brésil → France",
      boaViagem: "Bon voyage !",
      casaPronta: "{doc}, prêt",
      casaVazia: "{doc}, à préparer",
      dono: "Ce carnet est à",
      voce: "Vous",
      partida: "Départ prévu",
      consulta: "Rendez-vous",
      porVolta: "vers {mes}",
      falta1: "Il reste 1 tampon",
      faltam: "Il reste {n} tampons",
      todos: "Tous vos tampons sont là",
      conta: "{n} documents prêts sur 14",
    },

    cartao: {
      virar: "Retourner la carte",
      frente: "Voir le recto",
      titulo: "Rendez-vous consulaire",
      nome: "Au nom de",
      local: "Lieu",
      consulado: "Consulat général de France à São Paulo",
      hora: "Heure",
      nota: "Présentez la confirmation de votre réservation.",
      levar: "À emporter",
      lista: ["Passeport original", "2 photos d'identité récentes", "Formulaire France-Visas imprimé", "Copies de tous les documents", "Assurance voyage (original)"],
      chegue: "Arrivez 15 à 30 minutes en avance.",
    },

    globo: ["Brésil", "France"],

    tel: {
      aria: "Écran de l'app Veasy",
      abas: ["Accueil", "Dossier", "Planning", "Profil"],
      ola: "Bonjour, João !",
      sousTitulo: "Continuez la préparation de votre dossier",
      programa: "Programme Vacances-Travail",
      pontos: "3 points",
      verificar: "À vérifier",
      saber: "Bon à savoir",
      passaporteTexto: "Votre passeport doit être valide au moins 3 mois après la fin prévue de votre séjour.",
      planejamento: "Mon planning PVT",
      etapa: "ÉTAPE 1 SUR 3",
      prepare: "Préparez votre dossier",
      prepareTexto: "Complétez vos documents prioritaires pour débloquer la prise de rendez-vous consulaire.",
      prioritarios: "Documents prioritaires",
      prioritariosTexto: "Complétez ces documents pour débloquer la prise de rendez-vous consulaire.",
      concluidos: "complétés",
      continuar: "Continuer",
      elegibilidade: "Vérifier mon éligibilité",
      requisitos: "Pré-requis",
      conforme: "Conforme",
      naoConforme: "Non conforme",
      validar: "Valider l'exigence",
      verificacao: "Vérification",
      verificacaoTexto: "Répondez à tous les points pour pouvoir valider l'exigence.",
      dossieTexto: "Retrouvez vos documents uploadés et exportez votre dossier.",
      concluido: "Complété",
      corrigir: "Des corrections sont nécessaires.",
      tudo: "Tout",
      arquivos: "{n} fichiers",
      confirmado: "CONFIRMÉ",
      agendada: "Votre rendez-vous est planifié",
      quando: "{semana} {dia} à {hora}",
      endereco: "Adresse du rendez-vous",
      esteMes: "À compléter ce mois-ci",
      proximoMes: "À prévoir pour le mois prochain",
      levar: "À préparer pour votre rendez-vous",
      fazerAgora: "À faire maintenant",
      fazerEtapa: "À faire maintenant, étape 1 sur 3",
      nada: "3 points à vérifier, rien à envoyer.",
      comecar: "Commencer",
      desbloquear: "0 sur 2 pour débloquer le rendez-vous",
      desbloqueia: "Débloque le rendez-vous",
      partidaMes: "Départ : {mes}",
      minhaElegibilidade: "Mon éligibilité",
      verifiquei: "J'ai tout vérifié",
      caderno: "Carnet de départ",
      cadernoTexto: "4 documents prêts sur 14",
      faltam10: "Il reste 10 tampons",
      partidaPrevista: "Départ prévu : {partida}",
      partidaEm: "Départ en {partida}",
      noConsulado: "Rendez-vous au consulat",
      porVolta: "Vers {mes}",
      estimativa: "Cette estimation sert à préparer vos documents au bon moment.",
      maisPerto: "Plus près du rendez-vous",
      desde: "À partir du {data}",
      anotada: "C'est noté",
      toque: "Touchez la carte pour la retourner",
      lembretes: "Rappels activés",
      lembretesTexto: "30 jours avant, 7 jours avant et la veille",
    },
  },

  documentos: [
    { nome: "Passeport", curto: "PASSEPORT", pontos: ["Délivré il y a moins de 10 ans", "Au moins 2 pages vierges", "Valide encore 3 mois après la fin du séjour"], dica: "Gardez aussi sous la main la page d'identité et toutes les pages avec des visas ou des tampons." },
    { nome: "Pièce d'identité", curto: "IDENTITÉ", pontos: ["Copie de la carte d'identité (RG) ou du permis (CNH), en cours de validité"], dica: "" },
    { nome: "Lettre de motivation", curto: "MOTIVATION", pontos: ["Rédigée en français", "Explique le but et la durée du séjour"], dica: "Parlez de votre dernier diplôme, de la ville où vous voulez vivre, de ce que vous voulez découvrir et du travail que vous cherchez." },
    { nome: "CV", curto: "CV", pontos: ["Rédigé en français"], dica: "Un certificat DELF, DALF ou TCF montre votre niveau. Il aide, mais il n'est pas obligatoire." },
    { nome: "Déclaration de retour", curto: "RETOUR", pontos: ["Signée et datée"], dica: "C'est une déclaration sur l'honneur : vous vous engagez à quitter la France à la fin du visa." },
    { nome: "Casier judiciaire", curto: "CASIER", pontos: ["Moins de 3 mois le jour du rendez-vous", "Casier vierge"], dica: "La demande se fait en ligne, sur le site du gouvernement fédéral brésilien. Il faut en général 24 à 72 heures." },
    { nome: "Certificat médical", curto: "CERTIFICAT", pontos: ["Moins de 3 mois le jour du rendez-vous", "Signé par un médecin", "Indique que vous êtes en bonne santé et apte à travailler"], dica: "Demandez au médecin d'écrire que vous pouvez exercer une activité professionnelle : c'est ce que demande France-Visas." },
    { nome: "Preuve de ressources", curto: "RELEVÉS", pontos: ["Solde supérieur à 2 500 €", "Relevés des 3 derniers mois", "À votre nom"], dica: "L'argent du billet est une autre somme, à justifier à part." },
    { nome: "Ressources du billet", curto: "BILLET", pontos: ["De quoi payer l'aller-retour", "En plus des 2 500 €", "À votre nom"], dica: "" },
    { nome: "Justificatif de domicile", curto: "DOMICILE", pontos: ["Moins de 3 mois", "À votre nom, ou avec une attestation de la personne qui vous héberge"], dica: "Une facture d'électricité, de gaz ou de téléphone convient, ou le contrat de location." },
    { nome: "Photos d'identité", curto: "PHOTOS", pontos: ["2 photos de 35×45 mm", "Moins de 6 mois", "Fond clair, visage de face, sans lunettes"], dica: "" },
    { nome: "Formulaire France-Visas", curto: "FORMULAIRE", pontos: ["Rempli sur le site France-Visas", "Avec le récépissé d'enregistrement à la fin"], dica: "" },
    { nome: "Hébergement en France", curto: "HÉBERGEMENT", pontos: ["Une réservation, ou l'attestation de la personne qui vous accueille", "Aux dates de votre arrivée"], dica: "Aucune durée officielle n'est fixée. Couvrez au moins les premières nuits et préférez une réservation annulable." },
    { nome: "Assurance", curto: "ASSURANCE", pontos: ["Valable pour tout le séjour et tout l'espace Schengen", "Couvre maladie, hospitalisation et rapatriement", "Couvre aussi maternité et invalidité"], dica: "L'accord ne fixe pas de montant minimum. Certaines assurances voyage oublient la maternité ou l'invalidité." },
  ],
};

export default fr;
