export const SUPPORTED_LANGUAGES = [
  { code: 'es', label: 'Español', shortLabel: 'ES' },
  { code: 'pt-BR', label: 'Português (Brasil)', shortLabel: 'PT' },
  { code: 'en', label: 'English', shortLabel: 'EN' },
];

export const DEFAULT_LANGUAGE = 'es';

export const TRANSLATIONS = {
  es: {
    meta: {
      pageTitle: 'ABC – Asistente de Intercambio Académico',
    },
    languageSelector: {
      ariaLabel: 'Seleccionar idioma de la plataforma',
    },
    brand: {
      code: 'ABC',
      fullName: 'Asistente de Intercambio Académico',
      combinedTitle: 'ABC – Asistente de Intercambio Académico',
      logoAriaLabel: 'Logotipo de ABC – Asistente de Intercambio Académico',
    },
    welcome: {
      slogan: '«Tu intercambio, paso a paso»',
      description:
        'Descubre los requisitos migratorios y académicos que necesitas para realizar tu intercambio',
      ctaStart: 'Comenzar',
      illustrationAlt:
        'Ilustración de estudiantes universitarios preparándose para un intercambio académico internacional entre universidades conectadas',
    },
    navigation: {
      backToHome: 'Volver al inicio',
    },
    countries: {
      CO: 'Colombia',
      BR: 'Brasil',
      AR: 'Argentina',
    },
    progress: {
      ariaLabel: 'Progreso del proceso',
      step1: 'Paso 1 de 2: selección y confirmación de la ruta.',
      step2: 'Paso 2 de 2: formulario inicial.',
    },
    routeSelection: {
      title: 'Selecciona tu ruta de intercambio',
      fields: {
        primaryNationality: {
          question: '¿Cuál es tu nacionalidad principal?',
          errorRequired: 'Selecciona tu nacionalidad principal',
        },
        secondNationality: {
          question: '¿Tienes una segunda nacionalidad?',
          yes: 'Sí',
          no: 'No',
          needPrimaryHint:
            'Selecciona primero tu nacionalidad principal para elegir otra opción.',
          selectOtherPrompt:
            'Tu nacionalidad principal cambió. Selecciona otra segunda nacionalidad.',
          errorRequired: 'Selecciona tu segunda nacionalidad',
        },
        originCountry: {
          question: '¿Desde qué país realizarás tu intercambio?',
          errorRequired: 'Selecciona tu país de origen',
        },
        destinationCountry: {
          question: '¿A qué país vas a realizar tu intercambio?',
          helper:
            'Selecciona el país al que viajarás para realizar tu intercambio',
          needOriginHint:
            'Selecciona primero tu país de origen para ver los destinos disponibles.',
          changedOriginPrompt:
            'El destino no puede coincidir con el país de origen. Selecciona tu país de destino.',
          errorRequired: 'Selecciona tu país de destino',
        },
      },
      summary: {
        title: 'Resumen de tu selección',
        primaryNationality: 'Nacionalidad principal',
        secondNationality: 'Segunda nacionalidad',
        originCountry: 'País de origen',
        destinationCountry: 'País de destino',
        editButton: 'Editar',
        editAriaPrefix: 'Editar',
      },
      ctaContinue: 'Continuar',
    },
    routeConfirmation: {
      title: 'Tu ruta de intercambio es:',
      backToEdit: 'Volver a editar',
      confirmAndContinue: 'Confirmar y continuar',
    },
    session: {
      expiredTitle: 'Sesión finalizada por inactividad',
      expiredMessage:
        'Tu sesión se cerró automáticamente después de 15 minutos de inactividad y los datos temporales fueron eliminados.',
      startNewSession: 'Iniciar una nueva sesión',
    },
    nationalities: {
      CO: 'colombiana',
      BR: 'brasileña',
      AR: 'argentina',
    },
    chat: {
      title: 'Chat conversacional de ABC',
      contextBar: {
        ariaLabel: 'Datos de tu intercambio confirmados',
        routeLabel: 'Ruta',
        primaryNationalityLabel: 'Nacionalidad',
        secondNationalityLabel: 'Segunda nacionalidad',
        editRoute: 'Editar ruta',
        newQuery: 'Nueva consulta',
      },
      demoNotice:
        'Modo demostración (frontend): las respuestas son provisionales para probar la interfaz y aún no consultan el sistema RAG ni fuentes oficiales.',
      message: {
        assistantName: 'ABC',
        userName: 'Tú',
        demoBadge: 'Demostración',
        copy: 'Copiar',
        copied: 'Copiado',
        copyAriaLabel: 'Copiar respuesta de ABC',
        stoppedNote: 'Respuesta detenida.',
      },
      status: {
        preparing: 'ABC está preparando una respuesta…',
        stopGenerating: 'Detener',
        stopGeneratingAria: 'Detener la generación de la respuesta',
      },
      composer: {
        label: 'Escribe tu pregunta sobre el intercambio',
        placeholder:
          'Escribe tu pregunta sobre tu intercambio (por ejemplo: visas, documentos o universidad)…',
        send: 'Enviar',
        sendAria: 'Enviar mensaje',
        micUnavailable: 'Dictado por voz (no disponible en esta etapa)',
        keyboardHint: 'Enter para enviar · Shift + Enter para nueva línea',
      },
      welcomeSingle:
        '¡Hola! Soy ABC, tu asistente de intercambio académico. Ya tengo registrada tu ruta de {origin} a {destination} con nacionalidad {primary}, así que no necesitas volver a indicarme esos datos.\n\n¿Qué te gustaría consultar sobre tu intercambio hoy?',
      welcomeDual:
        '¡Hola! Soy ABC, tu asistente de intercambio académico. Ya tengo registrada tu ruta de {origin} a {destination}, con nacionalidad principal {primary} y segunda nacionalidad {second}, así que no necesitas volver a indicarme esos datos.\n\n¿Qué te gustaría consultar sobre tu intercambio hoy?',
      demoReplies: {
        greeting:
          '¡Hola! Con gusto te acompaño en la preparación de tu intercambio de {origin} a {destination} ({nationalitySummary}).\n\nPuedes preguntarme libremente sobre trámites migratorios, requisitos universitarios, documentos o pasos generales. (Respuesta de demostración provisional sin conexión al sistema RAG ni fuentes oficiales en esta etapa).',
        vagueOrBroad:
          'Para orientarte mejor en tu intercambio de {origin} a {destination} ({nationalitySummary}), ¿te gustaría enfocarte primero en los trámites migratorios y de visa, o en los requisitos académicos de la universidad?\n\n(Respuesta de demostración provisional de la interfaz; en esta etapa aún no se consultan fuentes oficiales).',
        migration:
          'Entendido. Para tu ruta de {origin} a {destination} ({nationalitySummary}), en la versión conectada al backend y al RAG aquí recibirás orientación migratoria personalizada y diferenciada según tu nacionalidad, junto con los enlaces oficiales aplicables.\n\nPor ahora, esta es una respuesta de demostración provisional de la interfaz. Si lo deseas, puedes contarme cuánto tiempo durará tu intercambio para tenerlo en cuenta en la conversación.',
        academic:
          'Claro. Para tu intercambio de {origin} a {destination}, ABC separa los requisitos académicos o institucionales de la universidad de las obligaciones migratorias legales.\n\nEsta es una respuesta de demostración provisional: cuando el backend y el RAG estén integrados, aquí se mostrarán los requisitos verificados y sus fuentes oficiales correspondientes.',
        outOfScope:
          'Mi función está enfocada exclusivamente en orientarte sobre intercambios académicos entre Colombia, Brasil y Argentina, incluyendo sus procedimientos migratorios y universitarios.\n\nSi tienes alguna duda sobre tu intercambio de {origin} a {destination}, estaré encantado de ayudarte. (Respuesta de demostración provisional).',
        generalExchange:
          'Gracias por tu consulta sobre tu intercambio de {origin} a {destination} ({nationalitySummary}).\n\nEsta respuesta es una demostración provisional de la interfaz conversacional en frontend. Cuando se integre con el backend y la base de conocimiento RAG, ABC responderá con información verificada y fuentes oficiales. ¿Deseas profundizar en algún punto específico?',
      },
    },
  },
  'pt-BR': {
    meta: {
      pageTitle: 'ABC – Assistente de Intercâmbio Acadêmico',
    },
    languageSelector: {
      ariaLabel: 'Selecionar idioma da plataforma',
    },
    brand: {
      code: 'ABC',
      fullName: 'Assistente de Intercâmbio Acadêmico',
      combinedTitle: 'ABC – Assistente de Intercâmbio Acadêmico',
      logoAriaLabel: 'Logotipo do ABC – Assistente de Intercâmbio Acadêmico',
    },
    welcome: {
      slogan: '«Seu intercâmbio, passo a passo»',
      description:
        'Descubra os requisitos migratórios e acadêmicos necessários para realizar seu intercâmbio',
      ctaStart: 'Começar',
      illustrationAlt:
        'Ilustração de estudantes universitários se preparando para um intercâmbio acadêmico internacional entre universidades conectadas',
    },
    navigation: {
      backToHome: 'Voltar ao início',
    },
    countries: {
      CO: 'Colômbia',
      BR: 'Brasil',
      AR: 'Argentina',
    },
    progress: {
      ariaLabel: 'Progresso do processo',
      step1: 'Passo 1 de 2: seleção e confirmação da rota.',
      step2: 'Passo 2 de 2: formulário inicial.',
    },
    routeSelection: {
      title: 'Selecione sua rota de intercâmbio',
      fields: {
        primaryNationality: {
          question: 'Qual é a sua nacionalidade principal?',
          errorRequired: 'Selecione sua nacionalidade principal',
        },
        secondNationality: {
          question: 'Você possui uma segunda nacionalidade?',
          yes: 'Sim',
          no: 'Não',
          needPrimaryHint:
            'Selecione primeiro sua nacionalidade principal para escolher outra opção.',
          selectOtherPrompt:
            'Sua nacionalidade principal mudou. Selecione outra segunda nacionalidade.',
          errorRequired: 'Selecione sua segunda nacionalidade',
        },
        originCountry: {
          question: 'De qual país você realizará seu intercâmbio?',
          errorRequired: 'Selecione seu país de origem',
        },
        destinationCountry: {
          question: 'Para qual país você vai realizar seu intercâmbio?',
          helper:
            'Selecione o país para o qual você viajará para realizar seu intercâmbio',
          needOriginHint:
            'Selecione primeiro seu país de origem para ver os destinos disponíveis.',
          changedOriginPrompt:
            'O destino não pode coincidir com o país de origem. Selecione seu país de destino.',
          errorRequired: 'Selecione seu país de destino',
        },
      },
      summary: {
        title: 'Resumo da sua seleção',
        primaryNationality: 'Nacionalidade principal',
        secondNationality: 'Segunda nacionalidade',
        originCountry: 'País de origem',
        destinationCountry: 'País de destino',
        editButton: 'Editar',
        editAriaPrefix: 'Editar',
      },
      ctaContinue: 'Continuar',
    },
    routeConfirmation: {
      title: 'Sua rota de intercâmbio é:',
      backToEdit: 'Voltar para editar',
      confirmAndContinue: 'Confirmar e continuar',
    },
    session: {
      expiredTitle: 'Sessão encerrada por inatividade',
      expiredMessage:
        'Sua sessão foi encerrada automaticamente após 15 minutos de inatividade e os dados temporários foram removidos.',
      startNewSession: 'Iniciar uma nova sessão',
    },
    nationalities: {
      CO: 'colombiana',
      BR: 'brasileira',
      AR: 'argentina',
    },
    chat: {
      title: 'Chat conversacional do ABC',
      contextBar: {
        ariaLabel: 'Dados confirmados do seu intercâmbio',
        routeLabel: 'Rota',
        primaryNationalityLabel: 'Nacionalidade',
        secondNationalityLabel: 'Segunda nacionalidade',
        editRoute: 'Editar rota',
        newQuery: 'Nova consulta',
      },
      demoNotice:
        'Modo demonstração (frontend): as respostas são provisórias para testar a interface e ainda não consultam o sistema RAG nem fontes oficiais.',
      message: {
        assistantName: 'ABC',
        userName: 'Você',
        demoBadge: 'Demonstração',
        copy: 'Copiar',
        copied: 'Copiado',
        copyAriaLabel: 'Copiar resposta do ABC',
        stoppedNote: 'Resposta interrompida.',
      },
      status: {
        preparing: 'ABC está preparando uma resposta…',
        stopGenerating: 'Parar',
        stopGeneratingAria: 'Parar a geração da resposta',
      },
      composer: {
        label: 'Escreva sua dúvida sobre o intercâmbio',
        placeholder:
          'Escreva sua dúvida sobre o intercâmbio (por exemplo: vistos, documentos ou universidade)…',
        send: 'Enviar',
        sendAria: 'Enviar mensagem',
        micUnavailable: 'Entrada por voz (indisponível nesta etapa)',
        keyboardHint: 'Enter para enviar · Shift + Enter para nova linha',
      },
      welcomeSingle:
        'Olá! Sou o ABC, seu assistente de intercâmbio acadêmico. Já tenho registrada a sua rota de {origin} para {destination} com nacionalidade {primary}, então não precisa informar esses dados novamente.\n\nO que você gostaria de perguntar sobre o seu intercâmbio hoje?',
      welcomeDual:
        'Olá! Sou o ABC, seu assistente de intercâmbio acadêmico. Já tenho registrada a sua rota de {origin} para {destination}, com nacionalidade principal {primary} e segunda nacionalidade {second}, então não precisa informar esses dados novamente.\n\nO que você gostaria de perguntar sobre o seu intercâmbio hoje?',
      demoReplies: {
        greeting:
          'Olá! Será um prazer acompanhar você na preparação do seu intercâmbio de {origin} para {destination} ({nationalitySummary}).\n\nVocê pode me perguntar livremente sobre trâmites migratórios, requisitos universitários, documentos ou etapas gerais. (Resposta de demonstração provisória sem conexão com o sistema RAG nem fontes oficiais nesta etapa).',
        vagueOrBroad:
          'Para orientar você melhor no seu intercâmbio de {origin} para {destination} ({nationalitySummary}), gostaria de focar primeiro nos trâmites migratórios e de visto ou nos requisitos acadêmicos da universidade?\n\n(Resposta de demonstração provisória da interface; nesta etapa ainda não há consulta a fontes oficiais).',
        migration:
          'Entendido. Para sua rota de {origin} para {destination} ({nationalitySummary}), na versão conectada ao backend e ao RAG você receberá aqui orientação migratória personalizada de acordo com sua nacionalidade, junto com os links oficiais aplicáveis.\n\nPor enquanto, esta é uma resposta de demonstração provisória da interface. Se quiser, pode me contar quanto tempo durará seu intercâmbio para considerarmos na conversa.',
        academic:
          'Claro. Para o seu intercâmbio de {origin} para {destination}, o ABC separa os requisitos acadêmicos ou institucionais da universidade das obrigações migratórias legais.\n\nEsta é uma resposta de demonstração provisória: quando o backend e o RAG estiverem integrados, os requisitos verificados e suas fontes oficiais serão exibidos aqui.',
        outOfScope:
          'Minha função é focada exclusivamente em orientar sobre intercâmbios acadêmicos entre Colômbia, Brasil e Argentina, incluindo seus procedimentos migratórios e universitários.\n\nSe tiver alguma dúvida sobre o seu intercâmbio de {origin} para {destination}, ficarei feliz em ajudar. (Resposta de demonstração provisória).',
        generalExchange:
          'Obrigado pela sua pergunta sobre o intercâmbio de {origin} para {destination} ({nationalitySummary}).\n\nEsta resposta é uma demonstração provisória da interface conversacional no frontend. Quando houver integração com o backend e a base de conhecimento RAG, o ABC responderá com informações verificadas e fontes oficiais. Gostaria de detalhar algum ponto específico?',
      },
    },
  },
  en: {
    meta: {
      pageTitle: 'ABC – Academic Exchange Assistant',
    },
    languageSelector: {
      ariaLabel: 'Select platform language',
    },
    brand: {
      code: 'ABC',
      fullName: 'Academic Exchange Assistant',
      combinedTitle: 'ABC – Academic Exchange Assistant',
      logoAriaLabel: 'Logo of ABC – Academic Exchange Assistant',
    },
    welcome: {
      slogan: '“Your exchange, step by step”',
      description:
        'Discover the migration and academic requirements you need to complete your exchange',
      ctaStart: 'Get started',
      illustrationAlt:
        'Illustration of university students preparing for an international academic exchange across connected universities',
    },
    navigation: {
      backToHome: 'Back to home',
    },
    countries: {
      CO: 'Colombia',
      BR: 'Brazil',
      AR: 'Argentina',
    },
    progress: {
      ariaLabel: 'Process progress',
      step1: 'Step 1 of 2: route selection and confirmation.',
      step2: 'Step 2 of 2: initial form.',
    },
    routeSelection: {
      title: 'Select your exchange route',
      fields: {
        primaryNationality: {
          question: 'What is your primary nationality?',
          errorRequired: 'Select your primary nationality',
        },
        secondNationality: {
          question: 'Do you have a second nationality?',
          yes: 'Yes',
          no: 'No',
          needPrimaryHint:
            'Select your primary nationality first to choose another option.',
          selectOtherPrompt:
            'Your primary nationality changed. Select another second nationality.',
          errorRequired: 'Select your second nationality',
        },
        originCountry: {
          question: 'From which country will you carry out your exchange?',
          errorRequired: 'Select your country of origin',
        },
        destinationCountry: {
          question: 'To which country will you go for your exchange?',
          helper:
            'Select the country you will travel to for your exchange',
          needOriginHint:
            'Select your country of origin first to view available destinations.',
          changedOriginPrompt:
            'The destination cannot match the country of origin. Select your destination country.',
          errorRequired: 'Select your destination country',
        },
      },
      summary: {
        title: 'Summary of your selection',
        primaryNationality: 'Primary nationality',
        secondNationality: 'Second nationality',
        originCountry: 'Country of origin',
        destinationCountry: 'Destination country',
        editButton: 'Edit',
        editAriaPrefix: 'Edit',
      },
      ctaContinue: 'Continue',
    },
    routeConfirmation: {
      title: 'Your exchange route is:',
      backToEdit: 'Back to edit',
      confirmAndContinue: 'Confirm and continue',
    },
    session: {
      expiredTitle: 'Session ended due to inactivity',
      expiredMessage:
        'Your session closed automatically after 15 minutes of inactivity and temporary data has been deleted.',
      startNewSession: 'Start a new session',
    },
    nationalities: {
      CO: 'Colombian',
      BR: 'Brazilian',
      AR: 'Argentine',
    },
    chat: {
      title: 'ABC Conversational Chat',
      contextBar: {
        ariaLabel: 'Confirmed exchange details',
        routeLabel: 'Route',
        primaryNationalityLabel: 'Nationality',
        secondNationalityLabel: 'Second nationality',
        editRoute: 'Edit route',
        newQuery: 'New conversation',
      },
      demoNotice:
        'Demo mode (frontend): responses shown are provisional interface demonstrations and do not query the RAG system or official sources yet.',
      message: {
        assistantName: 'ABC',
        userName: 'You',
        demoBadge: 'Demo',
        copy: 'Copy',
        copied: 'Copied',
        copyAriaLabel: 'Copy ABC response',
        stoppedNote: 'Response stopped.',
      },
      status: {
        preparing: 'ABC is preparing a response…',
        stopGenerating: 'Stop',
        stopGeneratingAria: 'Stop generating response',
      },
      composer: {
        label: 'Write your question about the exchange',
        placeholder:
          'Ask a question about your exchange (for example: visas, documents, or university)…',
        send: 'Send',
        sendAria: 'Send message',
        micUnavailable: 'Voice input (unavailable at this stage)',
        keyboardHint: 'Enter to send · Shift + Enter for a new line',
      },
      welcomeSingle:
        'Hello! I am ABC, your academic exchange assistant. I already have your route from {origin} to {destination} with {primary} nationality, so you do not need to enter those details again.\n\nWhat would you like to ask about your exchange today?',
      welcomeDual:
        'Hello! I am ABC, your academic exchange assistant. I already have your route from {origin} to {destination}, with {primary} primary nationality and {second} second nationality, so you do not need to enter those details again.\n\nWhat would you like to ask about your exchange today?',
      demoReplies: {
        greeting:
          'Hello! I am glad to help you prepare your exchange from {origin} to {destination} ({nationalitySummary}).\n\nFeel free to ask about migration procedures, university requirements, documents, or general steps. (Provisional interface demo response; not connected to the RAG system or official sources at this stage).',
        vagueOrBroad:
          'To guide you better on your exchange from {origin} to {destination} ({nationalitySummary}), would you like to focus first on migration and visa procedures, or on university academic requirements?\n\n(Provisional interface demo response; official sources are not queried at this stage).',
        migration:
          'Understood. For your route from {origin} to {destination} ({nationalitySummary}), once connected to the backend and RAG system, you will receive tailored migration guidance based on your nationality along with applicable official links.\n\nFor now, this is a provisional interface demonstration response. If you would like, let me know how long your exchange will last so we can keep it in mind.',
        academic:
          'Of course. For your exchange from {origin} to {destination}, ABC separates university academic or institutional requirements from legal migration obligations.\n\nThis is a provisional demonstration response: once the backend and RAG system are integrated, verified requirements and official sources will appear here.',
        outOfScope:
          'My role is focused exclusively on helping with academic exchanges between Colombia, Brazil, and Argentina, including their migration and university procedures.\n\nIf you have any questions about your exchange from {origin} to {destination}, I will be glad to help. (Provisional demonstration response).',
        generalExchange:
          'Thank you for your question about your exchange from {origin} to {destination} ({nationalitySummary}).\n\nThis reply is a provisional frontend interface demonstration. Once integrated with the backend and RAG knowledge base, ABC will answer using verified information and official sources. Would you like to focus on a specific aspect?',
      },
    },
  },
};
