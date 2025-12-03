# Documentación de Workflows

Esta documentación describe los workflows de n8n disponibles en el proyecto y cómo utilizarlos.

## Listado de Workflows

Los workflows se almacenan en la carpeta `workflows/` como archivos JSON que pueden ser importados directamente en n8n.

### Estructura de Nombres

Los workflows siguen esta convención de nombres:

```
[nombre-descriptivo]-workflow.json
```

Ejemplos:
- `whatsapp-chat-workflow.json`
- `web-chat-workflow.json`
- `event-query-workflow.json`

## Cómo Importar/Exportar Workflows

### Exportar desde n8n

1. Abre n8n en tu navegador
2. Ve al workflow que deseas exportar
3. Haz clic en el menú (tres puntos) en la esquina superior derecha
4. Selecciona "Download"
5. Guarda el archivo JSON en la carpeta `workflows/`

### Importar en n8n

1. Abre n8n en tu navegador
2. Ve a "Workflows" → "Import from File"
3. Selecciona el archivo JSON de la carpeta `workflows/`
4. El workflow se importará y podrás editarlo y activarlo

### Importar desde URL (GitHub)

1. En n8n, ve a "Workflows" → "Import from URL"
2. Ingresa la URL del archivo JSON en GitHub (raw)
3. Ejemplo: `https://raw.githubusercontent.com/usuario/repo/main/workflows/workflow.json`

## Cómo Crear Nuevos Workflows

### 1. Planificación

Antes de crear un workflow, define:

- **Trigger**: ¿Qué activa el workflow? (Webhook, Schedule, Manual, etc.)
- **Objetivo**: ¿Qué debe lograr el workflow?
- **Pasos principales**: Lista de operaciones necesarias
- **Salida esperada**: ¿Qué formato debe tener la respuesta?

### 2. Creación en n8n

1. **Crea un nuevo workflow**:
   - Haz clic en "Add Workflow"
   - Dale un nombre descriptivo

2. **Agrega el Trigger**:
   - Arrastra un nodo de trigger (Webhook, Schedule, etc.)
   - Configúralo según tus necesidades

3. **Agrega nodos de procesamiento**:
   - HTTP Request para llamadas a APIs
   - Code para lógica personalizada
   - Function para transformaciones de datos
   - OpenAI/Anthropic para llamadas a IA

4. **Conecta los nodos**:
   - Arrastra conexiones entre nodos
   - Configura qué datos pasan entre nodos

5. **Configura manejo de errores**:
   - Agrega nodos de error handling
   - Configura reintentos si es necesario

6. **Prueba el workflow**:
   - Usa "Execute Workflow" para probar
   - Verifica los datos en cada paso

7. **Activa el workflow**:
   - Una vez probado, activa el toggle en la parte superior

### 3. Exportación y Versionado

1. Exporta el workflow como JSON
2. Guárdalo en `workflows/` con nombre descriptivo
3. Haz commit del archivo en Git
4. Documenta el workflow en este archivo

## Workflows Disponibles

### WhatsApp Chat Workflow

**Archivo**: `whatsapp-chat-workflow.json`

**Descripción**: Workflow principal para manejar conversaciones de WhatsApp.

**Trigger**: 
- Webhook de WhatsApp Business API
- Recibe eventos de mensajes entrantes

**Pasos principales**:
1. Recibe webhook de WhatsApp
2. Extrae mensaje y número de teléfono
3. Consulta historial de conversación (si existe)
4. Prepara contexto con datos del backend
5. Llama a IA (ChatGPT/Anthropic) con prompt y contexto
6. Procesa respuesta de IA
7. Formatea respuesta para WhatsApp
8. Envía respuesta a través de WhatsApp API
9. Guarda conversación para contexto futuro

**Salida**:
- Mensaje formateado enviado a WhatsApp
- Conversación guardada en base de datos

**Configuración requerida**:
- Credenciales de WhatsApp Business API
- API Key de OpenAI o Anthropic
- URL del backend de Event Planner
- Variables de entorno configuradas

### Web Chat Workflow

**Archivo**: `web-chat-workflow.json`

**Descripción**: Workflow para manejar conversaciones desde la interfaz web.

