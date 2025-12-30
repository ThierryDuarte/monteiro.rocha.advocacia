// ================================
// MENU MOBILE RESPONSIVO
// ================================

const menuToggle = document.getElementById('menuToggle');
const navMobile = document.getElementById('navMobile');
const navLinksMobile = document.querySelectorAll('.nav-link-mobile');

// Toggle menu
menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navMobile.classList.toggle('active');
});

// Fechar menu ao clicar em um link
navLinksMobile.forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navMobile.classList.remove('active');
    });
});

// ================================
// BOTÃO FLUTUANTE WHATSAPP
// ================================

const whatsappBtn = document.getElementById('whatsappBtn');

// Ocultar botão ao chegar no footer
window.addEventListener('scroll', () => {
    const footer = document.querySelector('.footer');
    const footerRect = footer.getBoundingClientRect();
    
    if (footerRect.top < window.innerHeight) {
        whatsappBtn.style.opacity = '0.7';
        whatsappBtn.style.transform = 'translateY(100px)';
    } else {
        whatsappBtn.style.opacity = '1';
        whatsappBtn.style.transform = 'translateY(0)';
    }
});



// ================================
// EFEITOS DE SCROLL
// ================================

// Observar elementos para animação (otimizado)
if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideInUp 0.6s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    document.querySelectorAll('.benefit-card, .situacao-card, .timeline-item').forEach(el => observer.observe(el));
}

// ================================
// SCROLL OTIMIZADO
// ================================

let ticking = false;

window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            const scrolled = window.pageYOffset;
            const header = document.querySelector('.header');
            if (header) {
                header.style.boxShadow = scrolled > 50 ? '0 5px 20px rgba(0, 0, 0, 0.1)' : '0 2px 10px rgba(0, 0, 0, 0.05)';
            }
            ticking = false;
        });
        ticking = true;
    }
}, { passive: true });



// ================================
// HOVER SUAVE NOS BOTÕES
// ================================

// Mantém apenas um leve destaque via CSS, sem ondas grandes

// ================================
// SMOOTH SCROLL PARA LINKS INTERNOS
// ================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ================================
// VALIDAÇÃO DE FORMULÁRIO
// ================================

const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]');
        
        if (email.value) {
            showNotification('Email inscrito com sucesso! 🎉', 'success');
            email.value = '';
        } else {
            showNotification('Por favor, insira um email válido', 'error');
        }
    });
}

// ================================
// NOTIFICAÇÕES
// ================================

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        padding: 15px 25px;
        border-radius: 50px;
        box-shadow: 0 5px 20px rgba(0, 0, 0, 0.2);
        z-index: 2000;
        animation: slideInRight 0.5s ease-out;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.5s ease-out reverse';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// ================================
// HOVER EFFECTS AVANÇADOS
// ================================

// Efeito glow nos cards ao hover
document.querySelectorAll('.benefit-card, .situacao-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        card.style.setProperty('--mouse-x', x + 'px');
        card.style.setProperty('--mouse-y', y + 'px');
    });
});

// ================================
// BOTÕES DE AÇÃO
// ================================

const ctaButtons = document.querySelectorAll('.btn-primary, .btn-secondary, .btn-large');
ctaButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        console.log('Botão clicado:', this.textContent);
        this.classList.add('btn-pressed');
        setTimeout(() => this.classList.remove('btn-pressed'), 180);
    });
});

// ================================
// LAZY LOADING DE IMAGENS
// ================================

const images = document.querySelectorAll('img');
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '0';
                img.onload = () => {
                    img.style.transition = 'opacity 0.5s ease-in';
                    img.style.opacity = '1';
                };
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ================================
// EFEITO DE DIGITAÇÃO
// ================================

function typeText(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// ================================
// INICIALIZAR AO CARREGAR
// ================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Landing page carregada com sucesso! 🎉');
    
    // Animar título ao carregar
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const text = heroTitle.textContent;
        heroTitle.style.opacity = '0';
        setTimeout(() => {
            heroTitle.style.opacity = '1';
            heroTitle.style.transition = 'opacity 0.8s ease-out';
        }, 100);
    }

    // Garantir que a foto do advogado carregue; se falhar, usa um placeholder suave
    const placeholder = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22400%22 height=%22500%22 viewBox=%220 0 400 500%22%3E%3Cdefs%3E%3ClinearGradient id=%22a%22 x1=%220%25%22 x2=%22100%25%22 y1=%220%25%22 y2=%22100%25%22%3E%3Cstop stop-color=%22%23dfe7f3%22 offset=%220%25%22/%3E%3Cstop stop-color=%22%23c7d7ee%22 offset=%22100%25%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width=%22400%22 height=%22500%22 fill=%22url(%23a)%22/%3E%3Ctext x=%2220%25%22 y=%2252%25%22 fill=%22%23555%22 font-size=%2230%22 font-family=%22Segoe UI, sans-serif%22%3EAdvogado%3C/text%3E%3C/svg%3E';

    function ensureImage(selector) {
        const img = document.querySelector(selector);
        if (!img || img.tagName !== 'IMG') return;

        const useFallback = () => {
            img.src = placeholder;
            img.classList.add('img-fallback');
        };

        img.addEventListener('error', useFallback, { once: true });

        if (img.complete && img.naturalWidth === 0) {
            useFallback();
        }
    }

    ensureImage('.hero-image');
    ensureImage('.about-photo');

    // FAQ acordeão
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        if (!question || !answer) return;

        question.addEventListener('click', () => {
            item.classList.toggle('active');
        });
    });
});

// ================================
// DETECÇÃO DE DISPOSITIVO
// ================================

function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Ajustar comportamento para mobile
if (isMobileDevice()) {
    document.body.classList.add('mobile-device');
}


