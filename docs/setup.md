# Guía de Configuración

Esta guía te ayudará a configurar el proyecto de asistente conversacional con IA para Event Planner desde cero.

## Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** (v18 o superior) y npm
- **n8n** (instalación local o acceso a instancia)
- **Git** para clonar el repositorio
- **Cuenta de WhatsApp Business** (opcional, para pruebas locales)
- **API Keys** de OpenAI o Anthropic
- **Acceso al Backend de Event Planner** (API URL y API Key)

## Instalación de n8n

### Opción 1: Instalación Global (Recomendado)

```bash
npm install n8n -g
```

Luego ejecuta n8n:

```bash
n8n start
```

n8n estará disponible en `http://localhost:5678`

### Opción 2: Usando Docker

```bash
docker run -it --rm \
  --name n8n \
  -p 5678:5678 \
  -v ~/.n8n:/home/node/.n8n \
  n8nio/n8n
```

### Opción 3: Usando npx (Sin instalación)

```bash
npx n8n
```

## Configuración de Variables de Entorno

1. **Copia el archivo de ejemplo**:

```bash
cp .env.example .env
```

2. **Edita el archivo `.env`** con tus valores:

```bash
# n8n Configuration
N8N_HOST=localhost
N8N_PORT=5678
N8N_PROTOCOL=http

# OpenAI / Anthropic
OPENAI_API_KEY=tu_api_key_aqui
ANTHROPIC_API_KEY=tu_api_key_aqui

# WhatsApp Business API
WHATSAPP_BUSINESS_ACCOUNT_ID=tu_account_id
WHATSAPP_PHONE_NUMBER_ID=tu_phone_number_id
WHATSAPP_ACCESS_TOKEN=tu_access_token
WHATSAPP_VERIFY_TOKEN=tu_verify_token_personalizado

# Event Planner Backend
EVENT_PLANNER_API_URL=http://localhost:3000
EVENT_PLANNER_API_KEY=tu_api_key_event_planner

# Database (si aplica)
DB_HOST=localhost
DB_PORT=5432
DB_NAME=eventplanner
DB_USER=postgres
DB_PASSWORD=tu_password
```

## Obtención de API Keys

### OpenAI API Key

