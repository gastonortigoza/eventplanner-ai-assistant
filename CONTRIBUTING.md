# Guía de Contribución

¡Gracias por tu interés en contribuir al proyecto Event Planner AI Assistant! Esta guía te ayudará a entender cómo contribuir de manera efectiva.

## Convenciones de Commits

Seguimos un formato específico para los commits que incluye el número de ticket de Jira.

### Formato

```
[TICKET-ID] Descripción breve del cambio

Descripción más detallada (opcional)
```

### Ejemplos

```
[EV-10] Agregar documentación de arquitectura

Se agregó el archivo docs/architecture.md con la descripción
completa de la arquitectura del sistema, incluyendo diagramas
y decisiones de diseño.
```

```
[EV-15] Implementar integración con WhatsApp API

- Agregado módulo src/api/whatsapp.js
- Configurado webhook en workflows
- Actualizado .env.example con nuevas variables
```

### Tipos de Cambios

Puedes usar prefijos opcionales para claridad:

- `[EV-10] feat:` Nueva funcionalidad
- `[EV-10] fix:` Corrección de bug
- `[EV-10] docs:` Cambios en documentación
- `[EV-10] refactor:` Refactorización de código
- `[EV-10] test:` Agregar o modificar tests
- `[EV-10] chore:` Tareas de mantenimiento

### Ejemplos con Prefijos

```
[EV-10] feat: Agregar soporte para múltiples idiomas
[EV-10] fix: Corregir error en parsing de mensajes de WhatsApp
[EV-10] docs: Actualizar guía de setup con nuevos requisitos
```

## Estructura de Branches

### Branch Principal

- `main` o `master`: Código estable y listo para producción

### Branches de Desarrollo

- `develop`: Branch de desarrollo activo
- `feature/EV-XX-descripcion`: Nuevas funcionalidades
- `fix/EV-XX-descripcion`: Correcciones de bugs
- `docs/EV-XX-descripcion`: Cambios en documentación
- `refactor/EV-XX-descripcion`: Refactorizaciones

### Convención de Nombres

```
[tipo]/[TICKET-ID]-[descripcion-corta]
```

Ejemplos:
- `feature/EV-15-whatsapp-integration`
- `fix/EV-20-webhook-error`
- `docs/EV-10-architecture-docs`

## Cómo Hacer Pull Requests

### 1. Preparación

1. **Asegúrate de estar actualizado**:
   ```bash
   git checkout main
   git pull origin main
   ```

2. **Crea un branch nuevo**:
   ```bash
   git checkout -b feature/EV-XX-descripcion
   ```

### 2. Desarrollo

1. **Haz tus cambios**:
   - Escribe código limpio y bien documentado
   - Sigue las convenciones de estilo del proyecto
   - Agrega comentarios cuando sea necesario

2. **Commits frecuentes**:
   - Haz commits pequeños y frecuentes
   - Usa mensajes descriptivos con formato `[EV-XX]`
   - Cada commit debe ser una unidad lógica de cambio

3. **Prueba tus cambios**:
   - Verifica que todo funcione correctamente
   - Prueba casos edge si es posible
   - Revisa que no rompas funcionalidad existente

### 3. Crear Pull Request

1. **Push de tu branch**:
   ```bash
   git push origin feature/EV-XX-descripcion
   ```

2. **Crea el PR en GitHub**:
   - Ve al repositorio en GitHub
   - Haz clic en "New Pull Request"
   - Selecciona tu branch
   - Completa la plantilla del PR

3. **Plantilla de PR**:

```markdown
## Descripción
Breve descripción de los cambios realizados.

## Ticket Relacionado
- [EV-XX] Título del ticket

## Tipo de Cambio
- [ ] Nueva funcionalidad
- [ ] Corrección de bug
- [ ] Mejora de documentación
- [ ] Refactorización
- [ ] Otro (especificar)

## Cambios Realizados
- Cambio 1
- Cambio 2
- Cambio 3

## Testing
Describe cómo probaste los cambios:
- [ ] Pruebas locales realizadas
- [ ] Workflows de n8n probados
- [ ] Integraciones verificadas

## Checklist
- [ ] El código sigue las convenciones del proyecto
- [ ] Los commits siguen el formato [EV-XX]
- [ ] La documentación fue actualizada si es necesario
- [ ] No hay errores de linting
- [ ] Los cambios fueron probados localmente
```

