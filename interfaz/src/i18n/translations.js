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
      message: {
        assistantName: 'ABC',
        userName: 'Tú',
        copy: 'Copiar',
        copied: 'Copiado',
        copyAriaLabel: 'Copiar respuesta de ABC',
        stoppedNote: 'Respuesta detenida.',
        error: 'No pude obtener una respuesta. Intenta de nuevo.',
        busy: 'Hay muchas preguntas en este momento. Espera un minuto e intenta de nuevo.',
      },
      sources: {
        title: 'Fuentes',
        oficial: 'Oficial',
        institucional: 'Universidad',
        complementaria: 'Complementaria',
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
      message: {
        assistantName: 'ABC',
        userName: 'Você',
        copy: 'Copiar',
        copied: 'Copiado',
        copyAriaLabel: 'Copiar resposta do ABC',
        stoppedNote: 'Resposta interrompida.',
        error: 'Não consegui obter uma resposta. Tente novamente.',
        busy: 'Há muitas perguntas neste momento. Espere um minuto e tente novamente.',
      },
      sources: {
        title: 'Fontes',
        oficial: 'Oficial',
        institucional: 'Universidade',
        complementaria: 'Complementar',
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
      message: {
        assistantName: 'ABC',
        userName: 'You',
        copy: 'Copy',
        copied: 'Copied',
        copyAriaLabel: 'Copy ABC response',
        stoppedNote: 'Response stopped.',
        error: 'I could not get an answer. Please try again.',
        busy: 'There are too many questions right now. Wait a minute and try again.',
      },
      sources: {
        title: 'Sources',
        oficial: 'Official',
        institucional: 'University',
        complementaria: 'Supplementary',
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
    },
  },
};
