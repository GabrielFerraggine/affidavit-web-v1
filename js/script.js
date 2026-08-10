//Animacion de revelacion
function iniciarScrollReveal() {
    const elementos = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    if (!elementos.length) return;

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('reveal-visible');
                obs.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    elementos.forEach(el => observer.observe(el));
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciarScrollReveal);
} else {
    iniciarScrollReveal();
}


//Carrusel
function iniciarCarrusel() {
    const carrusel = document.getElementById('miCarrusel');
    if (!carrusel) return;

    const riel = carrusel.querySelector('.carrusel_slides');
    const totalOriginal = riel.children.length;

    const clon = riel.children[0].cloneNode(true);
    riel.appendChild(clon);

    let actual = 0;

    function moverA(indice, conTransicion = true) {
        riel.style.transition = conTransicion ? 'transform 0.5s ease-in-out' : 'none';
        riel.style.transform = `translateX(-${indice * 100}%)`;
    }

    function siguiente() {
        actual++;
        moverA(actual);
        if (actual === totalOriginal) {
        riel.addEventListener('transitionend', function reset() {
            riel.removeEventListener('transitionend', reset);
            actual = 0;
            moverA(actual, false);
        });
        }
    }

    setInterval(siguiente, 5000);
    }

    if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciarCarrusel);
    } else {
    iniciarCarrusel();
}

//Timeline
const sections = document.querySelectorAll(".nosotros_section");

function updateTimeline(){

    const vh = window.innerHeight;

    sections.forEach(section=>{

        const timeline = section.querySelector(".timeline");
        if(!timeline) return;

        const svg = timeline.querySelector("svg");
        const line = timeline.querySelector(".timeline-line");
        const indicator = timeline.querySelector(".timeline-indicator");

        const h = section.offsetHeight;

        svg.setAttribute("viewBox", `0 0 4 ${h}`);

        line.setAttribute("x1",2);
        line.setAttribute("x2",2);
        line.setAttribute("y1",0);
        line.setAttribute("y2",h);

        const rect = section.getBoundingClientRect();

        let progress = (vh - rect.top) / (vh + rect.height);

        progress = Math.max(0, Math.min(progress,1));

        const recorrido = h - 36;

        indicator.setAttribute(
            "transform",
            `translate(0 ${progress * recorrido})`
        );

    });

}

window.addEventListener("scroll",updateTimeline);
window.addEventListener("resize",updateTimeline);

updateTimeline();

//drop-down menu
document.querySelectorAll('.toggle-btn').forEach((btn) => {
  const panel = document.getElementById(btn.dataset.target);
  if (!panel) return;

  btn.addEventListener('click', () => {
    const isOpen = panel.classList.contains('open');

    if (isOpen) {
      panel.style.maxHeight = panel.scrollHeight + 'px';
      requestAnimationFrame(() => {
        panel.style.maxHeight = '0px';
      });
      panel.classList.remove('open');
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    } else {
      panel.classList.add('open');
      btn.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
      panel.style.maxHeight = panel.scrollHeight + 'px';

      panel.addEventListener('transitionend', function handler(e) {
        if (e.propertyName === 'max-height' && panel.classList.contains('open')) {
          panel.style.maxHeight = 'none';
          panel.removeEventListener('transitionend', handler);
        }
      });
    }
  });
  window.addEventListener('resize', () => {
    if (panel.classList.contains('open')) {
      panel.style.maxHeight = 'none';
      panel.style.maxHeight = panel.scrollHeight + 'px';
    }
  });
});

