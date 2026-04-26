export const automations = [
  {
    id: 'client-onboarding',
    title: 'Onboarding de Clientes',
    description: 'Automatiza todo el proceso de incorporación: formulario de bienvenida, creación de carpetas en Drive, investigación con IA, asignación de equipo y primer reporte de estrategia.',
    category: 'Operaciones',
    difficulty: 'Fácil',
    timeToSetup: '2 horas',
    timeSaved: '8 horas/cliente',
    impactScore: 98,
    color: '#8B5CF6',
    tools: ['n8n', 'Google Drive', 'Claude AI', 'Slack', 'Gmail'],
    steps: [
      'Cliente completa formulario de onboarding (Typeform / Google Forms)',
      'n8n crea carpeta de cliente en Google Drive automáticamente',
      'Claude AI genera investigación de competencia del cliente',
      'Gmail envía email de bienvenida personalizado',
      'Slack notifica al equipo asignado',
      'Genera documento de estrategia inicial en 48 horas',
    ],
    benefits: [
      'Aumenta retención de clientes hasta 16%',
      'Elimina 8 horas de trabajo manual por cliente',
      'Impresión profesional desde el día 1',
      'Cero errores humanos en el proceso',
    ],
    n8nTemplate: 'https://n8n.io/workflows/8122-automate-marketing-agency-client-onboarding-typeform-to-gdrive-openai-research/',
    badge: 'Mayor impacto',
    badgeColor: 'badge-violet',
  },
  {
    id: 'monthly-reporting',
    title: 'Reportes Mensuales Automáticos',
    description: 'Genera reportes completos de rendimiento para cada cliente en minutos, no horas. Conecta Google Analytics, Meta Ads, Google Ads y más en un solo informe profesional.',
    category: 'Reportes',
    difficulty: 'Media',
    timeToSetup: '3 horas',
    timeSaved: '2.5 horas/cliente/mes',
    impactScore: 95,
    color: '#06B6D4',
    tools: ['n8n', 'Google Analytics', 'Meta Ads API', 'Google Slides', 'Claude AI'],
    steps: [
      'n8n extrae métricas de Google Analytics 4 automáticamente',
      'Conecta con Meta Ads y Google Ads APIs',
      'Claude AI analiza tendencias y genera insights narrativos',
      'Genera presentación profesional en Google Slides',
      'Gmail envía reporte al cliente con CTA de reunión',
      'Dashboard actualizado en tiempo real',
    ],
    benefits: [
      'Ahorra 120+ horas anuales (50 clientes)',
      'Reportes consistentes y profesionales',
      'Insights de IA que impresionan al cliente',
      'Nunca olvides enviar un reporte',
    ],
    n8nTemplate: 'https://n8n.io/workflows/categories/marketing/',
    badge: 'Más popular',
    badgeColor: 'badge-cyan',
  },
  {
    id: 'lead-followup',
    title: 'Secuencias de Follow-up',
    description: 'Sistema automatizado de nurturing que convierte prospectos fríos en clientes. Cadencia multi-canal: email, WhatsApp y LinkedIn con personalización IA.',
    category: 'Ventas',
    difficulty: 'Media',
    timeToSetup: '4 horas',
    timeSaved: '15 horas/semana',
    impactScore: 92,
    color: '#10B981',
    tools: ['n8n', 'Gmail', 'WhatsApp API', 'Claude AI', 'Google Sheets'],
    steps: [
      'Prospecto entra al CRM → inicia secuencia automáticamente',
      'Día 1: Email de valor personalizado por IA',
      'Día 3: Follow-up con caso de estudio relevante',
      'Día 7: WhatsApp o LinkedIn message',
      'Día 14: Oferta especial o descuento',
      'Día 30: Última oportunidad + nurture track',
    ],
    benefits: [
      '80% de ventas ocurren entre el 5to y 12vo contacto',
      'Aumenta conversión 20-30%',
      'Respuesta en <1 hora aumenta conversión 9x',
      'Nunca se pierde un prospecto por olvido',
    ],
    n8nTemplate: 'https://n8n.io/workflows/categories/marketing/',
    badge: 'ROI alto',
    badgeColor: 'badge-green',
  },
  {
    id: 'proposal-generator',
    title: 'Generador de Propuestas',
    description: 'De 4 horas a 5 minutos por propuesta. Claude AI analiza el brief del cliente y genera una propuesta personalizada completa con scope, pricing y timeline.',
    category: 'Ventas',
    difficulty: 'Fácil',
    timeToSetup: '2 horas',
    timeSaved: '4 horas/propuesta',
    impactScore: 90,
    color: '#F59E0B',
    tools: ['Claude AI', 'n8n', 'Google Docs', 'Gmail', 'Notion'],
    steps: [
      'Completar formulario de briefing del cliente (5 min)',
      'Claude AI analiza industria, competencia y objetivos',
      'Genera propuesta personalizada de 10+ páginas',
      'Incluye scope, entregables, timeline y pricing',
      'Se envía al cliente como Google Doc compartido',
      'Sistema de tracking cuando el cliente abre la propuesta',
    ],
    benefits: [
      'Propuestas consistentes y profesionales',
      'Responde más rápido que la competencia',
      'Personalización real sin esfuerzo',
      'Cierra más deals por velocidad de respuesta',
    ],
    n8nTemplate: 'https://n8n.io/workflows/categories/sales/',
    badge: 'Rápido de implementar',
    badgeColor: 'badge-orange',
  },
  {
    id: 'invoice-followup',
    title: 'Cobros y Pagos Automáticos',
    description: 'Nunca persiguás pagos manualmente. Sistema automatizado de recordatorios de pago por email y WhatsApp que cobra 30-50% más rápido.',
    category: 'Finanzas',
    difficulty: 'Fácil',
    timeToSetup: '1.5 horas',
    timeSaved: '5 horas/mes',
    impactScore: 85,
    color: '#EF4444',
    tools: ['n8n', 'Gmail', 'WhatsApp API', 'Stripe / Conekta', 'Notion'],
    steps: [
      'Factura generada → inicia secuencia automáticamente',
      'Día 1: Envío de factura con instrucciones de pago',
      'Día 7: Recordatorio amable por email',
      'Día 15: Recordatorio por WhatsApp',
      'Día 30: Aviso formal con cargos por mora',
      'Pago recibido → confirma y actualiza estado automáticamente',
    ],
    benefits: [
      'Cobras 30-50% más rápido',
      'Ahorra 80% del tiempo en gestión de cobros',
      'Cero incomodidad al pedir pagos',
      'Historial completo de comunicaciones',
    ],
    n8nTemplate: 'https://n8n.io/workflows/categories/finance/',
    badge: 'Flujo de caja',
    badgeColor: 'badge-orange',
  },
  {
    id: 'social-media-scheduler',
    title: 'Contenido de Redes Sociales',
    description: 'Planifica, genera y publica contenido para todos los perfiles de tus clientes desde un dashboard centralizado. Claude AI redacta los copies.',
    category: 'Contenido',
    difficulty: 'Media',
    timeToSetup: '3 horas',
    timeSaved: '10 horas/semana',
    impactScore: 82,
    color: '#8B5CF6',
    tools: ['Claude AI', 'n8n', 'Buffer / Hootsuite', 'Canva API', 'Google Drive'],
    steps: [
      'Sube el brief de contenido mensual en Notion',
      'Claude AI genera 30 copies por plataforma',
      'Revisión en dashboard centralizado',
      'Aprobación del cliente con un click',
      'Publicación automática en fecha y hora óptima',
      'Reporte de rendimiento al final del mes',
    ],
    benefits: [
      'Maneja 5x más clientes de redes sociales',
      'Consistencia de marca en todos los perfiles',
      'Copies optimizados por IA para cada plataforma',
      'Aprobación de cliente simplificada',
    ],
    n8nTemplate: 'https://n8n.io/workflows/categories/marketing/',
    badge: 'Escala tu equipo',
    badgeColor: 'badge-violet',
  },
]