1. Ve a [https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Inicia sesión o crea una cuenta
3. Haz clic en "Create new secret key"
4. Copia la clave y guárdala de forma segura
5. Pégala en `OPENAI_API_KEY` en tu archivo `.env`

### Anthropic API Key

1. Ve a [https://console.anthropic.com/](https://console.anthropic.com/)
2. Inicia sesión o crea una cuenta
3. Ve a "API Keys" en el menú
4. Haz clic en "Create Key"
5. Copia la clave y guárdala de forma segura
6. Pégala en `ANTHROPIC_API_KEY` en tu archivo `.env`

### WhatsApp Business API

1. **Crea una cuenta de Meta for Developers**:
   - Ve a [https://developers.facebook.com/](https://developers.facebook.com/)
   - Crea una aplicación de tipo "Business"

2. **Configura WhatsApp Business API**:
   - Agrega el producto "WhatsApp" a tu aplicación
   - Configura un número de teléfono de prueba o producción
   - Obtén tus credenciales:
     - `WHATSAPP_BUSINESS_ACCOUNT_ID`
     - `WHATSAPP_PHONE_NUMBER_ID`
     - `WHATSAPP_ACCESS_TOKEN`

3. **Configura Webhook**:
   - Define un `WHATSAPP_VERIFY_TOKEN` personalizado
   - Configura la URL del webhook en Meta (ej: `https://tu-dominio.com/webhook/whatsapp`)
   - Verifica el webhook usando el token

### Event Planner Backend API

1. **Obtén la URL del API**:
   - Si es local: `http://localhost:3000`
   - Si es remoto: URL proporcionada por tu equipo

2. **Obtén la API Key**:
   - Consulta con el equipo de backend
   - O genera una nueva key según la documentación del backend

3. **Verifica la conexión**:
   ```bash
   curl -H "Authorization: Bearer TU_API_KEY" \
        http://localhost:3000/api/health
   ```

## Instalación de Dependencias

Si el proyecto tiene dependencias Node.js (futuro):

```bash
npm install
```

## Estructura de Carpetas

Asegúrate de que la estructura de carpetas esté completa:

```
eventplanner-ai-assistant/
├── workflows/              # Workflows de n8n (JSON)
├── src/                    # Código personalizado
│   ├── prompts/           # Prompts para IA
│   ├── api/               # Integraciones API
│   └── utils/             # Funciones utilitarias
├── docs/                   # Documentación
└── .env                    # Variables de entorno (no versionado)
```

## Cómo Ejecutar Localmente

### 1. Inicia n8n

```bash
n8n start
```

O si usas variables de entorno personalizadas:

```bash
N8N_HOST=localhost N8N_PORT=5678 n8n start
```

### 2. Importa Workflows

1. Abre n8n en tu navegador: `http://localhost:5678`
2. Ve a "Workflows" → "Import from File"
3. Selecciona los archivos JSON de la carpeta `workflows/`
4. Activa los workflows que necesites

### 3. Configura Credenciales en n8n

En la interfaz de n8n:

1. Ve a "Settings" → "Credentials"
2. Agrega las credenciales necesarias:
   - **OpenAI**: Usa tu `OPENAI_API_KEY`
   - **HTTP Request**: Para llamadas al backend
   - **WhatsApp**: Configura con tus credenciales

### 4. Prueba los Workflows

1. Activa un workflow de prueba
2. Envía un mensaje de prueba a través de WhatsApp o Web Chat
3. Verifica que la respuesta se genere correctamente

## Conexión con Backend de Event Planner

### Configuración Básica

1. **Verifica que el backend esté corriendo**:
   ```bash
   curl http://localhost:3000/api/health
   ```

2. **Configura la URL en n8n**:
   - En los workflows, actualiza los nodos HTTP Request
   - Usa la variable de entorno `EVENT_PLANNER_API_URL`
   - O configura directamente la URL

3. **Configura autenticación**:
   - Agrega headers de autenticación en los nodos HTTP Request
   - Usa `EVENT_PLANNER_API_KEY` como Bearer token

### Endpoints Comunes

Asegúrate de conocer los endpoints disponibles en el backend:

- `GET /api/events` - Listar eventos
- `GET /api/events/:id` - Obtener evento específico
- `POST /api/events` - Crear evento
- `GET /api/clients` - Listar clientes
- `GET /api/providers` - Listar proveedores

## Troubleshooting Común

### n8n no inicia

**Problema**: Error al iniciar n8n

**Solución**:
- Verifica que el puerto 5678 esté disponible
- Revisa los logs de n8n para errores específicos
- Asegúrate de tener Node.js v18 o superior

### Webhook de WhatsApp no funciona

**Problema**: Los mensajes de WhatsApp no llegan a n8n

**Solución**:
- Verifica que el webhook esté configurado correctamente en Meta
- Asegúrate de que la URL del webhook sea accesible públicamente (usa ngrok para desarrollo local)
- Verifica que el `WHATSAPP_VERIFY_TOKEN` coincida
- Revisa los logs de n8n para ver errores de webhook

### Error de autenticación con APIs

**Problema**: Errores 401 o 403 al llamar APIs

**Solución**:
- Verifica que las API keys estén correctamente configuradas
- Asegúrate de que las keys no hayan expirado
- Revisa los formatos de autenticación (Bearer token, API key header, etc.)

### La IA no responde correctamente

**Problema**: Respuestas incoherentes o fuera de contexto

**Solución**:
- Revisa los prompts en `src/prompts/`
- Verifica que el contexto se esté pasando correctamente
- Ajusta parámetros de temperatura y tokens en n8n
- Revisa los logs para ver qué se está enviando a la IA

### No se puede conectar al Backend

**Problema**: Errores de conexión al Event Planner Backend

**Solución**:
- Verifica que el backend esté corriendo
- Comprueba la URL en `EVENT_PLANNER_API_URL`
- Verifica la conectividad de red
- Revisa los certificados SSL si usas HTTPS

## Desarrollo Local con ngrok

Para probar webhooks localmente, usa ngrok:

1. **Instala ngrok**:
   ```bash
   npm install -g ngrok
   ```

2. **Expone tu n8n local**:
   ```bash
   ngrok http 5678
   ```

3. **Usa la URL de ngrok** para configurar webhooks:
   - Ejemplo: `https://abc123.ngrok.io/webhook/whatsapp`

## Próximos Pasos

Una vez configurado:

1. Revisa la [documentación de workflows](./workflows.md)
2. Explora la [arquitectura del sistema](./architecture.md)
3. Personaliza los prompts según tus necesidades
4. Configura monitoreo y logging

## Recursos Adicionales

- [Documentación de n8n](https://docs.n8n.io/)
- [Documentación de OpenAI API](https://platform.openai.com/docs)
- [Documentación de Anthropic API](https://docs.anthropic.com/)
- [Documentación de WhatsApp Business API](https://developers.facebook.com/docs/whatsapp)

