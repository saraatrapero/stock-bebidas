Crea una aplicación web móvil (PWA, React + TypeScript, interfaz en español) para controlar el stock de una distribuidora de bebidas. Debe funcionar en iPhone y Android desde el navegador e instalarse en la pantalla de inicio.

## 1. Escanear e inventariar
- Botón "Nuevo inventario" con nombre, zona y persona que cuenta. Al abrirlo, guardar una foto del stock teórico de ese momento.
- Lector de códigos de barras con la cámara trasera usando la librería html5-qrcode (EAN-13, EAN-8, UPC-A, UPC-E, Code128, Code39, ITF y QR). Usar BarcodeDetector nativo si existe.
- En cada lectura: pitido, vibración, mostrar el producto (nombre, formato, categoría, stock teórico) y sumar 1 unidad. Ignorar la misma lectura repetida durante 1,8 s.
- Botones grandes −1, +1, +6, +12, "+caja" (unidades por caja del producto) y un campo "total exacto".
- Alternativas: "Foto del código" (input file con capture="environment") y un campo de texto para escribir el código o usar una pistola lectora USB o Bluetooth (Enter = leer).
- Si el código no existe, abrir el formulario de alta de producto con el código ya rellenado.
- Usar Gemini: si no se lee el código, el usuario hace una foto de la etiqueta y Gemini sugiere qué producto del catálogo es.
- Lista de lo contado con columnas teórico, contado y diferencia, y progreso "X de N productos".
- "Cerrar inventario": opción de ajustar el stock teórico a lo contado y opción de poner a 0 lo no contado.

## 2. Varios dispositivos
- Guardar los datos en Firebase Firestore para que todos los móviles vean el mismo inventario en tiempo real, con inicio de sesión de Google.
- Cada lectura registra usuario, dispositivo y hora.

## 3. Stock teórico
- Stock = entradas − ventas − mermas ± ajustes.
- Tabla con stock, mínimo y valor a coste, y etiqueta "bajo mínimo".
- KPIs: referencias, unidades, valor total y productos bajo mínimo.
- "Pedido sugerido al proveedor", redondeado a cajas completas.

## 4. Comparativa
- Por cada inventario: teórico, contado, diferencia en unidades y en € a coste, y ventas desde el inventario anterior.
- Titular con el faltante total en € y gráfico de barras de los productos donde más falta.
- Filtro "solo con diferencia".

## 5. Ventas y entradas
- Registro manual de venta, entrada, merma o ajuste.
- Importar desde Excel o CSV (también CSV con ";" y fechas dd/mm/aaaa) con las columnas codigo/EAN, cantidad, fecha y tipo. Avisar de los códigos desconocidos.
- Plantillas descargables.

## 6. Exportar y comunicar
- Exportar a Excel (.xlsx con la librería SheetJS) la comparativa (con una hoja de todas las lecturas), el stock, los movimientos y un informe completo.
- Enviar resúmenes y pedidos por WhatsApp (enlace wa.me), por email (mailto) o con navigator.share, adjuntando el Excel cuando el móvil lo permita.
- Guardar los contactos del responsable y del proveedor.

## 7. Catálogo
- Campos: código, nombre, formato, categoría, unidades por caja, stock mínimo, coste y PVP.
- Alta, edición e importación desde Excel.
- Botón "Cargar datos de ejemplo" con 15 bebidas: agua, refrescos, cerveza, vino, zumos y destilados.

## Diseño
- Navegación inferior con 5 pestañas: Escanear, Stock, Comparar, Ventas y Más.
- Botones de al menos 44 px, pensados para usar con una mano en el almacén.
- Colores: verde azulado #0d7680, granate #990f3d para las faltas y fondo rosa claro #ffe3dc. Modo oscuro.
