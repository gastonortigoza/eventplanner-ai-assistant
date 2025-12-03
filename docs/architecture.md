# Arquitectura del Sistema

## Descripción General

El sistema de asistente conversacional con IA para Event Planner está diseñado como una arquitectura modular que integra múltiples servicios y APIs para proporcionar una experiencia de chat inteligente a través de WhatsApp y una interfaz web.

## Diagrama de Flujo del Sistema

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

## Componentes Principales

### 1. n8n Workflows

n8n actúa como el orquestador central del sistema, gestionando:
- **Recepción de mensajes**: Webhooks desde WhatsApp Business API y Web Chat
- **Procesamiento de contexto**: Preparación de prompts y contexto para la IA
- **Integración con IA**: Llamadas a APIs de ChatGPT o Anthropic
- **Integración con Backend**: Consultas y actualizaciones al sistema Event Planner
- **Envío de respuestas**: Formateo y envío de respuestas a los usuarios

**Características**:
- Workflows modulares y reutilizables
- Manejo de errores y reintentos
- Logging y monitoreo
- Transformación de datos entre servicios

### 2. Modelo de IA (ChatGPT/Anthropic)

Proporciona capacidades conversacionales inteligentes:
- **Comprensión del lenguaje natural**: Interpreta consultas del usuario
- **Generación de respuestas**: Crea respuestas contextuales y útiles
- **Mantenimiento de contexto**: Recuerda conversaciones previas
- **Especialización en eventos**: Entrenado con conocimiento sobre planificación de eventos

**Configuración**:
- Prompts personalizados en `src/prompts/`
- Parámetros de temperatura y tokens ajustables
- Manejo de límites de rate y costos

### 3. WhatsApp Business API

Canal de comunicación principal para usuarios móviles:
- **Recepción de mensajes**: Webhook para mensajes entrantes
- **Envío de mensajes**: API para respuestas
- **Formato de mensajes**: Soporte para texto, imágenes, documentos
- **Verificación**: Sistema de verificación de webhooks

**Integración**:
- Implementada en `src/api/whatsapp.js`
- Manejo de eventos de mensajes
- Formateo de respuestas para WhatsApp

### 4. Web Chat

Interfaz web para chat conversacional:
- **Interfaz de usuario**: Componente de chat integrable
- **WebSocket/HTTP**: Comunicación en tiempo real con n8n
- **Autenticación**: Sistema de autenticación de usuarios
- **Historial**: Almacenamiento de conversaciones

### 5. Backend API (Event Planner)

Sistema backend existente que proporciona:
- **Datos de eventos**: Información sobre eventos, clientes, proveedores
- **Operaciones CRUD**: Creación, lectura, actualización de entidades
- **Autenticación**: API keys y tokens de acceso
- **Lógica de negocio**: Reglas y validaciones del dominio

**Integración**:
- Implementada en `src/api/eventplanner.js`
- Mapeo de respuestas de IA a operaciones del backend
- Manejo de errores y validaciones

## Flujo de Comunicación entre Componentes

### Flujo de Mensaje Entrante

1. **Usuario envía mensaje** → WhatsApp Business API o Web Chat
2. **Webhook activado** → n8n recibe el evento
3. **Preparación de contexto** → n8n consulta historial y datos relevantes del backend
4. **Llamada a IA** → n8n envía prompt y contexto a ChatGPT/Anthropic
5. **Procesamiento de respuesta** → IA genera respuesta contextualizada
6. **Validación y enriquecimiento** → n8n valida respuesta y consulta datos adicionales si es necesario
7. **Envío de respuesta** → n8n envía respuesta formateada al usuario
8. **Registro** → Conversación y datos se almacenan para contexto futuro

### Flujo de Consulta de Datos

1. **IA identifica necesidad de datos** → En la respuesta o prompt
2. **n8n ejecuta consulta** → Llama a Event Planner Backend API
3. **Procesamiento de datos** → n8n formatea datos para incluir en contexto
4. **Enriquecimiento de respuesta** → IA genera respuesta con datos reales

## Decisiones de Diseño

### 1. n8n como Orquestador

**Razón**: n8n proporciona una plataforma visual y flexible para integrar múltiples servicios sin necesidad de código complejo. Permite iteración rápida y mantenimiento sencillo.

**Beneficios**:
- Configuración visual de workflows
- Manejo integrado de errores y reintentos
- Fácil integración con múltiples APIs
- Versionado de workflows mediante JSON

### 2. Separación de Prompts

**Razón**: Los prompts se almacenan en archivos separados (`src/prompts/`) para facilitar su mantenimiento, versionado y optimización sin modificar workflows.

**Beneficios**:
- Fácil actualización de prompts
- Reutilización entre workflows
- Testing y optimización independiente
- Colaboración con especialistas en prompts

### 3. Módulos de API Separados

**Razón**: Cada integración de API tiene su propio módulo (`src/api/`) para mantener código organizado y reutilizable.

**Beneficios**:
- Separación de responsabilidades
- Fácil testing unitario
- Reutilización en múltiples workflows
- Mantenimiento simplificado

### 4. Soporte Dual de IA (ChatGPT/Anthropic)

**Razón**: Flexibilidad para usar diferentes proveedores de IA según necesidades, costos o disponibilidad.

**Beneficios**:
- Redundancia y disponibilidad
- Optimización de costos
- Comparación de resultados
- Migración gradual entre proveedores

## Consideraciones de Rendimiento

- **Caching**: Implementar caché para consultas frecuentes al backend
- **Rate Limiting**: Respetar límites de APIs de WhatsApp e IA
- **Async Processing**: Procesar mensajes de forma asíncrona cuando sea posible
- **Connection Pooling**: Reutilizar conexiones HTTP cuando sea posible
- **Monitoring**: Implementar logging y métricas para identificar cuellos de botella

## Seguridad

- **API Keys**: Almacenadas en variables de entorno, nunca en código
- **Webhook Verification**: Verificación de webhooks de WhatsApp
- **Input Validation**: Validación de todas las entradas de usuario
- **Rate Limiting**: Protección contra abuso y spam
- **HTTPS**: Comunicación encriptada en producción