//Funciones del  form
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('form');
 
  const campos = {
    nombre: form.querySelector('[name="nombre"]'),
    email: form.querySelector('[name="email"]'),
    telefono: form.querySelector('[name="telefono"]'),
    mensaje: form.querySelector('[name="mensaje"]'),
  };
 
  // Crea (si no existe) un <span> para el mensaje de error/éxito debajo de cada campo
  function obtenerContenedorMensaje(input) {
    let contenedor = input.nextElementSibling;
    if (!contenedor || !contenedor.classList.contains('mensaje-validacion')) {
      contenedor = document.createElement('span');
      contenedor.classList.add('mensaje-validacion');
      input.insertAdjacentElement('afterend', contenedor);
    }
    return contenedor;
  }
 
  function marcarError(input, texto) {
    input.classList.remove('campo-valido');
    input.classList.add('campo-invalido');
    const mensaje = obtenerContenedorMensaje(input);
    mensaje.textContent = texto;
    mensaje.classList.remove('mensaje-exito');
    mensaje.classList.add('mensaje-error');
  }
 
  function marcarValido(input) {
    input.classList.remove('campo-invalido');
    input.classList.add('campo-valido');
    const mensaje = obtenerContenedorMensaje(input);
    mensaje.textContent = '';
    mensaje.classList.remove('mensaje-error');
  }
 
  function limpiarEstado(input) {
    input.classList.remove('campo-invalido', 'campo-valido');
    const mensaje = obtenerContenedorMensaje(input);
    mensaje.textContent = '';
    mensaje.classList.remove('mensaje-error', 'mensaje-exito');
  }
 
  // ---------- Validadores individuales ----------
 
  function validarNombre() {
    const valor = campos.nombre.value.trim();
    const regexNombre = /^[A-Za-zÀ-ÿ\u00f1\u00d1\s]+$/;
 
    if (valor === '') {
      marcarError(campos.nombre, 'El nombre es obligatorio.');
      return false;
    }
    if (valor.length < 3) {
      marcarError(campos.nombre, 'El nombre debe tener al menos 3 caracteres.');
      return false;
    }
    if (!regexNombre.test(valor)) {
      marcarError(campos.nombre, 'El nombre solo puede contener letras y espacios.');
      return false;
    }
    marcarValido(campos.nombre);
    return true;
  }
 
  function validarEmail() {
    const valor = campos.email.value.trim();
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 
    if (valor === '') {
      marcarError(campos.email, 'El correo electrónico es obligatorio.');
      return false;
    }
    if (!regexEmail.test(valor)) {
      marcarError(campos.email, 'Ingresa un correo electrónico válido (ej: nombre@dominio.com).');
      return false;
    }
    marcarValido(campos.email);
    return true;
  }
 
  function validarTelefono() {
    const valor = campos.telefono.value.trim();
    const regexTelefono = /^[0-9+\s()-]{7,15}$/;
 
    if (valor === '') {
      marcarError(campos.telefono, 'El número telefónico es obligatorio.');
      return false;
    }
    if (!regexTelefono.test(valor)) {
      marcarError(campos.telefono, 'Ingresa un número telefónico válido (7 a 15 dígitos).');
      return false;
    }
    marcarValido(campos.telefono);
    return true;
  }
 
  function validarMensaje() {
    const valor = campos.mensaje.value.trim();
 
    //El textarea no tiene "required" en el HTML, así que solo validamos si el usuario escribió algo
    if (valor === '') {
      limpiarEstado(campos.mensaje);
      return true;
    }
    if (valor.length < 10) {
      marcarError(campos.mensaje, 'El mensaje debe tener al menos 10 caracteres.');
      return false;
    }
    marcarValido(campos.mensaje);
    return true;
  }
 
  // ---------- Validación en tiempo real ----------
 
  campos.nombre.addEventListener('blur', validarNombre);
  campos.email.addEventListener('blur', validarEmail);
  campos.telefono.addEventListener('blur', validarTelefono);
  campos.mensaje.addEventListener('blur', validarMensaje);
 
  // ---------- Validación al enviar ----------
 
  form.addEventListener('submit', (evento) => {
    evento.preventDefault();
 
    const nombreValido = validarNombre();
    const emailValido = validarEmail();
    const telefonoValido = validarTelefono();
    const mensajeValido = validarMensaje();
 
    const formularioValido = nombreValido && emailValido && telefonoValido && mensajeValido;
 
    if (formularioValido) {
      mostrarMensajeExito();
      //Aquí podrías descomentar la siguiente línea para enviar realmente el formulario:
      //form.submit();
    }
  });
 
  function mostrarMensajeExito() {
    let mensajeExito = document.getElementById('mensaje-envio-exitoso');
 
    if (!mensajeExito) {
      mensajeExito = document.createElement('div');
      mensajeExito.id = 'mensaje-envio-exitoso';
      mensajeExito.classList.add('mensaje-exito-final');
      //Se inserta como elemento independiente, justo antes del form, para quedar por encima
      form.insertAdjacentElement('beforebegin', mensajeExito);
    }
 
    mensajeExito.textContent = '¡Formulario enviado con éxito! Nos pondremos en contacto a la brevedad.';
    mensajeExito.style.display = 'block';
 
    //Ocultar el mensaje después de 10 segundos
    setTimeout(() => {
      mensajeExito.style.display = 'none';
    }, 10000);
  }
});

