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

// Navigation dropdown behavior and brand navigation
const navDropbtn = document.querySelector('.nav-dropbtn');
const navDropmenu = document.querySelector('.nav-dropmenu');

if (navDropbtn && navDropmenu) {
    navDropbtn.addEventListener('click', () => {
        const expanded = navDropbtn.getAttribute('aria-expanded') === 'true';
        navDropbtn.setAttribute('aria-expanded', String(!expanded));
        navDropmenu.setAttribute('aria-hidden', String(expanded));
        navDropmenu.classList.toggle('open', !expanded);
    });

    navDropmenu.querySelectorAll('a[data-target]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const id = link.dataset.target;
            const el = document.getElementById(id);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                const det = el.querySelector('details');
                if (det) det.open = true;
            }
            // close menu
            navDropbtn.setAttribute('aria-expanded', 'false');
            navDropmenu.setAttribute('aria-hidden', 'true');
            navDropmenu.classList.remove('open');
        });
    });

    document.addEventListener('click', (e) => {
        if (!navDropmenu.contains(e.target) && !navDropbtn.contains(e.target)) {
            navDropbtn.setAttribute('aria-expanded', 'false');
            navDropmenu.setAttribute('aria-hidden', 'true');
            navDropmenu.classList.remove('open');
        }
    });
}
