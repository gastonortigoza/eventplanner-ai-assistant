# Event Planner AI Assistant

AI-powered conversational assistant for Event Planner system using n8n, ChatGPT/Anthropic, and WhatsApp Business API.

## Tabla de Contenidos

- [Descripción General](#descripción-general)
- [Arquitectura del Sistema](#arquitectura-del-sistema)
- [Requisitos Previos](#requisitos-previos)
- [Instalación y Configuración](#instalación-y-configuración)
- [Cómo Usar el Proyecto](#cómo-usar-el-proyecto)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Documentación Adicional](#documentación-adicional)
- [Contribuciones](#contribuciones)
- [Licencia](#licencia)

## Descripción General

Este proyecto implementa un asistente conversacional con inteligencia artificial para el sistema Event Planner. El asistente permite a los usuarios interactuar con el sistema a través de WhatsApp Business API y una interfaz web, obteniendo información sobre eventos, clientes, proveedores y realizando consultas en lenguaje natural.

### Objetivo del Proyecto

Proporcionar una interfaz conversacional inteligente que:

- Permita a los usuarios consultar información sobre eventos de manera natural
- Integre múltiples canales de comunicación (WhatsApp, Web Chat)
- Utilice IA para comprender y responder consultas complejas
- Se integre con el backend existente de Event Planner
- Sea fácil de mantener y extender mediante workflows de n8n

## Arquitectura del Sistema

El sistema está construido sobre una arquitectura modular que integra:

```
┌─────────────┐         ┌──────────────┐         ┌─────────────┐
│   Usuario   │────────▶│   WhatsApp   │────────▶│     n8n     │
│  (Cliente)  │◀────────│  Business API│◀────────│  Workflows  │
└─────────────┘         └──────────────┘         └─────────────┘
                                                         │
                                                         ▼
┌─────────────┐         ┌──────────────┐         ┌─────────────┐
│   Usuario   │────────▶│   Web Chat   │────────▶│     n8n     │
│  (Cliente)  │◀────────│   Interface  │◀────────│  Workflows  │
└─────────────┘         └──────────────┘         └─────────────┘
                                                         │
                                                         ▼
                                                ┌─────────────┐
                                                │     IA      │
                                                │  (ChatGPT/  │
                                                │ Anthropic)  │
                                                └─────────────┘
                                                         │
                                                         ▼
                                                ┌─────────────┐
                                                │   Event     │
                                                │  Planner    │
                                                │  Backend    │
                                                │    API      │
                                                └─────────────┘
```

### Componentes Principales

- **n8n Workflows**: Orquestación central de procesos y integraciones
- **Modelo de IA**: ChatGPT o Anthropic Claude para procesamiento de lenguaje natural
- **WhatsApp Business API**: Canal de comunicación móvil
- **Web Chat**: Interfaz web para conversaciones
- **Backend API**: Sistema Event Planner existente

Para más detalles sobre la arquitectura, consulta [docs/architecture.md](./docs/architecture.md).

## Requisitos Previos

Antes de comenzar, asegúrate de tener:

- **Node.js** (v18 o superior) y npm
- **n8n** instalado (local o acceso a instancia)
- **Git** para clonar el repositorio
- **Cuenta de WhatsApp Business** (opcional, para pruebas locales)
- **API Keys**:
  - OpenAI API Key o Anthropic API Key
  - WhatsApp Business API credentials
  - Event Planner Backend API Key
- **Acceso al Backend de Event Planner** (API URL y credenciales)

## Instalación y Configuración

### 1. Clonar el Repositorio

```bash
git clone https://github.com/gastonortigoza/eventplanner-ai-assistant.git
cd eventplanner-ai-assistant
```

### 2. Configurar Variables de Entorno

Copia el archivo de ejemplo y configura tus variables:

```bash
cp .env.example .env
```

Edita el archivo `.env` con tus credenciales (ver [docs/setup.md](./docs/setup.md) para detalles).

### 3. Instalar n8n

```bash
npm install n8n -g
```

O usa Docker:

```bash
docker run -it --rm --name n8n -p 5678:5678 n8nio/n8n
```

### 4. Importar Workflows

1. Inicia n8n: `n8n start`
2. Abre n8n en tu navegador: `http://localhost:5678`
3. Importa los workflows desde la carpeta `workflows/`

Para instrucciones detalladas, consulta la [Guía de Configuración](./docs/setup.md).

## Cómo Usar el Proyecto

### Desarrollo Local

1. **Inicia n8n**:
   ```bash
   n8n start
   ```

2. **Configura webhooks** (para desarrollo local, usa ngrok):
   ```bash
   ngrok http 5678
   ```

3. **Activa los workflows** en la interfaz de n8n

4. **Prueba enviando mensajes** a través de WhatsApp o Web Chat

### Uso en Producción

1. Configura n8n en un servidor accesible
2. Configura las variables de entorno en producción
3. Importa y activa los workflows
4. Configura los webhooks de WhatsApp con la URL de producción
5. Monitorea las ejecuciones y logs

Para más información sobre workflows, consulta [docs/workflows.md](./docs/workflows.md).

## Estructura del Proyecto

```
eventplanner-ai-assistant/
├── workflows/              # Workflows de n8n (JSON)
│   └── README.md          # Documentación de workflows
├── src/                    # Código personalizado
│   ├── prompts/           # Prompts para IA
│   │   └── system-prompt.js
│   ├── api/               # Integraciones API
│   │   ├── whatsapp.js   # Integración WhatsApp Business API
│   │   ├── eventplanner.js # Integración Backend Event Planner
│   │   └── anthropic.js  # Integración Anthropic API
│   └── utils/             # Funciones utilitarias
│       └── helpers.js
├── docs/                   # Documentación
│   ├── architecture.md    # Arquitectura del sistema
│   ├── setup.md           # Guía de configuración
│   └── workflows.md       # Documentación de workflows
├── tests/                  # Tests (futuro)
├── .github/
│   └── workflows/         # GitHub Actions (futuro)
├── .gitignore              # Archivos a ignorar
├── .env.example            # Variables de entorno ejemplo
├── README.md               # Este archivo
├── CONTRIBUTING.md         # Guía de contribución
└── LICENSE                 # Licencia MIT
```

## Documentación Adicional

- **[Arquitectura del Sistema](./docs/architecture.md)**: Descripción detallada de la arquitectura, componentes y flujos
- **[Guía de Configuración](./docs/setup.md)**: Instrucciones paso a paso para configurar el proyecto
- **[Documentación de Workflows](./docs/workflows.md)**: Descripción de workflows disponibles y cómo crearlos
- **[Guía de Contribución](./CONTRIBUTING.md)**: Cómo contribuir al proyecto

## Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Lee la [Guía de Contribución](./CONTRIBUTING.md)
2. Crea un branch para tu feature (`git checkout -b feature/EV-XX-descripcion`)
3. Haz commit de tus cambios (`git commit -m '[EV-XX] Descripción del cambio'`)
4. Push al branch (`git push origin feature/EV-XX-descripcion`)
5. Abre un Pull Request

### Convenciones

- Usa el formato de commits: `[EV-XX] Descripción del cambio`
- Sigue las convenciones de código del proyecto
- Agrega documentación cuando sea necesario
- Prueba tus cambios antes de hacer commit

## Licencia

Este proyecto está licenciado bajo la Licencia MIT - ver el archivo [LICENSE](./LICENSE) para más detalles.

## Recursos Adicionales

- [Documentación de n8n](https://docs.n8n.io/)
- [Documentación de OpenAI API](https://platform.openai.com/docs)
- [Documentación de Anthropic API](https://docs.anthropic.com/)
- [Documentación de WhatsApp Business API](https://developers.facebook.com/docs/whatsapp)

## Soporte

Para preguntas o problemas:

1. Revisa la documentación en `docs/`
2. Busca en los issues existentes de GitHub
3. Crea un nuevo issue si es necesario

---

**Desarrollado con ❤️ para Event Planner System**