/*Año actual para el copyright*/
window.addEventListener("DOMContentLoaded", () => {
    document.getElementById("year").textContent = new Date().getFullYear();
});

//Carrusel de cards
class CarouselManager {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) {
            console.error(`No se encontró el contenedor con ID: ${containerId}`);
            return;
        }
        
        this.cards = this.container.querySelectorAll('.carousel-card');
        this.currentIndex = 0;
        this.isScrolling = false;
        this.scrollTimeout = null;
        
        this.init();
    }
    
    init() {
        // Agregar clase al contenedor si no la tiene
        this.container.classList.add('cards-container');
        
        // Crear indicadores de navegación específicos para este carrusel
        this.createDots();
        
        // Configurar eventos
        this.setupEventListeners();
        
        // Inicializar estado
        this.updateActiveCard();
    }
    
    createDots() {
        // Crear contenedor de dots único para este carrusel
        const dotsContainer = document.createElement('div');
        dotsContainer.className = 'carousel-dots';
        dotsContainer.setAttribute('data-carousel', this.container.id);
        
        this.cards.forEach((card, index) => {
            const dot = document.createElement('button');
            dot.className = 'carousel-dot';
            dot.setAttribute('aria-label', `Ir a slide ${index + 1}`);
            dot.setAttribute('data-index', index);
            
            dot.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.scrollToCard(index);
            });
            
            dotsContainer.appendChild(dot);
        });
        
        // Insertar después del contenedor
        this.container.parentNode.insertBefore(dotsContainer, this.container.nextSibling);
        
        // Guardar referencia
        this.dotsContainer = dotsContainer;
        this.dots = dotsContainer.querySelectorAll('.carousel-dot');
    }
    
    updateActiveCard() {
        this.cards.forEach((card, index) => {
            if (index === this.currentIndex) {
                card.classList.add('active');
            } else {
                card.classList.remove('active');
            }
        });
        
        if (this.dots) {
            this.dots.forEach((dot, index) => {
                if (index === this.currentIndex) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }
    }
    
    scrollToCard(index) {
        if (index >= 0 && index < this.cards.length && !this.isScrolling) {
            this.isScrolling = true;
            this.currentIndex = index;
            const card = this.cards[index];
            
            card.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest',
                inline: 'center'
            });
            
            this.updateActiveCard();
            
            setTimeout(() => {
                this.isScrolling = false;
            }, 500);
        }
    }
    
    setupEventListeners() {
        // Detectar el índice actual basado en el scroll
        this.container.addEventListener('scroll', () => {
            if (this.isScrolling) return;
            
            const containerWidth = this.container.offsetWidth;
            const scrollPosition = this.container.scrollLeft;
            
            let closestIndex = 0;
            let minDistance = Infinity;
            
            this.cards.forEach((card, index) => {
                const cardLeft = card.offsetLeft;
                const cardCenter = cardLeft + (card.offsetWidth / 2);
                const containerCenter = scrollPosition + (containerWidth / 2);
                const distance = Math.abs(cardCenter - containerCenter);
                
                if (distance < minDistance) {
                    minDistance = distance;
                    closestIndex = index;
                }
            });
            
            if (closestIndex !== this.currentIndex) {
                this.currentIndex = closestIndex;
                this.updateActiveCard();
            }
        });
        
        // Detectar fin del scroll para ajustar la posición
        this.container.addEventListener('scroll', () => {
            clearTimeout(this.scrollTimeout);
            
            this.scrollTimeout = setTimeout(() => {
                if (!this.isScrolling) {
                    this.scrollToCard(this.currentIndex);
                }
            }, 150);
        });
        
        // Soporte para gestos táctiles
        this.setupTouchEvents();
    }
    
    setupTouchEvents() {
        let touchStartX = 0;
        let touchStartY = 0;
        let touchEndX = 0;
        let touchEndY = 0;
        let isSwiping = false;
        
        this.container.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
            touchStartY = e.changedTouches[0].screenY;
            isSwiping = true;
        }, { passive: true });
        
        this.container.addEventListener('touchmove', (e) => {
            if (!isSwiping) return;
            
            touchEndX = e.changedTouches[0].screenX;
            touchEndY = e.changedTouches[0].screenY;
            
            const deltaX = Math.abs(touchEndX - touchStartX);
            const deltaY = Math.abs(touchEndY - touchStartY);
            
            if (deltaY > deltaX) {
                isSwiping = false;
            }
        }, { passive: true });
        
        this.container.addEventListener('touchend', (e) => {
            if (!isSwiping) return;
            
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe(touchStartX, touchEndX);
            isSwiping = false;
        });
    }
    
    handleSwipe(startX, endX) {
        const swipeThreshold = 50;
        const deltaX = endX - startX;
        
        if (Math.abs(deltaX) > swipeThreshold) {
            if (deltaX < 0 && this.currentIndex < this.cards.length - 1) {
                this.scrollToCard(this.currentIndex + 1);
            } else if (deltaX > 0 && this.currentIndex > 0) {
                this.scrollToCard(this.currentIndex - 1);
            }
        }
    }
}

