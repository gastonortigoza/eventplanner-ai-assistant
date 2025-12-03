/**
 * Integración con Event Planner Backend API
 * 
 * Este módulo proporciona funciones para interactuar con el backend de Event Planner,
 * incluyendo consultas de eventos, clientes, proveedores y otras entidades del sistema.
 */

/**
 * Obtiene información de un evento específico
 * @param {string} eventId - ID del evento
 * @param {string} apiUrl - URL base del API de Event Planner
 * @param {string} apiKey - API Key para autenticación
 * @returns {Promise<Object>} Datos del evento
 */
async function getEvent(eventId, apiUrl, apiKey) {
  const url = `${apiUrl}/api/events/${eventId}`;
  
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      const error = await response.json();
      throw new Error(`Event Planner API error: ${JSON.stringify(error)}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching event:', error);
    throw error;
  }
}

/**
 * Lista eventos con filtros opcionales
 * @param {Object} filters - Filtros para la búsqueda (fecha, estado, etc.)
 * @param {string} apiUrl - URL base del API de Event Planner
 * @param {string} apiKey - API Key para autenticación
 * @returns {Promise<Array>} Lista de eventos
 */
async function listEvents(filters = {}, apiUrl, apiKey) {
  const queryParams = new URLSearchParams(filters);
  const url = `${apiUrl}/api/events?${queryParams.toString()}`;
  
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Event Planner API error: ${JSON.stringify(error)}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error listing events:', error);
    throw error;
  }
}

/**
 * Obtiene información de un cliente
 * @param {string} clientId - ID del cliente
 * @param {string} apiUrl - URL base del API de Event Planner
 * @param {string} apiKey - API Key para autenticación
 * @returns {Promise<Object>} Datos del cliente
 */
async function getClient(clientId, apiUrl, apiKey) {
  const url = `${apiUrl}/api/clients/${clientId}`;
  
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      const error = await response.json();
      throw new Error(`Event Planner API error: ${JSON.stringify(error)}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching client:', error);
    throw error;
  }
}

/**
 * Busca clientes por nombre o email
 * @param {string} searchTerm - Término de búsqueda
 * @param {string} apiUrl - URL base del API de Event Planner
 * @param {string} apiKey - API Key para autenticación
 * @returns {Promise<Array>} Lista de clientes encontrados
 */
async function searchClients(searchTerm, apiUrl, apiKey) {
  const url = `${apiUrl}/api/clients/search?q=${encodeURIComponent(searchTerm)}`;
  
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Event Planner API error: ${JSON.stringify(error)}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error searching clients:', error);
    throw error;
  }
}

/**
 * Obtiene información de un proveedor
 * @param {string} providerId - ID del proveedor
 * @param {string} apiUrl - URL base del API de Event Planner
 * @param {string} apiKey - API Key para autenticación
 * @returns {Promise<Object>} Datos del proveedor
 */
async function getProvider(providerId, apiUrl, apiKey) {
  const url = `${apiUrl}/api/providers/${providerId}`;
  
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      if (response.status === 404) {
        return null;
      }
      const error = await response.json();
      throw new Error(`Event Planner API error: ${JSON.stringify(error)}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Error fetching provider:', error);
    throw error;
  }
}

/**
 * Prepara contexto de un evento para usar en prompts de IA
 * @param {Object} event - Datos del evento
 * @returns {string} Contexto formateado para IA
 */
function formatEventContext(event) {
  if (!event) {
    return 'No hay información del evento disponible.';
  }

  const context = [
    `Evento: ${event.name || 'Sin nombre'}`,
    `ID: ${event.id}`,
    `Fecha: ${event.date || 'No especificada'}`,
    `Ubicación: ${event.location || 'No especificada'}`,
    `Estado: ${event.status || 'Desconocido'}`,
    event.description ? `Descripción: ${event.description}` : ''
  ].filter(Boolean).join('\n');

  return context;
}

module.exports = {
  getEvent,
  listEvents,
  getClient,
  searchClients,
  getProvider,
  formatEventContext
};

