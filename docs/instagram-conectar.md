# Conectar Instagram con miltondavila.com/instagram/

Se hace una sola vez. Las claves las escribes tú; no las pegues en el chat.

## 1. Cuenta profesional

En la app de Instagram: Configuración → Tipo de cuenta y herramientas → Cambiar a cuenta profesional (empresa o creador). Si ya lo es, sigue al paso 2.

## 2. Crear la conexión en Meta

1. Entra en https://developers.facebook.com/apps y crea una app.
2. Elige el caso de uso de **Instagram** (gestionar contenido).
3. En el panel de la app: Instagram → **Configuración de la API con inicio de sesión de Instagram**.
4. Añade la cuenta @soymiltondavila y pulsa **Generar token**. Copia la clave.

Para tu propia cuenta no hace falta la revisión de Meta. Los nombres de los botones pueden variar un poco.

## 3. Guardar la clave en GitHub

1. Con la cuenta `miltondavila-ux`, abre https://github.com/miltondavila-ux/milton-davila-web/settings/secrets/actions
2. **New repository secret** → nombre `IG_TOKEN` → pega la clave → **Add secret**.

## 4. Renovación automática (recomendado)

La clave de Instagram dura 60 días. Para que se renueve sola:

1. https://github.com/settings/personal-access-tokens/new
2. Acceso solo al repositorio `milton-davila-web`; permiso **Secrets: Read and write**.
3. Guárdala como otro secreto llamado `RENOVAR_PAT`.

Ese permiso también tiene fecha de caducidad: anótala.

## 5. Encender la página

Avisa a Claude cuando el paso 3 esté listo. Entonces se ejecuta la tarea «Instagram», se revisan las publicaciones y se añade la página al sitemap y a los enlaces del sitio.

## Cómo funciona

- Cada mañana, GitHub lee las 24 publicaciones más recientes y actualiza solo la carpeta `instagram/` del sitio.
- Si Instagram falla, la página anterior se conserva y GitHub te avisa por correo.
- GitHub puede pausar tareas programadas si el repositorio pasa 60 días sin actividad; se reactivan desde la pestaña Actions.
