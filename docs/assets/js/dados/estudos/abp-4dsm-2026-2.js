/* ==========================================================================
   ESTUDO DE CASO · Passe: Controle de Acesso (4DSM – 2º Sem. 2026)
   Carregado só em projeto.html?p=abp-4dsm-2026-2. O resumo (nome, semestre, capa,
   contribuição resumida, estatísticas) fica em dados/projetos.js.

   Evidências das contribuições (texto simples, viram links para o GitHub):
     'c808945' → commit · 'PR #1' → pull request · 'issue #6' → issue
     'pasta/arquivo.ext' → arquivo · 'docs/' → pasta · 'branch:caminho' → outra branch
     'https://…' → link completo (ex.: commit no fork pessoal)
   ========================================================================== */
window.PORTFOLIO = window.PORTFOLIO || {};
PORTFOLIO.estudos = PORTFOLIO.estudos || {};

PORTFOLIO.estudos['abp-4dsm-2026-2'] = {
  resumo: [
    'O Passe é um sistema de controle de acesso: o morador abre a catraca lendo no celular um QR Code dinâmico exibido no terminal da catraca (ESP32 ou simulador web), ou aproximando uma tag NFC. A API decide cada tentativa, conferindo a autorização, o horário, o limite de usos e se a pessoa está perto da catraca.',
    'Feito em equipe na ABP do 4º semestre, o projeto junta app Flutter, API Node.js/TypeScript com Prisma e PostgreSQL, mensageria MQTT, firmware ESP32 e CI/CD no GitHub Actions. Em quatro sprints, de outubro a 25/11, o app ficou completo nos quatro perfis, o sistema passou a rodar na nuvem, o terminal foi montado com display OLED e testado de ponta a ponta, e o celular Android passou a servir de chave NFC, ainda em teste.',
  ],
  problema: 'Prédios e condomínios precisam controlar quem passa em cada catraca, em que horário, quantas vezes e se a pessoa está mesmo no local. Hoje isso depende de portaria manual ou de crachás, que podem ser emprestados.',
  solucao: 'Toda a decisão fica na API. O terminal (ESP32 ou simulador web) exibe um QR assinado com HMAC, de uso único, trocado a cada 10 s; o app Flutter lê o código e envia o token, a localização do celular e o JWT do usuário. A API confere assinatura, validade, cadastro, autorização (período, horário e usos) e distância, registra o evento e manda ABRIR ou NEGAR ao terminal por MQTT, com consulta HTTP de reserva. A tag NFC e o celular usado como chave passam pelas mesmas regras.',
  funcionalidades: [
    {
      titulo: 'Login por e-mail ou CPF',
      descricao: 'Sessão com JWT guardado em armazenamento seguro; o app restaura a sessão ao abrir e leva cada perfil ao seu menu. Quem não tem conta pede o cadastro pelo app, e a portaria libera.',
      estado: 'implementado',
    },
    {
      titulo: 'Menus e permissões por perfil',
      descricao: 'Administrador, controlador de acesso, morador e visitante, com as rotas da equipe protegidas na API.',
      estado: 'implementado',
    },
    {
      titulo: 'Acesso por QR Code dinâmico',
      descricao: 'Token curto assinado com HMAC-SHA256, de uso único e trocado a cada 10 s; o app mostra liberado ou negado com o motivo vindo da API.',
      estado: 'implementado',
    },
    {
      titulo: 'Checagem de proximidade',
      descricao: 'A API nega quem está além do raio da catraca (100 m por padrão, configurável) ou não enviou a localização.',
      estado: 'implementado',
    },
    {
      titulo: 'Acesso por tag NFC',
      descricao: 'O terminal envia o UID da tag e recebe ABRIR ou NEGAR, com as mesmas regras do QR Code.',
      estado: 'implementado',
    },
    {
      titulo: 'Celular Android como chave NFC',
      descricao: 'O celular emula um cartão (HCE) e assina, com uma chave que não sai do aparelho, um desafio ligado ao QR da catraca naquele momento. Backend, firmware e app testados por software; falta o teste com um celular de verdade no kit (PR #25).',
      estado: 'parcial',
    },
    {
      titulo: 'Decisão em tempo real via MQTT',
      descricao: 'A API publica a decisão no tópico do terminal (QoS 1); se o broker cair, o terminal consulta a decisão por HTTP.',
      estado: 'implementado',
    },
    {
      titulo: 'Histórico de tentativas',
      descricao: 'Cada tentativa, liberada ou negada, vira um evento com método, motivo e distância, filtrável por período, resultado, usuário e catraca.',
      estado: 'implementado',
    },
    {
      titulo: 'Identidade visual acessível',
      descricao: 'Tema Material 3 claro e escuro com paleta ajustada para contraste WCAG AA, fonte Inter embutida, botões de 56 dp e telas de resultado em tela cheia.',
      estado: 'implementado',
    },
    {
      titulo: 'Simulador web do terminal',
      descricao: 'Páginas servidas pela API que fazem o papel da catraca e das telas do app, para testar o fluxo sem hardware e sem rodar o Flutter.',
      estado: 'implementado',
    },
    {
      titulo: 'Gestão pela equipe no app',
      descricao: 'Painel, usuários, visitantes, locais, autorizações com filtros e cancelamento, tags NFC, terminais, relatórios agregados no servidor, comunicados e configurações do condomínio, para o administrador e para a portaria (PRs #20, #22 e #25).',
      estado: 'implementado',
    },
    {
      titulo: 'Área do morador e do visitante',
      descricao: 'Início com o último comunicado, minhas autorizações e detalhe, histórico, acessos negados, perfil, minha tag NFC (com bloqueio pela própria pessoa) e ajuda (PR #22). O morador também convida visitantes, só para as catracas e o período dele (PR #25).',
      estado: 'implementado',
    },
    {
      titulo: 'Broker MQTT protegido',
      descricao: 'Sem acesso anônimo: cada terminal entra com a própria chave, uma ACL por tópico impede um ABRIR falso e a conexão usa TLS; um job do CI confere tudo isso a cada push.',
      estado: 'implementado',
    },
    {
      titulo: 'Terminal físico ESP32',
      descricao: 'Kit montado com display OLED 0,96", leitor NFC e LEDs: mostra o QR, lê a tag e exibe liberado ou negado. Na Sprint 3, o acesso por QR e por NFC passou do app ao ESP32; a leitura do QR do OLED pela câmera do celular era o teste que faltava.',
      estado: 'implementado',
    },
    {
      titulo: 'CI/CD e deploy na nuvem',
      descricao: 'GitHub Actions com 7 jobs (API, integração com Postgres, broker MQTT, firmware, app e imagem Docker); a API roda no Render, o banco no Neon e o broker no EMQX Cloud. Na Sprint 4, a versão do Flutter ficou fixa no CI, que estava vermelho desde 11/11 por uma atualização da ferramenta.',
      estado: 'implementado',
    },
  ],
  arquitetura: {
    visaoGeral: 'O app Flutter fala com a API REST usando JWT, e a API persiste os dados no PostgreSQL via Prisma. Cada decisão (ABRIR ou NEGAR) é publicada no broker MQTT, que o terminal ESP32 ou o simulador web escuta. Toda a regra de negócio fica no back-end: o terminal só exibe o código e obedece. No app, o código está dividido em views, controllers, services e models; na API, os módulos têm controller e service, e os repositórios são interfaces com implementação em Prisma (produção) e em memória (testes).',
    componentes: [
      {
        nome: 'App móvel',
        tecnologia: 'Flutter · Dart · Material 3 · mobile_scanner · geolocator · Kotlin (HCE)',
        responsabilidade: 'Interface por perfil, sessão JWT, leitura do QR da catraca e envio da localização para a decisão; no Android, responde ao leitor NFC como se fosse um cartão.',
      },
      {
        nome: 'API REST',
        tecnologia: 'Node.js · TypeScript · Express · zod · JWT',
        responsabilidade: 'Módulos de autenticação, usuários, locais, autorizações, acesso, eventos, terminais, celulares, visitantes, comunicados, configurações e relatórios, com um validador único para QR, tag e celular.',
      },
      {
        nome: 'Persistência',
        tecnologia: 'Prisma · PostgreSQL · Neon',
        responsabilidade: 'Usuários, tags NFC, locais (edifício, portaria, porta e catraca), terminais, autorizações, eventos e tokens de QR já usados.',
      },
      {
        nome: 'Mensageria',
        tecnologia: 'MQTT · Mosquitto (local) · EMQX Cloud',
        responsabilidade: 'Entrega ABRIR ou NEGAR no tópico de cada terminal (QoS 1), com login por terminal, ACL por tópico, TLS e consulta HTTP como reserva.',
      },
      {
        nome: 'Terminal IoT',
        tecnologia: 'ESP32 · C++/Arduino (PlatformIO) · MFRC522 · OLED SSD1306',
        responsabilidade: 'Busca e desenha o QR a cada 10 s, lê tags NFC e o celular como chave, mostra o resultado no display e nos LEDs e envia heartbeat.',
      },
      {
        nome: 'Simulador e console web',
        tecnologia: 'HTML · CSS · JavaScript',
        responsabilidade: 'Simulam a catraca e as telas do app para testar o fluxo sem hardware e sem rodar o Flutter.',
      },
      {
        nome: 'CI/CD',
        tecnologia: 'GitHub Actions · Docker · GHCR · Render',
        responsabilidade: 'Lint, tipos, testes, teste do broker, build do firmware e da imagem Docker; a API roda no Render e o deploy tenta de novo quando o Render demora.',
      },
    ],
  },
  stack: [
    {
      categoria: 'Mobile',
      itens: ['Flutter', 'Dart', 'Material 3', 'flutter_secure_storage', 'mobile_scanner', 'geolocator', 'Kotlin (HCE)'],
    },
    { categoria: 'Back-end', itens: ['Node.js', 'TypeScript', 'Express', 'Prisma', 'zod', 'JWT'] },
    { categoria: 'Banco de dados', itens: ['PostgreSQL', 'Neon'] },
    {
      categoria: 'IoT e mensageria',
      itens: ['ESP32', 'PlatformIO', 'MFRC522 (NFC)', 'OLED SSD1306', 'MQTT', 'Mosquitto', 'EMQX Cloud'],
    },
    { categoria: 'Testes e qualidade', itens: ['flutter_test', 'Vitest', 'Supertest', 'ESLint'] },
    { categoria: 'DevOps', itens: ['Docker', 'Docker Compose', 'GitHub Actions', 'Render'] },
  ],
  linguagens: {
    Dart: 675702,
    TypeScript: 247375,
    JavaScript: 85143,
    C: 66165,
    'C++': 59594,
    CMake: 19825,
    Kotlin: 10462,
    CSS: 9907,
    Shell: 8908,
    HTML: 7484,
    PowerShell: 2903,
    Swift: 2534,
    Dockerfile: 2435,
    'Objective-C': 38,
  },
  linguagensData: '2026-11-26',
  contribuicoes: [
    {
      area: 'Mobile · UI',
      titulo: 'Base do app Flutter e identidade visual',
      descricao: 'Organizei a estrutura do app em views, controllers, services e models. Criei o tema Material 3 claro e escuro com paleta ajustada para contraste WCAG AA, fonte Inter embutida e botões de 56 dp, além dos componentes reutilizáveis (menu em grade por perfil, botões, campos e tela de carregamento).',
      evidencias: [
        'b793cfc',
        'fa56c6d',
        '3be594b',
        'frontend/lib/core/theme/app_theme.dart',
        'frontend/lib/views/widgets/menu_grade.dart',
      ],
    },
    {
      area: 'Mobile',
      titulo: 'Login e menus por perfil',
      descricao: 'Criei a tela de login e os menus de administrador, controlador de acesso, morador e visitante, cada um com testes de widget. As primeiras versões usavam contas em memória; na integração, o login por e-mail ou CPF passou a usar a API.',
      evidencias: [
        'e0b7f6e',
        'fd578aa',
        'a80a755',
        'frontend/lib/views/user/login_view.dart',
        'frontend/test/views/user/login_view_test.dart',
      ],
    },
    {
      area: 'Integração',
      titulo: 'Integração do app com a API REST',
      descricao: 'Troquei as contas em memória por chamadas reais à API: o ApiClient envia o JWT, usa timeout de 10 s e transforma o erro padrão da API em mensagens para a tela; o SessaoService guarda e restaura a sessão. Para os testes, criei uma API falsa com o mesmo contrato do back-end e testes contra a API real.',
      evidencias: [
        'a80a755',
        'frontend/lib/services/api_client.dart',
        'frontend/lib/services/sessao_service.dart',
        'docs/integracao-frontend-backend.md',
      ],
    },
    {
      area: 'Funcionalidade principal',
      titulo: 'Fluxo de acesso por QR Code no app',
      descricao: 'Entreguei a história da issue #6 no PR #17, revisado e aprovado por um colega: scanner com lanterna que ignora QR que não é de catraca, captura da posição com limite de 8 s e chamada à API, telas de acesso liberado e negado com os 13 motivos vindos do back-end e estados para câmera ou localização negadas e falta de internet, com testes do modelo, do controller e das telas.',
      evidencias: [
        'PR #17',
        'issue #6',
        '4721075',
        'frontend/lib/views/user/scanner_qr_view.dart',
        'frontend/lib/controllers/acesso_qr_controller.dart',
      ],
    },
    {
      area: 'Mobile',
      titulo: 'Telas do morador, do visitante e da equipe',
      descricao: 'No PR #22, liguei 18 telas novas aos quatro perfis: do morador e do visitante (início, autorizações, histórico, acessos negados, perfil, tag NFC e ajuda) e da equipe (painel, usuários, visitantes, autorizações, locais, tags, terminais e relatórios). O PR #20, do Davi, tinha feito 9 dessas telas só para o administrador; no merge, ficou a minha versão, que também atende portaria, morador e visitante. O PR passou no CI com 251 testes do app e 110 da API.',
      evidencias: [
        'PR #22',
        'f974edf',
        'a33595e',
        'frontend/lib/views/teams/',
        'frontend/lib/views/shared/historico_view.dart',
      ],
    },
    {
      area: 'Back-end',
      titulo: 'Correções e novas rotas na API',
      descricao: 'Também no PR #22, corrigi falhas na API, duas delas encontradas rodando o sistema completo: usuário desativado continuava acessando e o painel e o filtro "Ativa" contavam autorizações agendadas ou esgotadas. Fiz os eventos trazerem o texto do motivo, criei a rota para o morador bloquear a própria tag e fiz erros do cliente (data inválida, corpo grande demais) voltarem 400 ou 413 em vez de 500. Antes, na main, criei o estágio dev do Dockerfile, porque o estágio de build apagava as devDependencies e o seed falhava no container.',
      evidencias: ['PR #22', 'ba5fe87', 'baa75c0', 'a7326bb', 'backend/src/shared/http/auth.ts'],
    },
    {
      area: 'IoT · Hardware',
      titulo: 'Montagem e teste do kit do terminal',
      descricao: 'Na Sprint 2, para montar o terminal sem confundir fio errado com bug no código, escrevi um firmware de bancada que testa cada peça isolada pelo monitor serial, sem Wi-Fi nem servidor, e um guia de montagem em HTML com teste no fim de cada etapa. Na Sprint 3, montei o kit com um display OLED no lugar do TFT, refiz o guia (4 etapas e 17 fios em vez de 23), corrigi o firmware, que não desenhava nada no OLED, e testei o terminal de ponta a ponta contra a API: QR e tag liberados, negados fora do horário ou sem cadastro, e o terminal parando na hora quando o administrador troca a chave dele (PR #24).',
      evidencias: [
        'PR #24',
        '8ab4e2f',
        '98a1d10',
        'arduino/src/tela.cpp',
        'docs/montagem-terminal.html',
      ],
    },
    {
      area: 'Mobile · IoT',
      titulo: 'Celular Android como chave NFC',
      descricao: 'O leitor da catraca só lê cartões, e o Android sorteia um UID novo a cada aproximação, então o celular não podia ser cadastrado como uma tag. Fiz o app emular um cartão (HCE): na ativação, o celular cria um par de chaves no Keystore e manda só a chave pública para a API; na catraca, o terminal entrega ao celular o resumo do QR da tela, o celular assina e a API confere a assinatura antes de aplicar as regras de sempre. Escrevi o serviço em Kotlin, a conversa com o celular no firmware, o módulo de celulares na API e os testes. O protocolo foi validado por software; o teste com um celular de verdade ficou pendente, porque o meu não tem NFC.',
      evidencias: [
        'd923171',
        'frontend/android/app/src/main/kotlin/com/example/public_app/PasseHceService.kt',
        'arduino/src/celular.cpp',
        'backend/src/modules/phones/phone-signature.ts',
        'docs/documentacao-tecnica/celular-nfc.md',
      ],
    },
    {
      area: 'Full stack',
      titulo: 'Telas que faltavam e fechamento para a apresentação',
      descricao: 'Na Sprint 4, troquei as últimas opções "em construção" por telas de verdade, cada uma com a sua rota na API: convites de visitantes pelo morador (limitados às catracas e ao período dele), comunicados, configurações do condomínio, pedido de cadastro liberado pela portaria e relatórios agregados no servidor. Também deixei o CI verde de novo, corrigi a chave do terminal que o seed sobrescrevia, dobrei o tamanho de cada módulo do QR no OLED e criei scripts para gravar o terminal e abrir o app no celular com HTTPS. O PR #25 fechou com 171 testes na API e 363 no app.',
      evidencias: [
        'PR #25',
        'f900cf5',
        'backend/src/modules/visitors/visitors.service.ts',
        'frontend/lib/views/resident/meus_visitantes_view.dart',
        'docs/apresentacao/relatorio-modificacoes.md',
      ],
    },
    {
      area: 'Documentação',
      titulo: 'Documentação, backlog e apresentação',
      descricao: 'Versionei os artefatos de design e arquitetura (Design.pdf, Fluxo.pdf e diagramas de sequência e ER), escrevi a revisão de integração front × back, o backlog da sprint com estimativas e decisões e o guia de apresentação da validação por QR. Nas Reviews das Sprints 2 e 3, escrevi o resumo de cada sprint, com o comparativo com a anterior, a conferência dos critérios de aceite contra o código da main e o que fica para a próxima. Para a apresentação aberta de 25/11, escrevi o roteiro para os visitantes e o relatório do que mudou no dia.',
      evidencias: [
        'a594c99',
        'd23f31a',
        'docs/sprint-2/novidades-sprint-2.md',
        'docs/sprint-3/novidades-sprint-3.md',
        'docs/apresentacao/roteiro-visitantes.md',
      ],
    },
  ],
  metodologia: 'Trabalho ágil em sprints com Sprint Review. Na Sprint 1, as histórias de usuário viraram issues do GitHub ("Como… quero… para…"), com tasks e critérios de aceite; a partir da Sprint 2, a gestão foi para o Trello, com épicos, histórias de usuário, histórias técnicas e critérios de aceite conferidos contra o código da main em cada Review (na Sprint 2, 7 épicos, 17 histórias de usuário e 8 técnicas). Escrevi o backlog da sprint, com uma sugestão de divisão em frentes e estimativas P/M/G. Pela política do README, cada pessoa trabalha na sua branch (a minha: dev-thiago) e abre PR para a main com o CI verde. Alguns commits, meus e de um colega, registram coautoria de assistente de IA (Claude).',
  sprints: [
    {
      nome: 'Sprint 1',
      periodo: 'out. 2026',
      objetivo: 'Base do sistema: API com validador de acesso, banco, MQTT, simulador do terminal, CI/CD, ambiente Docker e app com login, sessão e menus por perfil.',
      entregas: [
        'App Flutter com login, sessão e os 4 menus por perfil (Thiago)',
        'Back-end com 7 módulos e testes automatizados, banco com Prisma e notificador MQTT (Davi)',
        'CI/CD no GitHub Actions (Davi) e ambiente Docker (Márcio e Davi, com o estágio dev criado por Thiago)',
      ],
    },
    {
      nome: 'Sprint 2',
      periodo: '21 out.–11 nov. 2026',
      objetivo: 'Tirar o projeto do protótipo local: terminal em hardware, sistema na nuvem com broker seguro e app completo nos quatro perfis.',
      entregas: [
        'Firmware do ESP32, broker MQTT com login, ACL e TLS, deploy no Render, Neon e EMQX Cloud e build iOS de teste no CI (Davi)',
        'Leitura do QR no app (PR #17) e telas dos quatro perfis com as correções no back-end (PR #22) (Thiago)',
        'Teste de bancada, guia de montagem do terminal e resumo da Sprint 2 (Thiago)',
        'Documentação da API, do back-end, da infraestrutura e do modelo de dados (Eric e Vinícius)',
      ],
    },
    {
      nome: 'Sprint 3',
      periodo: '12–24 nov. 2026',
      objetivo: 'Documentação técnica completa, diagramas UML e o kit do terminal montado e testado.',
      entregas: [
        'Nove documentos técnicos: API, app, back-end, banco, Docker e CI/CD, firmware, instalação, MQTT e QR/NFC (Eric)',
        'Diagramas de casos de uso, classes, sequência, atividade e componentes (Vinícius)',
        'Kit do terminal com OLED montado e testado de ponta a ponta, guia de montagem refeito e correções do firmware (PR #24), mais o resumo e os roteiros da Review (Thiago)',
      ],
    },
    {
      nome: 'Sprint 4',
      periodo: 'até 25 nov. 2026 · apresentação aberta',
      objetivo: 'Fechar o sistema para a apresentação: CI verde, nenhuma tela "em construção" e o terminal pronto para a sala.',
      entregas: [
        'Celular Android como chave NFC, testado por software (Thiago)',
        'Convites de visitantes, comunicados, configurações, pedido de cadastro e relatórios agregados, com as rotas na API (PR #25) (Thiago)',
        'CI verde de novo, QR do OLED com o dobro do tamanho por módulo, scripts da demonstração e roteiro para os visitantes (PR #25) (Thiago)',
        'Não entraram no código: receptor GPS no terminal e eficiência energética',
      ],
    },
  ],
  equipe: [
    {
      nome: 'Thiago Nunes Alves do Prado',
      github: 'MyNameisNunes',
      papel: 'App Flutter (base visual, integração, fluxo de QR, telas dos quatro perfis e celular como chave NFC), rotas e correções na API, montagem do kit do terminal e resumos das sprints',
    },
    {
      nome: 'Davi Snaider Mendoza',
      github: 'davisnaider06',
      papel: 'API, banco, MQTT, firmware ESP32, CI/CD, deploy e telas de administração',
    },
    {
      nome: 'Márcio Roberto Bueno Júnior',
      github: 'marcinbuenoo',
      papel: 'Configuração inicial do repositório e ambiente Docker',
    },
    {
      nome: 'Vinícius de Oliveira',
      github: 'ViniciusLedro',
      papel: 'Arquitetura, infraestrutura, modelo de dados e diagramas UML',
    },
    {
      nome: 'Eric França',
      github: 'Ericfranca90',
      papel: 'Documentação técnica: API, back-end, app, banco, Docker, firmware, MQTT e QR/NFC',
    },
  ],
  desafios: [
    {
      desafio: 'Impedir o uso do QR Code por foto ou à distância.',
      abordagem: 'As regras ficam na API e foram feitas pelo Davi: o QR é de uso único, vale cerca de 30 s e troca a cada 10 s, e a API confere o raio da catraca com a posição do celular. No app, eu pego a posição antes de enviar, com limite de 8 s porque o QR expira; sem localização, a tentativa é enviada mesmo assim para ficar registrada com o motivo.',
    },
    {
      desafio: 'Testar telas que dependem de câmera, GPS e API.',
      abordagem: 'Controllers e serviços recebem as dependências por injeção, e uma API falsa segue o mesmo contrato do back-end: o texto do QR escolhe a resposta (liberado, cada motivo de negação ou sessão expirada). Câmera e GPS reais ficam para o teste manual no celular.',
    },
    {
      desafio: 'O seed e o npm run dev falhavam no container com "spawn tsx ENOENT".',
      abordagem: 'O estágio de build do Dockerfile apagava as devDependencies. Criei um estágio dev com elas e o docker-compose passou a usá-lo, sem mudar a imagem de produção.',
    },
    {
      desafio: 'Um usuário desativado continuava usando a API até o JWT vencer (8 h).',
      abordagem: 'O middleware passou a consultar o usuário a cada requisição e responder CADASTRO_DESATIVADO; a rota de acesso continua aceitando a tentativa para que ela fique registrada como negada. A correção entrou na main pelo PR #22.',
    },
    {
      desafio: 'Integrar 18 telas novas sem quebrar o CI.',
      abordagem: 'Dois commits falharam no CI (análise estática do Flutter e, em um deles, testes da API); ajustei imports, testes e contratos até todos os jobs ficarem verdes na dev-thiago (a33595e) e só então abri o PR #22.',
    },
    {
      desafio: 'Duas versões das telas de administração, feitas em paralelo com arquiteturas diferentes.',
      abordagem: 'O PR #20 e a minha branch tinham feito as mesmas 9 telas. No merge, mantive a versão que também atendia portaria, morador e visitante e já usava as mudanças no back-end, removi os arquivos e testes duplicados e registrei no PR #22 o que saiu e o que continuou da main.',
    },
    {
      desafio: 'Montar o terminal sem saber se uma falha vem do fio ou do código.',
      abordagem: 'Separei os testes: um firmware de bancada liga cada peça isolada (LEDs, buzzer, relé, display e NFC) pelo monitor serial, sem Wi-Fi nem servidor, e o guia de montagem tem um teste no fim de cada etapa e uma conferência fio a fio antes de ligar o terminal no sistema. Na montagem, isso mostrou que o leitor NFC respondia um valor diferente a cada leitura por falta de solda na barra de pinos, e não por erro no código.',
    },
    {
      desafio: 'O display OLED ficava preto com o firmware do terminal.',
      abordagem: 'O código usava 0xFFFF como branco, que é o branco do TFT; no SSD1306 o branco é 1, e com 0xFFFF nada era desenhado. Corrigi a cor, fiz o título diminuir a fonte quando não cabe nos 128 px e criei uma versão do teste de bancada só para o OLED.',
    },
    {
      desafio: 'O QR ficava com uns 6 mm no OLED, pequeno demais para a câmera.',
      abordagem: 'O token de 78 caracteres pedia um QR de 33×33 módulos, e os 64 pontos de altura do OLED davam só 1 ponto por módulo. Encurtei a assinatura HMAC em 1 byte (continua com 112 bits, para um código que vale 30 s): com 77 caracteres e correção L, o QR cabe em 29×29, com 2 pontos por módulo. Antes de gravar na placa, desenhei a tela do OLED no PC com o mesmo código do firmware e li a imagem com um decodificador em 12 condições de resolução e foco.',
    },
    {
      desafio: 'O CI da main ficou vermelho duas semanas sem nenhuma mudança no app.',
      abordagem: 'O workflow usava o Flutter stable sem versão, e a 3.50 passou a acusar 62 avisos no flutter analyze. Fixei a versão 3.47.8 nos dois workflows, a mesma da máquina de desenvolvimento, e o CI da main voltou a passar no merge do PR #25.',
    },
  ],
  aprendizados: [
    'Manter a regra de negócio no servidor e deixar o app só ler, enviar e mostrar simplifica o app, o terminal e a manutenção.',
    'Tratar sessão vencida, falta de conexão e erros por campo num lugar só evita repetir código em cada tela.',
    'Testar a interface com dependências injetadas e uma API falsa com o mesmo contrato do back-end, e completar com testes contra a API real.',
    'Rodar o sistema completo (API, banco, broker e app) revela bugs que os testes não pegam.',
    'Pensar acessibilidade desde o tema: contraste WCAG AA e alvos de toque de 56 dp.',
    'Com hardware, testar cada peça isolada antes de integrar poupa horas procurando defeito no lugar errado.',
    'Conferir os critérios de aceite contra o código da main, e não contra a lista de tarefas, mostra o que de fato falta entregar.',
    'Fixar a versão das ferramentas no CI: uma atualização do Flutter deixou a main vermelha sem nenhuma mudança no nosso código.',
    'Validar no computador o que dá para validar sem a placa, como desenhar e decodificar o QR do OLED, antes de depender do hardware.',
  ],
  galeria: [
    {
      src: 'assets/img/projetos/abp-4dsm-2026-2/prototipo-fluxo-g.webp',
      mini: 'assets/img/projetos/abp-4dsm-2026-2/prototipo-fluxo-m.webp',
      largura: 1500,
      altura: 883,
      alt: 'Protótipo: login, início, scanner de QR Code e validação',
      legenda: 'Protótipo do fluxo principal: login → início → scanner de QR → validação.',
    },
    {
      src: 'assets/img/projetos/abp-4dsm-2026-2/prototipo-resultado-g.webp',
      mini: 'assets/img/projetos/abp-4dsm-2026-2/prototipo-resultado-m.webp',
      largura: 1500,
      altura: 883,
      alt: 'Protótipo das telas de acesso liberado e negado',
      legenda: 'Protótipo das telas de resultado: acesso liberado ou negado com o motivo.',
    },
    {
      src: 'assets/img/projetos/abp-4dsm-2026-2/prototipo-admin-g.webp',
      mini: 'assets/img/projetos/abp-4dsm-2026-2/prototipo-admin-m.webp',
      largura: 1500,
      altura: 883,
      alt: 'Protótipo das telas do administrador: painel, menu e usuários',
      legenda: 'Protótipo da área do administrador: painel, menu e usuários.',
    },
    {
      src: 'assets/img/projetos/abp-4dsm-2026-2/prototipo-terminal-g.webp',
      mini: 'assets/img/projetos/abp-4dsm-2026-2/prototipo-terminal-m.webp',
      largura: 1500,
      altura: 912,
      alt: 'Protótipo do terminal com QR Code e resultado em tela cheia',
      legenda: 'Protótipo do terminal: QR Code que troca a cada 10 s e resultado em tela cheia.',
    },
    {
      src: 'assets/img/projetos/abp-4dsm-2026-2/diagrama-sequencia-qr-g.webp',
      mini: 'assets/img/projetos/abp-4dsm-2026-2/diagrama-sequencia-qr-m.webp',
      largura: 907,
      altura: 636,
      alt: 'Diagrama de sequência do acesso por QR Code',
      legenda: 'Diagrama de sequência do acesso por QR Code (versão inicial).',
    },
    {
      src: 'assets/img/projetos/abp-4dsm-2026-2/modelo-er-g.webp',
      mini: 'assets/img/projetos/abp-4dsm-2026-2/modelo-er-m.webp',
      largura: 891,
      altura: 600,
      alt: 'Modelo entidade-relacionamento inicial',
      legenda: 'Modelo entidade-relacionamento inicial: usuário, tag NFC, autorização e locais.',
    },
    {
      src: 'assets/img/projetos/abp-4dsm-2026-2/logo-passe-g.webp',
      mini: 'assets/img/projetos/abp-4dsm-2026-2/logo-passe-m.webp',
      largura: 1024,
      altura: 1024,
      alt: 'Logotipo do Passe',
      legenda: 'Logotipo do Passe.',
    },
    {
      src: 'assets/img/projetos/abp-4dsm-2026-2/guia-montagem-mapa-g.webp',
      mini: 'assets/img/projetos/abp-4dsm-2026-2/guia-montagem-mapa-m.webp',
      largura: 1440,
      altura: 990,
      alt: 'Guia de montagem do terminal: mapa de todas as ligações entre ESP32, display OLED, leitor NFC e LEDs',
      legenda: 'Guia de montagem do terminal, refeito na Sprint 3 para o kit com OLED: mapa completo das ligações.',
    },
    {
      src: 'assets/img/projetos/abp-4dsm-2026-2/guia-montagem-etapa-display-g.webp',
      mini: 'assets/img/projetos/abp-4dsm-2026-2/guia-montagem-etapa-display-m.webp',
      largura: 1440,
      altura: 900,
      alt: 'Guia de montagem do terminal: etapa do display OLED, com o alerta de pinos trocados e a ordem dos fios para marcar',
      legenda: 'Etapa do display no guia de montagem: alerta de pinos trocados e a ordem dos fios.',
    },
  ],
  links: [
    {
      rotulo: 'PR #17: QR Code no app',
      url: 'https://github.com/CRIMS0NC0DE/4DSM-ABP-2026-2/pull/17',
      icone: 'pr',
      destaque: true,
    },
    {
      rotulo: 'PR #22: telas dos quatro perfis',
      url: 'https://github.com/CRIMS0NC0DE/4DSM-ABP-2026-2/pull/22',
      icone: 'pr',
      destaque: true,
    },
    {
      rotulo: 'PR #24: kit do terminal com OLED',
      url: 'https://github.com/CRIMS0NC0DE/4DSM-ABP-2026-2/pull/24',
      icone: 'pr',
    },
    {
      rotulo: 'PR #25: fechamento para a apresentação',
      url: 'https://github.com/CRIMS0NC0DE/4DSM-ABP-2026-2/pull/25',
      icone: 'pr',
      destaque: true,
    },
    {
      rotulo: 'Resumo da Sprint 3',
      url: 'https://github.com/CRIMS0NC0DE/4DSM-ABP-2026-2/blob/main/docs/sprint-3/novidades-sprint-3.md',
      icone: 'relogio',
    },
    {
      rotulo: 'Resumo da Sprint 2',
      url: 'https://github.com/CRIMS0NC0DE/4DSM-ABP-2026-2/blob/main/docs/sprint-2/novidades-sprint-2.md',
      icone: 'relogio',
    },
    {
      rotulo: 'Celular como chave NFC',
      url: 'https://github.com/CRIMS0NC0DE/4DSM-ABP-2026-2/blob/main/docs/documentacao-tecnica/celular-nfc.md',
      icone: 'celular',
    },
    {
      rotulo: 'Terminal: firmware e teste de bancada',
      url: 'https://github.com/CRIMS0NC0DE/4DSM-ABP-2026-2/tree/main/arduino',
      icone: 'ferramenta',
    },
    {
      rotulo: 'README do projeto',
      url: 'https://github.com/CRIMS0NC0DE/4DSM-ABP-2026-2/blob/main/README.md',
      icone: 'arquivo',
    },
    {
      rotulo: 'Design das telas (PDF)',
      url: 'https://github.com/CRIMS0NC0DE/4DSM-ABP-2026-2/blob/main/docs/Design.pdf',
      icone: 'celular',
    },
    {
      rotulo: 'Integração front × back',
      url: 'https://github.com/CRIMS0NC0DE/4DSM-ABP-2026-2/blob/main/docs/integracao-frontend-backend.md',
      icone: 'codigo',
    },
    {
      rotulo: 'Terminal IoT',
      url: 'https://github.com/CRIMS0NC0DE/4DSM-ABP-2026-2/blob/main/docs/terminal-iot.md',
      icone: 'chip',
    },
    {
      rotulo: 'Branch dev-thiago',
      url: 'https://github.com/CRIMS0NC0DE/4DSM-ABP-2026-2/tree/dev-thiago',
      icone: 'fork',
    },
  ],
  comoRodar: [
    '# API, banco e broker (Docker)',
    'docker compose -f docker-compose.dev.yml up --build database mqtt backend',
    '# → API em http://localhost:3000 (migrations e seed automáticos)',
    '',
    '# App Flutter',
    'cd frontend && flutter run -d chrome --dart-define=API_URL=http://localhost:3000',
    '',
    '# App no celular (câmera e GPS pedem HTTPS)',
    'bash scripts/app-no-celular.sh',
    '',
    '# Sem hardware: simulador do terminal em /simulador/ e console web em /console/',
    '',
    '# Terminal ESP32 (PlatformIO)',
    'cd arduino && pio run -e teste-oled -t upload    # teste de bancada com o OLED, sem Wi-Fi',
    'bash scripts/gravar-terminal.sh                  # firmware do kit (OLED) com o IP e o Wi-Fi da rede',
    '',
    '# Testes',
    'npm run lint && npm run typecheck && npm test    # back-end',
    'flutter analyze && flutter test                 # app',
  ],
};
