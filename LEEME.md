# Stock de bebidas: app de inventario con escáner

Es una web instalable (PWA): funciona en iPhone, Android, tablet y ordenador con el mismo código, sin pasar por App Store ni Google Play, y sigue funcionando sin cobertura dentro del almacén.

## Qué hace
- **Escanear**: abre un inventario (nombre, zona, quién cuenta), lee códigos EAN-13, EAN-8, UPC, Code128, Code39, ITF y QR con la cámara trasera, pita y vibra en cada lectura y suma unidades (+1, +6, +12, una caja o un total exacto). Si el código no existe, pide dar de alta el producto en ese momento. También acepta una foto del código o un lector de códigos USB o Bluetooth, que escribe en el campo de texto.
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

## Límites actuales y siguiente paso
Los datos viven en cada dispositivo (localStorage). Los recuentos se pasan entre móviles con archivos. Para una sincronización en tiempo real, con usuarios y roles, y para conectar automáticamente las ventas del TPV o del ERP, el siguiente paso es añadir un backend como Supabase o Firebase.
