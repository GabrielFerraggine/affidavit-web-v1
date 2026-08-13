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

//Carrousel para la version movile
class MobileCarousel {
    constructor(container) {
        this.container = container;
        this.cards = Array.from(container.querySelectorAll('.carousel-card'));
        this.currentIndex = 0;
        this.totalCards = this.cards.length;
        this.startX = 0;
        this.currentX = 0;
        this.isDragging = false;
        this.animationId = null;
        this.dragOffset = 0;
        this.isAtStart = true;
        this.isAtEnd = false;
        
        this.init();
    }
    
    init() {
        // Solo activar en móvil
        if (window.innerWidth > 820) {
            this.resetStyles();
            return;
        }
        
        this.setupStyles();
        this.setupEventListeners();
        this.updateCards();
        this.createNavigation();
        
        // Re-inicializar en resize
        window.addEventListener('resize', () => {
            if (window.innerWidth <= 820) {
                this.setupStyles();
                this.updateCards();
            } else {
                this.resetStyles();
            }
        });
    }
    
    setupStyles() {
        this.container.style.position = 'relative';
        this.container.style.overflow = 'hidden';
        this.container.style.display = 'flex';
        this.container.style.justifyContent = 'center';
        this.container.style.alignItems = 'center';
        this.container.style.touchAction = 'pan-y';
        this.container.style.cursor = 'grab';
        this.container.style.padding = '0';
        
        this.cards.forEach(card => {
            card.style.position = 'absolute';
            card.style.transition = 'none';
            card.style.width = '75%'; // Reducido para mostrar bordes
            card.style.maxWidth = '380px';
            card.style.willChange = 'transform, opacity';
            card.style.userSelect = 'none';
            card.style.webkitUserSelect = 'none';
            card.style.webkitTapHighlightColor = 'transparent';
        });
    }
    
    resetStyles() {
        this.container.style = '';
        this.cards.forEach(card => {
            card.style = '';
        });
        
        // Limpiar navegación si existe
        const nav = this.container.parentElement.querySelector('.mobile-carousel-nav');
        if (nav) nav.remove();
        
        const swipeIndicator = this.container.parentElement.querySelector('.swipe-indicator');
        if (swipeIndicator) swipeIndicator.remove();
    }
    
    setupEventListeners() {
        // Eventos táctiles
        this.container.addEventListener('touchstart', (e) => this.handleTouchStart(e), { passive: true });
        this.container.addEventListener('touchmove', (e) => this.handleTouchMove(e), { passive: false });
        this.container.addEventListener('touchend', (e) => this.handleTouchEnd(e), { passive: true });
        
        // Eventos de mouse para testing en desktop
        this.container.addEventListener('mousedown', (e) => this.handleMouseDown(e));
        window.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        window.addEventListener('mouseup', (e) => this.handleMouseUp(e));
        
        // Prevenir comportamiento por defecto en móvil
        this.container.addEventListener('dragstart', (e) => e.preventDefault());
    }
    
    handleTouchStart(e) {
        this.startX = e.touches[0].clientX;
        this.currentX = this.startX;
        this.isDragging = true;
        this.container.style.cursor = 'grabbing';
        this.container.style.transition = 'none';
        
        // Cancelar animación en curso
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
    }
    
    handleTouchMove(e) {
        if (!this.isDragging) return;
        
        this.currentX = e.touches[0].clientX;
        this.dragOffset = this.currentX - this.startX;
        
        // Prevenir scroll vertical cuando hay desplazamiento horizontal
        if (Math.abs(this.dragOffset) > 10) {
            e.preventDefault();
        }
        
        this.updateCardsDuringDrag();
    }
    
    handleTouchEnd(e) {
        if (!this.isDragging) return;
        this.isDragging = false;
        this.container.style.cursor = 'grab';
        
        const threshold = this.container.offsetWidth * 0.2;
        
        if (Math.abs(this.dragOffset) > threshold) {
            if (this.dragOffset > 0 && !this.isAtStart) {
                this.previous();
            } else if (this.dragOffset < 0 && !this.isAtEnd) {
                this.next();
            } else {
                // No hay más cards en esa dirección
                this.snapBack();
            }
        } else {
            // Volver a la posición original
            this.snapBack();
        }
        
        this.dragOffset = 0;
    }
    
    handleMouseDown(e) {
        if (window.innerWidth > 820) return;
        this.startX = e.clientX;
        this.currentX = this.startX;
        this.isDragging = true;
        this.container.style.cursor = 'grabbing';
        this.container.style.transition = 'none';
    }
    
    handleMouseMove(e) {
        if (!this.isDragging) return;
        
        this.currentX = e.clientX;
        this.dragOffset = this.currentX - this.startX;
        this.updateCardsDuringDrag();
    }
    
    handleMouseUp(e) {
        if (!this.isDragging) return;
        this.isDragging = false;
        this.container.style.cursor = 'grab';
        
        const threshold = this.container.offsetWidth * 0.2;
        
        if (Math.abs(this.dragOffset) > threshold) {
            if (this.dragOffset > 0 && !this.isAtStart) {
                this.previous();
            } else if (this.dragOffset < 0 && !this.isAtEnd) {
                this.next();
            } else {
                this.snapBack();
            }
        } else {
            this.snapBack();
        }
        
        this.dragOffset = 0;
    }
    