### 4. Revisión

- Responde a comentarios de revisores
- Haz cambios si son solicitados
- Mantén el PR actualizado con `main` si es necesario

### 5. Merge

- Una vez aprobado, el PR será mergeado
- El branch será eliminado después del merge
- Verifica que el ticket en Jira se actualice

## Estilo de Código

### JavaScript/Node.js

- Usa **ES6+** cuando sea posible
- Sigue las convenciones de **ESLint** si están configuradas
- Usa **camelCase** para variables y funciones
- Usa **PascalCase** para clases
- Usa **UPPER_SNAKE_CASE** para constantes

### Ejemplo

```javascript
// ✅ Bueno
const API_BASE_URL = 'https://api.example.com';

function fetchUserData(userId) {
  return fetch(`${API_BASE_URL}/users/${userId}`)
    .then(response => response.json());
}

// ❌ Evitar
const api_base_url = 'https://api.example.com';

function FetchUserData(user_id) {
  return fetch(api_base_url + '/users/' + user_id);
}
```

### Documentación

- Agrega comentarios JSDoc para funciones públicas
- Documenta parámetros y valores de retorno
- Explica lógica compleja

### Ejemplo

```javascript
/**
 * Envía un mensaje a través de WhatsApp Business API
 * @param {string} phoneNumber - Número de teléfono del destinatario
 * @param {string} message - Contenido del mensaje
 * @returns {Promise<Object>} Respuesta de la API de WhatsApp
 */
async function sendWhatsAppMessage(phoneNumber, message) {
  // Implementación
}
```

### Archivos de Configuración

- Mantén archivos de configuración organizados
- Usa variables de entorno para valores sensibles
- Documenta configuraciones no obvias

### Workflows de n8n

- Usa nombres descriptivos para workflows y nodos
- Agrega notas en nodos complejos
- Mantén workflows modulares y reutilizables
- Documenta triggers y salidas

## Proceso de Revisión

### Para Revisores

1. **Revisa el código**:
   - Verifica que siga las convenciones
   - Comprueba que la lógica sea correcta
   - Busca posibles bugs o problemas de seguridad

2. **Prueba los cambios**:
   - Si es posible, prueba localmente
   - Verifica que los workflows funcionen
   - Comprueba integraciones

3. **Proporciona feedback constructivo**:
   - Sé específico en tus comentarios
   - Sugiere mejoras cuando sea apropiado
   - Reconoce buenas prácticas

### Para Autores

1. **Sé receptivo a feedback**:
   - Considera todas las sugerencias
   - Haz cambios cuando sea apropiado
   - Explica tu razonamiento si no estás de acuerdo

2. **Mantén el PR actualizado**:
   - Resuelve conflictos rápidamente
   - Actualiza si `main` cambia
   - Responde a comentarios

## Reportar Problemas

### Issues en GitHub

Si encuentras un bug o tienes una sugerencia:

1. **Verifica que no exista**:
   - Busca en issues existentes
   - Revisa si ya fue reportado

2. **Crea un nuevo issue**:
   - Usa un título descriptivo
   - Describe el problema claramente
   - Incluye pasos para reproducir
   - Agrega información del entorno

### Plantilla de Issue

```markdown
## Descripción
Descripción clara del problema o sugerencia.

## Pasos para Reproducir
1. Paso 1
2. Paso 2
3. Paso 3

## Comportamiento Esperado
Qué debería suceder.

## Comportamiento Actual
Qué está sucediendo actualmente.

## Entorno
- n8n versión: X.X.X
- Node.js versión: X.X.X
- Sistema operativo: ...
- Otros detalles relevantes

## Información Adicional
Cualquier otra información relevante.
```

## Preguntas

Si tienes preguntas:

1. Revisa la documentación en `docs/`
2. Busca en issues existentes
3. Crea un nuevo issue con la etiqueta "question"

## Agradecimientos

¡Gracias por contribuir al proyecto! Tu ayuda hace que este proyecto sea mejor para todos.

## Recursos Adicionales

- [Documentación del proyecto](./README.md)
- [Guía de setup](./docs/setup.md)
- [Arquitectura del sistema](./docs/architecture.md)
- [Documentación de workflows](./docs/workflows.md)