// Inicializar todos los carruseles de la página
document.addEventListener('DOMContentLoaded', function() {
    // Buscar todos los contenedores de cards y crear un carrusel para cada uno
    const carouselContainers = document.querySelectorAll('[data-carousel]');
    
    carouselContainers.forEach(container => {
        new CarouselManager(container.id);
    });
});

//Menu hamburguesa
const hamburger = document.querySelector('.hamburger');
const navContainer = document.querySelector('.nav_container');

hamburger.addEventListener('click', () => {
    const isOpening = !navContainer.classList.contains('active');

    if (isOpening) {
        navContainer.style.display = 'flex';
        // forzamos reflow para que el navegador registre el estado inicial
        // antes de aplicar la clase que anima
        navContainer.offsetHeight;
        navContainer.classList.add('active');
    } else {
        navContainer.classList.remove('active');
        navContainer.addEventListener('transitionend', function handler() {
            navContainer.style.display = 'none';
            navContainer.removeEventListener('transitionend', handler);
        }, { once: true });
    }

    hamburger.classList.toggle('active', isOpening);
    hamburger.setAttribute('aria-expanded', isOpening);
});

// cerrar el menú al hacer click en un link
document.querySelectorAll('.nav_items').forEach(link => {
    link.addEventListener('click', () => {
        if (navContainer.classList.contains('active')) {
            navContainer.classList.remove('active');
            navContainer.addEventListener('transitionend', function handler() {
                navContainer.style.display = 'none';
                navContainer.removeEventListener('transitionend', handler);
            }, { once: true });
        }
        hamburger.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
    });
});