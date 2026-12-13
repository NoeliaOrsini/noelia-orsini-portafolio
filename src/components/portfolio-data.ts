export const proyectos = [
  {
    titulo: "Don Ramiro — Gestión de Taller Mecánico",
    techs: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript ES6+", "LocalStorage", "Playwright", "GitHub Actions", "WhatsApp"],
    problema:
      "Las llamadas constantes de clientes, la falta de registro en trabajos extra y la dificultad para identificar qué mecánico tiene cada vehículo generan interrupciones y demoras en el taller.",
    solucion:
      "Aplicación web mobile-first para gestionar vehículos en tiempo real con semáforo de estados, asignación por mecánico, aprobaciones con marca de tiempo y avisos por WhatsApp. Incluye historial, exportación e importación de datos y pruebas automatizadas con Playwright integradas a GitHub Actions.",
    link: "https://github.com/NoeliaOrsini/taller-mecanico-don-ramiro-",
  },
  {
    titulo: "QA Automation — SauceDemo y ReqRes",
    techs: ["Python", "Selenium WebDriver", "Pytest", "Requests", "GitHub Actions", "API Testing"],
    problema:
      "Los flujos críticos de una aplicación web y sus API pueden presentar fallas o regresiones difíciles de detectar cuando las pruebas dependen únicamente de validaciones manuales.",
    solucion:
      "Suite de pruebas automatizadas para validar la estabilidad y funcionalidad de los flujos clave de SauceDemo con Selenium WebDriver y Pytest, aplicando buenas prácticas de arquitectura de software. Incorpora pruebas de API contra ReqRes con Pytest y Requests para validar endpoints GET, POST y DELETE, y ejecuta controles automáticos en cada pull request mediante GitHub Actions.",
    link: "https://github.com/NoeliaOrsini/automation-saucedemo-noelia-orsini",
  },
  {
    titulo: "ConRed — Agente de Triage Inteligente",
    techs: ["Python", "LangChain", "LangGraph", "RAG", "Tavily", "Gradio", "Render"],
    problema:
      "Las víctimas de ciberdelitos y ataques informáticos no saben qué pasos urgentes seguir ni cómo priorizar la respuesta ante un incidente.",
    solucion:
      "Agente autónomo que orquesta flujos complejos con LangChain y LangGraph. Combina una arquitectura RAG respaldada por protocolos de ciberseguridad y recomendaciones para la ciudadanía basadas en fuentes oficiales, con búsqueda web en tiempo real a través de Tavily. Ofrece una interfaz interactiva en Gradio y está desplegado en Render y Railway para garantizar alta disponibilidad.",
    link: "https://github.com/NoeliaOrsini/conred-agente-triage",
  },
  {
    titulo: "Agente de Compliance Legal — Auditoría de TyC (Letra Chica)",
    techs: ["n8n", "Gemini", "SerpApi", "Gmail", "GDPR"],
    problema:
      "Del lado del usuario, casi nadie lee los Términos y Condiciones: se hace clic en \"Aceptar\" sin dimensionar qué datos se ceden. Del lado de la empresa, revisar esos textos manualmente frente a la Ley de Protección de Datos Personales y el GDPR es lento y la expone a sanciones y riesgos legales.",
    solucion:
      "Flujo orquestado en n8n con IA que detecta cláusulas abusivas y envía informes automáticos por email para validación humana. Un esquema Human-in-the-Loop que reduce un 80% el tiempo de análisis preliminar sin perder la supervisión profesional.",
    link: "https://github.com/NoeliaOrsini/ai-terms-privacy-analyzer-n8n",
  },
  {
    titulo: 'Asistente "Nova" — Arquitectura RAG para Recursos Humanos',
    techs: ["Python", "RAG", "Human-in-the-Loop", "PDF", "SerApi"],
    problema:
      "La elaboración de informes de RR.HH. cruzando datos internos (sueldos, desempeño, licencias) con normativas legales es un proceso manual y lento, lo que dificulta la trazabilidad y el control seguro de la información.",
    solucion:
      "Asistente RAG que analiza datos internos anonimizados con ID (evalúa sueldos y sus variaciones, resume desempeño por sector, identifica perfiles destacados y calcula vacaciones pendientes) y utiliza búsquedas web (SerApi) para legislación y jurisprudencia. Determina automáticamente la fuente, redacta el informe para revisión humana (Human-in-the-Loop) y, tras su aprobación, exporta el PDF con total trazabilidad, reduciendo el tiempo de elaboración de estos informes en un 80%.",

    link: "https://github.com/NoeliaOrsini/nova-agente-rag-human-in-the-loop",
  },
  {
    titulo: "JurisMind — Investigador jurídico de IA",
    techs: ["Python", "LangGraph", "Tavily", "arXiv", "Gradio", "Multiagente"],
    problema:
      "La investigación jurídica y ética asistida por IA requiere trazabilidad de fuentes y control de sesgos que un chatbot genérico no ofrece.",
    solucion:
      "Arquitectura multiagente basada en grafos que orquesta flujos legales complejos, gestiona estados persistentes y mitiga sesgos, combinando fuentes jurídicas (Tavily) y científicas (arXiv) en una interfaz Gradio. El sistema genera un informe consolidado con formato profesional que identifica las fuentes consultadas, la herramienta responsable de cada hallazgo y un dictamen ético final, facilitando la transparencia y la explicabilidad de las auditorías éticas y regulatorias.",

    link: "https://github.com/NoeliaOrsini/jurisMind_AI_MultiAgente",
  },
  {
    titulo: "Edutech Buddy — Bot de seguimiento escolar",
    techs: ["n8n", "MySQL", "Telegram", "Automatización"],
    problema:
      "Las familias pierden tiempo persiguiendo información dispersa sobre ausencias, notas, informes pedagógicos y reglamentos escolares.",
    solucion:
      "Bot de Telegram disponible 24/7 conectado a MySQL mediante n8n, que centraliza el seguimiento escolar y optimiza el tiempo dedicado a la gestión diaria.",
    link: "https://github.com/NoeliaOrsini/eduTech-agente-ia",
  },
  {
    titulo: "Proyecto SynthData — Análisis de datos",
    techs: [
      "Python",
      "Pandas",
      "NumPy",
      "Plotly",
      "Matplotlib",
      "Seaborn",
      "Google Colab / Jupyter Notebook",
    ],
    problema:
      "Los datos crudos de e-commerce llegan incompletos e inconsistentes, impidiendo decisiones de negocio confiables.",
    solucion:
      "Enfoque analítico sustentado en Python que limpia, prepara e integra los datos para: evaluar la consistencia de las operaciones, identificar patrones estacionales, auditar la correlación estadística entre variables y facilitar decisiones ejecutivas mediante visualización interactiva.",
    link: "https://github.com/NoeliaOrsini/synthdata-data-analytics",
  },
  {
    titulo: "Sistema de Control de Stock",
    techs: ["Python", "Lógica de negocio", "Gestión de datos"],
    problema:
      "La gestión manual de inventarios en comercios pequeños provoca faltantes, sobrestock y pérdida de trazabilidad.",
    solucion:
      "Aplicación en Python para el alta, baja, actualización y consulta de productos, con lógica de negocio que mantiene el inventario consistente.",
    link: "https://github.com/NoeliaOrsini/proyecto--inventario-de-tienda",
  },
  {
    titulo: "Aplicaciones Interactivas (JavaScript / HTML / CSS)",
    techs: ["JavaScript", "HTML", "CSS", "Web Speech", "PDF"],
    problema:
      "Los recursos educativos tradicionales resultan poco atractivos y difíciles de personalizar para cada estudiante.",
    solucion:
      'Conjunto de aplicaciones web interactivas: generador de cuentos "Tu cuento, tu final" con selección de personajes, síntesis de voz y exportación a PDF, quiz de inglés y app de tablas de multiplicar.',
    link: "https://github.com/NoeliaOrsini",
  },
  {
    titulo: "Foro Hub — API REST para gestión de tópicos",
    techs: ["Java", "Spring Boot", "Spring Security", "JWT", "MySQL", "Postman"],
    problema:
      "Un foro necesita exponer sus tópicos mediante una API confiable, evitando accesos no autorizados a la información.",
    solucion:
      "API REST con operaciones CRUD completas sobre MySQL, seguridad y autenticación mediante Spring Security y JWT, validada con Postman.",
    link: "https://github.com/NoeliaOrsini/foro-hub",
  },
  {
    titulo: "Semáforo de la Rutina Diaria",
    techs: ["HTML5", "CSS3", "JavaScript (ES6+)", "LocalStorage", "Google Fonts"],
    problema:
      "En el día a día nos movemos sin tomar consciencia de cuidarnos o de si cubrimos las necesidades básicas que sostienen nuestro bienestar integral.",
    solucion:
      "Aplicación web interactiva de autoconocimiento y reflexión diaria que evalúa 7 áreas del bienestar (emociones, actividad física, descanso, trabajo, estudio, esparcimiento y alimentación). Un semáforo dinámico pondera prioridades vitales, entrega sugerencias personalizadas, recetas prácticas y un consejo destacado del día, y permite guardar el historial en localStorage o exportarlo a CSV.",
    link: "https://github.com/NoeliaOrsini/semaforo-rutina",
  },
];

