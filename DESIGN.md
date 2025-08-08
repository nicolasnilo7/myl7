# Diseño técnico — Juego tipo "Mitos y Leyendas Online"
Versión: 1.0
Fecha: 2025-08-08
Idioma: Español

## Resumen
Conjunto de archivos para desplegar un MVP de juego de cartas coleccionables online. Incluye:
- Especificación técnica resumida
- OpenAPI mínima para servicios REST
- JSON Schema de cartas
- Ejemplo de mazo (50 cartas)
- docker-compose para servicios base (Postgres + Redis + placeholder para game-server)
- README con pasos básicos para subir a servidor

## Componentes incluidos
- auth (Steam/email)
- catálogo de cartas y colección de usuario
- construcción de mazos (50 cartas)
- matchmaking y creación de partida (servicio web + WebSocket para canal de partida)
- servidor autoritativo recomendado (no incluido; placeholder)

## Notas rápidas de despliegue
1. Preparar entorno con Docker/Compose en servidor.
2. Configurar variables de entorno para DB/Redis y credenciales de OAuth.
3. Implementar motor de reglas en el servicio `game-server` (sugerido: Node.js o Golang).
4. Asegurar certificados TLS para producción y endpoints de pago.

--- 
Si necesitas diagramas (ER/arquitectura) o wireframes, indícalo y los añado.
