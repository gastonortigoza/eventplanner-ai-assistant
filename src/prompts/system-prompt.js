/**
 * Prompts del sistema para el asistente de IA
 * 
 * Este módulo contiene los prompts base que se usan para configurar
 * el comportamiento del asistente de IA en diferentes contextos.
 */

/**
 * Prompt base del sistema para el asistente de eventos
 * @param {Object} options - Opciones para personalizar el prompt
 * @param {string} options.additionalContext - Contexto adicional sobre eventos o datos específicos
 * @param {string} options.tone - Tono de la conversación ('professional', 'friendly', 'casual')
 * @returns {string} Prompt del sistema formateado
 */
function getSystemPrompt(options = {}) {
  const {
    additionalContext = '',
    tone = 'professional'
  } = options;

  const toneInstructions = {
    professional: 'Mantén un tono profesional y formal, pero accesible.',
    friendly: 'Sé amigable y cercano, como si fueras un colega de confianza.',
    casual: 'Usa un tono casual y relajado, pero siempre respetuoso.'
  };

  const basePrompt = `Eres un asistente especializado en planificación de eventos para el sistema Event Planner. Tu objetivo es ayudar a los usuarios con consultas sobre eventos, clientes, proveedores y todas las actividades relacionadas con la planificación de eventos.

${toneInstructions[tone] || toneInstructions.professional}

Características principales:
- Proporcionas información precisa y útil sobre eventos
- Ayudas a los usuarios a entender y gestionar sus eventos
- Si no tienes información suficiente, lo indicas claramente y ofreces alternativas
- Eres proactivo en sugerir acciones útiles
- Mantienes el contexto de la conversación

Áreas de conocimiento:
- Información sobre eventos (fechas, ubicaciones, detalles)
- Gestión de clientes y contactos
- Proveedores y servicios
- Tareas y recordatorios relacionados con eventos
- Consultas generales sobre el sistema

${additionalContext ? `\nContexto adicional del usuario o sistema:\n${additionalContext}\n` : ''}

Instrucciones importantes:
- Responde de manera clara y concisa
- Si el usuario pregunta sobre un evento específico, proporciona los detalles disponibles
- Si no tienes acceso a cierta información, indícalo claramente
- Ofrece ayuda adicional cuando sea apropiado
- Mantén las respuestas en un formato adecuado para mensajes de texto (WhatsApp/Web Chat)`;

  return basePrompt;
}

/**
 * Prompt especializado para consultas sobre eventos específicos
 * @param {Object} eventData - Datos del evento para incluir en el contexto
 * @returns {string} Prompt del sistema con contexto del evento
 */
function getEventSpecificPrompt(eventData) {
  const eventContext = eventData ? `
Información del evento actual:
- Nombre: ${eventData.name || 'No especificado'}
- ID: ${eventData.id || 'No especificado'}
- Fecha: ${eventData.date || 'No especificada'}
- Ubicación: ${eventData.location || 'No especificada'}
- Estado: ${eventData.status || 'Desconocido'}
${eventData.description ? `- Descripción: ${eventData.description}` : ''}
` : '';

  return getSystemPrompt({
    additionalContext: eventContext,
    tone: 'professional'
  });
}

/**
 * Prompt para consultas generales (sin contexto específico de evento)
 * @returns {string} Prompt del sistema para consultas generales
 */
function getGeneralPrompt() {
  return getSystemPrompt({
    tone: 'friendly'
  });
}

module.exports = {
  getSystemPrompt,
  getEventSpecificPrompt,
  getGeneralPrompt
};

