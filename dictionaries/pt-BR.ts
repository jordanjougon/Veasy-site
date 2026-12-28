import { APP_1_8 } from "@/lib/app-version";

// Le portugais sert de modèle : `fr.ts` et `en.ts` doivent avoir exactement les mêmes clés.
const pt = {
  metadata: {
    home: {
      title: "Veasy — Visto de férias-trabalho (PVT) para a França, passo a passo",
      description:
        "More e trabalhe na França por até 12 meses com o visto de férias-trabalho (PVT, working holiday). O Veasy mostra os 14 documentos, o que preparar e quando. Grátis para começar, no iPhone e no Android.",
    },
    pvtFrance: {
      title: "PVT França (visto working holiday): quem pode pedir, documentos e prazos — Veasy",
      description:
        "Guia do visto PVT França para brasileiros: quem pode pedir, os 14 documentos, quanto custa, quanto tempo leva e os erros que mais atrapalham.",
    },
    commentCaMarche: {
      title: "Como preparar seu dossiê PVT França passo a passo — Veasy",
      description:
        "Veja como o Veasy organiza o pedido do visto de férias-trabalho para a França: documentos prioritários, verificação ponto por ponto, planejamento e dia da consulta.",
    },
    telecharger: {
      title: "Baixar o Veasy — Checklist do PVT França no iPhone e no Android",
      description:
        "Baixe o Veasy, grátis para começar. A lista dos documentos do PVT França, o planejamento e o Modo descoberta para olhar tudo sem criar conta.",
    },
  },

  nav: {
    pular: "Ir para o conteúdo",
    marca: "Veasy, início",
    principal: "Principal",
    menu: "Menu",
    como: "Como funciona",
    visto: "O visto PVT",
    posso: "Posso ir?",
    baixarApp: "Baixar o app",
    baixar: "Baixar",
    idioma: "Idioma do site",
    rodape: "Rodapé",
    privacidade: "Privacidade",
    termos: "Termos de uso",
  },

  lojas: { appStore: "Baixar na", googlePlay: "Baixar no" },

  inicio: {
    abertura: "Abertura",
    persiana: "Levantar a persiana",
    h1: "E se você morasse na França?",
    guia: "O visto de férias-trabalho (PVT) deixa brasileiros de 18 a 30 anos viver e trabalhar lá por até 12 meses. O Veasy mostra o que preparar, e quando.",
    nota: "Grátis para começar. Explore sem criar conta.",
    definicaoTitulo: "Morar, viajar e trabalhar com um só visto",
    definicaoAntes: "PVT vem do francês ",
    definicaoDepois: ": um acordo entre o Brasil e a França para jovens que querem viver um tempo no outro país.",
    definicaoContrato:
      "Você não precisa de um contrato antes de embarcar. Chega, se instala e trabalha para pagar a estadia.",
    bilheteTitulo: "As regras cabem em um bilhete",
    brasil: "Brasil",
    franca: "França",
    regras: [
      ["Estadia", "Até 12 meses"],
      ["Idade", "18 a 30 anos"],
      ["Trabalho", "Permitido"],
      ["Dependentes", "Não podem ir"],
      ["Taxa do visto", "Gratuita"],
      ["Reserva a comprovar", "€ 2.500"],
      ["Vagas por ano", "Cerca de 500"],
      ["Quantas vezes", "Uma só"],
    ],
    fonteAntes: "Conferido em dezembro de 2026: ",
    fonteDecreto: "Decreto 9.342/2018",
    fonteE: " e ",
    fonteGoverno: "governo francês",

    possoTitulo: "Será que você pode ir?",
    possoGuia: "Cinco respostas. A cada uma, o avião chega mais perto de Paris.",
    possoNota: "Regras para passaporte brasileiro. O app também atende outras nove nacionalidades.",

    papeisTitulo: "São 14 documentos, cada um com a sua hora",
    papeisGuia: "Alguns valem só 3 meses. Se você pede cedo demais, precisa pedir de novo.",

    painelTitulo: "O Veasy coloca em ordem",
    painelGuia: "Em que mês você pretende partir? O painel usa os mesmos prazos que o app.",
    painelMeses: "Mês de partida",
    painelDica: "Toque em uma linha para ver o que o documento precisa ter.",
    painelApp: APP_1_8
      ? "No app, os lembretes chegam 30 dias antes, 7 dias antes e na véspera da consulta. E toda segunda-feira, um documento para preparar."
      : "No app, você anota a data da sua consulta e os documentos se organizam por prazo: este mês, no próximo, mais perto do dia.",
    painelBotao: APP_1_8 ? "Receber os lembretes no app" : "Montar meu planejamento",

    carimboTitulo: "Dê o seu primeiro carimbo",
    carimboAntes: "Página anterior",
    carimboDepois: "Próxima página",
    carimboFimTitulo: "Agora, o seu de verdade",
    carimboFimTexto: "Comece pelo passaporte: são três pontos para verificar e nada para enviar.",

    consultaTitulo: "No dia da consulta, você sabe o que levar",
    consultaGuia: APP_1_8
      ? "Você marca o horário no site do consulado e anota no Veasy. O app vira este cartão, com o endereço de um lado e a lista do outro. Antes do grande dia, você ensaia o atendimento em casa: os papéis para entregar, as digitais e uma pergunta."
      : "Você marca o horário no site do consulado e anota no Veasy. O app guarda a data e o endereço, e mostra o que levar no dia.",
    consultaTexto:
      "O pedido é feito no Brasil, em São Paulo, no Rio de Janeiro ou em Brasília, conforme onde você mora. A resposta costuma levar de 2 a 4 semanas.",

    ofertaTitulo: "Comece de graça, hoje",
    ofertaLista: APP_1_8
      ? [
          "A lista dos 14 documentos, com a explicação de cada um",
          "O planejamento, pela data da partida ou da consulta",
          "Os lembretes no celular",
          "O caderno de carimbos e o cartão da consulta",
          "A declaração de retorno, já preenchida e pronta para assinar",
          "Uma primeira análise de documento pela Veasy IA",
          "O ensaio do atendimento, até a primeira pergunta",
          "O Modo descoberta, para olhar tudo sem criar conta",
        ]
      : [
          "A lista dos 14 documentos, com a explicação de cada um",
          "A verificação ponto por ponto antes da consulta",
          "O planejamento, pela data da sua consulta",
          "Os seus arquivos guardados em um só lugar",
          "O Modo descoberta, para olhar tudo sem criar conta",
        ],
    premiumTitulo: "Veasy Premium, se você quiser",
    premiumTexto: APP_1_8
      ? "A Veasy IA lê seu passaporte, seu extrato bancário, seu seguro e sua carta, e diz o que corrigir. Ela também confere a foto, o currículo e suas cotações de seguro. Você ensaia o atendimento inteiro, com o balanço das suas respostas. As cartas para o médico e para o seu anfitrião ficam prontas para assinar. Você também recebe ajuda no formulário France-Visas e junta o dossiê em um único PDF. Um único pagamento por 12 meses, sem renovação automática, com o preço mostrado antes da compra."
      : "A Veasy IA confere sua foto, sua carta de motivação e seu currículo. Você também recebe ajuda para preencher o formulário France-Visas. Assinatura mensal ou de 3 meses, com o preço mostrado na loja antes da compra.",

    duvidasTitulo: "Antes de baixar",
    duvidasAntes: "As perguntas que chegam primeiro. As outras estão no ",
    duvidasLink: "guia do visto",
    duvidasDepois: ".",
    perguntas: [
      {
        p: "O app é pago?",
        r: APP_1_8
          ? "Preparar o dossiê é gratuito: lista, explicações, planejamento, lembretes, caderno e cartão da consulta. A primeira análise de documento e o começo do ensaio também são. O Premium é opcional."
          : "Preparar o dossiê é gratuito: lista, explicações, verificação dos pontos, planejamento e arquivos. O Premium é opcional.",
      },
      {
        p: "Preciso falar francês?",
        r: "Um certificado de francês ajuda, mas não é obrigatório. Já a carta de motivação e o currículo precisam estar em francês.",
      },
      {
        p: "Posso trabalhar assim que chegar?",
        r: "Sim. O visto autoriza o trabalho temporário para financiar a estadia, sem contrato assinado antes da viagem.",
      },
      {
        p: "E se eu quiser ficar mais de 12 meses?",
        r: "O PVT não pode ser prorrogado. Para continuar na França, é preciso pedir outro tipo de visto antes do vencimento.",
      },
      {
        p: "O Veasy é oficial?",
        r: "Não. É um app independente, que segue as regras públicas do France-Visas e do acordo entre o Brasil e a França. Quem decide sobre o visto é o consulado.",
      },
    ],
  },

  como: {
    h1: "Do primeiro documento ao dia da consulta",
    guia: "Role a página: o telefone mostra cada tela do app.",
    telas: APP_1_8
      ? [
          { tela: "inicio", t: "Ele diz por onde começar", p: "Você abre o app e vê uma coisa só: o próximo documento. O resto fica guardado por ordem, para fazer agora ou mais perto da consulta." },
          { tela: "documento", t: "Cada documento tem os seus pontos", p: "Validade, idioma, assinatura, tamanho da foto: o Veasy lista o que precisa estar certo e você confirma ponto por ponto. Para o passaporte são três, e nada para enviar. Se você quiser, a Veasy IA também pode ler o seu." },
          { tela: "caderno", t: "Pronto, ele ganha um carimbo", p: "O caderno de partida mostra o que já está feito e o que falta. Você folheia, toca em um espaço vazio e abre o documento." },
          { tela: "planejamento", t: "As datas se ajustam a você", p: "Indique o mês da partida e o app estima a consulta. Quando você tiver um horário de verdade, as datas mudam sozinhas." },
          { tela: "consulta", t: "O dia chega e nada falta", p: "Endereço, hora e o que levar ficam em um cartão. Os lembretes avisam 30 dias antes, 7 dias antes e na véspera. E, para chegar com calma, você ensaia o atendimento em casa." },
        ]
      : [
          { tela: "inicio", t: "Ele diz por onde começar", p: "O app mostra a sua etapa e os documentos prioritários: o passaporte e a identidade. Com os dois prontos, é hora de procurar um horário no consulado." },
          { tela: "documento", t: "Cada documento tem os seus pontos", p: "Validade, idioma, assinatura: o Veasy lista o que precisa estar certo e você confirma ponto por ponto. Para o passaporte são três, e nada para enviar." },
          { tela: "dossie", t: "Tudo fica no mesmo lugar", p: "Envie uma foto ou um PDF de cada documento. Você vê o que está concluído, o que falta corrigir e compartilha os arquivos quando precisar." },
          { tela: "planejamento", t: "As datas seguem a sua consulta", p: "Anote o dia da consulta e o app organiza o que preparar este mês e no próximo. Assim, nenhum documento vence antes da hora." },
          { tela: "consulta", t: "O dia chega e nada falta", p: "Data, hora e endereço ficam no planejamento, com a lista do que levar ao consulado." },
        ],
    cuidadoTitulo: "O que acontece com os seus documentos",
    cuidado: [
      ["Ficam em um espaço privado.", "A conexão é criptografada e outros usuários não têm acesso aos seus arquivos."],
      ["A IA só lê o que você mandar.", "A análise é opcional. Quando você pede, o arquivo vai para a Anthropic, a empresa de IA que usamos."],
      ["Você apaga quando quiser.", "A conta pode ser excluída dentro do app, no seu perfil."],
    ],
    duvidasTitulo: "Sobre o app",
    perguntas: [
      { p: "Preciso criar uma conta?", r: "Só para salvar. O Modo descoberta mostra os documentos e o planejamento sem e-mail nem senha." },
      {
        p: "O Veasy marca a consulta por mim?",
        r: APP_1_8
          ? "Não. Você marca no site do consulado e anota a data no app. A partir daí, o planejamento e os lembretes seguem a data real."
          : "Não. Você marca no site do consulado e anota a data no app. A partir daí, o planejamento segue a data real.",
      },
      {
        p: "O que o Premium acrescenta?",
        r: APP_1_8
          ? "A verificação do dossiê: 60 análises para comparar com as regras do visto seu passaporte, seu extrato bancário, seu seguro, sua carta e suas cotações de seguro. O ensaio completo do atendimento, com o balanço das suas respostas. As cartas para o médico e para o seu anfitrião, prontas para assinar. A Veasy IA também confere a foto, a carta de motivação e o currículo, até 30 vezes por mês. E ainda tem a ajuda no formulário France-Visas e o dossiê reunido em um PDF para imprimir. Você paga uma única vez por 12 meses: nada se renova automaticamente."
          : "A Veasy IA confere a foto, a carta de motivação e o currículo, com até 30 análises por mês. O Premium também ajuda a preencher o formulário France-Visas. A assinatura se renova sozinha e você cancela quando quiser.",
      },
      ...(APP_1_8
        ? [
            { p: "A Veasy IA pode errar?", r: "Pode. Ela lê datas, nomes e valores, e o Veasy avisa o que não conseguiu verificar. Releia sempre os seus documentos: quem decide é o consulado." },
            { p: "O ensaio mostra as perguntas reais do consulado?", r: "Não, são exemplos para você treinar. No dia, podem perguntar outra coisa, ou não perguntar nada. As suas respostas não são ouvidas nem enviadas." },
          ]
        : []),
      {
        p: "Funciona para outras nacionalidades?",
        r: "Sim. O app prepara o PVT para a França de quem tem passaporte do Brasil, da Argentina, da Austrália, do Canadá, do Chile, da Colômbia, do Equador, do México, do Peru ou do Uruguai.",
      },
    ],
  },

  visto: {
    h1: "O visto PVT para a França, sem enrolação",
    guia: "Quem pode pedir, o que reunir, quanto tempo leva. E onde conferir cada regra.",
    quemTitulo: "Quem pode pedir",
    quemTexto:
      "O programa nasceu de um acordo entre os dois países, em vigor no Brasil desde 2018. Ele serve para morar um tempo na França e trabalhar para pagar a estadia. Estudar também é possível, desde que não seja a atividade principal.",
    quemLink: "Fazer o teste em cinco perguntas",
    quemLista: [
      "Ter de 18 a 30 anos no dia do pedido",
      "Ter passaporte brasileiro válido e morar no Brasil",
      "Nunca ter usado o PVT na França",
      "Viajar sem filhos nem outros dependentes",
      "Comprovar € 2.500, além do valor da passagem",
      "Ter seguro para toda a estadia",
    ],
    etapasTitulo: "Do primeiro documento ao embarque",
    etapas: [
      ["3 meses antes da consulta", "Passaporte, RG ou CNH, carta de motivação, currículo e declaração de retorno. Nenhum deles depende da data da consulta."],
      ["2 meses antes", "Antecedentes criminais e atestado médico. Os dois precisam ter menos de 3 meses no dia da consulta."],
      ["1 mês antes", "Extratos bancários e comprovante de residência. Uma semana depois, as fotos."],
      ["Últimas 2 semanas", "Formulário France-Visas, hospedagem e seguro."],
      ["Consulta", "Você entrega o dossiê no consulado. A resposta costuma levar de 2 a 4 semanas."],
      ["Partida", "Na França, não há validação on-line nem visita ao OFII: o visto basta durante toda a sua validade."],
    ],
    etapasNota: "O consulado decide as datas de atendimento. Procure um horário cedo, mesmo com documentos por fazer.",
    docsTitulo: "Os 14 documentos",
    docsGuia: "Toque em um deles para ver o que precisa estar certo.",
    errosTitulo: "O que mais atrapalha",
    erros: [
      ["Pedir cedo demais.", "Antecedentes, atestado e extratos precisam ser recentes. Se a consulta é daqui a cinco meses, eles vencem antes."],
      ["Seguro incompleto.", "O acordo pede cobertura de doença, maternidade, invalidez, hospitalização e repatriação. Alguns seguros viagem deixam duas delas de fora."],
      ["Atestado genérico.", "O médico precisa escrever que você pode exercer uma atividade profissional, não só que está bem para viajar."],
      ["Dinheiro misturado.", "O valor da passagem é separado dos € 2.500. Os dois comprovantes vão no seu nome."],
    ],
    duvidasTitulo: "Perguntas sobre o visto",
    duvidasAntes: "A palavra final é sempre do ",
    duvidasDepois: " e do seu consulado.",
    perguntas: [
      { p: "Onde faço o pedido?", r: "No Brasil, nos serviços consulares da França em São Paulo, no Rio de Janeiro ou em Brasília, conforme onde você mora. O primeiro passo é o formulário do France-Visas." },
      { p: "Quanto custa?", r: "O visto é gratuito para brasileiros. Você precisa comprovar € 2.500 para o começo da estadia, mais o valor da passagem. Seguro, fotos e atestado ficam por sua conta." },
      { p: "Quanto tempo leva a resposta?", r: "O processamento costuma levar de 2 a 4 semanas. Vale fazer o pedido com folga antes da viagem." },
      { p: "Quantas vagas existem?", r: "Cerca de 500 por ano. Por isso, procure um horário no consulado o quanto antes." },
      { p: "Posso estudar com esse visto?", r: "Sim, desde que o estudo não seja a atividade principal. Para estudar em tempo integral, o caminho é o visto de estudante." },
      { p: "Posso viajar pela Europa?", r: "Sim. Com o visto válido, você circula pelo espaço Schengen em viagens curtas de turismo." },
      { p: "Já fiz o PVT em outro país. Posso pedir o da França?", r: "Sim. Ter participado do programa de outro país não impede o pedido. Só não pode ter usado antes o PVT francês." },
    ],
  },

  baixar: {
    h1: "Leve o seu dossiê no bolso",
    guia: "Grátis para começar, no iPhone e no Android. Em português, francês, inglês e espanhol.",
    qrAria: "Código QR para veasy.pro",
    qrTitulo: "Está no computador?",
    qrTexto: "Aponte a câmera do celular para abrir o site do Veasy nele.",
    primeirosTitulo: "Os seus primeiros dois minutos",
    primeiros: [
      ["Escolha o passaporte.", "O app carrega a lista certa para a sua nacionalidade."],
      ["Olhe sem criar conta.", "O Modo descoberta mostra os documentos e o planejamento."],
      [
        "Crie a conta quando quiser salvar.",
        APP_1_8 ? "Aí o caderno, os lembretes e o cartão da consulta são seus." : "Aí o dossiê e o planejamento são seus.",
      ],
    ],
  },

  fim: {
    titulo: "Comece pelo passaporte. O resto vem em ordem.",
    aviso:
      "O Veasy é um app independente. Não faz parte do France-Visas, dos consulados nem do governo francês. Ele ajuda a preparar o dossiê; quem decide sobre o visto é o consulado.",
    barra: "Grátis para começar",
  },

  // ─── Textes lus par les scènes animées, côté navigateur ──
  cenas: {
    dossie: "Meu dossiê",
    pastaConta: "<b>{n}</b> de 14 na pasta",
    juntar: "Juntar para mim",
    espalhar: "Espalhar de novo",

    datas: {
      meses: ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"],
      curtos: ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"],
      semana: ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"],
      primeiro: "1º",
      dia: "{d} de {mes}",
      longa: "{d} de {mes} de {ano}",
      mesAno: "{mes} de {ano}",
      mesCurto: "{mes}. de {ano}",
      carimbo: "{d} {mes}. {ano}",
      hora: "09:30",
    },

    painel: {
      colunas: ["Preparar", "Documento", "Validade"],
      agora: "AGORA",
      vale: "VALE {n} MESES",
      linhaAgora: "{doc}: preparar agora. Ver o que precisa ter",
      linhaDesde: "{doc}: preparar a partir de {data}. Ver o que precisa ter",
      apertado: "<b>O prazo é curto para {partida}.</b> Procure um horário no consulado agora mesmo e comece os documentos sem esperar.",
      estimativa: "<b>Partida em {partida}, consulta por volta de {mes}.</b> É uma estimativa: não espere essa data para procurar um horário no consulado.",
    },

    ficha: {
      fechar: "Fechar",
      agora: "Dá para preparar agora.",
      desde: "Para preparar a partir de {data}.",
      vale: "Vale {n} meses.",
      meses: "{n} meses",
      menosDe: "Menos de {n} meses no dia da consulta",
      botao: "Preparar no app",
    },

    teste: {
      voltar: "Voltar",
      avanco: "Avanço do teste",
      conta: "{n} de 5",
      idade: "Quantos anos você tem?",
      idadeAjuda: "Vale a idade no dia do pedido.",
      menos: "Um ano a menos",
      mais: "Um ano a mais",
      idadeAria: "Sua idade",
      continuar: "Continuar",
      sim: "Sim",
      nao: "Não",
      perguntas: [
        ["É a sua primeira vez no PVT da França?", "O programa de outro país não conta.", "O PVT francês só pode ser usado uma vez na vida."],
        ["Você vai sem filhos nem outros dependentes?", "O visto é individual.", "O acordo não permite levar dependentes."],
        ["Você mora no Brasil?", "O pedido é feito no consulado do lugar onde você mora.", "Pelo acordo, o brasileiro faz o pedido no Brasil. Se você mora em outro país, fale com o consulado da França antes de começar."],
        ["Você quer ficar até 12 meses?", "É a duração máxima, e ela não pode ser prorrogada.", "O PVT dura no máximo 12 meses. Para ficar mais tempo, é outro tipo de visto."],
      ],
      carimbo: "Pode pedir",
      passouTitulo: "Você atende aos critérios",
      passouTexto: "Agora é reunir os documentos, na ordem certa.",
      passouAviso: "Este teste é indicativo. Quem decide sobre o visto é o consulado.",
      passouBotao: "Ver os 14 documentos",
      refazer: "Refazer o teste",
      naoTitulo: "Por enquanto, este visto não é para você",
      jovem: "Você vai poder pedir quando fizer 18 anos.",
      velho: "O acordo vale até os 30 anos. Existem outros vistos, como o de estudante e o de trabalho.",
      naoAvisoAntes: "Este teste é indicativo. Confira a sua situação no ",
    },

    carimbo: {
      primeiro: APP_1_8
        ? "No app, cada documento pronto ganha um carimbo. Toque para bater o primeiro."
        : "Um documento pronto é um passo a mais. Toque para carimbar o primeiro.",
      mais: APP_1_8
        ? "Mais um? No app, você carimba quando o documento está mesmo pronto."
        : "Mais um? No app, você confirma ponto por ponto antes de dar um documento por pronto.",
      completo: APP_1_8
        ? "O caderno está completo. No app, ele se enche com os seus documentos de verdade, na hora certa de cada um."
        : "O caderno está completo. No app, você faz o mesmo com os seus documentos de verdade, na hora certa de cada um.",
      carimbar: "Carimbar: {doc}",
      inteiro: "Ver o caderno completo",
      recomecar: "Recomeçar",
      pronto: "PRONTO",
      capa: "Caderno<br>de partida",
      rota: "Brasil → França",
      boaViagem: "Boa viagem!",
      casaPronta: "{doc}, pronto",
      casaVazia: "{doc}, a preparar",
      dono: "Este caderno é de",
      voce: "Você",
      partida: "Partida prevista",
      consulta: "Consulta",
      porVolta: "por volta de {mes}",
      falta1: "Falta 1 carimbo",
      faltam: "Faltam {n} carimbos",
      todos: "Todos os carimbos estão aqui",
      conta: "{n} de 14 documentos prontos",
    },

    cartao: {
      virar: "Virar o cartão",
      frente: "Ver a frente",
      titulo: "Consulta consular",
      nome: "Em nome de",
      local: "Local",
      consulado: "Consulado Geral da França em São Paulo",
      hora: "Hora",
      nota: "Apresente a confirmação do seu agendamento.",
      levar: "O que levar",
      lista: ["Passaporte original", "2 fotos de identidade recentes", "Formulário France-Visas impresso", "Cópias de todos os documentos", "Seguro de viagem (original)"],
      chegue: "Chegue com 15 a 30 minutos de antecedência.",
    },

    globo: ["Brasil", "França"],

    // Écrans du téléphone : mots exacts de l'app (locales/pt.json)
    tel: {
      aria: "Tela do app Veasy",
      abas: ["Início", "Dossiê", "Planejamento", "Perfil"],
      ola: "Olá, João!",
      sousTitulo: "Continue a preparação do seu dossiê",
      programa: "Programa Férias-Trabalho",
      pontos: "3 pontos",
      verificar: "A verificar",
      saber: "Importante saber",
      passaporteTexto: "Seu passaporte deve ser válido por pelo menos 3 meses após o término previsto da sua estadia.",
      planejamento: "Meu planejamento PVT",
      // 1.7.1
      etapa: "ETAPA 1 DE 3",
      prepare: "Prepare o seu dossiê",
      prepareTexto: "Complete os documentos prioritários para desbloquear o agendamento consular.",
      prioritarios: "Documentos prioritários",
      prioritariosTexto: "Complete estes documentos para desbloquear o agendamento consular.",
      concluidos: "concluídos",
      continuar: "Continuar",
      elegibilidade: "Verificar minha elegibilidade",
      requisitos: "Pré-requisitos",
      conforme: "Conforme",
      naoConforme: "Não conforme",
      validar: "Validar exigência",
      verificacao: "Verificação",
      verificacaoTexto: "Responda a todos os pontos para validar a exigência.",
      dossieTexto: "Encontre os seus documentos enviados e exporte o seu dossiê completo.",
      concluido: "Concluído",
      corrigir: "Correções são necessárias.",
      tudo: "Tudo",
      arquivos: "{n} arquivos",
      confirmado: "CONFIRMADO",
      agendada: "Sua consulta está agendada",
      quando: "{semana}, {dia} às {hora}",
      endereco: "Endereço da consulta",
      esteMes: "A completar este mês",
      proximoMes: "A prever para o próximo mês",
      levar: "O que preparar para a sua consulta",
      // 1.8.0
      fazerAgora: "Para fazer agora",
      fazerEtapa: "Para fazer agora, etapa 1 de 3",
      nada: "3 pontos para verificar, nada para enviar.",
      comecar: "Começar",
      desbloquear: "0 de 2 para desbloquear o agendamento",
      desbloqueia: "Desbloqueia o agendamento",
      partidaMes: "Partida: {mes}",
      minhaElegibilidade: "Minha elegibilidade",
      verifiquei: "Verifiquei tudo",
      caderno: "Caderno de partida",
      cadernoTexto: "4 documentos prontos de 14",
      faltam10: "Faltam 10 carimbos",
      partidaPrevista: "Partida prevista: {partida}",
      partidaEm: "Partida em {partida}",
      noConsulado: "Consulta no consulado",
      porVolta: "Por volta de {mes}",
      estimativa: "Esta estimativa serve para preparar seus documentos no momento certo.",
      maisPerto: "Mais perto da consulta",
      desde: "A partir de {data}",
      anotada: "Consulta anotada",
      toque: "Toque no cartão para virá-lo",
      lembretes: "Lembretes ativados",
      lembretesTexto: "30 dias antes, 7 dias antes e na véspera",
    },
  },

  // Même ordre que lib/documents.ts. `curto` : 12 lettres au plus, pour le panneau sur mobile.
  documentos: [
    { nome: "Passaporte", curto: "PASSAPORTE", pontos: ["Emitido há menos de 10 anos", "Pelo menos 2 páginas em branco", "Válido por mais 3 meses depois do fim da estadia"], dica: "Separe também a página de identidade e todas as páginas com vistos ou carimbos." },
    { nome: "Documento de identidade", curto: "RG OU CNH", pontos: ["Cópia do RG ou da CNH, dentro da validade"], dica: "" },
    { nome: "Carta de motivação", curto: "MOTIVAÇÃO", pontos: ["Escrita em francês", "Explica o objetivo e a duração da estadia"], dica: "Fale do seu último diploma, da cidade onde quer ficar, do que quer conhecer e do trabalho que procura." },
    { nome: "Currículo", curto: "CURRÍCULO", pontos: ["Escrito em francês"], dica: "Um certificado DELF, DALF ou TCF mostra o seu nível. Ele ajuda, mas não é obrigatório." },
    { nome: "Declaração de retorno", curto: "RETORNO", pontos: ["Assinada e datada"], dica: "É uma declaração de honra: você se compromete a deixar a França quando o visto acabar." },
    { nome: "Antecedentes criminais", curto: "ANTECEDENTES", pontos: ["Menos de 3 meses no dia da consulta", "Certidão sem registros"], dica: "O pedido é feito pela internet, no site do Governo Federal. Costuma sair em 24 a 72 horas." },
    { nome: "Atestado médico", curto: "ATESTADO", pontos: ["Menos de 3 meses no dia da consulta", "Assinado por um médico", "Diz que você tem boa saúde e pode trabalhar"], dica: "Peça ao médico para escrever que você pode exercer uma atividade profissional: é o que o France-Visas pede." },
    { nome: "Comprovantes de recursos", curto: "EXTRATOS", pontos: ["Saldo acima de € 2.500", "Extratos dos últimos 3 meses", "No seu nome"], dica: "O dinheiro da passagem é outro valor, comprovado à parte." },
    { nome: "Recursos para a passagem", curto: "PASSAGEM", pontos: ["O suficiente para ida e volta", "Separado dos € 2.500", "No seu nome"], dica: "" },
    { nome: "Comprovante de residência", curto: "RESIDÊNCIA", pontos: ["Menos de 3 meses", "No seu nome, ou com a declaração de quem mora com você"], dica: "Serve conta de luz, gás ou telefone, ou o contrato de aluguel." },
    { nome: "Fotos de identidade", curto: "FOTOS", pontos: ["2 fotos de 35×45 mm", "Menos de 6 meses", "Fundo claro, rosto de frente, sem óculos"], dica: "" },
    { nome: "Formulário France-Visas", curto: "FORMULÁRIO", pontos: ["Preenchido no site do France-Visas", "Com o recibo de registro no final"], dica: "" },
    { nome: "Comprovante de hospedagem", curto: "HOSPEDAGEM", pontos: ["Uma reserva, ou a declaração de quem vai receber você", "Com as datas da sua chegada"], dica: "Não há duração oficial. Cubra pelo menos as primeiras noites e prefira uma reserva cancelável." },
    { nome: "Seguro", curto: "SEGURO", pontos: ["Vale para toda a estadia e todo o espaço Schengen", "Cobre doença, hospitalização e repatriação", "Cobre também maternidade e invalidez"], dica: "O acordo não fixa um valor mínimo. Alguns seguros viagem deixam maternidade ou invalidez de fora." },
  ],
};

export type Textos = typeof pt;
export default pt;
