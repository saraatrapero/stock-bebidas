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
- **Códigos nuevos:** si escaneáis un código que no está en el catálogo, se cuenta sin parar y la app busca a la vez qué es: primero en Open Food Facts y, si hay clave de Tavily (Ajustes), en la web. El nombre y la foto salen en la lista, en la cámara y en el teclado, y se usan al asignarlo o darlo de alta. Lo leído sin cobertura se busca al recuperar la conexión. En los artículos que ya existen se rellenan la foto y la «Descripción EAN»; el nombre no cambia.

## Publicarla (hace falta HTTPS para la cámara)
Sube esta carpeta tal cual a cualquier hosting estático con HTTPS: GitHub Pages, Netlify o Cloudflare Pages. Después:
- **iPhone**: ábrela en Safari → Compartir → «Añadir a pantalla de inicio».
- **Android**: ábrela en Chrome → menú → «Instalar aplicación».

Para probar en local: `python3 -m http.server` y abre http://localhost:8000.

## Sincronización en tiempo real entre móviles (Firebase)
Todos los móviles comparten catálogo, stock, ventas, contactos e inventarios al momento. Varias personas pueden contar a la vez el mismo inventario sin pisarse, porque cada lectura se suma de forma atómica. Sin cobertura se sigue trabajando y los cambios se envían al volver la conexión. Cada lectura guarda qué móvil la hizo, y aparece en la hoja «Lecturas» del Excel.

### Configuración (una sola vez, unos 10 minutos)
1. Entra en https://console.firebase.google.com → **Crear proyecto**. Google Analytics no hace falta.
2. **Compilación → Authentication → Comenzar → Método de acceso → Correo electrónico/contraseña → Habilitar** y guardar.
3. **Compilación → Firestore Database → Crear base de datos**. Ubicación en Europa (por ejemplo `europe-southwest1`, Madrid) y **modo de producción**.
4. En la pestaña **Reglas** de Firestore, sustituye todo por el contenido de `firestore.rules` de este repositorio y pulsa **Publicar**.
5. ⚙ **Configuración del proyecto → Tus apps →** icono **</>**: registra una app web y copia el bloque `firebaseConfig`.
6. En el primer móvil: **Más → Configurar por primera vez**. Pega el bloque y crea tu **cuenta de administrador** (nombre, usuario y contraseña).
7. **Más → Usuarios y permisos → Añadir usuario** para cada persona, con su rol.
8. En cada móvil: **Más → Unirme con QR** y escanea el QR del administrador. Después, cada persona entra con su usuario y contraseña.

