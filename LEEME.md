# Stock de bebidas: app de inventario con escáner

Es una web instalable (PWA): funciona en iPhone, Android, tablet y ordenador con el mismo código, sin pasar por App Store ni Google Play, y sigue funcionando sin cobertura dentro del almacén.

## Qué hace
- **Escanear**: abre un inventario (nombre, zona, quién cuenta). La cámara se abre sola y lee en directo, sin hacer foto: en Android con el detector nativo del sistema y en iPhone con ZXing a resolución completa. Lee códigos EAN-13, EAN-8, UPC, Code128, Code39, ITF y QR con la cámara trasera, pita y vibra en cada lectura y suma unidades (+1, +6, +12, una caja o un total exacto). Si el código no está en el catálogo, la app lo busca en internet (Open Food Facts, base de datos abierta con millones de productos) y rellena sola el nombre, la marca, el formato, la categoría y la foto, que solo hay que revisar y guardar. Si no lo encuentra, ofrece buscarlo en Google. También acepta una foto del código o un lector de códigos USB o Bluetooth, que escribe en el campo de texto.
- **Varios móviles**: cada persona cuenta su zona, pulsa «Enviar mi recuento» (por WhatsApp, correo, Drive…) y el responsable lo junta con «Juntar recuento de otro móvil», sumando o quedándose con el mayor.
- **Stock**: el stock teórico sale de entradas − ventas − mermas ± ajustes, con valor a coste, avisos de bajo mínimo y un pedido sugerido al proveedor redondeado a cajas.
- **Comparar**: muestra el teórico frente a lo contado, la diferencia en unidades y en euros, las ventas del periodo y dónde falta más.
- **Ventas**: registro manual, o importación desde Excel o CSV del TPV o del ERP (columnas `codigo`, `cantidad`, `fecha` y `tipo`).
- **Cerrar inventario**: regulariza el stock teórico a lo contado.
- **Exportar**: Excel de comparativa con hoja de lecturas, de stock, de movimientos o completo. Resúmenes por WhatsApp o correo a los contactos guardados.
- **Datos**: copia de seguridad o restauración en JSON e importación del catálogo desde Excel.

## Publicarla (hace falta HTTPS para la cámara)
Sube esta carpeta tal cual a cualquier hosting estático con HTTPS: GitHub Pages, Netlify o Cloudflare Pages. Después:
- **iPhone**: ábrela en Safari → Compartir → «Añadir a pantalla de inicio».
- **Android**: ábrela en Chrome → menú → «Instalar aplicación».

Para probar en local: `python3 -m http.server` y abre http://localhost:8000.

## Sincronización en tiempo real entre móviles (Firebase)
Todos los móviles comparten catálogo, stock, ventas, contactos e inventarios al momento. Varias personas pueden contar a la vez el mismo inventario sin pisarse, porque cada lectura se suma de forma atómica. Sin cobertura se sigue trabajando y los cambios se envían al volver la conexión. Cada lectura guarda qué móvil la hizo, y aparece en la hoja «Lecturas» del Excel.

### Configuración (una sola vez, unos 10 minutos)
1. Entra en https://console.firebase.google.com → **Crear proyecto** (Google Analytics no hace falta).
2. **Compilación → Firestore Database → Crear base de datos**. Elige una ubicación en Europa (por ejemplo `europe-southwest1`, Madrid) y el **modo de producción**.
3. En la pestaña **Reglas**, sustituye el contenido por el del archivo `firestore.rules` de este repositorio y pulsa **Publicar**.
4. ⚙ **Configuración del proyecto → Tus apps →** icono **</>** (web). Registra la app con cualquier nombre y copia el bloque `firebaseConfig`.
5. En el primer móvil: **Más → Configurar por primera vez** y pega ese bloque. Los datos de ese móvil se suben como punto de partida.
6. En cada uno de los demás móviles: instala la app y entra en **Más → Unirme con QR** para escanear el QR que muestra el primero. También puedes usar «Foto del QR» o «Pegar código» si te lo envían por WhatsApp.

El QR o código de unión funciona como una llave: quien lo tenga puede ver y cambiar los datos. No lo publiques.

Coste: el plan gratuito de Firebase (Spark) incluye 50.000 lecturas y 20.000 escrituras al día, suficiente para una empresa pequeña. Cada vez que un móvil abre la app vuelve a descargar los movimientos. Si el historial crece mucho y se supera el límite, el plan de pago cuesta céntimos al mes.

## Límites actuales y siguiente paso
Sin sincronización activada, los datos viven en cada dispositivo y los recuentos se pasan entre móviles con archivos. Mejoras posibles: usuarios con contraseña y permisos por rol (Firebase Authentication) y conexión automática con las ventas del TPV o del ERP.
