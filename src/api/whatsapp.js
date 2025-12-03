/**
 * Integración con WhatsApp Business API
 * 
 * Este módulo proporciona funciones para interactuar con la API de WhatsApp Business,
 * incluyendo envío y recepción de mensajes, manejo de webhooks y formateo de mensajes.
 */

/**
 * Envía un mensaje de texto a través de WhatsApp Business API
 * @param {string} phoneNumber - Número de teléfono del destinatario (formato internacional)
 * @param {string} message - Contenido del mensaje a enviar
 * @param {string} accessToken - Token de acceso de WhatsApp Business API
 * @param {string} phoneNumberId - ID del número de teléfono de WhatsApp Business
 * @returns {Promise<Object>} Respuesta de la API de WhatsApp
 */
async function sendTextMessage(phoneNumber, message, accessToken, phoneNumberId) {
  const url = `https://graph.facebook.com/v18.0/${phoneNumberId}/messages`;
  
  const payload = {
    messaging_product: 'whatsapp',
    to: phoneNumber,
    type: 'text',
    text: {
      body: message
    }
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`WhatsApp API error: ${JSON.stringify(error)}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error sending WhatsApp message:', error);
    throw error;
  }
}

/**
 * Procesa un webhook de WhatsApp Business API
 * @param {Object} webhookData - Datos del webhook recibido
 * @returns {Object|null} Datos del mensaje procesado o null si no es un mensaje válido
 */
function processWebhook(webhookData) {
  try {
    // WhatsApp envía los datos en esta estructura
    const entry = webhookData.entry?.[0];
    const changes = entry?.changes?.[0];
    const value = changes?.value;
    const messages = value?.messages;

    if (!messages || messages.length === 0) {
      return null;
    }

    const message = messages[0];
    const contact = value?.contacts?.[0];

    return {
      messageId: message.id,
      from: message.from,
      timestamp: message.timestamp,
      type: message.type,
      text: message.text?.body || '',
      contactName: contact?.profile?.name || '',
      isBusiness: value?.metadata?.phone_number_id ? true : false
    };
  } catch (error) {
    console.error('Error processing WhatsApp webhook:', error);
    return null;
  }
}

/**
 * Verifica un webhook de WhatsApp usando el token de verificación
 * @param {string} mode - Modo de verificación (debe ser 'subscribe')
 * @param {string} token - Token recibido en el webhook
 * @param {string} verifyToken - Token de verificación configurado
 * @param {string} challenge - Challenge recibido de WhatsApp
 * @returns {string|null} Challenge si la verificación es exitosa, null en caso contrario
 */
function verifyWebhook(mode, token, verifyToken, challenge) {
  if (mode === 'subscribe' && token === verifyToken) {
    return challenge;
  }
  return null;
}

/**
 * Formatea un mensaje para WhatsApp (limita longitud, maneja caracteres especiales)
 * @param {string} message - Mensaje a formatear
 * @param {number} maxLength - Longitud máxima del mensaje (default: 4096)
 * @returns {string} Mensaje formateado
 */
function formatMessage(message, maxLength = 4096) {
  if (!message) {
    return '';
  }

  // Limita la longitud del mensaje
  if (message.length > maxLength) {
    return message.substring(0, maxLength - 3) + '...';
  }

  return message;
}

module.exports = {
  sendTextMessage,
  processWebhook,
  verifyWebhook,
  formatMessage
};

