import { APP_1_8 } from "@/lib/app-version";
import type { Textos } from "./pt-BR";

const en: Textos = {
  metadata: {
    home: {
      title: "Veasy — The France Working Holiday Visa (WHV), step by step",
      description:
        "Live and work in France for up to 12 months with the Working Holiday Visa (WHV, or PVT). Veasy shows you the 14 documents, what to prepare and when. Free to start, on iPhone and Android.",
    },
    pvtFrance: {
      title: "France Working Holiday Visa (WHV): eligibility, documents and timing — Veasy",
      description:
        "The France Working Holiday Visa guide for Brazilians: who can apply, the 14 documents, the cost, how long it takes and the most common mistakes.",
    },
    commentCaMarche: {
      title: "How to prepare your France Working Holiday Visa application — Veasy",
      description:
        "See how Veasy organises a France Working Holiday Visa application: priority documents, point-by-point checks, planning and appointment day.",
    },
    telecharger: {
      title: "Download Veasy — France Working Holiday Visa checklist for iPhone and Android",
      description:
        "Download Veasy, free to start. The France Working Holiday Visa document list, your planning, and Discovery mode to look around without an account.",
    },
  },

  nav: {
    pular: "Skip to content",
    marca: "Veasy, home",
    principal: "Main",
    menu: "Menu",
    como: "How it works",
    visto: "The visa",
    posso: "Can I go?",
    baixarApp: "Get the app",
    baixar: "Get the app",
    idioma: "Site language",
    rodape: "Footer",
    privacidade: "Privacy",
    termos: "Terms of use",
  },

  lojas: { appStore: "Download on the", googlePlay: "Get it on" },

  inicio: {
    abertura: "Opening",
    persiana: "Raise the window shade",
    h1: "What if you lived in France?",
    guia: "The working holiday visa (PVT in French) lets Brazilians aged 18 to 30 live and work there for up to 12 months. Veasy shows you what to prepare, and when.",
    nota: "Free to start. Explore without an account.",
    definicaoTitulo: "Live, travel and work on a single visa",
    definicaoAntes: "PVT is short for ",
    definicaoDepois: ", or working holiday programme: an agreement between Brazil and France for young people who want to spend time living in the other country.",
    definicaoContrato: "You don't need a job contract before you fly. You arrive, settle in and work to pay for your stay.",
    bilheteTitulo: "The rules fit on a ticket",
    brasil: "Brazil",
    franca: "France",
    regras: [
      ["Stay", "Up to 12 months"],
      ["Age", "18 to 30"],
      ["Work", "Allowed"],
      ["Dependants", "Can't come"],
      ["Visa fee", "Free"],
      ["Funds to show", "€2,500"],
      ["Places per year", "About 500"],
      ["How many times", "Just once"],
    ],
    fonteAntes: "Checked in December 2026: ",
    fonteDecreto: "Decree 9,342/2018",
    fonteE: " and the ",
    fonteGoverno: "French government",

    possoTitulo: "Can you go?",
    possoGuia: "Five answers. Each one brings the plane closer to Paris.",
    possoNota: "Rules for a Brazilian passport. The app also covers nine other nationalities.",

    papeisTitulo: "14 documents, each with its own timing",
    papeisGuia: "Some are only valid for 3 months. Get them too early and you'll have to start again.",

    painelTitulo: "Veasy puts them in order",
    painelGuia: "Which month do you want to leave? The board uses the same lead times as the app.",
    painelMeses: "Departure month",
    painelDica: "Tap a line to see what the document needs.",
    painelApp: APP_1_8
      ? "In the app, reminders arrive 30 days before, 7 days before and the day before your appointment. And every Monday, one document to prepare."
      : "In the app, you enter your appointment date and the documents sort themselves by deadline: this month, next month, closer to the day.",
    painelBotao: APP_1_8 ? "Get reminders in the app" : "Build my planning",

    carimboTitulo: "Press your first stamp",
    carimboAntes: "Previous page",
    carimboDepois: "Next page",
    carimboFimTitulo: "Now for the real one",
    carimboFimTexto: "Start with your passport: three points to check and nothing to upload.",

    consultaTitulo: "On appointment day, you know what to bring",
    consultaGuia: APP_1_8
      ? "You book your slot on the consulate's website and note it in Veasy. The app turns it into this card, with the address on one side and the list on the other. Before the big day, you rehearse at the counter from home: the papers to hand over, the fingerprints, then a question."
      : "You book your slot on the consulate's website and note it in Veasy. The app keeps the date and address, and shows you what to bring on the day.",
    consultaTexto:
      "You apply in Brazil, in São Paulo, Rio de Janeiro or Brasília, depending on where you live. An answer usually takes 2 to 4 weeks.",

    ofertaTitulo: "Start for free, today",
    ofertaLista: APP_1_8
      ? [
          "The list of 14 documents, each one explained",
          "Your planning, based on your departure or appointment date",
          "Reminders on your phone",
          "The stamp notebook and the appointment card",
          "The return declaration, already filled in and ready to sign",
          "A first document analysis by Veasy AI",
          "The appointment rehearsal, up to the first question",
          "Discovery mode, to look around without an account",
        ]
      : [
          "The list of 14 documents, each one explained",
          "A point-by-point check before your appointment",
          "Your planning, based on your appointment date",
          "Your files kept in one place",
          "Discovery mode, to look around without an account",
        ],
    premiumTitulo: "Veasy Premium, if you want it",
    premiumTexto: APP_1_8
      ? "Veasy AI reads your passport, bank statement, insurance and letter, and tells you what to fix. It also checks your photo, your CV and your insurance quotes. You rehearse the whole appointment, with a review of your answers. The letters for your doctor and your host are ready to sign. You also get help with the France-Visas form and can put your whole file into a single PDF. One payment for 12 months, no automatic renewal, with the price shown before you buy."
      : "Veasy AI checks your photo, your motivation letter and your CV. You also get help filling in the France-Visas form. Monthly or 3-month subscription, with the price shown in the store before you buy.",

    duvidasTitulo: "Before you download",
    duvidasAntes: "The questions people ask first. The others are in the ",
    duvidasLink: "visa guide",
    duvidasDepois: ".",
    perguntas: [
      {
        p: "Do I have to pay for the app?",
        r: APP_1_8
          ? "Preparing your file is free: list, explanations, planning, reminders, notebook and appointment card. Your first document analysis and the start of the rehearsal are free too. Premium is optional."
          : "Preparing your file is free: list, explanations, checks, planning and files. Premium is optional.",
      },
      { p: "Do I need to speak French?", r: "A French certificate helps, but it isn't required. Your motivation letter and CV, however, must be in French." },
      { p: "Can I work as soon as I arrive?", r: "Yes. The visa allows temporary work to fund your stay, with no contract signed before you travel." },
      { p: "What if I want to stay more than 12 months?", r: "The working holiday visa can't be extended. To stay in France, you need to apply for another type of visa before it expires." },
      { p: "Is Veasy official?", r: "No. It's an independent app that follows the public rules of France-Visas and of the agreement between Brazil and France. The consulate decides on the visa." },
    ],
  },

  como: {
    h1: "From the first document to appointment day",
    guia: "Scroll down: the phone shows each screen of the app.",
    telas: APP_1_8
      ? [
          { tela: "inicio", t: "It tells you where to start", p: "You open the app and see one thing only: the next document. The rest is kept in order, to do now or closer to your appointment." },
          { tela: "documento", t: "Each document has its own checks", p: "Validity, language, signature, photo size: Veasy lists what has to be right and you confirm point by point. For the passport there are three, and nothing to upload. If you like, Veasy AI can read it too." },
          { tela: "caderno", t: "Once ready, it gets a stamp", p: "The departure notebook shows what's done and what's missing. You flip through it, tap an empty space and the document opens." },
          { tela: "planejamento", t: "Dates adapt to you", p: "Enter your departure month and the app estimates your appointment. When you have a real slot, the dates change by themselves." },
          { tela: "consulta", t: "The day comes and nothing is missing", p: "Address, time and what to bring fit on one card. Reminders arrive 30 days before, 7 days before and the day before. And to arrive relaxed, you rehearse the appointment at home." },
        ]
      : [
          { tela: "inicio", t: "It tells you where to start", p: "The app shows your step and your priority documents: passport and ID. Once both are ready, it's time to look for a slot at the consulate." },
          { tela: "documento", t: "Each document has its own checks", p: "Validity, language, signature: Veasy lists what has to be right and you confirm point by point. For the passport there are three, and nothing to upload." },
          { tela: "dossie", t: "Everything stays in one place", p: "Upload a photo or a PDF of each document. You see what's completed and what needs correcting, and you share the files whenever you need to." },
          { tela: "planejamento", t: "Dates follow your appointment", p: "Enter your appointment day and the app sorts what to prepare this month and next. No document expires too soon." },
          { tela: "consulta", t: "The day comes and nothing is missing", p: "The date, time and address stay in your planning, with the list of what to bring to the consulate." },
        ],
    cuidadoTitulo: "What happens to your documents",
    cuidado: [
      ["They stay in a private space.", "The connection is encrypted and other users can't access your files."],
      ["The AI only reads what you send it.", "Analysis is optional. When you ask for it, the file is sent to Anthropic, the AI company we use."],
      ["You delete whenever you like.", "You can delete your account in the app, from your profile."],
    ],
    duvidasTitulo: "About the app",
    perguntas: [
      { p: "Do I need an account?", r: "Only to save. Discovery mode shows the documents and the planning with no email or password." },
      {
        p: "Does Veasy book the appointment for me?",
        r: APP_1_8
          ? "No. You book on the consulate's website and enter the date in the app. From then on, the planning and reminders follow the real date."
          : "No. You book on the consulate's website and enter the date in the app. From then on, the planning follows the real date.",
      },
      {
        p: "What does Premium add?",
        r: APP_1_8
          ? "The file check: 60 analyses to compare your passport, bank statement, insurance, letter and insurance quotes with the visa rules. The full appointment rehearsal, with a review of your answers. The letters for your doctor and your host, ready to sign. Veasy AI also checks your photo, motivation letter and CV, up to 30 times a month. You also get help with the France-Visas form and your whole file in a print-ready PDF. You pay once for 12 months: nothing renews automatically."
          : "Veasy AI checks your photo, motivation letter and CV, with up to 30 analyses per month. Premium also helps you fill in the France-Visas form. The subscription renews automatically and you can cancel at any time.",
      },
      ...(APP_1_8
        ? [
            { p: "Can Veasy AI make mistakes?", r: "Yes. It reads dates, names and amounts, and Veasy flags what it couldn't check. Always reread your documents: the consulate decides." },
            { p: "Does the rehearsal show the consulate's real questions?", r: "No, they're examples to help you practise. On the day, you may be asked something else, or nothing at all. Your answers are neither listened to nor sent." },
          ]
        : []),
      { p: "Does it work for other nationalities?", r: "Yes. The app prepares the France working holiday visa for passports from Brazil, Argentina, Australia, Canada, Chile, Colombia, Ecuador, Mexico, Peru and Uruguay." },
    ],
  },

  visto: {
    h1: "The France working holiday visa, made clear",
    guia: "Who can apply, what to gather, how long it takes. And where to check every rule.",
    quemTitulo: "Who can apply",
    quemTexto:
      "The programme comes from an agreement between the two countries, in force in Brazil since 2018. It lets you live in France for a while and work to pay for your stay. You can also study, as long as it isn't your main activity.",
    quemLink: "Take the five-question test",
    quemLista: [
      "Be 18 to 30 on the day you apply",
      "Hold a valid Brazilian passport and live in Brazil",
      "Never have used the working holiday visa in France",
      "Travel without children or other dependants",
      "Show €2,500, on top of the cost of your flight",
      "Have insurance for your whole stay",
    ],
    etapasTitulo: "From the first document to take-off",
    etapas: [
      ["3 months before the appointment", "Passport, ID, motivation letter, CV and return declaration. None of them depend on the appointment date."],
      ["2 months before", "Criminal record and medical certificate. Both must be less than 3 months old on appointment day."],
      ["1 month before", "Bank statements and proof of address. A week later, the photos."],
      ["Last 2 weeks", "France-Visas form, accommodation and insurance."],
      ["Appointment", "You hand in your file at the consulate. An answer usually takes 2 to 4 weeks."],
      ["Departure", "In France, there's no online validation and no OFII visit: the visa is enough for as long as it's valid."],
    ],
    etapasNota: "The consulate sets the appointment dates. Look for a slot early, even if you still have documents to prepare.",
    docsTitulo: "The 14 documents",
    docsGuia: "Tap one to see what has to be right.",
    errosTitulo: "What gets in the way most",
    erros: [
      ["Starting too early.", "Your criminal record, medical certificate and statements must be recent. If your appointment is five months away, they'll expire first."],
      ["Incomplete insurance.", "The agreement requires cover for illness, maternity, disability, hospitalisation and repatriation. Some travel policies leave two of them out."],
      ["A vague certificate.", "The doctor has to write that you're able to work, not just that you're fit to travel."],
      ["Mixed-up money.", "The cost of your flight comes on top of the €2,500. Both proofs must be in your name."],
    ],
    duvidasTitulo: "Questions about the visa",
    duvidasAntes: "The final word always belongs to ",
    duvidasDepois: " and your consulate.",
    perguntas: [
      { p: "Where do I apply?", r: "In Brazil, at the French consular services in São Paulo, Rio de Janeiro or Brasília, depending on where you live. The first step is the France-Visas form." },
      { p: "How much does it cost?", r: "The visa is free for Brazilians. You need to show €2,500 for the start of your stay, plus the cost of your flight. You pay for insurance, photos and the medical certificate." },
      { p: "How long does an answer take?", r: "Processing usually takes 2 to 4 weeks. Apply with time to spare before your trip." },
      { p: "How many places are there?", r: "About 500 per year. So look for a slot at the consulate as early as you can." },
      { p: "Can I study on this visa?", r: "Yes, as long as studying isn't your main activity. To study full time, you need a student visa." },
      { p: "Can I travel around Europe?", r: "Yes. With a valid visa, you can move around the Schengen area for short tourist trips." },
      { p: "I've already done a working holiday in another country. Can I apply for France?", r: "Yes. Taking part in another country's programme doesn't stop you from applying. You just can't have used the French one before." },
    ],
  },

  baixar: {
    h1: "Your visa file in your pocket",
    guia: "Free to start, on iPhone and Android. In Portuguese, French, English and Spanish.",
    qrAria: "QR code for veasy.pro",
    qrTitulo: "On a computer?",
    qrTexto: "Point your phone's camera here to open the Veasy site on it.",
    primeirosTitulo: "Your first two minutes",
    primeiros: [
      ["Choose your passport.", "The app loads the right list for your nationality."],
      ["Look around without an account.", "Discovery mode shows the documents and the planning."],
      [
        "Create an account when you want to save.",
        APP_1_8 ? "The notebook, reminders and appointment card are then yours." : "Your file and planning are then yours.",
      ],
    ],
  },

  fim: {
    titulo: "Start with your passport. The rest follows in order.",
    aviso:
      "Veasy is an independent app. It isn't part of France-Visas, the consulates or the French government. It helps you prepare your file; the consulate decides on the visa.",
    barra: "Free to start",
  },

  cenas: {
    dossie: "My file",
    pastaConta: "<b>{n}</b> of 14 in the folder",
    juntar: "Gather them for me",
    espalhar: "Scatter them again",

    datas: {
      meses: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
      curtos: ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"],
      semana: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      primeiro: "1",
      dia: "{d} {mes}",
      longa: "{d} {mes} {ano}",
      mesAno: "{mes} {ano}",
      mesCurto: "{mes} {ano}",
      carimbo: "{d} {mes} {ano}",
      hora: "09:30",
    },

    painel: {
      colunas: ["Prepare", "Document", "Validity"],
      agora: "NOW",
      vale: "{n} MONTHS MAX",
      linhaAgora: "{doc}: prepare now. See what it needs",
      linhaDesde: "{doc}: prepare from {data}. See what it needs",
      apertado: "<b>Time is short for {partida}.</b> Look for a consulate slot right now and start your documents without waiting.",
      estimativa: "<b>Leaving in {partida}, appointment around {mes}.</b> This is an estimate: don't wait until then to look for a consulate slot.",
    },

    ficha: {
      fechar: "Close",
      agora: "You can prepare it now.",
      desde: "To prepare from {data}.",
      vale: "Valid for {n} months.",
      meses: "{n} months",
      menosDe: "Less than {n} months old on appointment day",
      botao: "Prepare it in the app",
    },

    teste: {
      voltar: "Back",
      avanco: "Test progress",
      conta: "{n} of 5",
      idade: "How old are you?",
      idadeAjuda: "What counts is your age on the day you apply.",
      menos: "One year less",
      mais: "One year more",
      idadeAria: "Your age",
      continuar: "Continue",
      sim: "Yes",
      nao: "No",
      perguntas: [
        ["Is this your first working holiday in France?", "Another country's programme doesn't count.", "The French working holiday visa can only be used once in a lifetime."],
        ["Are you going without children or other dependants?", "The visa is individual.", "The agreement doesn't allow you to bring dependants."],
        ["Do you live in Brazil?", "You apply at the consulate for the place where you live.", "Under the agreement, Brazilians apply in Brazil. If you live in another country, contact the French consulate before you start."],
        ["Do you want to stay 12 months at most?", "That's the maximum, and it can't be extended.", "The working holiday visa lasts 12 months at most. To stay longer, you need another type of visa."],
      ],
      carimbo: "Eligible",
      passouTitulo: "You meet the criteria",
      passouTexto: "Now it's time to gather the documents, in the right order.",
      passouAviso: "This test is a guide only. The consulate decides on the visa.",
      passouBotao: "See the 14 documents",
      refazer: "Take the test again",
      naoTitulo: "For now, this visa isn't for you",
      jovem: "You'll be able to apply when you turn 18.",
      velho: "The agreement stops at age 30. Other visas exist, such as student and work visas.",
      naoAvisoAntes: "This test is a guide only. Check your situation on ",
    },

    carimbo: {
      primeiro: APP_1_8
        ? "In the app, every document you finish gets a stamp. Tap to press the first one."
        : "Every finished document is one step closer. Tap to stamp the first one.",
      mais: APP_1_8
        ? "One more? In the app, you stamp when the document is really ready."
        : "One more? In the app, you confirm point by point before calling a document ready.",
      completo: APP_1_8
        ? "The notebook is full. In the app, it fills up with your real documents, each at the right time."
        : "The notebook is full. In the app, you do the same with your real documents, each at the right time.",
      carimbar: "Stamp: {doc}",
      inteiro: "See the full notebook",
      recomecar: "Start again",
      pronto: "READY",
      capa: "Departure<br>notebook",
      rota: "Brazil → France",
      boaViagem: "Have a good trip!",
      casaPronta: "{doc}, ready",
      casaVazia: "{doc}, to prepare",
      dono: "This notebook belongs to",
      voce: "You",
      partida: "Planned departure",
      consulta: "Appointment",
      porVolta: "around {mes}",
      falta1: "1 stamp left to collect",
      faltam: "{n} stamps left to collect",
      todos: "All your stamps are here",
      conta: "{n} of 14 documents ready",
    },

    cartao: {
      virar: "Flip the card",
      frente: "See the front",
      titulo: "Consular appointment",
      nome: "Name",
      local: "Place",
      consulado: "French Consulate General in São Paulo",
      hora: "Time",
      nota: "Bring your booking confirmation.",
      levar: "What to bring",
      lista: ["Original passport", "2 recent ID photos", "Printed France-Visas form", "Copies of all documents", "Travel insurance (original)"],
      chegue: "Arrive 15 to 30 minutes early.",
    },

    globo: ["Brazil", "France"],

    tel: {
      aria: "Veasy app screen",
      abas: ["Home", "File", "Planning", "Profile"],
      ola: "Hello, João!",
      sousTitulo: "Continue preparing your file",
      programa: "Working Holiday Program",
      pontos: "3 points",
      verificar: "To verify",
      saber: "Good to know",
      passaporteTexto: "Your passport must be valid for at least 3 months after the planned end of your stay.",
      planejamento: "My WHV planning",
      etapa: "STEP 1 OF 3",
      prepare: "Prepare your file",
      prepareTexto: "Complete your priority documents to unlock consulate appointment booking.",
      prioritarios: "Priority documents",
      prioritariosTexto: "Complete these documents to unlock consulate appointment booking.",
      concluidos: "completed",
      continuar: "Continue",
      elegibilidade: "Check my eligibility",
      requisitos: "Pre-requisites",
      conforme: "Compliant",
      naoConforme: "Non compliant",
      validar: "Validate requirement",
      verificacao: "Verification",
      verificacaoTexto: "Answer all points to validate the requirement.",
      dossieTexto: "Find your uploaded documents and export your complete file.",
      concluido: "Completed",
      corrigir: "Corrections are needed.",
      tudo: "All",
      arquivos: "{n} files",
      confirmado: "CONFIRMED",
      agendada: "Your appointment is scheduled",
      quando: "{semana}, {dia} at {hora}",
      endereco: "Appointment address",
      esteMes: "Complete this month",
      proximoMes: "To plan for next month",
      levar: "What to prepare for your appointment",
      fazerAgora: "To do now",
      fazerEtapa: "To do now, step 1 of 3",
      nada: "3 points to check, nothing to upload.",
      comecar: "Start",
      desbloquear: "0 of 2 to unlock the appointment",
      desbloqueia: "Unlocks the appointment",
      partidaMes: "Departure: {mes}",
      minhaElegibilidade: "My eligibility",
      verifiquei: "I've verified everything",
      caderno: "Departure notebook",
      cadernoTexto: "4 of 14 documents ready",
      faltam10: "10 stamps left to collect",
      partidaPrevista: "Planned departure: {partida}",
      partidaEm: "Leaving in {partida}",
      noConsulado: "Consulate appointment",
      porVolta: "Around {mes}",
      estimativa: "This estimate helps you prepare your documents at the right time.",
      maisPerto: "Closer to your appointment",
      desde: "From {data}",
      anotada: "Your appointment is saved",
      toque: "Tap the card to flip it",
      lembretes: "Reminders are on",
      lembretesTexto: "30 days before, 7 days before and the day before",
    },
  },

  documentos: [
    { nome: "Passport", curto: "PASSPORT", pontos: ["Issued less than 10 years ago", "At least 2 blank pages", "Valid for 3 more months after your stay ends"], dica: "Keep the identity page and every page with visas or stamps to hand too." },
    { nome: "Identity document", curto: "ID CARD", pontos: ["Copy of your ID card (RG) or driving licence (CNH), still valid"], dica: "" },
    { nome: "Motivation letter", curto: "LETTER", pontos: ["Written in French", "Explains the purpose and length of your stay"], dica: "Talk about your latest diploma, the city where you want to live, what you want to discover and the work you're looking for." },
    { nome: "CV", curto: "CV", pontos: ["Written in French"], dica: "A DELF, DALF or TCF certificate shows your level. It helps, but it isn't required." },
    { nome: "Return declaration", curto: "RETURN", pontos: ["Signed and dated"], dica: "It's a sworn statement: you commit to leaving France when your visa ends." },
    { nome: "Criminal record", curto: "RECORD", pontos: ["Less than 3 months old on appointment day", "Clean record"], dica: "You request it online, on the Brazilian federal government's website. It usually takes 24 to 72 hours." },
    { nome: "Medical certificate", curto: "MEDICAL", pontos: ["Less than 3 months old on appointment day", "Signed by a doctor", "States that you're in good health and able to work"], dica: "Ask the doctor to write that you're able to work: that's what France-Visas asks for." },
    { nome: "Proof of funds", curto: "STATEMENTS", pontos: ["Balance above €2,500", "Statements for the last 3 months", "In your name"], dica: "The money for your flight is a separate amount, with its own proof." },
    { nome: "Funds for the flight", curto: "FLIGHT", pontos: ["Enough for a return ticket", "Separate from the €2,500", "In your name"], dica: "" },
    { nome: "Proof of address", curto: "ADDRESS", pontos: ["Less than 3 months old", "In your name, or with a statement from the person you live with"], dica: "An electricity, gas or phone bill works, or your rental contract." },
    { nome: "ID photos", curto: "PHOTOS", pontos: ["2 photos, 35×45 mm", "Less than 6 months old", "Light background, facing forward, no glasses"], dica: "" },
    { nome: "France-Visas form", curto: "FORM", pontos: ["Completed on the France-Visas website", "With the registration receipt at the end"], dica: "" },
    { nome: "Accommodation in France", curto: "HOUSING", pontos: ["A booking, or a statement from the person hosting you", "Matching your arrival dates"], dica: "There's no official length. Cover at least the first nights and choose a booking you can cancel." },
    { nome: "Insurance", curto: "INSURANCE", pontos: ["Valid for your whole stay and the whole Schengen area", "Covers illness, hospitalisation and repatriation", "Also covers maternity and disability"], dica: "The agreement sets no minimum amount. Some travel policies leave out maternity or disability." },
  ],
};

export default en;
