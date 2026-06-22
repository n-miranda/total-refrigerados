// Archivo JavaScript base para Total Refrigerados
// Lógica simple para navegación suave y envío de formulario de contacto.

const form = document.querySelector('.contact-card');

if (form) {
    form.addEventListener('submit', (event) => {
        event.preventDefault();
        alert('Gracias por tu mensaje. Pronto nos pondremos en contacto.');
        form.reset();
    });
}
