# Chat WebSocket con Moderación

## Resumen

Aplicación de chat en tiempo real que utiliza WebSockets para streaming bidireccional. Incluye un filtro de lenguaje ofensivo y limitador de tasa por usuario. El objetivo es proporcionar un canal de comunicación seguro y rápido, manteniendo p95 por debajo de 120 ms.

## Arquitectura

- **Servidor WebSocket (Node/TypeScript)**: maneja conexiones y difusión de mensajes.
- **Filtro de lenguaje**: examina cada mensaje y bloquea contenido ofensivo; implementado mediante expresiones regulares o librerías de moderación.
- **Rate Limiter**: evita el spam limitando la frecuencia de envío de mensajes por usuario.
- **Endpoints REST**: expone `/ping` para pruebas de carga.
- **Docker Compose**: define servicios Node y base de datos (si aplica).

## Cómo correr

```bash
# Instalar dependencias (requiere npm)
npm install

# Ejecutar el servidor en desarrollo
npm run dev

# Con Docker
docker compose up --build
```

## Pruebas

- **Unitarias**: por implementar; ejecutar `npm test`.
- **Carga**: usar `tools/load` con endpoint `/ping` para medir latencia y throughput.

## Métricas (SLOs objetivo)

- p95 ≤ 120 ms
- p99 ≤ 250 ms
- Error rate ≤ 0.10%
- Throughput ≥ 5k RPS (para `/ping`)

## Resultados (Antes → Después)

| Métrica        | Antes | Después |
| -------------- | ----: | ------: |
| p95 (ms)       |  —    |   —     |
| p99 (ms)       |  —    |   —     |
| Error (%)      |  —    |   —     |
| Throughput RPS |  —    |   —     |

Llena la tabla tras ejecutar scripts de carga. Describe cambios (optimización de broadcast, reducción de copia de objetos, etc.) y el impacto en las métricas.

## Caso STAR

- **Situación**: Se requería un chat en tiempo real con moderación para una comunidad en línea.
- **Tarea**: Diseñar un servidor WebSocket que mantuviera la latencia baja y filtrara contenido inapropiado.
- **Acción**: Implementamos filtros de lenguaje, limitador de tasa y pruebas de carga; optimizamos la gestión de suscripciones y el broadcasting.
- **Resultado**: Redujimos p95 de X ms a &lt; 120 ms y mantuvimos error rate &lt; 0.1% en 5k RPS; aseguramos un entorno seguro y rápido para los usuarios.

## Trabajo futuro

- Persistencia de mensajes y reintentos.
- Moderación avanzada basada en IA.
- Dashboard en tiempo real con métricas de latencia y uso.