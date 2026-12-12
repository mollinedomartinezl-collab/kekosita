/* =====================================================================
   KEKOSITA · CONFIGURACIÓN
   Cambia aquí el WhatsApp, las redes, el sonido y la sección navideña.
   Los productos, precios y fotos están en productos.js
   ===================================================================== */
window.KEKOSITA_CONFIG = {
  // Número de WhatsApp: solo números, con 591 y SIN "+", espacios ni guiones.
  whatsapp: "59167321548",
  // Cómo se muestra el número en la página.
  whatsappVisible: "+591 67321548",

  // Correo y horario. Si dejas el correo vacío (""), no se muestra.
  email: "",
  horario: "Lunes a sábado",

  // Redes sociales: pega el enlace completo. Si queda vacío (""), no se muestra.
  instagram: "",   // ej: "https://instagram.com/kekosita"
  tiktok: "",      // ej: "https://www.tiktok.com/@kekosita"
  facebook: "",    // ej: "https://facebook.com/kekosita"

  // Sección navideña: true = se muestra, false = se oculta (fuera de temporada).
  mostrarNavidad: true,

  // Al tocar un producto se abre en grande con sus fotos y detalles.
  // false = se abre en la misma pestaña (recomendado en celular)
  // true  = se abre en una pestaña nueva
  abrirProductoEnNuevaPestana: false,

  // Sonido de caja registradora al añadir al carrito: true = sí, false = no.
  sonidoCarrito: true,
  // Volumen del sonido, de 0 (silencio) a 1 (máximo).
  volumenSonido: 0.6,
};
