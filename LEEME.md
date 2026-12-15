# Stock de bebidas: app de inventario con escáner

Es una web instalable (PWA): funciona en iPhone, Android, tablet y ordenador con el mismo código, sin pasar por App Store ni Google Play, y sigue funcionando sin cobertura dentro del almacén.

## Cómo funciona: el cuadre de stock
La app cuadra cada **control de stock** con el anterior:

**Control anterior + compras − ventas − mermas = lo que debería haber**

Si lo contado en el control actual no coincide, se marca como **descuadre**: *falta* si hay menos de lo que debería y *sobra* si hay más. Cada descuadre se muestra en unidades y en euros a coste.

1. **Escanear → Empezar control.** Contáis el almacén escaneando cada producto con la cámara. Se lee en directo, sin hacer foto, y varios móviles pueden contar a la vez.
   - **Uno a uno:** cada lectura suma 1. Pasáis la cámara de botella en botella y va sumando seguido. La «pausa con el mismo código» (0,5 a 3 s) evita contar dos veces la misma botella.
   - **Con cantidad:** al leer un código sale un teclado numérico grande. Escribís la cantidad, o tocáis «Caja 24», 6 o 12, pulsáis Sumar y la cámara sigue. El mismo código no vuelve a abrir el teclado hasta que sale del encuadre.
2. **Ventas → Importar ventas / Importar compras.** Cargáis los Excel o CSV que os da vuestro sistema, con las columnas `codigo` y `cantidad` y, si la hay, `fecha`. Si no traen fecha, la app pregunta a qué día apuntarlas. También se puede hacer desde la pestaña **Cuadre** con «Importar ventas/compras del periodo».
3. **Cuadre.** Para cada producto muestra: control anterior, + compras, − ventas, − mermas, = debería haber, control actual, descuadre y su valor en €. Se pueden filtrar solo los descuadres, ver dónde falta más, exportar a Excel (hojas Resumen, Cuadre y Lecturas) y enviar el resumen por WhatsApp o correo.
4. **Terminar control.** Ese control pasa a ser la base del siguiente.

- **Periodo:** se cuentan las ventas y compras desde el día siguiente al control anterior hasta el día del control actual, ambos incluidos. Las fechas se pueden cambiar en la pestaña Cuadre.
- **Primer control:** si aún no tenéis ninguno, el primero sirve de base. Si ya tenéis el último recuento en Excel, usad **Importar un control desde Excel**, o la columna `stock` de la plantilla de catálogo.
- **Productos sin contar:** aparecen como «No contado», no como descuadre. Se puede marcar «Lo no contado cuenta como 0».
- **Stock:** la pestaña Stock muestra el stock esperado hoy: último control + compras − ventas desde entonces, con avisos de bajo mínimo y un pedido sugerido.
- **Códigos nuevos:** si escaneáis un código que no está en el catálogo, la app lo busca en internet (Open Food Facts) y rellena sola el nombre, el formato, la categoría y la foto.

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
