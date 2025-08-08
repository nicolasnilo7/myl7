# Paquete: TCG Game — Archivos para despliegue rápido

Contenido:
- DESIGN.md — resumen técnico
- openapi_min.json — especificación REST mínima
- card_schema.json — JSON Schema de carta
- sample_deck_50.json — ejemplo de mazo con 50 IDs
- docker-compose.yml — servicios base (Postgres, Redis, game-server placeholder)

## Cómo usar (rápido)
1. Copia los archivos al servidor (ej.: /srv/tcg/).
2. Crea la carpeta `game-server` con tu código (server.js y dependencias).
3. Ajusta variables de entorno en `docker-compose.yml` si es necesario.
4. Ejecuta `docker compose up -d` para levantar servicios.
5. Implementa las rutas definidas en `openapi_min.json` y el motor de reglas en `game-server`.

## Siguientes pasos sugeridos
- Implementar `server.js` que actúe como proxy WebSocket para partidas.
- Migraciones DB iniciales (tablas: users, cards, user_cards, decks, matches).
- Integrar OAuth de Steam y validación de compras (Steam Wallet o pasarela).