export const guides = [
  {
    id: 'obsidian',
    title: 'Obsidian: El Cerebro de tu Agencia',
    description: 'Configura Obsidian como el sistema central de conocimiento de tu agencia. Notas de clientes, SOPs, prompts y knowledge base en un solo lugar.',
    icon: '🧠',
    color: '#8B5CF6',
    readTime: '15 min',
    steps: [
      {
        title: 'Descarga e instala Obsidian',
        content: 'Visita obsidian.md y descarga gratis. Crea tu primer vault llamado "Mi Agencia".',
        code: null,
      },
      {
        title: 'Estructura de carpetas para agencias',
        content: 'Crea esta estructura de carpetas para organizar toda la información de tu agencia.',
        code: `📁 Mi Agencia/
├── 📁 Clientes/
│   ├── 📁 [Nombre Cliente]/
│   │   ├── 📄 Brief.md
│   │   ├── 📄 Notas-Reuniones.md
│   │   └── 📄 Entregables.md
├── 📁 Operaciones/
│   ├── 📄 SOPs.md
│   ├── 📄 Procesos.md
│   └── 📄 Equipo.md
├── 📁 Prompts/
│   ├── 📄 Copywriting.md
│   ├── 📄 Investigacion.md
│   └── 📄 Reportes.md
└── 📁 Recursos/
    ├── 📄 Templates.md
    └── 📄 Ideas.md`,
      },
      {
        title: 'Instala plugins esenciales',
        content: 'Ve a Ajustes → Plugins de la comunidad. Instala: Dataview, Templater, Tasks, Calendar y Daily Notes.',
        code: null,
      },
      {
        title: 'Conecta con Claude AI',
        content: 'Instala el plugin "Claude" desde la comunidad. Configura tu API key para acceder a Claude directamente desde Obsidian.',
        code: null,
      },
      {
        title: 'Template de notas de cliente',
        content: 'Crea este template para cada cliente nuevo. Guárdalo en la carpeta Templates.',
        code: `---
cliente: {{title}}
fecha-inicio: {{date}}
industria:
presupuesto-mensual:
contacto-principal:
---

## Brief del Cliente
[Descripción del negocio]

## Objetivos
- [ ] Objetivo 1
- [ ] Objetivo 2

## KPIs a Monitorear
- Métrica 1:
- Métrica 2:

## Notas de Reuniones
### {{date}} - Kickoff
[Notas aquí]

## Tareas Pendientes
- [ ] Tarea 1
- [ ] Tarea 2`,
      },
    ],
  },
  {
    id: 'n8n',
    title: 'n8n: Motor de Automatizaciones',
    description: 'Configura n8n para automatizar todos los procesos repetitivos de tu agencia. Sin código, visual y poderoso.',
    icon: '⚡',
    color: '#06B6D4',
    readTime: '20 min',
    steps: [
      {
        title: 'Instalar n8n (opción cloud)',
        content: 'La forma más rápida: usa n8n.cloud. Crea cuenta gratis en n8n.io y tendrás n8n en la nube en minutos.',
        code: null,
      },
      {
        title: 'Instalar n8n localmente (opción auto-hosted)',
        content: 'Para más control y sin costo mensual, instala n8n en tu servidor o computadora.',
        code: `# Instalar con npm
npm install n8n -g

# Iniciar n8n
n8n start

# O con Docker (recomendado)
docker run -it --rm \\
  --name n8n \\
  -p 5678:5678 \\
  -v ~/.n8n:/home/node/.n8n \\
  n8nio/n8n`,
      },
      {
        title: 'Conecta tus herramientas',
        content: 'Configura las credenciales de las herramientas que usas: Google Workspace, Gmail, Slack, WhatsApp Business API, Meta Ads.',
        code: null,
      },
      {
        title: 'Importa el primer workflow: Onboarding',
        content: 'Descarga el template de onboarding de clientes. Ve a n8n → Import from URL y pega el link.',
        code: `Workflow URL:
https://n8n.io/workflows/8122-automate-marketing-agency-client-onboarding

Este workflow incluye:
• Typeform trigger (formulario de onboarding)
• Google Drive: crear carpeta del cliente
• OpenAI/Claude: investigación inicial
• Gmail: email de bienvenida
• Slack: notificación al equipo`,
      },
      {
        title: 'Configura webhooks',
        content: 'Los webhooks permiten que n8n reciba eventos externos. Configura un webhook para tu formulario de contacto.',
        code: `# En n8n, agrega un nodo Webhook
# URL generada: https://tu-n8n.app.n8n.cloud/webhook/nuevo-cliente

# Prueba con curl:
curl -X POST https://tu-n8n.app.n8n.cloud/webhook/nuevo-cliente \\
  -H "Content-Type: application/json" \\
  -d '{"nombre": "Acme Corp", "email": "hola@acme.com"}'`,
      },
    ],
  },
  {
    id: 'claude',
    title: 'Claude AI: El Cerebro Inteligente',
    description: 'Configura Claude como el motor de inteligencia artificial de tu agencia para propuestas, investigación, copywriting y análisis.',
    icon: '🤖',
    color: '#10B981',
    readTime: '10 min',
    steps: [
      {
        title: 'Obtén tu API key',
        content: 'Ve a console.anthropic.com, crea una cuenta y genera tu API key. Guárdala de forma segura — es el acceso al cerebro de tu agencia.',
        code: null,
      },
      {
        title: 'Configura Claude en n8n',
        content: 'En n8n, ve a Credentials → Add New → Anthropic. Pega tu API key y selecciona el modelo recomendado.',
        code: `Modelo recomendado: claude-opus-4-7
Precio: ~$15 por 1M tokens de input
Caso de uso: Propuestas, investigación, análisis

Para respuestas más rápidas y baratas:
Modelo: claude-haiku-4-5
Precio: ~$0.25 por 1M tokens
Caso de uso: Follow-ups, clasificación, summaries`,
      },
      {
        title: 'Prompts base para agencias',
        content: 'Estos prompts son el punto de partida para los casos de uso más comunes en agencias.',
        code: `# Prompt: Investigación de competencia
Eres un estratega de marketing senior.
Analiza la competencia de {{nombre_cliente}} que opera en {{industria}}.
Proporciona:
1. Top 5 competidores directos
2. Sus fortalezas y debilidades
3. Oportunidades de diferenciación
4. Recomendaciones específicas

# Prompt: Generación de propuesta
Crea una propuesta de marketing digital para:
- Empresa: {{nombre}}
- Objetivo: {{objetivo}}
- Presupuesto: {{presupuesto}}
- Plazo: {{plazo}}

Incluye: Executive summary, estrategia, entregables, timeline, pricing.`,
      },
      {
        title: 'Configura el System Prompt de tu agencia',
        content: 'El System Prompt define la personalidad y contexto de Claude para tu agencia específica.',
        code: `Eres el asistente estratégico de [NOMBRE AGENCIA].
Nuestra agencia se especializa en [ESPECIALIDAD].
Nuestros clientes son [TIPO DE CLIENTES].

Siempre:
- Responde en español profesional
- Usa datos y ejemplos específicos
- Recomienda acciones concretas
- Considera el contexto de LATAM

Nunca:
- Hagas promesas no realistas
- Uses jerga técnica sin explicar
- Ignores el presupuesto del cliente`,
      },
      {
        title: 'Conecta Obsidian + Claude',
        content: 'Instala el plugin "Obsidian Claude" para acceder a Claude directamente desde tus notas.',
        code: `# En Obsidian:
# 1. Settings → Community Plugins → Browse
# 2. Busca "Claude" o "AI Assistant"
# 3. Instala y configura con tu API key

# Shortcut para generar contenido:
# Escribe tu prompt en una nota → Ctrl+Shift+Enter
# Claude responde directamente en la nota`,
      },
    ],
  },
]