    updateCardsDuringDrag() {
        const containerWidth = this.container.offsetWidth;
        const dragProgress = this.dragOffset / containerWidth;
        
        // Limitar el arrastre en los extremos
        let limitedDragProgress = dragProgress;
        if (this.isAtStart && dragProgress > 0) {
            limitedDragProgress = dragProgress * 0.3; // Resistencia al inicio
        } else if (this.isAtEnd && dragProgress < 0) {
            limitedDragProgress = dragProgress * 0.3; // Resistencia al final
        }
        
        this.cards.forEach((card, index) => {
            let offset = index - this.currentIndex;
            
            // No circular: limitar offset a -1, 0, 1
            if (offset < -1) offset = -1;
            if (offset > 1) offset = 1;
            
            const basePosition = offset * containerWidth * 0.8; // 80% para mostrar bordes
            const dragPosition = limitedDragProgress * containerWidth;
            
            let finalPosition = basePosition + dragPosition;
            let opacity = 1 - Math.min(Math.abs(offset + limitedDragProgress) * 0.3, 0.7);
            let scale = 1 - Math.min(Math.abs(offset + limitedDragProgress) * 0.05, 0.15);
            
            if (Math.abs(offset + limitedDragProgress) > 1.2) {
                opacity = 0.3;
                scale = 0.85;
            }
            
            card.style.transform = `translateX(${finalPosition}px) scale(${scale})`;
            card.style.opacity = opacity;
            card.style.zIndex = Math.abs(offset) === 0 ? 3 : 2;
        });
    }
    
    updateCards() {
        const containerWidth = this.container.offsetWidth;
        
        this.cards.forEach((card, index) => {
            let offset = index - this.currentIndex;
            
            // No circular: limitar offset a -1, 0, 1
            if (offset < -1) offset = -1;
            if (offset > 1) offset = 1;
            
            const position = offset * containerWidth * 0.8; // 80% para mostrar bordes
            let opacity = 1 - Math.min(Math.abs(offset) * 0.3, 0.7);
            let scale = 1 - Math.min(Math.abs(offset) * 0.05, 0.15);
            
            if (Math.abs(offset) > 1) {
                opacity = 0.3;
                scale = 0.85;
            }
            
            card.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94), opacity 0.4s ease';
            card.style.transform = `translateX(${position}px) scale(${scale})`;
            card.style.opacity = opacity;
            card.style.zIndex = Math.abs(offset) === 0 ? 3 : 2;
            card.style.pointerEvents = offset === 0 ? 'auto' : 'none';
        });
        
        // Actualizar estados
        this.isAtStart = this.currentIndex === 0;
        this.isAtEnd = this.currentIndex === this.totalCards - 1;
        
        this.updateNavigation();
    }
    
    snapBack() {
        this.updateCards();
    }
    
    next() {
        if (this.currentIndex < this.totalCards - 1) {
            this.currentIndex++;
            this.updateCards();
        }
    }
    
    previous() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            this.updateCards();
        }
    }
    
    createNavigation() {
        //Crear dots de navegación
        let nav = this.container.parentElement.querySelector('.mobile-carousel-nav');
        
        if (!nav) {
            nav = document.createElement('div');
            nav.className = 'mobile-carousel-nav';
            nav.style.cssText = `
                display: flex;
                justify-content: center;
                align-items: center;
                gap: 8px;
                margin-top: 20px;
            `;
            
            this.container.parentElement.appendChild(nav);
        }
        
        nav.innerHTML = '';
        
        this.cards.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.className = 'mobile-carousel-dot';
            dot.style.cssText = `
                width: 8px;
                height: 8px;
                border-radius: 50%;
                background-color: #ccc;
                border: none;
                padding: 0;
                cursor: pointer;
                transition: all 0.3s ease;
            `;
            dot.setAttribute('aria-label', `Ir a card ${index + 1}`);
            
            dot.addEventListener('click', () => {
                this.currentIndex = index;
                this.updateCards();
            });
            
            nav.appendChild(dot);
        });
        
        // Agregar indicador de swipe dinámico
        if (!this.container.parentElement.querySelector('.swipe-indicator')) {
            const swipeIndicator = document.createElement('div');
            swipeIndicator.className = 'swipe-indicator';
            swipeIndicator.style.cssText = `
                text-align: center;
                margin-top: 10px;
                font-size: 12px;
                color: #999;
                transition: opacity 0.3s ease;
            `;
            this.container.parentElement.appendChild(swipeIndicator);
        }
    }
    
    updateNavigation() {
        const dots = this.container.parentElement.querySelectorAll('.mobile-carousel-dot');
        const swipeIndicator = this.container.parentElement.querySelector('.swipe-indicator');
        
        dots.forEach((dot, index) => {
            if (index === this.currentIndex) {
                dot.style.backgroundColor = '#333';
                dot.style.transform = 'scale(1.3)';
            } else {
                dot.style.backgroundColor = '#ccc';
                dot.style.transform = 'scale(1)';
            }
        });
    }
}

//Inicializar el carrusel móvil
document.addEventListener('DOMContentLoaded', () => {
    const carouselContainer = document.querySelector('[data-carousel]');
    
    if (carouselContainer) {
        new MobileCarousel(carouselContainer);
    }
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