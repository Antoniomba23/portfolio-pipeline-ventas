# Automated Sales Pipeline & Lead Scoring

Este proyecto implementa un sistema automatizado de captura, limpieza, puntuación y distribución de leads comerciales (oportunidades de venta) en tiempo real, conectando formularios web con herramientas de CRM, mensajería y gestión de tareas.

El objetivo es reducir el tiempo de respuesta comercial (Lead Response Time) a menos de 5 minutos, incrementando la tasa de conversión de ventas.

---

## Arquitectura del Workflow (n8n / Make.com)

El flujo de trabajo automatizado procesa los datos secuencialmente a través de los siguientes eventos:

1.  **Captura (Webhook Entry):** Recepción asíncrona de datos del cliente potencial desde un formulario web (Typeform, Webflow o landing page).
2.  **Procesamiento y Scoring (Low-Code Node):** Un script en JavaScript evalúa la calidad del lead basándose en el tamaño de su empresa y el dominio de su correo electrónico.
3.  **Sincronización de CRM (HubSpot / Airtable):** Búsqueda de duplicados en la base de datos de clientes y creación/actualización del contacto con su puntuación de prioridad.
4.  **Nutrición Inmediata (Gmail / SendGrid):** Envío automático de un correo electrónico de bienvenida personalizado utilizando plantillas dinámicas según el sector de la empresa.
5.  **Gestión de Operaciones (Notion / Trello):** Creación de una tarea de seguimiento en el tablero del equipo comercial, asignada automáticamente según la prioridad del lead.
6.  **Alerta Interna (Slack / Discord):** Notificación instantánea en el canal de ventas con un resumen formateado de los datos del cliente y un enlace directo a su ficha de CRM.

---

## Scripts Low-Code Incluidos

El repositorio incluye código fuente optimizado para ser inyectado en los nodos de ejecución de n8n/Make:

*   `priorizar_leads.js`: Nodo de código en JavaScript para n8n que normaliza nombres de contactos, clasifica correos corporativos y calcula la prioridad del lead comercial de forma automática en memoria.
*   `limpiar_telefonos.py`: Script en Python que estandariza números de teléfono al formato internacional (E.164) para evitar errores de marcado en sistemas de llamadas integrados en el CRM.

---

## Gestión de Errores y Tolerancia a Fallos

Un pipeline robusto debe prever caídas en las APIs de terceros. Este diseño incluye:

*   **Políticas de Reintento (Retry Policies):** Los nodos críticos (HubSpot, Notion) están configurados con 3 reintentos automáticos separados por intervalos de 5 minutos en caso de errores de red o límites de cuota (Rate Limits).
*   **Ruta de Escape de Errores (Error Trigger):** Si un paso falla críticamente tras los reintentos, el flujo se desvía a una ruta alternativa que notifica al administrador de sistemas por email con el ID de la petición fallida para su revisión manual.

---

## Retorno de Inversión (Métricas de ROI Estimadas)

*   **Reducción del Tiempo de Gestión:** Automatización de 15 minutos de trabajo administrativo manual por cada lead capturado.
*   **Tiempo de Respuesta al Cliente:** Reducción del tiempo medio de respuesta de 4 horas a menos de 30 segundos (inmediato tras el envío del formulario).
*   **Eficiencia de Ventas:** Incremento estimado del 18% en la tasa de contacto efectivo al priorizar los leads calificados de alto valor (High Priority) sobre los contactos informales.