export const prompts = [
  {
    id: 'competitor-research',
    title: 'Investigación de Competencia',
    category: 'Estrategia',
    description: 'Análisis profundo de la competencia para cualquier cliente nuevo.',
    badge: 'badge-violet',
    usageCount: 1240,
    prompt: `Actúa como un estratega de marketing senior con 10 años de experiencia en el mercado latinoamericano.

Realiza un análisis competitivo completo para:
- Empresa: {{nombre_empresa}}
- Industria: {{industria}}
- Mercado objetivo: {{mercado}}
- Ubicación: {{ciudad_pais}}

Entrega exactamente:
1. **Top 5 competidores directos** con URL, propuesta de valor y precios estimados
2. **Top 3 competidores indirectos** y por qué son amenaza
3. **Análisis de gaps**: qué hacen mal los competidores (señales de reseñas, quejas en redes)
4. **Posicionamiento recomendado**: dónde está la oportunidad de diferenciación
5. **3 acciones inmediatas** para superar a la competencia en 90 días

Usa datos específicos. Sin generalidades.`,
  },
  {
    id: 'proposal-generator',
    title: 'Generador de Propuesta Completa',
    category: 'Ventas',
    description: 'Propuesta profesional lista en 5 minutos.',
    badge: 'badge-green',
    usageCount: 987,
    prompt: `Eres el director de cuentas de una agencia de marketing digital premium.

Genera una propuesta comercial completa para:
- Cliente: {{nombre_cliente}}
- Industria: {{industria}}
- Objetivo principal: {{objetivo}}
- Presupuesto mensual disponible: {{presupuesto}} MXN/USD
- Plazo del proyecto: {{duracion}}
- Pain point principal: {{problema_principal}}

La propuesta debe incluir:
1. **Executive Summary** (3 párrafos)
2. **Diagnóstico** de la situación actual
3. **Estrategia recomendada** con canales específicos
4. **Entregables mensuales** detallados
5. **Timeline** de implementación (semana a semana el primer mes)
6. **Inversión** desglosada por servicio
7. **KPIs y métricas** de éxito
8. **Próximos pasos** (CTA claro)

Tono: profesional pero cercano. En español. Máximo 800 palabras.`,
  },
  {
    id: 'monthly-report-insights',
    title: 'Análisis de Reporte Mensual',
    category: 'Reportes',
    description: 'Convierte números fríos en insights accionables para el cliente.',
    badge: 'badge-cyan',
    usageCount: 876,
    prompt: `Eres un analista de marketing digital senior.

Analiza los siguientes resultados del mes para el cliente {{nombre_cliente}}:

**Tráfico Web:**
- Sesiones: {{sesiones}} ({{variacion_sesiones}}% vs mes anterior)
- Usuarios nuevos: {{usuarios_nuevos}}
- Tasa de rebote: {{tasa_rebote}}%

**Redes Sociales:**
- Seguidores nuevos: {{seguidores_nuevos}}
- Engagement rate: {{engagement}}%
- Alcance orgánico: {{alcance}}

**Publicidad Pagada:**
- Inversión: {{inversion}} MXN
- ROAS: {{roas}}x
- CPC: {{cpc}} MXN
- Conversiones: {{conversiones}}

Entrega:
1. **Resumen ejecutivo** (5 oraciones máximo, para CEO no técnico)
2. **Top 3 logros del mes** con contexto
3. **Top 2 áreas de mejora** con causa raíz
4. **Plan de acción** para el próximo mes (3 acciones concretas)
5. **Proyección** del siguiente mes si se implementan las acciones

Tono: positivo pero honesto. Orientado a resultados de negocio, no solo métricas.`,
  },
  {
    id: 'lead-followup-email',
    title: 'Email de Follow-up Personalizado',
    category: 'Ventas',
    description: 'Email de seguimiento que no suena automático.',
    badge: 'badge-green',
    usageCount: 743,
    prompt: `Escribe un email de seguimiento para un prospecto que asistió a nuestra reunión de diagnóstico pero no ha respondido en {{dias_sin_respuesta}} días.

Contexto del prospecto:
- Nombre: {{nombre}}
- Empresa: {{empresa}}
- Pain point que mencionó: {{problema_mencionado}}
- Lo que más le interesó: {{interes_principal}}
- Objeción que planteó: {{objecion}}

El email debe:
1. Ser máximo 150 palabras
2. Referenciar algo específico de la conversación
3. Agregar un insight o dato relevante para su industria
4. Tener un CTA simple (no "¿tienes 30 min?")
5. Sonar humano, no como template

Línea de asunto también. En español. Sin "Espero que estés bien".`,
  },
  {
    id: 'sop-generator',
    title: 'Generador de SOP',
    category: 'Operaciones',
    description: 'Documenta cualquier proceso de tu agencia en un SOP claro.',
    badge: 'badge-orange',
    usageCount: 654,
    prompt: `Crea un SOP (Procedimiento Operativo Estándar) para el proceso de {{nombre_proceso}} en una agencia de marketing digital.

Contexto:
- Frecuencia: {{frecuencia}} (diario/semanal/mensual/por proyecto)
- Responsable: {{rol_responsable}}
- Herramientas que se usan: {{herramientas}}
- Tiempo estimado actual: {{tiempo_actual}}

El SOP debe incluir:
1. **Objetivo** del proceso (1-2 oraciones)
2. **Cuándo ejecutarlo** (trigger/disparador)
3. **Prerrequisitos** (qué se necesita tener listo)
4. **Pasos detallados** (numerados, cada uno con acción específica)
5. **Checklist de calidad** (cómo saber que está bien hecho)
6. **Casos de excepción** y cómo manejarlos
7. **Tiempo objetivo** con automatizaciones

Formato: markdown. Listo para copiar a Notion u Obsidian.`,
  },
  {
    id: 'client-brief',
    title: 'Análisis de Brief de Cliente',
    category: 'Estrategia',
    description: 'Extrae insights y genera preguntas inteligentes del brief.',
    badge: 'badge-violet',
    usageCount: 598,
    prompt: `Analiza el siguiente brief de cliente y ayúdame a preparar la reunión de kickoff.

Brief del cliente:
{{pega_el_brief_aqui}}

Entrega:
1. **Resumen ejecutivo** del brief en 5 puntos
2. **Lo que no dicen pero probablemente necesitan** (red flags y oportunidades ocultas)
3. **Top 10 preguntas** que debemos hacer en el kickoff (ordenadas por prioridad)
4. **Riesgos potenciales** del proyecto y cómo mitigarlos
5. **Stack tecnológico recomendado** para sus objetivos específicos
6. **Benchmark de presupuesto**: ¿están pagando justo, de más o de menos para sus objetivos?

Sé honesto y específico. Si el brief está incompleto, dímelo claramente.`,
  },
  {
    id: 'content-calendar',
    title: 'Calendario de Contenido 30 días',
    category: 'Contenido',
    description: 'Plan editorial completo para un mes.',
    badge: 'badge-cyan',
    usageCount: 521,
    prompt: `Crea un calendario editorial de 30 días para {{nombre_marca}} en {{plataformas}}.

Contexto de la marca:
- Industria: {{industria}}
- Audiencia objetivo: {{audiencia}}
- Objetivo de contenido: {{objetivo}} (awareness/conversión/retención)
- Tono de voz: {{tono}}
- Temas a cubrir: {{temas}}

Para cada publicación incluye:
- Día y plataforma
- Formato (video, carrusel, imagen, story, reel)
- Hook de apertura (primera línea que para el scroll)
- Idea central del contenido
- CTA específico
- Hashtags (si aplica)

Entrega como tabla. 30 entradas. Mix: 60% valor, 20% entretenimiento, 20% conversión.`,
  },
  {
    id: 'ad-copy',
    title: 'Copy para Anuncios Meta/Google',
    category: 'Publicidad',
    description: 'Copies A/B testeables para campañas de pago.',
    badge: 'badge-orange',
    usageCount: 489,
    prompt: `Crea copies para anuncios de {{plataforma}} (Meta Ads / Google Ads) para:

Producto/Servicio: {{producto}}
Audiencia objetivo: {{audiencia}}
Objetivo de la campaña: {{objetivo}}
USP (ventaja principal): {{usp}}
Pain point que resuelve: {{pain_point}}
Oferta/CTA: {{oferta}}
Presupuesto de prueba: {{presupuesto}}

Entrega:
1. **3 headlines** de 30 caracteres (para probar)
2. **3 textos primarios** de 125 caracteres
3. **2 descripciones** de 30 caracteres
4. **3 variantes de imagen** (descripción detallada para diseñador)
5. **Audiencia de targeting recomendada** con intereses específicos
6. **Estrategia de bidding** recomendada

Escribe para LATAM. Español neutro. Orientado a conversión.`,
  },
]

export const setupSteps = [
  {
    id: 1,
    title: 'Perfil de tu Agencia',
    description: 'Cuéntanos sobre tu agencia para personalizar tu stack de automatización.',
    fields: ['nombre', 'tamano', 'servicios', 'ingresos'],
  },
  {
    id: 2,
    title: 'Tus Herramientas Actuales',
    description: '¿Qué herramientas usas hoy? Conectaremos todo en un sistema.',
    fields: ['crm', 'pm_tool', 'comunicacion', 'facturacion'],
  },
  {
    id: 3,
    title: 'Puntos de Dolor',
    description: '¿Qué procesos te consumen más tiempo? Prioridad de automatización.',
    fields: ['dolor_principal', 'horas_admin', 'dolor_secundario'],
  },
  {
    id: 4,
    title: 'Tu Blueprint Personalizado',
    description: 'Basado en tu agencia, aquí está tu plan de automatización.',
    fields: [],
  },
]
