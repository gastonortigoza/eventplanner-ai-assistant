/**
 * Integración con Anthropic API (Claude)
 * 
 * Este módulo proporciona funciones para interactuar con la API de Anthropic,
 * incluyendo envío de mensajes, manejo de contexto conversacional y procesamiento de respuestas.
 */

/**
 * Envía un mensaje a Claude (Anthropic API) y obtiene una respuesta
 * @param {string} message - Mensaje del usuario
 * @param {string} systemPrompt - Prompt del sistema (instrucciones para el asistente)
 * @param {Array} conversationHistory - Historial de conversación anterior (opcional)
 * @param {string} apiKey - API Key de Anthropic
 * @param {Object} options - Opciones adicionales (model, max_tokens, temperature)
 * @returns {Promise<Object>} Respuesta de Claude
 */
async function sendMessage(message, systemPrompt, conversationHistory = [], apiKey, options = {}) {
    const {
        model = 'claude-3-sonnet-20240229',
        max_tokens = 1024,
        temperature = 0.7
    } = options;

    const url = 'https://api.anthropic.com/v1/messages';

    // Construir el array de mensajes para la conversación
    const messages = [];

    // Agregar historial de conversación si existe
    if (conversationHistory.length > 0) {
        messages.push(...conversationHistory);
    }

    // Agregar el mensaje actual
    messages.push({
        role: 'user',
        content: message
    });

    const payload = {
        model: model,
        max_tokens: max_tokens,
        temperature: temperature,
        system: systemPrompt,
        messages: messages
    };

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'x-api-key': apiKey,
                'anthropic-version': '2023-06-01',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(`Anthropic API error: ${JSON.stringify(error)}`);
        }

        const data = await response.json();

        // Extraer el texto de la respuesta
        const textContent = data.content.find(item => item.type === 'text')?.text || '';

        return {
            text: textContent,
            usage: data.usage,
            model: data.model,
            stop_reason: data.stop_reason
        };
    } catch (error) {
        console.error('Error calling Anthropic API:', error);
        throw error;
    }
}

/**
 * Formatea el historial de conversación para Anthropic API
 * @param {Array} history - Historial de conversación en formato simple
 * @returns {Array} Historial formateado para Anthropic API
 */
function formatConversationHistory(history) {
    return history.map(item => ({
        role: item.role || 'user', // 'user' o 'assistant'
        content: item.content || item.message || ''
    }));
}

/**
 * Crea un prompt del sistema para el asistente de eventos
 * @param {string} additionalContext - Contexto adicional sobre eventos o datos específicos
 * @returns {string} Prompt del sistema formateado
 */
function createSystemPrompt(additionalContext = '') {
    const basePrompt = `Eres un asistente especializado en planificación de eventos. Tu objetivo es ayudar a los usuarios con consultas sobre eventos, clientes, proveedores y todas las actividades relacionadas con la planificación de eventos.

Características:
- Eres amable, profesional y servicial
- Proporcionas información precisa y útil
- Ayudas a los usuarios a entender y gestionar sus eventos
- Si no tienes información suficiente, lo indicas claramente
- Mantienes un tono conversacional pero profesional

${additionalContext ? `\nContexto adicional:\n${additionalContext}` : ''}`;

    return basePrompt;
}

module.exports = {
    sendMessage,
    formatConversationHistory,
    createSystemPrompt
};

