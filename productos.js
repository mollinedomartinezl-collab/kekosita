/* =====================================================================
   KEKOSITA · PRODUCTOS, PRECIOS Y FOTOS
   ---------------------------------------------------------------------
   Aquí cambias nombres, precios y qué foto usa cada producto.

   FOTOS
   Cada producto tiene un número de foto, por ejemplo  foto: 12
   La página busca el archivo  fotos/foto12.jpg  (también acepta .jpeg,
   .png o .webp). Mientras no subas la foto, se ve un recuadro que dice
   "FOTO 12" para que sepas cuál falta.

   Para subirlas: en GitHub entra a la carpeta "fotos" → Add file →
   Upload files → arrastra tus fotos ya renombradas (foto1.jpg,
   foto2.jpg, ...) → Commit changes.
   Consejo: fotos cuadradas, de menos de 500 KB.

   REGLAS PARA EDITAR
   - Los textos van entre comillas simples: 'Jarrón Capas'
   - Los precios son solo números, sin "Bs": 120
   - Cada línea termina en coma.
   - Para agregar un producto, copia una línea completa y cambia el
     id (debe ser único), el nombre, el precio y el número de foto.
   ===================================================================== */

/* ---------- BAJO EN CALORÍAS (descuentos de la semana) ----------
   precioAntes = precio normal · descuento = porcentaje (30 = 30 %)
   El precio final se calcula solo. Las 6 primeras se ven al inicio;
   el resto aparece con el botón "Ver todas las ofertas". */
window.KK_OFERTAS = [
  { id: 'd1', nombre: 'Jarrón Capas',        foto: 1, precioAntes: 120, descuento: 30 },
  { id: 'd2', nombre: 'Gatito Zen',          foto: 2, precioAntes: 95,  descuento: 25 },
  { id: 'd3', nombre: 'Organizador Trío',    foto: 3, precioAntes: 78,  descuento: 35 },
  { id: 'd4', nombre: 'Maceta Suculenta',    foto: 4, precioAntes: 64,  descuento: 20 },
  { id: 'd5', nombre: 'Portavela Arco',      foto: 5, precioAntes: 58,  descuento: 40 },
  { id: 'd6', nombre: 'Llavero Corazón',     foto: 6, precioAntes: 25,  descuento: 30 },
  { id: 'd7', nombre: 'Lámpara Domo',        foto: 7, precioAntes: 150, descuento: 15 },
  { id: 'd8', nombre: 'Soporte Celular Ola', foto: 8, precioAntes: 45,  descuento: 25 },
  { id: 'd9', nombre: 'Bandeja Trinket',     foto: 9, precioAntes: 52,  descuento: 30 },
];

/* ---------- SECCIÓN NAVIDEÑA (temporada) ----------
   Al terminar la temporada puedes ocultar la sección entera
   cambiando  mostrarNavidad: true  por  false  en config.js */
window.KK_NAVIDAD = [
  { id: 'n1', nombre: 'Esferas con nombre',         descripcion: 'Personalizadas con el nombre de cada miembro de la familia.', foto: 18, precio: 25 },
  { id: 'n2', nombre: 'Estrella para el árbol',     descripcion: 'La punta perfecta para tu árbol de Navidad.',               foto: 19, precio: 45 },
  { id: 'n3', nombre: 'Mini árbol de escritorio',   descripcion: 'Un arbolito para la mesa, el escritorio o la oficina.',      foto: 20, precio: 60 },
  { id: 'n4', nombre: 'Nacimiento (pesebre)',       descripcion: 'Set de figuras del pesebre impresas capa por capa.',        foto: 21, precio: 120 },
  { id: 'n5', nombre: 'Copos de nieve colgantes',   descripcion: 'Set para colgar en el árbol, la ventana o la puerta.',      foto: 22, precio: 35 },
  { id: 'n6', nombre: 'Portavelas navideño',        descripcion: 'Para la cena de Nochebuena. La vela no está incluida.',     foto: 23, precio: 50 },
];

/* ---------- TIENDA (destacados) ----------
   categoria debe ser una de las colecciones de más abajo.
   etiqueta: 'Novedad', 'Favorito' o '' para ninguna. */
window.KK_PRODUCTOS = [
  { id: 'p1', nombre: 'Jarrón Nube',               categoria: 'Decoración',      foto: 10, precio: 140, etiqueta: 'Novedad' },
  { id: 'p2', nombre: 'Figura Gatito Luna',        categoria: 'Figuras',         foto: 11, precio: 110, etiqueta: 'Favorito' },
  { id: 'p3', nombre: 'Organizador de Escritorio', categoria: 'Organizadores',   foto: 12, precio: 98,  etiqueta: '' },
  { id: 'p4', nombre: 'Maceta Ondas',              categoria: 'Hogar',           foto: 13, precio: 72,  etiqueta: 'Novedad' },
  { id: 'p5', nombre: 'Lámpara Capas',             categoria: 'Hogar',           foto: 14, precio: 165, etiqueta: 'Favorito' },
  { id: 'p6', nombre: 'Portavela Dúo',             categoria: 'Decoración',      foto: 15, precio: 68,  etiqueta: '' },
  { id: 'p7', nombre: 'Llavero de Evento',         categoria: 'Recuerdos',       foto: 16, precio: 30,  etiqueta: 'Novedad' },
  { id: 'p8', nombre: 'Placa con tu Nombre',       categoria: 'Personalizables', foto: 17, precio: 85,  etiqueta: 'Favorito' },
];

/* ---------- COLECCIONES ---------- */
window.KK_COLECCIONES = [
  { nombre: 'Decoración',      descripcion: 'Piezas para darle carácter a cualquier rincón.', foto: 24, fondo: '#f8c7cd', texto: '#1e2b2a' },
  { nombre: 'Figuras',         descripcion: 'Pequeños personajes con mucha personalidad.',    foto: 25, fondo: '#c9bcf7', texto: '#1e2b2a' },
  { nombre: 'Organizadores',   descripcion: 'Orden con estilo para tu escritorio y tu hogar.', foto: 26, fondo: '#e3f56b', texto: '#1e2b2a' },
  { nombre: 'Hogar',           descripcion: 'Lámparas, macetas y detalles que se quedan.',    foto: 27, fondo: '#fbe0e6', texto: '#1e2b2a' },
  { nombre: 'Recuerdos',       descripcion: 'Llaveros y regalos para guardar un momento.',    foto: 28, fondo: '#5050e6', texto: '#ffffff' },
  { nombre: 'Personalizables', descripcion: 'Tu nombre, tu fecha, tus colores.',              foto: 29, fondo: '#ff8a4c', texto: '#1e2b2a' },
];

/* ---------- RECUERDOS PERSONALIZADOS ---------- */
window.KK_RECUERDOS = [
  { nombre: 'Bodas',              descripcion: 'Detalles para decir gracias', foto: 30, ocasion: 'Boda' },
  { nombre: 'Cumpleaños',         descripcion: 'Toppers, llaveros y más',     foto: 31, ocasion: 'Cumpleaños' },
  { nombre: 'Bautizos',           descripcion: 'Recuerdos delicados',         foto: 32, ocasion: 'Bautizo' },
  { nombre: 'Baby showers',       descripcion: 'Figuras para celebrar',       foto: 33, ocasion: 'Baby shower' },
  { nombre: 'Eventos especiales', descripcion: 'Piezas a tu medida',          foto: 34, ocasion: 'Evento especial' },
];
