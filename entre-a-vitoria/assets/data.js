/* =========================================================
   ENTRE A VITÓRIA E A GLÓRIA — conteúdo histórico do jogo
   Todo o texto do jogo fica aqui: personagens, fases,
   questões, decisões, fontes e reflexão final.
   Trechos de fontes antigas aparecem como PARÁFRASES,
   nunca como citações literais.
   ========================================================= */
window.EVG_DATA = (function () {
  "use strict";

  /* ---------------- PERSONAGENS ---------------- */
  const characters = [
    {
      id: "alcibiades",
      name: "Alcibíades",
      city: "Atenas",
      era: "c. 450–404 a.C.",
      role: "Político e estrategista",
      theme: "Riqueza, exibição pública e prestígio político",
      bio: "Aristocrata ateniense, rico e influente, criado sob a tutela de Péricles. Não era atleta: competiu em Olímpia como proprietário de cavalos. Seu caso permite discutir como a riqueza podia ser convertida em vitória, visibilidade e capital político.",
      facts: [
        "Em 416 a.C. inscreveu sete quadrigas em Olímpia, número que, segundo Tucídides, nenhum particular havia inscrito antes.",
        "As fontes divergem sobre as colocações: 1º, 2º e 4º lugares (Tucídides 6.16) ou 1º, 2º e 3º (Isócrates 16.34).",
        "Plutarco (Alc. 11–12) relata celebrações suntuosas em Olímpia, com apoio de cidades aliadas, e acusações de que uma das equipes não lhe pertencia.",
        "Em 415 a.C. foi acusado de sacrilégio e condenado em sua ausência: a glória olímpica não o protegeu na política."
      ],
      sources: "Tucídides 6.15–16; Plutarco, Vida de Alcibíades 11–12; Isócrates 16",
      notes: [
        "Alcibíades não era atleta: competia como dono de cavalos. Em Olímpia, o público vindo de muitas cidades gregas fazia do festival um palco privilegiado para quem queria ser visto.",
        "Nas provas equestres, quem recebia a coroa e a proclamação pública era o proprietário da equipe, não o condutor. A glória de Alcibíades dependia de recursos, não de esforço físico próprio.",
        "Esta é a fase de Alcibíades. As sete quadrigas de 416 a.C. são o exemplo mais citado de conversão de riqueza em visibilidade em Olímpia.",
        "Plutarco (Alc. 11) menciona um canto de vitória atribuído a Eurípides para celebrar esse triunfo. Cerca de vinte anos depois, o discurso Isócrates 16 ainda usava a vitória para defender sua memória.",
        "A trajetória de Alcibíades mostra os limites do prestígio: admirado por sua ostentação, também era visto com desconfiança. A glória olímpica não o tornou imune às acusações de 415 a.C."
      ]
    },
    {
      id: "milon",
      name: "Mílon",
      city: "Crotona",
      era: "séc. VI a.C.",
      role: "Lutador",
      theme: "Excelência atlética, fama e construção de lendas",
      bio: "Lutador de Crotona, cidade grega no sul da Itália (Magna Grécia). Tornou-se o atleta mais famoso de sua época, e sua fama atravessou séculos, transformando-se em lenda. Seu caso permite discutir a reputação construída pela excelência atlética repetida ao longo de décadas.",
      facts: [
        "A tradição lhe atribui seis vitórias olímpicas na luta, a primeira ainda na categoria de meninos, além de vitórias em outros grandes festivais.",
        "Crotona se destacou pelo número de vencedores olímpicos no período: a fama de um atleta podia se somar à de sua cidade.",
        "Pausânias (6.14.5–8) reúne histórias sobre sua força, como a de que ele mesmo teria carregado sua estátua até o santuário. São narrativas lendárias, a ler com cautela.",
        "Diodoro (12.9) o apresenta liderando tropas de Crotona contra Síbaris (510 a.C.), usando suas coroas olímpicas. A fonte é bem posterior aos fatos."
      ],
      sources: "Pausânias 6.14.5–8; Diodoro Sículo 12.9",
      notes: [
        "Mílon competia na luta (palé), disputada por atletas nus, como era costume grego. Crotona ficava na Magna Grécia: Olímpia reunia gregos de todo o Mediterrâneo.",
        "Vencer repetidas vezes, ao longo de décadas, ampliava a fama de Mílon. Cada nova proclamação em Olímpia lembrava ao mundo grego seu nome e o de sua cidade.",
        "Diferentemente das corridas de carros, a luta exigia o corpo do próprio atleta. Mesmo assim, treinar por anos e viajar até Olímpia exigia tempo e apoio que nem todos tinham.",
        "Pausânias conta que Mílon teria carregado ele mesmo sua estátua até o santuário. Histórias assim mostram a fama se transformando em lenda séculos depois.",
        "Segundo Diodoro, Mílon liderou tropas de Crotona usando suas coroas olímpicas. Prestígio esportivo e liderança cívica podiam se cruzar, mas a fonte é tardia e o episódio, discutido."
      ]
    },
    {
      id: "cinisca",
      name: "Cinisca",
      city: "Esparta",
      era: "séc. V–IV a.C.",
      role: "Proprietária de quadrigas",
      theme: "Gênero, propriedade e reconhecimento",
      bio: "Princesa espartana, filha do rei Arquídamo II e irmã do rei Agesilau II. Primeira mulher registrada como vencedora olímpica, pela vitória de suas quadrigas. Seu caso permite discutir gênero, propriedade, participação feminina e reconhecimento esportivo.",
      facts: [
        "Suas quadrigas venceram em Olímpia (datas tradicionalmente propostas: 396 e 392 a.C.).",
        "Ela não conduzia o carro: nas provas equestres, o vencedor proclamado era o proprietário.",
        "Mulheres casadas eram proibidas de assistir aos Jogos, segundo Pausânias (5.6.7).",
        "Xenofonte (Agesilau 9.6) e Plutarco (Agesilau 20) dizem que Agesilau a incentivou a criar cavalos para mostrar que essa vitória dependia de riqueza, não de virtude. Historiadores discutem essa leitura."
      ],
      sources: "Pausânias 3.8.1–2, 5.6.7 e 6.1.6; Xenofonte, Agesilau 9.6; Plutarco, Agesilau 20",
      notes: [
        "Segundo Pausânias (5.6.7), mulheres casadas não podiam assistir aos Jogos Olímpicos. Ainda assim, uma mulher podia ser proclamada vencedora como proprietária de cavalos.",
        "Cinisca é a primeira mulher registrada como vencedora olímpica. A vitória era dela porque os cavalos eram dela: o reconhecimento passava pela propriedade.",
        "Xenofonte e Plutarco afirmam que seu irmão Agesilau a incentivou a competir para mostrar que a vitória equestre dependia de riqueza. É a interpretação dessas fontes, não necessariamente a de Cinisca.",
        "Um monumento com estátuas de Cinisca, de seu carro e de seus cavalos foi erguido em Olímpia (Pausânias 6.1.6). A base, com inscrição em versos, foi encontrada por arqueólogos.",
        "O caso de Cinisca mostra que o reconhecimento olímpico podia alcançar uma mulher da elite pela via da propriedade, sem que isso significasse igualdade de participação para as mulheres gregas."
      ]
    }
  ];

  /* ---------------- INTRODUÇÃO HISTÓRICA ---------------- */
  const history = [
    { icon: "temple", title: "Onde", text: "Em Olímpia, santuário de Zeus no Peloponeso, administrado pela cidade de Élis." },
    { icon: "scroll", title: "Quando", text: "A cada quatro anos, no verão. A tradição antiga situava os primeiros Jogos em 776 a.C., data discutida pelos historiadores." },
    { icon: "torch", title: "Religião", text: "O festival incluía sacrifícios, procissões e oferendas a Zeus. Uma trégua sagrada protegia a viagem de atletas e espectadores." },
    { icon: "wreath", title: "Prêmio", text: "Uma coroa de oliveira silvestre (kótinos). O valor estava na honra e na proclamação pública do nome, do pai e da cidade do vencedor." },
    { icon: "horse", title: "Provas", text: "Corridas a pé (o estádio media cerca de 192 m), luta, pugilato, pancrácio, pentatlo e provas equestres com cavalos e carros." },
    { icon: "scales", title: "Juízes", text: "Os helanódicas, magistrados de Élis, fiscalizavam as provas. Multas por trapaça pagavam estátuas de Zeus, os Zanes." }
  ];

  /* ---------------- FASES ---------------- */
  const phases = [
    {
      n: 1, scene: "olimpia", place: "Olímpia · santuário de Zeus",
      title: "BEM-VINDO A OLÍMPIA",
      sub: "Religião, festival e o palco da fama",
      intro: [
        "Você chega a Olímpia, no Peloponeso. Entre oliveiras e os pinheiros do monte Crono, ergue-se o grande templo de Zeus.",
        "Peregrinos da Grécia continental, das ilhas, da Ásia Menor, da Sicília e do sul da Itália enchem o santuário. Antes de entender a vitória, é preciso entender o lugar."
      ],
      learn: ["O caráter religioso dos Jogos e o culto a Zeus", "Como o festival era organizado", "Por que Olímpia era um palco para o prestígio"],
      steps: ["q0"],
      summary: [
        "Os Jogos eram um festival religioso em honra de Zeus, organizado por Élis, e não um evento esportivo laico.",
        "Gregos de muitas cidades se reuniam ali: vencer em Olímpia era vencer diante de todo o mundo grego.",
        "A coroa de oliveira tinha valor simbólico; o prestígio vinha da honra e da proclamação pública."
      ]
    },
    {
      n: 2, scene: "estadio", place: "Olímpia · o estádio",
      title: "A COMPETIÇÃO E A GLÓRIA",
      sub: "Fama, honra e reconhecimento público",
      intro: [
        "No estádio, dezenas de milhares de espectadores se acomodam nos taludes de terra. Os juízes de Élis, vestidos de púrpura, observam a linha de partida.",
        "Uma corrida dura segundos. O que acontece depois da vitória pode durar gerações."
      ],
      learn: ["Fama, honra e premiações simbólicas", "A relação entre vitória, família e comunidade", "Decisão estratégica: a glória da cidade"],
      steps: ["q1", "q8", "d3"],
      summary: [
        "A vitória era individual, mas podia ser apropriada pela família e pela cidade.",
        "Honras cívicas, celebrações e poesia construíam a glória em rede.",
        "O atleta não era um representante oficial da cidade nos moldes das seleções modernas."
      ]
    },
    {
      n: 3, scene: "hipodromo", place: "Olímpia · o hipódromo",
      title: "RIQUEZA, ELITES E PRESTÍGIO",
      sub: "Estudo de caso: as quadrigas de Alcibíades",
      intro: [
        "No hipódromo, carros puxados por quatro cavalos disputam a prova mais cara e uma das mais prestigiosas do festival.",
        "Quem conduz o carro arrisca a vida. Quem é proclamado vencedor é o dono dos cavalos."
      ],
      learn: ["Estudo de caso: as sete quadrigas de Alcibíades (416 a.C.)", "Riqueza, desigualdade e acesso às competições", "Decisão estratégica: riqueza e prestígio"],
      steps: ["q2", "q4", "q5", "d2"],
      summary: [
        "As provas equestres exigiam grandes recursos e premiavam o proprietário, não o condutor.",
        "Alcibíades converteu riqueza em visibilidade e usou a vitória como argumento político.",
        "O prestígio não se convertia automaticamente em poder: podia gerar inveja e desconfiança."
      ]
    },
    {
      n: 4, scene: "atenas", place: "Atenas · a Acrópole",
      title: "MEMÓRIA E RECONHECIMENTO",
      sub: "Poesia, estátuas, inscrições e homenagens",
      intro: [
        "De volta à cidade, a vitória precisa ser lembrada. Poetas, escultores e oradores transformam um instante em memória.",
        "A pergunta desta fase é: quem controla a lembrança de uma vitória, e com que interesses?"
      ],
      learn: ["Píndaro, estátuas e inscrições", "Análise documental: Isócrates 16", "Decisão estratégica: a memória da vitória"],
      steps: ["q3", "q7", "d1"],
      summary: [
        "Odes, estátuas e inscrições transformavam um instante em memória duradoura.",
        "Essas formas de memória eram encomendadas, caras e elogiosas: devem ser lidas criticamente.",
        "Isócrates 16 mostra uma vitória sendo reutilizada como argumento cerca de vinte anos depois."
      ]
    },
    {
      n: 5, scene: "celebracao", place: "Olímpia · noite de celebração",
      title: "A CONQUISTA DA GLÓRIA",
      sub: "Desafio final: esporte, prestígio, riqueza, memória e poder",
      intro: [
        "Sob a lua cheia, o santuário celebra. Fitas e ramos são lançados sobre os vencedores.",
        "Chegou a hora de reunir tudo o que você descobriu e enfrentar o desafio final."
      ],
      learn: ["Os limites do prestígio: a crítica de Xenófanes", "Síntese final: esporte, prestígio, riqueza, memória e poder"],
      steps: ["q6", "qf"],
      summary: [
        "O valor da vitória era debatido: Xenófanes opõe a força atlética à sabedoria.",
        "A glória olímpica era um capital simbólico construído por muitos agentes, com acesso desigual."
      ]
    }
  ];

  /* ---------------- QUESTÕES E DECISÕES ----------------
     type: "question" (interpretação) | "document" (análise documental) | "decision"
     gain: pontos nos indicadores {esp, soc, cid} (abstração didática)
     fb: comentário específico para cada alternativa
  -------------------------------------------------------- */
  const steps = {
    q0: {
      type: "question", title: "O SANTUÁRIO DE ZEUS",
      context: "Os Jogos aconteciam a cada quatro anos no santuário de Zeus em Olímpia, organizados pela cidade de Élis. Havia sacrifícios, procissões e oferendas, e uma trégua sagrada buscava garantir a viagem segura de atletas e espectadores.",
      q: "Qual interpretação descreve melhor o caráter desses Jogos?",
      options: [
        "Eram uma competição esportiva laica, equivalente às Olimpíadas modernas, disputada por seleções nacionais.",
        "Eram um festival religioso pan-helênico, em que culto a Zeus, competição e exibição pública diante de gregos de muitas cidades estavam entrelaçados.",
        "Eram um evento organizado por Atenas para afirmar seu domínio sobre as demais cidades gregas.",
        "Eram uma cerimônia exclusivamente religiosa, na qual a vitória não tinha consequências sociais."
      ],
      correct: 1,
      fb: [
        "Esse é um anacronismo comum. Os Jogos antigos não eram laicos nem disputados por seleções nacionais.",
        "",
        "Os Jogos eram organizados por Élis, não por Atenas, e nenhuma cidade controlava o festival dessa forma.",
        "A dimensão religiosa era central, mas a vitória tinha forte repercussão social: fama, honras e memória."
      ],
      why: "Olímpia reunia culto e competição. As provas aconteciam num santuário, entre sacrifícios a Zeus, e diante de um público vindo de todo o mundo grego. É essa visibilidade pan-helênica que tornava a vitória tão valiosa. O vencedor era proclamado com seu nome, o nome do pai e o de sua cidade, mas não competia como membro de uma “seleção”.",
      source: "Pausânias, livro 5; Miller (2004); Nicholson (2025).",
      gain: { esp: 8, soc: 4, cid: 4 }, pts: 10
    },
    q1: {
      type: "question", title: "A VITÓRIA E A CIDADE",
      context: "Um atleta conquista uma vitória nos Jogos Olímpicos e, ao retornar à sua cidade, recebe homenagens públicas.",
      q: "Qual interpretação melhor explica esse reconhecimento?",
      options: [
        "A cidade reconhecia exclusivamente a capacidade física do atleta, sem atribuir significado coletivo à vitória.",
        "A conquista individual podia ser apresentada como motivo de orgulho coletivo, fortalecendo a imagem da comunidade.",
        "O atleta passava automaticamente a ocupar um cargo político.",
        "A vitória significava que a cidade havia conquistado autoridade sobre as demais cidades gregas."
      ],
      correct: 1,
      fb: [
        "A força importava, mas a cidade dava sentido coletivo à vitória: o arauto proclamava a cidade do vencedor, e as homenagens eram públicas.",
        "",
        "Não havia cargo automático. O prestígio esportivo podia ajudar uma carreira pública, mas nunca a garantia.",
        "Uma vitória atlética não dava autoridade política sobre outras cidades; o prestígio era simbólico."
      ],
      why: "A vitória era de um indivíduo, mas a proclamação em Olímpia associava seu nome ao da cidade de origem. A comunidade podia se apropriar desse prestígio com honras cívicas. Em Atenas, por exemplo, vencedores olímpicos recebiam refeições públicas no Pritaneu (inscrição IG I³ 131, séc. V a.C.). O atleta, porém, não era um representante oficial da cidade como numa seleção moderna.",
      source: "Xenófanes, fr. B2; IG I³ 131; Nicholson (2025).",
      gain: { esp: 4, soc: 4, cid: 12 }, pts: 10
    },
    q8: {
      type: "question", title: "QUEM REALMENTE CONQUISTAVA A GLÓRIA?",
      context: "Considere as seguintes situações:",
      list: [
        "Um atleta vence uma competição e recebe homenagens.",
        "Sua família utiliza a conquista como motivo de orgulho.",
        "Sua cidade celebra publicamente o resultado.",
        "Um poeta produz uma composição para eternizar a vitória."
      ],
      q: "O que essas situações demonstram?",
      options: [
        "A glória era uma conquista exclusivamente individual.",
        "O reconhecimento era construído por diferentes agentes e podia circular entre atleta, família e comunidade.",
        "A cidade era a única responsável pela vitória.",
        "A memória dos vencedores dependia exclusivamente de documentos oficiais."
      ],
      correct: 1,
      fb: [
        "As situações mostram vários agentes (família, cidade, poeta) participando da glória.",
        "",
        "A cidade celebrava, mas não era a única responsável: a vitória pertencia ao atleta ou ao dono dos cavalos.",
        "A memória dependia muito de poesia, estátuas e tradições, não apenas de documentos oficiais."
      ],
      why: "A glória era construída em rede. As odes de Píndaro costumam louvar, além do vencedor, seus pais, seus antepassados, sua cidade e os deuses. O prestígio circulava: a família reforçava sua posição, a cidade sua imagem, e o poeta também ganhava fama. Historiadores como Nicholson tratam essa celebração como parte da própria vitória.",
      source: "Píndaro, Odes Olímpicas; Kurke (1991); Nicholson (2025).",
      gain: { esp: 4, soc: 10, cid: 8 }, pts: 10
    },
    d3: {
      type: "decision", title: "DECISÃO 3 · A GLÓRIA DA CIDADE",
      context: "Um atleta da sua cidade conquistou uma vitória importante em Olímpia. A assembleia discute como a comunidade pode se apropriar simbolicamente dessa conquista.",
      q: "Qual caminho a sua equipe propõe?",
      options: [
        {
          icon: "kylix", label: "Conceder honras cívicas",
          desc: "Refeições públicas, lugar de honra nos espetáculos e presentes ao vencedor.",
          gain: { esp: 2, soc: 6, cid: 12 },
          possib: "Honras desse tipo são bem atestadas. Xenófanes (fr. B2) menciona lugar de honra, alimentação às custas da cidade e presentes. Em Atenas, a inscrição IG I³ 131 garante refeições no Pritaneu aos vencedores olímpicos.",
          limits: "As honras tinham custo para a cidade e eram contestadas: o próprio Xenófanes as considera injustas. Elas reconheciam o vencedor, mas não o transformavam em governante."
        },
        {
          icon: "torch", label: "Celebrar o retorno com festa e cortejo",
          desc: "Receber o vencedor com procissão, sacrifícios e celebração pública.",
          gain: { esp: 8, soc: 6, cid: 8 },
          possib: "Fontes posteriores descrevem recepções espetaculares. Diodoro (13.82) conta que Exéneto de Ácragas, vencedor em 412 a.C., entrou na cidade escoltado por trezentos carros puxados por cavalos brancos.",
          limits: "Festas desse porte dependiam da riqueza das elites locais e eram efêmeras: sem poesia, estátuas ou inscrições, a lembrança tendia a se apagar. O relato de Diodoro é muito posterior ao episódio."
        },
        {
          icon: "stele", label: "Registrar o nome do vencedor junto ao da cidade",
          desc: "Inscrições e dedicatórias que associam o vencedor à comunidade.",
          gain: { esp: 4, soc: 4, cid: 14 },
          possib: "O arauto já proclamava a cidade do vencedor em Olímpia, e as dedicatórias registravam essa associação de forma duradoura, ligando a glória individual à identidade cívica.",
          limits: "A apropriação era uma negociação, não um direito. Pausânias (6.13.1) conta que Ástilo de Crotona se fez proclamar siracusano em vitórias posteriores; em resposta, os crotoniatas derrubaram sua estátua."
        }
      ],
      just: {
        q: "Qual justificativa histórica sustenta melhor a escolha da equipe?",
        options: [
          "A cidade havia competido oficialmente em Olímpia, como uma seleção nacional moderna.",
          "A vitória era individual, mas a proclamação ligava o vencedor à sua cidade, e a comunidade podia transformá-la em orgulho coletivo por meio de honras, celebrações e registros.",
          "Ao homenagear o atleta, a cidade passava a dominar as cidades dos atletas derrotados."
        ],
        correct: 1,
        fb: [
          "Anacronismo: não havia seleções. Os atletas competiam como indivíduos, ainda que proclamados com o nome de sua cidade.",
          "",
          "A vitória não conferia domínio político sobre outras cidades: o prestígio era simbólico."
        ],
        why: "As três vias são historicamente plausíveis e podiam se combinar. Em todas, a lógica é a mesma: uma conquista individual era reapropriada pela comunidade, que a transformava em prestígio coletivo.",
        gain: { esp: 2, soc: 4, cid: 6 }
      }
    },
    q2: {
      type: "document", title: "O CASO DE ALCIBÍADES",
      doc: {
        label: "Tucídides, História da Guerra do Peloponeso 6.16",
        kind: "Fonte antiga · discurso composto pelo historiador (séc. V a.C.)",
        text: "Em um discurso à Assembleia de Atenas em 415 a.C., redigido por Tucídides, Alcibíades afirma que sua participação em Olímpia (sete carros, número que nenhum particular havia inscrito antes, com o 1º, o 2º e o 4º lugares) fez os gregos imaginarem Atenas mais poderosa do que era. Ele sustenta que feitos assim trazem honra e, ao mesmo tempo, transmitem uma impressão de poder."
      },
      context: "Em 416 a.C., Alcibíades inscreveu sete quadrigas nos Jogos Olímpicos.",
      q: "Qual aspecto dessa participação evidencia a relação entre esporte, riqueza e poder?",
      options: [
        "A competição permitia que qualquer cidadão conquistasse riqueza sem investimento prévio.",
        "A participação em corridas de quadrigas exigia recursos consideráveis, permitindo que a riqueza fosse exibida publicamente e convertida em prestígio.",
        "A vitória nas corridas garantia a eleição imediata para cargos públicos.",
        "A participação demonstrava que as competições equestres eram acessíveis igualmente a todos os grupos sociais."
      ],
      correct: 1,
      fb: [
        "Ao contrário: as corridas de carros exigiam enorme investimento prévio em cavalos, tratadores, condutores e viagens.",
        "",
        "Não havia eleição automática. Alcibíades precisou usar a vitória como argumento, o que mostra que ela tinha de ser defendida politicamente.",
        "As provas equestres eram justamente as mais restritas, acessíveis a quem tinha grande riqueza."
      ],
      why: "Sete quadrigas representavam um gasto imenso e visível. Como o título de vencedor nas provas equestres cabia ao proprietário, a riqueza podia ser convertida em vitória e em prestígio. As fontes divergem nos detalhes: Tucídides fala em 1º, 2º e 4º lugares, Isócrates (16.34) em 1º, 2º e 3º, e Plutarco (Alc. 11) registra a divergência.",
      source: "Tucídides 6.16; Isócrates 16.34; Plutarco, Alc. 11.",
      gain: { esp: 6, soc: 10, cid: 4 }, pts: 10
    },
    q4: {
      type: "question", title: "ESPORTE E DESIGUALDADE SOCIAL",
      context: "A preparação de atletas para competições importantes podia exigir tempo, treinamento e recursos financeiros. As corridas de cavalos, em particular, dependiam de investimentos elevados.",
      q: "O que essa realidade permite compreender?",
      options: [
        "A participação esportiva era completamente independente da posição econômica.",
        "As competições podiam reproduzir desigualdades sociais, pois determinados eventos favoreciam quem possuía maiores recursos.",
        "Todos os atletas pertenciam necessariamente à aristocracia.",
        "A riqueza era irrelevante para a obtenção de reconhecimento esportivo."
      ],
      correct: 1,
      fb: [
        "A posição econômica pesava: tempo livre para treinar, viagens e, nas provas equestres, criação de cavalos custavam caro.",
        "",
        "Nem todos eram aristocratas: há atletas de origem modesta, e algumas cidades apoiavam seus competidores. A desigualdade era forte, mas não absoluta.",
        "A riqueza era decisiva sobretudo nas provas equestres, em que o dono dos cavalos era o vencedor."
      ],
      why: "As competições podiam reproduzir hierarquias sociais. As provas equestres eram praticamente reservadas às elites, e mesmo nas provas atléticas o treino exigia tempo e recursos. O discurso Isócrates 16 chega a dizer que Alcibíades preferiu as corridas de carros porque alguns atletas das provas de ginástica eram de origem humilde, um indício de como a elite usava o esporte para se distinguir. Historiadores debatem até que ponto as provas atléticas se abriram a não aristocratas.",
      source: "Isócrates 16.33; Golden (1998); Nicholson (2005).",
      gain: { esp: 8, soc: 8, cid: 2 }, pts: 10
    },
    q5: {
      type: "question", title: "PRESTÍGIO COMO INSTRUMENTO POLÍTICO",
      context: "Imagine que um cidadão ateniense utilize sua participação nos Jogos Olímpicos para fortalecer sua imagem diante de outros cidadãos.",
      q: "Qual interpretação histórica podemos construir?",
      options: [
        "O esporte e a política eram esferas completamente isoladas.",
        "O reconhecimento esportivo podia ser mobilizado como recurso simbólico para ampliar a influência pública.",
        "A vitória esportiva garantia legitimidade política incontestável.",
        "Os Jogos proibiam qualquer associação entre prestígio individual e vida pública."
      ],
      correct: 1,
      fb: [
        "O caso de Alcibíades mostra o contrário: ele usou a vitória em um debate na Assembleia.",
        "",
        "Legitimidade “incontestável” é exagero: o prestígio gerava admiração, mas também inveja e desconfiança.",
        "Não havia tal proibição: os vencedores eram proclamados publicamente, com nome e cidade."
      ],
      why: "O prestígio esportivo funcionava como capital simbólico que podia ser mobilizado na vida pública. Mas não se convertia automaticamente em poder. Tucídides (6.15) registra que muitos atenienses viam o estilo de vida de Alcibíades com desconfiança e temiam que ele aspirasse à tirania.",
      source: "Tucídides 6.15–16; Nicholson (2025).",
      gain: { esp: 2, soc: 12, cid: 6 }, pts: 10
    },
    d2: {
      type: "decision", title: "DECISÃO 2 · A RIQUEZA E O PRESTÍGIO",
      context: "Uma família aristocrática deseja demonstrar sua influência por meio das competições equestres em Olímpia. Ela tem recursos, mas precisa decidir como empregá-los.",
      q: "Como a família deve usar sua riqueza?",
      options: [
        {
          icon: "horse", label: "Inscrever várias quadrigas",
          desc: "Ocupar a pista com muitas equipes, como fez Alcibíades em 416 a.C.",
          gain: { esp: 8, soc: 12, cid: 4 },
          possib: "Maximiza a visibilidade e as chances de vitória. Tucídides (6.16) mostra Alcibíades apresentando essa ostentação como prova do poder de Atenas.",
          limits: "A ostentação podia despertar inveja e suspeita. Tucídides (6.15) diz que muitos atenienses temiam as ambições de Alcibíades por causa de seu estilo de vida."
        },
        {
          icon: "wheel", label: "Investir em uma única equipe de excelência",
          desc: "Os melhores cavalos e um condutor experiente.",
          gain: { esp: 10, soc: 8, cid: 4 },
          possib: "O título de vencedor cabia ao proprietário, não ao condutor. Uma vitória bem preparada já garantia a proclamação pública do nome da família.",
          limits: "Mesmo uma única quadriga exigia grandes recursos (cavalos, tratadores, viagem). O espetáculo é menor, e a vitória, menos garantida."
        },
        {
          icon: "kylix", label: "Promover uma celebração generosa",
          desc: "Banquete público e sacrifícios em Olímpia após a vitória.",
          gain: { esp: 4, soc: 10, cid: 8 },
          possib: "Plutarco (Alc. 12) relata que, após a vitória de Alcibíades, cidades aliadas como Éfeso e Quios contribuíram para celebrações suntuosas em Olímpia. A festa ampliava o alcance do prestígio.",
          limits: "A fronteira entre glória pessoal e glória cívica ficava borrada, o que podia gerar críticas. Plutarco escreve cerca de cinco séculos depois e tem objetivos morais."
        }
      ],
      just: {
        q: "Qual justificativa histórica sustenta melhor a escolha da equipe?",
        options: [
          "A riqueza comprava automaticamente a vitória e o poder político.",
          "As provas equestres exigiam grandes recursos e davam ao proprietário o título de vencedor; a exibição de riqueza podia gerar prestígio, mas também inveja e desconfiança.",
          "Os gastos com cavalos não tinham relação com a imagem pública da família."
        ],
        correct: 1,
        fb: [
          "Exagero: a vitória não era garantida, e o prestígio não se convertia automaticamente em poder.",
          "",
          "Ao contrário: a exibição pública de riqueza era parte central da imagem da família."
        ],
        why: "As três estratégias são plausíveis e foram combinadas por famílias ricas. O ponto comum é que a riqueza só se tornava prestígio quando era exibida publicamente, com os riscos políticos que essa exibição trazia.",
        gain: { esp: 2, soc: 6, cid: 2 }
      }
    },
    q3: {
      type: "document", title: "A CONSTRUÇÃO DA MEMÓRIA",
      doc: {
        label: "Píndaro, Odes Olímpicas (séc. V a.C.) · Pausânias, Descrição da Grécia, livro 6 (séc. II d.C.)",
        kind: "Fontes antigas · poesia de encomenda e relato de viagem",
        text: "Píndaro compôs odes de vitória (epinícios) por encomenda, para serem cantadas por coros. Elas louvam o vencedor, sua família, sua cidade e os deuses, e voltam com frequência à ideia de que, sem o canto, os grandes feitos caem no esquecimento (por exemplo, na Olímpica 10). Séculos depois, Pausânias percorreu Olímpia e listou dezenas de estátuas de vencedores que ainda podia ver no santuário."
      },
      context: "Poetas como Píndaro produziam composições celebrando as conquistas de atletas. Estátuas e inscrições também registravam suas vitórias.",
      q: "Qual era a função social dessas manifestações?",
      options: [
        "Registrar exclusivamente os resultados técnicos das competições.",
        "Substituir os relatos históricos produzidos pelas cidades.",
        "Transformar uma conquista passageira em memória duradoura, reforçando a reputação do vencedor.",
        "Impedir que outros atletas fossem lembrados."
      ],
      correct: 2,
      fb: [
        "As odes quase não descrevem a prova em si: falam de mitos, família, cidade e deuses.",
        "Elas não substituíam outros relatos; eram uma forma de memória celebrativa e encomendada.",
        "",
        "Muitos vencedores eram lembrados: a memória de um não apagava a dos outros."
      ],
      why: "A vitória durava um instante; odes, estátuas e inscrições a prolongavam. Mas eram produções encomendadas e caras, que apresentavam o vencedor de forma elogiosa, não registros neutros. Pausânias escreveu cerca de seis séculos depois de Píndaro e mostra o que ainda restava dessa memória no santuário.",
      source: "Píndaro, Olímpica 10; Pausânias, livro 6; Kurke (1991).",
      gain: { esp: 8, soc: 8, cid: 6 }, pts: 10
    },
    q7: {
      type: "document", title: "ANÁLISE DOCUMENTAL",
      doc: {
        label: "Isócrates, Sobre a equipe de cavalos (Discurso 16), c. 397 a.C.",
        kind: "Fonte antiga · discurso judicial de defesa",
        text: "Discurso escrito por Isócrates para o filho de Alcibíades, que defendia a memória do pai em um processo. O orador afirma que Alcibíades, vendo que o festival de Olímpia era admirado por todos e que os vencedores tornavam famosas as suas cidades, decidiu competir nas corridas de carros, e não nas provas atléticas, porque alguns atletas eram de origem humilde. Diz ainda que ele inscreveu mais equipes do que as maiores cidades e obteve os primeiros lugares (16.32–34)."
      },
      context: "No discurso “Sobre a equipe de cavalos” (Isócrates 16), a defesa de Alcibíades, feita por seu filho, apresenta a participação olímpica do pai como demonstração de riqueza, poder e projeção pública.",
      q: "Por que a vitória esportiva poderia ser utilizada como argumento em um discurso político?",
      options: [
        "Porque o resultado esportivo comprovava que o vencedor possuía competência para governar.",
        "Porque a competição oferecia uma oportunidade pública de demonstrar recursos, capacidade e prestígio, elementos que poderiam favorecer a imagem política.",
        "Porque os discursos políticos eram obrigatoriamente realizados durante as competições.",
        "Porque os vencedores recebiam autoridade sobre as cidades adversárias."
      ],
      correct: 1,
      fb: [
        "Vencer uma corrida de carros não provava capacidade de governar: o argumento era de prestígio, não de competência técnica.",
        "",
        "Discursos políticos e judiciais aconteciam nas instituições da cidade (Assembleia, tribunais), não durante as provas.",
        "Vencedores não recebiam autoridade sobre outras cidades."
      ],
      why: "Diante de um júri ateniense, lembrar a vitória olímpica era lembrar um feito público que teria honrado toda a cidade. O argumento transforma a riqueza gasta em cavalos em serviço prestado a Atenas. Como fonte, o discurso é parcial: foi escrito para defender Alcibíades, por seu filho, cerca de vinte anos depois da vitória.",
      source: "Isócrates 16.32–35; Nicholson (2025).",
      gain: { esp: 4, soc: 10, cid: 8 }, pts: 10
    },
    d1: {
      type: "decision", title: "DECISÃO 1 · A MEMÓRIA DA VITÓRIA",
      context: "Um atleta conquistou uma vitória em Olímpia. A família e os amigos dele querem que essa vitória não seja esquecida.",
      q: "Como a sua equipe propõe preservar essa memória?",
      options: [
        {
          icon: "lyre", label: "Encomendar uma composição poética",
          desc: "Um epinício, como os de Píndaro, cantado por um coro.",
          gain: { esp: 6, soc: 12, cid: 6 },
          possib: "As odes louvavam o vencedor, a família, os antepassados e a cidade, e podiam ser cantadas de novo em outras ocasiões. Píndaro insiste que o canto salva os feitos do esquecimento.",
          limits: "Era caro e acessível sobretudo às famílias ricas. O poema seguia as convenções do elogio e os interesses de quem pagava: não é um relato neutro."
        },
        {
          icon: "statue", label: "Propor uma homenagem pública com estátua",
          desc: "Uma estátua do vencedor no santuário ou na cidade.",
          gain: { esp: 10, soc: 6, cid: 8 },
          possib: "Olímpia ficou repleta de estátuas de vencedores: Pausânias (livro 6) ainda via dezenas delas no séc. II d.C. Uma estátua no santuário era vista por gregos de muitas cidades.",
          limits: "Exigia muitos recursos, de quem quer que pagasse (vencedor, família ou cidade). Muitas estátuas se perderam, e o que sabemos depende de relatos tardios como o de Pausânias."
        },
        {
          icon: "bema", label: "Usar a conquista em discursos públicos",
          desc: "Lembrar a vitória na Assembleia ou nos tribunais.",
          gain: { esp: 2, soc: 10, cid: 10 },
          possib: "Tucídides (6.16) e Isócrates (16) mostram a vitória de Alcibíades sendo lembrada como serviço à cidade e prova de poder.",
          limits: "A memória se torna argumento e fica exposta a disputas: pode ser contestada pelos adversários. O prestígio não protegeu Alcibíades das acusações de 415 a.C."
        }
      ],
      just: {
        q: "Qual justificativa histórica sustenta melhor a escolha da equipe?",
        options: [
          "Qualquer forma de homenagem garantia que o vencedor jamais seria esquecido.",
          "Cada meio transformava a vitória em memória de modo diferente, dependia de recursos e de quem a promovia, e tinha alcance e limites próprios.",
          "Bastava registrar o resultado técnico da prova, como fazem as súmulas esportivas modernas."
        ],
        correct: 1,
        fb: [
          "Exagero: muitas homenagens se perderam, e a memória precisava ser mantida e transmitida.",
          "",
          "Anacronismo: a memória dos vencedores era celebrativa e simbólica, não um registro técnico de resultados."
        ],
        why: "Poesia, estátua e discurso são vias historicamente atestadas e podiam se somar. Nenhuma era neutra: todas dependiam de recursos e de interesses, e por isso precisam ser lidas com olhar crítico.",
        gain: { esp: 2, soc: 4, cid: 4 }
      }
    },
    q6: {
      type: "document", title: "OS LIMITES DO PRESTÍGIO ESPORTIVO",
      doc: {
        label: "Xenófanes de Cólofon, fragmento B2 (Diels-Kranz), séc. VI a.C.",
        kind: "Fonte antiga · poema elegíaco, preservado por Ateneu (Deipnosofistas 10.413f–414c)",
        text: "Xenófanes observa que quem vence em Olímpia (na corrida, no pentatlo, na luta, no pugilato, no pancrácio ou com cavalos) recebe dos concidadãos grande glória, lugar de honra nos espetáculos, alimentação às custas da cidade e presentes. Ele argumenta que isso não é justo: sua sabedoria valeria mais do que a força de homens e cavalos, pois a vitória de um atleta não torna a cidade mais bem governada nem enche os seus celeiros."
      },
      context: "O filósofo Xenófanes criticou a valorização excessiva dos vencedores esportivos, argumentando que a força física não necessariamente produzia benefícios tão importantes para a cidade quanto a sabedoria.",
      q: "O que essa crítica revela?",
      options: [
        "Não existia reconhecimento social dos atletas.",
        "A sociedade grega possuía uma visão inteiramente uniforme sobre a importância das competições.",
        "O prestígio esportivo era valorizado, mas também podia ser questionado diante de outras concepções de excelência e utilidade pública.",
        "Os Jogos Olímpicos haviam perdido completamente sua importância religiosa."
      ],
      correct: 2,
      fb: [
        "O fragmento mostra o contrário: as honras existiam e eram grandes, e é por isso que Xenófanes as critica.",
        "A própria crítica mostra que havia debate; a visão não era uniforme.",
        "",
        "O fragmento não trata da dimensão religiosa, que continuou central por séculos."
      ],
      why: "A crítica de Xenófanes é também um testemunho: para criticar as honras, ele as descreve. Ela revela que o prestígio atlético convivia com outras concepções de excelência (aretê) e de utilidade pública, como a sabedoria. Outros autores, como Eurípides, retomaram críticas semelhantes.",
      source: "Xenófanes, fr. B2 DK; Golden (1998).",
      gain: { esp: 10, soc: 4, cid: 8 }, pts: 10
    },
    qf: {
      type: "question", title: "DESAFIO FINAL · SÍNTESE",
      context: "Ao longo da jornada você viu a coroa de oliveira, as quadrigas de Alcibíades, as odes, as estátuas, as honras cívicas e as críticas de Xenófanes.",
      q: "Qual síntese responde melhor à pergunta: como as vitórias olímpicas construíam a reputação de atletas e cidades?",
      options: [
        "A vitória valia por si mesma: a coroa de oliveira era o único reconhecimento e encerrava o assunto.",
        "A vitória era um capital simbólico: transformada em memória e em honras, circulava entre atleta, família e cidade e podia ser usada politicamente, com acesso desigual e valor contestado.",
        "A vitória garantia automaticamente riqueza e cargos políticos ao vencedor.",
        "A vitória pertencia apenas à cidade, que competia oficialmente por meio de seus atletas, como as seleções modernas."
      ],
      correct: 1,
      fb: [
        "A coroa era o prêmio em Olímpia, mas o reconhecimento continuava depois: honras, odes, estátuas, discursos.",
        "",
        "Nada era automático: o prestígio precisava ser celebrado, lembrado e defendido, e podia ser contestado.",
        "Anacronismo: os atletas não competiam como seleções, embora fossem proclamados com o nome de sua cidade."
      ],
      why: "Esta é a resposta ao problema central da pesquisa. Produzida num festival religioso diante de todo o mundo grego, a vitória era transformada em memória por poetas, escultores e inscrições, apropriada por famílias e cidades e mobilizada em disputas políticas. O acesso a ela dependia de recursos, sobretudo nas provas equestres, e seu valor era debatido.",
      source: "Síntese das fontes do jogo; Nicholson (2025).",
      gain: { esp: 12, soc: 12, cid: 12 }, pts: 20
    }
  };

  /* ---------------- CONQUISTAS ---------------- */
  const achievements = [
    { id: "coroa", icon: "wreath", name: "Coroa de Oliveira", desc: "Primeira vitória: a primeira resposta correta." },
    { id: "conhecedor", icon: "scroll", name: "Conhecedor de Olímpia", desc: "Cinco questões respondidas corretamente." },
    { id: "cidade", icon: "column", name: "Glória da Cidade", desc: "Os três desafios estratégicos concluídos." },
    { id: "lenda", icon: "wreathGold", name: "Lenda Olímpica", desc: "A jornada inteira concluída." },
    { id: "leitor", icon: "lens", name: "Leitor de Fontes", desc: "As quatro análises documentais corretas." },
    { id: "juizo", icon: "scales", name: "Juízo Histórico", desc: "As três justificativas bem fundamentadas." }
  ];

  /* ---------------- NARRATIVA DE ABERTURA ---------------- */
  const narrative = [
    { scene: "olimpia", text: "Peloponeso, Grécia Antiga. Na planície do rio Alfeu, o santuário de Zeus em Olímpia se enche de peregrinos, atletas, treinadores, poetas e mercadores." },
    { scene: "estadio", text: "Por alguns dias, o mundo grego se observa. Corredores, lutadores e cavalos disputam uma coroa feita de ramos de oliveira." },
    { scene: "celebracao", text: "Mas a vitória não terminava quando a prova acabava. Ela podia virar canto, estátua, honra pública, argumento político e motivo de disputa." },
    { scene: "atenas", text: "Sua missão: descobrir como uma vitória olímpica construía a reputação de atletas, famílias e cidades. Reúna sua equipe e escolha um guia histórico." }
  ];

  /* ---------------- FONTES E BIBLIOGRAFIA ---------------- */
  const sources = {
    ancient: [
      {
        author: "Píndaro", work: "Odes Olímpicas", date: "séc. V a.C.",
        about: "Poeta de Tebas (c. 518–438 a.C.). Compôs epinícios, odes encomendadas para celebrar vencedores dos grandes festivais. As 14 Odes Olímpicas louvam o vencedor, sua família, sua cidade e os deuses.",
        use: "Fase 4 (memória) e a questão sobre quem conquistava a glória.",
        care: "São poemas de elogio encomendados: revelam valores e expectativas das elites, não relatos neutros das provas.",
        ref: "PINDAR. Olympian Odes. Pythian Odes. Ed. e trad. William H. Race. Cambridge, MA: Harvard University Press, 1997 (Loeb Classical Library, 56)."
      },
      {
        author: "Plutarco", work: "Vida de Alcibíades", date: "c. 100 d.C.",
        about: "Biógrafo grego (c. 46–120 d.C.). Os capítulos 11 e 12 tratam da vitória olímpica de Alcibíades, das celebrações e das controvérsias sobre suas equipes.",
        use: "Fase 3 e a ficha de Alcibíades.",
        care: "Fonte tardia, escrita cerca de cinco séculos depois dos fatos, que reúne tradições anteriores e tem objetivos morais.",
        ref: "PLUTARCH. Lives, vol. IV: Alcibiades and Coriolanus, Lysander and Sulla. Trad. Bernadotte Perrin. Cambridge, MA: Harvard University Press, 1916 (Loeb Classical Library, 80)."
      },
      {
        author: "Isócrates", work: "Sobre a equipe de cavalos (Discurso 16)", date: "c. 397 a.C.",
        about: "Orador ateniense (436–338 a.C.). Discurso judicial escrito para o filho de Alcibíades, que defendia a memória do pai. Os parágrafos 32 a 35 tratam da vitória olímpica.",
        use: "Fase 4 (análise documental) e Fase 3 (desigualdade).",
        care: "Texto de defesa, parcial, escrito cerca de vinte anos depois da vitória.",
        ref: "ISOCRATES. Isocrates, vol. III. Trad. La Rue Van Hook. Cambridge, MA: Harvard University Press, 1945 (Loeb Classical Library, 373)."
      },
      {
        author: "Xenófanes", work: "Fragmento B2", date: "séc. VI a.C.",
        about: "Poeta e pensador de Cólofon (c. 570–475 a.C.). O fragmento, em versos elegíacos, foi preservado por Ateneu (Deipnosofistas 10.413f–414c).",
        use: "Fase 5 (os limites do prestígio).",
        care: "Conhecemos apenas fragmentos de sua obra. O texto mostra uma voz crítica, mas também confirma a existência das honras que critica.",
        ref: "DIELS, Hermann; KRANZ, Walther. Die Fragmente der Vorsokratiker. 6. ed. Berlim: Weidmann, 1951–1952, fr. 21 B2."
      },
      {
        author: "Pausânias", work: "Descrição da Grécia", date: "séc. II d.C.",
        about: "Viajante grego. Os livros 5 e 6 descrevem Olímpia e listam as estátuas de vencedores que ele viu no santuário. Também trata de Mílon (6.14), de Cinisca (3.8; 6.1) e da proibição de mulheres casadas (5.6.7).",
        use: "Fase 4, introdução histórica e fichas dos personagens.",
        care: "Escreve séculos depois e registra o que viu e o que lhe contaram, inclusive lendas.",
        ref: "PAUSANIAS. Description of Greece, vols. II e III. Trad. W. H. S. Jones. Cambridge, MA: Harvard University Press, 1926 e 1933 (Loeb Classical Library, 188 e 272)."
      }
    ],
    extra: [
      { author: "Tucídides", work: "História da Guerra do Peloponeso 6.15–16", about: "Discurso de Alcibíades na Assembleia, em 415 a.C., composto pelo historiador. Usado na Fase 3." },
      { author: "Xenofonte e Plutarco", work: "Agesilau 9.6; Vida de Agesilau 20", about: "Relatos sobre o incentivo de Agesilau à criação de cavalos por Cinisca." },
      { author: "Diodoro Sículo", work: "Biblioteca Histórica 12.9 e 13.82", about: "Mílon à frente das tropas de Crotona; a recepção de Exéneto em Ácragas. Fonte do séc. I a.C." },
      { author: "Inscrições", work: "IG I³ 131; IvO 160", about: "Decreto ateniense sobre refeições no Pritaneu (séc. V a.C.) e base do monumento de Cinisca em Olímpia." }
    ],
    modern: [
      { ref: "NICHOLSON, Nigel. Victory and Celebration: An Introduction to Greek Athletics. New York: Oxford University Press, 2025.", about: "Referência principal do grupo. Estuda os poemas, estátuas e dedicatórias que celebravam as vitórias e como o êxito atlético se convertia em capital social e político." },
      { ref: "NICHOLSON, Nigel. Aristocracy and Athletics in Archaic and Classical Greece. Cambridge: Cambridge University Press, 2005.", about: "Elites, propriedade de cavalos e o papel de condutores e treinadores." },
      { ref: "GOLDEN, Mark. Sport and Society in Ancient Greece. Cambridge: Cambridge University Press, 1998.", about: "Esporte, hierarquias sociais e distinção." },
      { ref: "KURKE, Leslie. The Traffic in Praise: Pindar and the Poetics of Social Economy. Ithaca: Cornell University Press, 1991.", about: "As odes de Píndaro e a circulação do prestígio entre vencedor, família e cidade." },
      { ref: "MILLER, Stephen G. Ancient Greek Athletics. New Haven: Yale University Press, 2004.", about: "Visão geral dos festivais, provas e do santuário de Olímpia." },
      { ref: "KYLE, Donald G. Sport and Spectacle in the Ancient World. 2. ed. Chichester: Wiley-Blackwell, 2015.", about: "Esporte e espetáculo no mundo grego e romano." }
    ]
  };

  /* ---------------- ADAPTAÇÕES DO JOGO ---------------- */
  const adaptations = [
    "A escolha de personagem é um recurso lúdico. Os personagens não falam no jogo: as notas sobre eles se apoiam nas fontes indicadas.",
    "As decisões estratégicas são cenários hipotéticos inspirados em práticas atestadas; não reproduzem episódios específicos.",
    "Os indicadores de 0 a 100 são uma abstração didática, não uma medida histórica.",
    "Os cenários em pixel art são reconstruções artísticas livres. O hipódromo de Olímpia, por exemplo, não foi preservado.",
    "Os trechos de fontes antigas aparecem como paráfrases do grupo, não como citações literais.",
    "Os nomes das equipes (Atenas, Esparta, Crotona, Siracusa) são apenas rótulos: os atletas antigos não competiam como seleções."
  ];

  /* ---------------- REFLEXÃO FINAL ---------------- */
  const reflection = {
    problem: "Como as vitórias olímpicas construíam a reputação de atletas e de suas cidades?",
    paragraphs: [
      "Em Olímpia, a vitória acontecia num festival religioso, diante de gregos de muitas cidades. A coroa de oliveira valia pouco em termos materiais, mas a proclamação do nome, do pai e da cidade do vencedor dava à conquista uma visibilidade rara.",
      "Essa visibilidade era trabalhada depois. Odes como as de Píndaro, estátuas, inscrições e honras cívicas transformavam um instante em memória. Família e cidade se apropriavam da glória, que circulava entre o indivíduo e a comunidade.",
      "O acesso a essa glória era desigual. Nas provas equestres vencia o proprietário dos cavalos: Alcibíades exibiu sua riqueza com sete quadrigas, e Cinisca, mulher numa sociedade que restringia a presença feminina nos Jogos, foi proclamada vencedora pela via da propriedade.",
      "O prestígio podia ser mobilizado politicamente, como mostram Tucídides e Isócrates, mas não garantia poder. Ele despertava admiração e desconfiança, e seu valor era contestado, como na crítica de Xenófanes."
    ],
    closing: "A vitória terminava na arena. A glória continuava na sociedade."
  };

  return { characters, history, phases, steps, achievements, narrative, sources, adaptations, reflection };
})();