export const hardSkills = [
  "JavaScript",
  "Python",
  "Java",
  "C#",
  "APIs REST",
  "Lógica de negocio",
  "Manejo de datos",
  "MySQL",
  "SQL",
  "Google Sheets",
  "Looker Studio",
  "Google Colab",
  "Antigravity",
  "Google Cloud Run",
  "HTML",
  "CSS",
  "Git",
  "GitHub",
  "Postman",
  "n8n",
  "Make",
  "Opal",
  "ChatGPT Work",
  "Gemini Gems / Skills",
  "IA aplicada y uso responsable",
  "Gestión de fuentes y privacidad",
  "Oracle Cloud Infrastructure (fundamentos)",
  "Automatización QA",
  "Selenium WebDriver",
  "Pytest",
  "Requests",
  "GitHub Actions",
  "Playwright",
];

export const softSkills = [
  "Comunicación efectiva",
  "Escucha activa",
  "Resolución de conflictos",
  "Negociación",
  "Trabajo colaborativo remoto",
  "Pensamiento crítico",
  "Toma de decisiones",
  "Aprendizaje continuo",
  "Creatividad en la resolución de problemas",
];

export const certificaciones = [
  {
    entidad: "Oracle University",
    titulo: "OCI Foundations Associate",
    detalle: "Certificación en fundamentos de Oracle Cloud Infrastructure (julio 2025).",
  },
  {
    entidad: "Oracle University",
    titulo: "OCI AI Foundations Associate",
    detalle: "Certificación en fundamentos de Inteligencia Artificial en OCI (agosto 2025).",
  },
  {
    entidad: "Oracle University",
    titulo: "Fusion AI Agent Studio",
    detalle: "Diseño y despliegue de agentes de IA en el ecosistema Oracle (septiembre 2025).",
  },
  {
    entidad: "Oracle University",
    titulo: "Oracle Cloud Infrastructure AI Foundations Associate (1Z0-1122-26)",
    detalle: "Certificación en fundamentos de IA en Oracle Cloud Infrastructure (agosto 2026).",
  },
  {
    entidad: "Oracle University",
    titulo: "Oracle Cloud Infrastructure Foundations Associate (1Z0-1085-26)",
    detalle: "Certificación en fundamentos de Oracle Cloud Infrastructure (agosto 2026).",
  },
  {
    entidad: "Google Skills",
    titulo: "Generative AI Leader",
    detalle:
      "Badge de Google Cloud | Capacita+ en liderazgo de IA generativa (diciembre 2025), junto a otros badges del perfil Google Skills.",
  },
  {
    entidad: "Google Skills",
    titulo: "Google Workspace - Talento Tech",
    detalle: "Certificación en Google Workspace por Talento Tech (febrero 2026).",
  },
  {
    entidad: "Talento Tech",
    titulo: "Automatización QA",
    detalle:
      "Formación de 80 horas reloj en pruebas automatizadas web y de API con Selenium WebDriver, Pytest, Requests y GitHub Actions (agosto - diciembre 2028).",
  },
  {
    entidad: "Oracle Next Education (ONE) — Alura Latam",
    titulo: "Back-End Developer Jr — Graduada G7",
    detalle: "Programa ONE Generación 7, especialización Back-End (jun 2024 - ago 2025).",
  },
  {
    entidad: "Formación complementaria",
    titulo: "BI, Python y Data",
    detalle:
      "Santander Open Academy (Power BI, Python), Talento Tech (Business Intelligence, Unity 2D, Analista de datos) y Desafío Latam (English for Developers).",
  },
  {
    entidad: "Código Facilito",
    titulo: "Fundamentos de Product Engineering con IA",
    detalle:
      "Formación en diseño y desarrollo de productos digitales con IA a partir de problemas concretos y necesidades reales (2026). Relevamiento del problema y de las necesidades y prioridades del cliente; prompts personalizados, contextualizados y orientados a objetivos; Mega Prompting y desarrollo guiado por especificaciones (Spec Driven Development, SDD). Definición del contexto y las funcionalidades del proyecto, del perfil de cliente ideal (ICP) y de la persona usuaria (User Persona). Construcción de guías de marca y criterios de diseño; diseño, prototipado, iteración y refinamiento de soluciones con herramientas de IA.",
  },
  {
    entidad: "Oracle Next Education (ONE)",
    titulo: "ONE G10 — AI for Tech · Technology AI Builder",
    detalle:
      "Formación en construcción, integración y orquestación de soluciones de IA (2026). Ingeniería y desarrollo de agentes, sistemas multiagente y coordinación con LangChain y LangGraph. Integración de herramientas, memoria y búsqueda; generación aumentada por recuperación (RAG) y conexión de modelos de lenguaje con fuentes de datos y conocimiento externo. Automatización de flujos de trabajo con n8n y desarrollo con Python y herramientas para crear interfaces de interacción con soluciones de IA.",
  },
  {
    entidad: "Oracle Next Education (ONE)",
    titulo: "ONE G11 — AI for Business · Business AI Builder",
    detalle:
      "Formación en aplicación estratégica de IA en organizaciones y procesos de negocio (2026). Estrategia de negocios e identificación de oportunidades; inteligencia de datos y toma de decisiones basada en información; IA para marketing, comunicación y generación de contenidos. Gobernanza, ética, transparencia y evaluación de riesgos, con uso responsable y supervisión humana (Human in the Loop). Automatización de procesos empresariales y diseño de soluciones con Make, Opal, Gemini Gems / Skills y ChatGPT Work, considerando objetivos, personas y necesidades organizacionales.",
  },
];

export const LINKEDIN_URL = "https://www.linkedin.com/in/noelia-orsini/";
export const GITHUB_URL = "https://github.com/NoeliaOrsini";