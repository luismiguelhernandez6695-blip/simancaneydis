document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================
    // 1. ESCRITURA AUTOMÁTICA (MÁGICA)
    // ==========================================
    const titulo = document.getElementById('escritura-automatica');
    const texto = "Sabiduría de la Tierra";
    let i = 0;
    function escribir() {
        if (titulo && i < texto.length) {
            titulo.innerHTML += texto.charAt(i);
            i++;
            setTimeout(escribir, 100);
        }
    }
    escribir();

    // ==========================================
    // 2. CURSOR DUAL (SOLO DESKTOP)
    // ==========================================
    const aura = document.getElementById('cursor-aura');
    const punto = document.getElementById('cursor-punto');
    
    if (window.matchMedia("(pointer: fine)").matches) {
        // Expandir cursor al pasar sobre elementos interactivos
        const links = document.querySelectorAll('a, .carta-planta, .reproductor-bio, .menu-hamburguesa, .btn-cerrar');

        document.addEventListener('mousemove', (e) => {
            punto.style.left = e.clientX + 'px';
            punto.style.top = e.clientY + 'px';
            
            setTimeout(() => {
                aura.style.left = e.clientX + 'px';
                aura.style.top = e.clientY + 'px';
            }, 50);
        });

        links.forEach(link => {
            link.addEventListener('mouseenter', () => aura.classList.add('expandido'));
            link.addEventListener('mouseleave', () => aura.classList.remove('expandido'));
        });
    }

    // ==========================================
    // 3. LLUVIA DE PARTÍCULAS DE ORO (CANVAS)
    // ==========================================
    const canvas = document.getElementById('particulas-oro');
    if (canvas && window.matchMedia("(min-width: 768px)").matches) {
        const ctx = canvas.getContext('2d');
        let particulasArray = [];

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });

        class Particula {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 2 + 0.5; // Tamaños sutiles
                this.speedY = Math.random() * 0.5 + 0.1; // Caída lenta
                this.speedX = (Math.random() - 0.5) * 0.5; // Balanceo horizontal
                this.opacity = Math.random() * 0.5 + 0.1;
            }
            update() {
                this.y += this.speedY;
                this.x += this.speedX;
                // Si la partícula sale por abajo, reaparece arriba
                if (this.y > canvas.height) {
                    this.y = 0;
                    this.x = Math.random() * canvas.width;
                }
            }
            draw() {
                ctx.fillStyle = `rgba(207, 181, 59, ${this.opacity})`; // Color oro
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        function initParticulas() {
            particulasArray = [];
            let numeroParticulas = 80; // Cantidad elegante, sin sobrecargar
            for (let i = 0; i < numeroParticulas; i++) {
                particulasArray.push(new Particula());
            }
        }

        function animarParticulas() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            for (let i = 0; i < particulasArray.length; i++) {
                particulasArray[i].update();
                particulasArray[i].draw();
            }
            requestAnimationFrame(animarParticulas);
        }

        initParticulas();
        animarParticulas();
    }

    // ==========================================
    // 4. SCROLL REVEAL (APARICIÓN AL BAJAR)
    // ==========================================
    const observerOptions = { threshold: 0.15 };
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                obs.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.seccion-revelar').forEach(seccion => observer.observe(seccion));

    // ==========================================
    // 5. MENÚ HAMBURGUESA Y AUDIO
    // ==========================================
    const trigger = document.getElementById('menu-trigger');
    const lista = document.getElementById('menu-lista');
    const linksMenu = document.querySelectorAll('.link-magico');

    trigger.addEventListener('click', () => lista.classList.toggle('abierto'));
    linksMenu.forEach(link => link.addEventListener('click', () => lista.classList.remove('abierto')));

    const btnSonido = document.getElementById('btn-sonido');
    const audio = document.getElementById('audio-ambiente');
    let on = false;
    
    btnSonido.addEventListener('click', () => {
        if(!on) { 
            audio.play(); 
            document.getElementById('icono-sonido').innerText = "🔊"; 
        } else { 
            audio.pause(); 
            document.getElementById('icono-sonido').innerText = "🔇"; 
        }
        on = !on;
    });

    // ==========================================
    // 6. LÓGICA DEL MODAL (RECETARIO ALQUÍMICO)
    // ==========================================
    const modal = document.getElementById('modal-receta');
    const btnCerrar = document.getElementById('cerrar-modal');
    const tituloModal = document.getElementById('modal-titulo');
    const textoModal = document.getElementById('modal-texto');
    const cartasPlanta = document.querySelectorAll('.carta-planta');

    // Abrir modal al hacer clic en una carta
    cartasPlanta.forEach(carta => {
        carta.addEventListener('click', () => {
            const titulo = carta.getAttribute('data-titulo');
            const receta = carta.getAttribute('data-receta');
            
            tituloModal.innerText = titulo;
            textoModal.innerText = receta;
            
            modal.classList.add('activo');
        });
    });

    // Cerrar modal
    btnCerrar.addEventListener('click', () => modal.classList.remove('activo'));
    
    // Cerrar modal si hacen clic fuera del recuadro
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('activo');
        }
    });
    // ==========================================
    // 7. LÓGICA DE LA BÓVEDA (TIENDA PRIVADA)
    // ==========================================
    const inputLlave = document.getElementById('llave-secreta');
    const btnDesbloquear = document.getElementById('btn-desbloquear');
    const portalAcceso = document.getElementById('portal-acceso');
    const tiendaExclusiva = document.getElementById('tienda-exclusiva');
    const mensajeBoveda = document.getElementById('mensaje-boveda');

    // La contraseña maestra (puedes cambiarla por la que desees)
    const PALABRA_SECRETA = "ALQUIMIA"; 

    function intentarDesbloqueo() {
        const intento = inputLlave.value.trim().toUpperCase();
        
        if (intento === PALABRA_SECRETA) {
            // Éxito: Ocultar portal y revelar tienda
            portalAcceso.style.display = 'none';
            tiendaExclusiva.classList.add('desbloqueada');
            
            // Opcional: Hacer scroll suave hacia la tienda recién abierta
            setTimeout(() => {
                tiendaExclusiva.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 300);
        } else {
            // Fallo: Mostrar mensaje de error
            mensajeBoveda.classList.add('visible');
            inputLlave.style.borderColor = '#a33b3b';
            
            setTimeout(() => {
                mensajeBoveda.classList.remove('visible');
                inputLlave.style.borderColor = 'var(--glass-borde)';
            }, 3000);
        }
    }

    btnDesbloquear.addEventListener('click', intentarDesbloqueo);
    
    // Permitir desbloquear presionando "Enter"
    inputLlave.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') intentarDesbloqueo();
    });
});
// ==========================================
    // 8. FILTROS DE LA TIENDA
    // ==========================================
    const filtroBtns = document.querySelectorAll('.filtro-btn');
    const itemsTienda = document.querySelectorAll('.item-tienda');

    if (filtroBtns.length > 0) {
        filtroBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Quitar clase activo a todos y dársela al presionado
                filtroBtns.forEach(b => b.classList.remove('activo'));
                btn.classList.add('activo');

                const filtro = btn.getAttribute('data-filtro');

                // Mostrar/Ocultar elementos
                itemsTienda.forEach(item => {
                    if (filtro === 'todos' || item.classList.contains(filtro)) {
                        item.classList.remove('oculto');
                    } else {
                        item.classList.add('oculto');
                    }
                });
            });
        });
    }