# Cómo publicar tu web — paso a paso

Este sitio está listo. Estos son los pasos para que quede online, en tu dominio,
con el panel para cargar propiedades vos misma.

## 1. Crear cuenta en GitHub (si no tenés)

Andá a github.com → "Sign up" → creá tu usuario con tu email. Es gratis.

## 2. Subir esta carpeta a un repositorio

- En GitHub, tocá "New repository". Nombre sugerido: `bonny-web`. Dejalo público o privado, ambos sirven.
- Subí todos los archivos de esta carpeta (hay un botón "uploading an existing file" en GitHub, arrastrás todo el contenido de la carpeta `bonny-web`).

## 3. Crear cuenta en Netlify y conectar el repositorio

- Andá a netlify.com → "Sign up" → elegí "Sign up with GitHub" (así quedan conectados solos).
- Tocá "Add new site" → "Import an existing project" → elegí el repositorio `bonny-web`.
- Dejá la configuración por defecto (ya viene un archivo `netlify.toml` preparado) → "Deploy site".
- En un minuto te va a dar una URL tipo `algo-random.netlify.app`. Ahí ya está tu web funcionando.

## 4. Activar el panel de carga de propiedades

- En el panel de Netlify de tu sitio, andá a **Site configuration → Identity** → "Enable Identity".
- Dentro de Identity, en **Registration**, dejalo en "Invite only" (así solo entrás vos).
- Andá a **Identity → Services** → activá **Git Gateway**.
- Volvé a "Identity" y tocá "Invite users" → poné tu email → te va a llegar un mail para crear tu contraseña.
- Ya podés entrar a `tusitio.netlify.app/admin` con ese usuario y cargar propiedades desde ahí, con formulario y fotos. Cada vez que guardás, la web se actualiza sola.

## 5. Conectar tu dominio (bonnypropiedades.com.ar)

- En Netlify: **Domain management → Add a domain** → poné `bonnypropiedades.com.ar`.
- Netlify te va a dar unos datos (generalmente un registro tipo "A" o "CNAME") para cargar donde tengas comprado el dominio (NIC Argentina, o donde lo hayas registrado).
- Una vez que cambies esos datos ahí, dejás de depender de Tokko: el dominio pasa a apuntar a tu sitio nuevo.
- Este paso puede tardar unas horas en propagarse, es normal.

## Notas

- Las fotos que subas desde el panel quedan guardadas en `images/uploads` dentro del mismo repositorio.
- Si en algún momento querés que te ayude a ajustar diseño, textos, o sumar una sección nueva, se edita el HTML/CSS de esta misma carpeta.
- El formulario de contacto de la home es de ejemplo: para que te lleguen los mensajes de verdad, lo podemos conectar a Netlify Forms (gratis, sin código extra) o a un link directo de WhatsApp — decime cuál preferís y lo dejamos armado.