## Escanear como en un lector de inventario
- **Pantalla completa:** la cámara ocupa toda la pantalla y tiene una barra con Cerrar, Luz, Modo (uno a uno o con cantidad), Lista, Teclear y Ubicación.
- **Elegir de la lista:** busca un producto por nombre, código o referencia y lo cuenta sin escanear. Sirve para productos sin código o con la etiqueta dañada.
- **Referencia o código interno:** cada producto puede tener su referencia del programa de gestión (por ejemplo, 1341). Se puede teclear o importar en lugar del código de barras, y los Excel de ventas y compras se cruzan por cualquiera de los dos. Un producto puede no tener código de barras y tener solo referencia.
- **EAN de la unidad, de la caja y del palé:** cada artículo puede tener tres, el de la botella suelta, el de la caja y el del palé, con las unidades que llevan. Al leerlos se suman todas. Si la ficha no dice cuántas son, la app las pide (no suma 1). Al asignar un código desconocido se elige si es de unidad, caja o palé. De las etiquetas GS1-128 se leen el producto y la cantidad; el número SSCC (distinto en cada palé) se rechaza con un aviso.
- **Otros códigos de barras:** varios códigos para el mismo producto.
- **Ubicaciones:** se eligen al contar. Cada lectura queda apuntada en su ubicación, y el Excel del recuento trae una hoja con lo contado en cada una.
- **Stock por ubicación:** en la pestaña **Stock**, una tabla con las unidades y el valor que hay en cada ubicación, y el detalle de los productos de la que elijas. Parte de lo contado en cada ubicación en el último control terminado y aplica después las compras, las ventas, las mermas y los traslados.
- **Traslados:** en **Ventas y compras**, el tipo «Traslado entre ubicaciones» mueve unidades de una a otra. No cambia el stock total ni el cuadre: solo cambia dónde está.
- **Dónde entran las compras y de dónde salen las ventas:** los Excel de ventas y compras no traen ubicación, así que en **Configuración → Ubicación de los movimientos** se dice a qué ubicación se apuntan. Lo normal es que las compras entren en el almacén y las ventas salgan de la barra, y que lo que pasa de una a otra se registre como traslado.
- **Notas por producto:** se escriben con los textos rápidos («Botella rota», «Caducado»…).
- **Fotos de producto:** se hacen con la cámara y se reducen al tamaño elegido.
- **Exportar recuento:** a Excel (recuento, por ubicación y lecturas) o a CSV con punto y coma.
- **Imprimir etiquetas:** en **Exportar → Imprimir etiquetas**, hojas A4 con el código de barras (Code 128) de cada producto, para pegar en lo que no trae etiqueta o solo tiene referencia interna. Se elige qué productos (todos, solo los que no tienen código de barras, los del control abierto o una categoría), si se imprime el código de barras o la referencia, el tamaño (24, 40 o 65 etiquetas por hoja), las copias de cada producto, si sale el nombre y si se marca por dónde cortar. Si no se puede imprimir desde el móvil, se guarda el archivo y se imprime desde el ordenador. El tamaño de 65 por hoja solo se lee bien con códigos cortos.
- **Informe del cuadre:** en **Exportar → Informe del cuadre (PDF)**, una hoja A4 con el resumen (cuántos cuadran, cuántos con falta y su valor, cuántos sin contar) y el detalle línea a línea. Se elige el control, si salen solo los descuadres o todo, y si lo no contado cuenta como 0. En la pantalla de impresión, «Guardar como PDF» deja el archivo listo para enviar.
- **Más → Configuración:** ubicaciones, categorías con subcategorías, unidades, tres campos propios en la ficha del producto, textos rápidos, tamaño de foto y decimales en las cantidades (para litros o kilos).
- **Abrir control:** lista de todos los controles, por fecha o por nombre, con el número de productos contados. Los abiertos se siguen contando; los terminados abren su cuadre. Cada control lleva nombre, descripción, fecha, ubicación y comentario.
- **Enviar por correo:** desde Exportar recuento, manda el CSV adjunto con un resumen. El destinatario es el «Email del responsable» de Más.
- **Más → Importar:** catálogo, fotos de productos (el nombre de cada archivo es su código o referencia), un control, ventas, compras y copia de seguridad. Los archivos se pueden elegir desde Archivos, iCloud, Drive o Dropbox.
- **Más → Copias automáticas:** la app guarda sola una copia por día dentro del móvil (las 7 últimas) y deja restaurar cualquiera. Si el espacio del móvil se llena, guarda una copia de emergencia y, al abrir, ofrece recuperarla. No sustituye a la copia de seguridad en archivo (Más → Copia de seguridad).
- **Exportar → Archivo para NCS Director:** Excel o CSV con el formato del listado de NCS (Cod., Artículo, Stock Actual) y columnas nuevas al final: Código EAN, Descripción EAN, EAN caja, Uds caja, EAN palé y Uds palé. El código interno y el nombre no cambian. Si cargas el listado de NCS, compara el stock y añade las hojas Diferencias, Fuera de NCS y Negativos en NCS. Lo no contado nunca se pone a 0.
- **Exportar → Análisis ABC:** Excel con las ventas de 12 meses valoradas a coste (o PVP), clase A/B/C, venta diaria, cobertura en días y aviso de stock dormido (sin ventas en 90 días).
- **Pruebas automáticas:** `npm install && npm test` comprueba sintaxis, ESLint y la app en un navegador simulado; GitHub las ejecuta solas en cada cambio (`.github/workflows/check.yml`). No hacen falta para usar la app.
- **Más → Buscar EAN e imágenes (todo el catálogo):** recorre los artículos sin código de barras o sin imagen y los busca por nombre y formato en Open Food Facts (unos 9 por minuto; deja la app abierta). Lo claro se guarda solo (el EAN como código adicional, para poder escanearlo, y la imagen); lo dudoso queda en **Revisar dudosos**, con la foto para que elijas. Desde el mismo diálogo: **Cargar EAN ya encontrados** (archivo `excel/ean-encontrados.xlsx`; la hoja *Comprobar* tiene los de confianza media, que no se cargan solos), **Importar EAN desde Excel** (columnas Referencia, Codigo_EAN y, si quieres, Imagen) y **Exportar EAN e imágenes**.
- **Más → Aspecto:** claro, oscuro o automático (sigue al sistema). Es de cada móvil y no se comparte con los demás.
- **Más → Este móvil:** tipos de código que lee la cámara (EAN, UPC, Code 128, Code 39, Code 93, ITF, GS1 DataBar, QR, Data Matrix) y memoria usada.

## Historial de cambios del catálogo
En **Configuración → Catálogo → Historial de cambios** quedan apuntados los 150 últimos cambios: altas, bajas, importaciones y qué campo cambió en cada producto (nombre, código, referencia, coste, PVP, mínimo, proveedor, categoría…), con el valor anterior, el nuevo, quién lo hizo y cuándo. Se puede exportar a Excel y lo ven todos los móviles. Quien solo cuenta (rol Contador) no escribe en el historial.