**Trigger**:
- Webhook HTTP desde la interfaz web
- Recibe mensajes del usuario autenticado

**Pasos principales**:
1. Recibe mensaje del web chat
2. Valida autenticación del usuario
3. Consulta historial de conversación
4. Prepara contexto con datos del usuario y eventos
5. Llama a IA con prompt personalizado
6. Procesa y valida respuesta
7. Envía respuesta al web chat
8. Actualiza historial de conversación

**Salida**:
- Respuesta JSON para el web chat
- Historial actualizado

**Diferencias con WhatsApp**:
- Maneja autenticación de usuarios
- Puede incluir más contexto del usuario
- Respuestas pueden incluir formato HTML/rich text

### Event Query Workflow

**Archivo**: `event-query-workflow.json`

**Descripción**: Workflow especializado para consultas sobre eventos específicos.

**Trigger**:
- Puede ser llamado desde otros workflows
- O activado por webhook con parámetros específicos

**Pasos principales**:
1. Recibe consulta sobre evento
2. Extrae parámetros (ID de evento, tipo de consulta)
3. Consulta backend para obtener datos del evento
4. Prepara contexto estructurado con datos del evento
5. Llama a IA con prompt especializado en eventos
6. Genera respuesta con información precisa del evento
7. Retorna respuesta formateada

**Salida**:
- Respuesta con información del evento
- Datos estructurados del evento

**Uso**:
- Puede ser reutilizado por otros workflows
- Especializado en consultas de eventos

## Mejores Prácticas

### 1. Nombres Descriptivos

Usa nombres claros para workflows y nodos:
- ✅ `whatsapp-chat-workflow.json`
- ❌ `workflow1.json`

### 2. Documentación en Nodos

Agrega notas y descripciones en los nodos:
- Explica qué hace cada nodo
- Documenta transformaciones de datos
- Indica dependencias

### 3. Manejo de Errores

Siempre incluye manejo de errores:
- Nodos de error handling
- Mensajes de error informativos
- Logging de errores

### 4. Variables de Entorno

Usa variables de entorno para:
- API keys y credenciales
- URLs de servicios
- Configuraciones que cambian entre entornos

### 5. Testing

Prueba workflows antes de activarlos:
- Usa "Execute Workflow" para pruebas
- Verifica datos en cada paso
- Prueba casos de error

### 6. Versionado

Mantén versiones de workflows:
- Exporta antes de cambios grandes
- Usa nombres descriptivos con versiones si es necesario
- Documenta cambios importantes

## Configuración de Prompts

Los prompts se almacenan en `src/prompts/` y se cargan en los workflows.

### Estructura de Prompts

```javascript
// Ejemplo de prompt
const systemPrompt = `
Eres un asistente especializado en planificación de eventos.
Tu objetivo es ayudar a los usuarios con consultas sobre eventos.
...
`;

const userPrompt = `
Usuario pregunta: {{ $json.message }}
Contexto del evento: {{ $json.eventContext }}
...
`;
```

### Uso en Workflows

1. Carga el prompt desde archivo o variable
2. Reemplaza variables con datos del workflow
3. Envía a nodo de IA (OpenAI/Anthropic)

## Monitoreo y Logging

### Logs en n8n

- Revisa la pestaña "Executions" para ver ejecuciones
- Usa filtros para encontrar errores
- Exporta logs si es necesario

### Métricas Importantes

- Tiempo de ejecución de workflows
- Tasa de éxito/error
- Latencia de respuestas de IA
- Uso de APIs y costos

## Troubleshooting

### Workflow no se activa

- Verifica que el trigger esté configurado correctamente
- Asegúrate de que el workflow esté activado
- Revisa logs de ejecución

### Errores en nodos

- Revisa la configuración de cada nodo
- Verifica que las credenciales sean correctas
- Comprueba formatos de datos entre nodos

### Respuestas lentas

- Optimiza llamadas a APIs
- Considera caching para consultas frecuentes
- Revisa límites de rate de APIs

## Recursos Adicionales

- [Documentación de n8n](https://docs.n8n.io/)
- [Nodos disponibles en n8n](https://docs.n8n.io/integrations/)
- [Expresiones en n8n](https://docs.n8n.io/code/expressions/)

