/**
 * Funciones utilitarias y helpers
 * 
 * Este módulo contiene funciones auxiliares reutilizables en todo el proyecto.
 */

/**
 * Valida un número de teléfono y lo formatea al formato internacional
 * @param {string} phoneNumber - Número de teléfono a validar y formatear
 * @returns {string|null} Número formateado o null si es inválido
 */
function formatPhoneNumber(phoneNumber) {
  if (!phoneNumber) {
    return null;
  }

  // Eliminar caracteres no numéricos excepto el +
  let cleaned = phoneNumber.replace(/[^\d+]/g, '');

  // Si no empieza con +, asumir que es un número local y agregar código de país
  // Por defecto, asumimos código de país +1 (puedes ajustar según necesidad)
  if (!cleaned.startsWith('+')) {
    // Si tiene 10 dígitos, agregar +1 (EEUU/Canadá)
    if (cleaned.length === 10) {
      cleaned = '+1' + cleaned;
    } else {
      // Si no, agregar código de país por defecto o retornar null
      return null;
    }
  }

  return cleaned;
}

/**
 * Limpia y sanitiza texto de entrada del usuario
 * @param {string} text - Texto a limpiar
 * @returns {string} Texto limpio
 */
function sanitizeText(text) {
  if (!text) {
    return '';
  }

  // Eliminar caracteres de control y espacios excesivos
  return text
    .replace(/[\x00-\x1F\x7F]/g, '') // Caracteres de control
    .replace(/\s+/g, ' ') // Múltiples espacios a uno solo
    .trim();
}

/**
 * Extrae el ID de un evento desde un mensaje de texto
 * @param {string} message - Mensaje del usuario
 * @returns {string|null} ID del evento encontrado o null
 */
function extractEventId(message) {
  if (!message) {
    return null;
  }

  // Buscar patrones como "evento 123", "evento #123", "event 123", etc.
  const patterns = [
    /evento\s*#?\s*(\d+)/i,
    /event\s*#?\s*(\d+)/i,
    /id\s*:?\s*(\d+)/i,
    /#(\d+)/i
  ];

  for (const pattern of patterns) {
    const match = message.match(pattern);
    if (match) {
      return match[1];
    }
  }

  return null;
}

/**
 * Formatea una fecha para mostrar al usuario
 * @param {string|Date} date - Fecha a formatear
 * @param {string} locale - Locale para formateo (default: 'es-AR')
 * @returns {string} Fecha formateada
 */
function formatDate(date, locale = 'es-AR') {
  if (!date) {
    return 'Fecha no especificada';
  }

  try {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj.toLocaleDateString(locale, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch (error) {
    console.error('Error formatting date:', error);
    return 'Fecha inválida';
  }
}

/**
 * Trunca un texto a una longitud máxima
 * @param {string} text - Texto a truncar
 * @param {number} maxLength - Longitud máxima
 * @param {string} suffix - Sufijo a agregar si se trunca (default: '...')
 * @returns {string} Texto truncado
 */
function truncateText(text, maxLength, suffix = '...') {
  if (!text || text.length <= maxLength) {
    return text || '';
  }

  return text.substring(0, maxLength - suffix.length) + suffix;
}

/**
 * Valida que una URL sea válida
 * @param {string} url - URL a validar
 * @returns {boolean} True si la URL es válida
 */
function isValidUrl(url) {
  if (!url) {
    return false;
  }

  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * Retorna un delay aleatorio entre min y max milisegundos
 * Útil para evitar rate limiting
 * @param {number} min - Mínimo de milisegundos
 * @param {number} max - Máximo de milisegundos
 * @returns {Promise} Promise que se resuelve después del delay
 */
function randomDelay(min, max) {
  const delay = Math.floor(Math.random() * (max - min + 1)) + min;
  return new Promise(resolve => setTimeout(resolve, delay));
}

/**
 * Maneja errores de manera consistente y los formatea para logging
 * @param {Error} error - Error a manejar
 * @param {string} context - Contexto donde ocurrió el error
 * @returns {Object} Objeto con información del error formateada
 */
function handleError(error, context = 'Unknown') {
  const errorInfo = {
    context,
    message: error.message || 'Unknown error',
    stack: error.stack,
    timestamp: new Date().toISOString()
  };

  console.error(`[${context}]`, errorInfo);
  return errorInfo;
}

module.exports = {
  formatPhoneNumber,
  sanitizeText,
  extractEventId,
  formatDate,
  truncateText,
  isValidUrl,
  randomDelay,
  handleError
};