## Usuarios y permisos
| | Administrador | Responsable | Contador |
|---|---|---|---|
| Escanear y contar en el control abierto | ✔ | ✔ | ✔ |
| Ver lo que «debería haber» mientras cuenta | ✔ | ✔ | ✘ (recuento a ciegas) |
| Dar de alta un código nuevo | ✔ | ✔ | ✔ (sin coste ni precio) |
| Poner notas a lo contado | ✔ | ✔ | ✔ |
| Configuración (ubicaciones, categorías…) | ✔ | ✔ | ✘ |
| Empezar y terminar controles | ✔ | ✔ | ✘ |
| Ventas, compras, cuadre, stock y Excel | ✔ | ✔ | ✘ |
| Editar el catálogo y los contactos | ✔ | ✔ | ✘ |
| Usuarios, QR de unión, cargar ejemplo, borrar y restaurar datos | ✔ | ✘ | ✘ |

- **Seguridad real:** los permisos los comprueba el servidor de Firebase con las reglas de `firestore.rules`, no solo la app. Un contador no puede leer las ventas aunque manipule el móvil.
- **El QR:** solo une el móvil a la empresa. Para ver los datos hace falta además usuario y contraseña.
- **Usuario:** puede ser un nombre corto («ana») o un email real. Con email, quien olvide la contraseña puede recibir un enlace para cambiarla. Con nombre corto, el administrador le crea un usuario nuevo.
- **Mi cuenta:** cada persona cambia su contraseña en Más → Mi cuenta.
- **Quitar acceso o cambiar el rol:** se aplica al momento en el móvil de esa persona.
- **Cerrar sesión:** borra los datos guardados en ese móvil.
- **Sin sincronización:** la app funciona en un solo móvil sin usuarios, con todos los permisos.

Coste: el plan gratuito de Firebase (Spark) incluye 50.000 lecturas y 20.000 escrituras al día, suficiente para una empresa pequeña. Cada vez que un móvil abre la app vuelve a descargar los movimientos. Si el historial crece mucho y se supera el límite, el plan de pago cuesta céntimos al mes.

## Conexión con tu programa de gestión o TPV
En **Exportar → Programa de gestión** se pone la dirección (URL) de tu sistema y, si hace falta, una clave que viaja en la cabecera `X-Stock-Token`. Desde ahí, **Enviar ahora** manda el cuadre de un control o el stock de hoy en JSON (petición POST), y con la opción de envío automático el cuadre sale solo al terminar cada control.

El cuadre lleva: control, control anterior, periodo, totales (cuántos faltan y sobran y su valor) y una línea por producto con código, referencia, anterior, compras, ventas, mermas, lo que debería haber, lo contado, el descuadre y su valor. El stock lleva código, referencia, nombre, stock, mínimo, coste y unidad.

Tu programa tiene que aceptar peticiones desde el navegador (CORS). Si falla, la app dice por qué y guarda el estado del último envío.

## Límites actuales y siguiente paso
Sin sincronización activada, los datos viven en cada dispositivo y los recuentos se pasan entre móviles con archivos. Las ventas del TPV o del ERP se pueden enviar y recibir con la conexión del apartado anterior. Para guardar en Dropbox o Drive se usa el botón Compartir del móvil al exportar.

## Dispositivos compatibles

Funciona en el navegador de cualquier dispositivo, sin instalar nada desde una tienda de apps:

- **iPhone y iPad**: Safari o Chrome (iOS 15.4 o posterior).
- **Android**: Chrome, Samsung Internet, Edge o Firefox (Android 8 o posterior con el navegador actualizado).
- **Ordenador** (Windows, Mac, Linux): Chrome, Edge, Firefox o Safari. Usa la webcam o un lector de códigos USB.
- **Terminales de almacén Android** (Zebra, Honeywell, Urovo…) y **pistolas USB o Bluetooth**: en la pantalla del recuento basta con disparar; el código se cuenta sin tocar ningún campo.

Para tenerla como una app: Menú ☰ → «Instalar la app en este dispositivo». En Android y en el ordenador sale el aviso de instalar; en iPhone y iPad explica cómo hacerlo con Compartir → «Añadir a pantalla de inicio».

## Servidor para el ordenador

Como el «Import/Export Server» de los lectores de inventario, pero a través de internet (una web no puede abrir un servidor dentro del móvil):

1. En el móvil o la tableta: Menú ☰ → **Importar** o **Exportar** → **Activar servidor**. Aparecen la dirección (`…/stock-bebidas/pc`) y un código de 6 letras y números.
2. La primera vez pulsa **«Enviar enlace al ordenador»** y abre ese enlace en el ordenador. Las siguientes veces basta con abrir la dirección y escribir el código.
3. El móvil pregunta si permites la conexión. Acepta.
4. Desde el ordenador descargas el catálogo, el recuento, las ventas y compras, el cuadre, el stock, las fotos y la copia, y subes archivos para importarlos en el móvil.

Necesita la sincronización activada y la app abierta en el móvil mientras se usa. El servidor se apaga solo a las 3 horas o al desactivarlo, y entonces se borra todo lo que se ha pasado.

**Importante:** si ya tenías Firebase configurado, vuelve a pegar el contenido de `firestore.rules` en la consola de Firebase (Firestore → Reglas → Publicar); sin las reglas nuevas el servidor no se puede activar.
