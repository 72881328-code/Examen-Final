
class AndesBackground {
    constructor() {
        this.andesBg = document.querySelector('.rotating-andes');
        this.constellation = document.querySelector('.star-constellation');
        this.isAnimating = true;
        this.animationSpeed = 1;
        this.animationId = null;
        this.init();
    }
    
    init() {
        if (!this.andesBg) return;
        
        this.startAnimation();
        this.addInteractivity();
        this.updateForTimeOfDay();
        this.addKeyboardControls();
        
        document.addEventListener('themeChanged', () => this.updateColors());
        
        this.startDayNightCycle();
    }
    
    startAnimation() {
        if (this.isAnimating && !this.animationId) {
            let rotation = 0;
            
            const animate = () => {
                rotation += 0.05 * this.animationSpeed;
                this.andesBg.style.transform = `translate(-50%, -50%) rotate(${rotation}deg)`;
                this.animationId = requestAnimationFrame(animate);
            };
            
            this.animationId = requestAnimationFrame(animate);
        }
    }
    
    stopAnimation() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
    }
    
    updateForTimeOfDay() {
        const hour = new Date().getHours();
        const isDay = hour >= 6 && hour < 18;
        
        if (this.constellation) {
            this.constellation.style.opacity = isDay ? '0.2' : '0.6';
        }
    }
    
    startDayNightCycle() {
        setInterval(() => this.updateForTimeOfDay(), 3600000);
    }
    
    updateColors() {
        const isDark = document.body.classList.contains('dark-mode');
        
        if (this.constellation) {
            if (isDark) {
                this.constellation.style.backgroundImage = 
                    'radial-gradient(4px 4px at 20% 40%, var(--andes-gold), transparent),' +
                    'radial-gradient(3px 3px at 25% 45%, var(--andes-gold), transparent),' +
                    'radial-gradient(3px 3px at 30% 35%, var(--andes-gold), transparent),' +
                    'radial-gradient(4px 4px at 35% 50%, var(--andes-gold), transparent)';
            } else {
                this.constellation.style.backgroundImage = 
                    'radial-gradient(3px 3px at 20% 40%, var(--andes-gold), transparent),' +
                    'radial-gradient(2px 2px at 25% 45%, var(--andes-gold), transparent),' +
                    'radial-gradient(2px 2px at 30% 35%, var(--andes-gold), transparent),' +
                    'radial-gradient(3px 3px at 35% 50%, var(--andes-gold), transparent)';
            }
        }
    }
    
    addInteractivity() {
        document.addEventListener('click', (e) => {
            if (e.target.closest('.rotating-andes') && e.shiftKey) {
                this.animationSpeed = this.animationSpeed === 1 ? 2 : 1;
                this.showSpeedNotification();
            }
        });

        let scrollTimeout;
        window.addEventListener('scroll', () => {
            if (scrollTimeout) clearTimeout(scrollTimeout);
            
            this.andesBg.style.opacity = '0.3';
            
            scrollTimeout = setTimeout(() => {
                this.andesBg.style.opacity = '1';
            }, 100);
        });
    }
    
    addKeyboardControls() {
        document.addEventListener('keydown', (e) => {
            if (e.altKey && e.key === 'a') {
                e.preventDefault();
                this.toggleAnimation();
            }
        });
    }
    
    toggleAnimation() {
        this.isAnimating = !this.isAnimating;
        
        if (this.isAnimating) {
            this.startAnimation();
            this.showNotification('Fondo andino: Animación activada');
        } else {
            this.stopAnimation();
            this.showNotification('Fondo andino: Animación pausada');
        }
    }
    
    showSpeedNotification() {
        const notification = document.createElement('div');
        notification.className = 'andes-notification';
        notification.textContent = `Velocidad: ${this.animationSpeed}x`;
        
        Object.assign(notification.style, {
            position: 'fixed',
            bottom: '100px',
            right: '30px',
            background: 'var(--andes-gold)',
            color: '#000',
            padding: '10px 20px',
            borderRadius: '20px',
            zIndex: '1000',
            animation: 'fadeInOut 2s ease'
        });
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'fadeOut 0.5s ease forwards';
            setTimeout(() => notification.remove(), 500);
        }, 1500);
    }
    
    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'andes-notification';
        notification.innerHTML = `
            <i class="fas fa-mountain me-2"></i>
            ${message}
        `;
        
        Object.assign(notification.style, {
            position: 'fixed',
            top: '150px',
            right: '20px',
            background: 'linear-gradient(135deg, var(--inca-red), var(--andes-gold))',
            color: 'white',
            padding: '12px 24px',
            borderRadius: '10px',
            zIndex: '1000',
            animation: 'slideInRight 0.5s ease'
        });
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.5s ease forwards';
            setTimeout(() => notification.remove(), 500);
        }, 3000);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const andesBackground = new AndesBackground();

    window.andesBackground = andesBackground;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInOut {
            0%, 100% { opacity: 0; transform: translateY(20px); }
            20%, 80% { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fadeOut {
            to { opacity: 0; transform: translateY(20px); }
        }
        
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        
        .andes-notification {
            box-shadow: 0 5px 20px rgba(0, 0, 0, 0.3);
            border: 1px solid rgba(255, 215, 0, 0.3);
        }
    `;
    document.head.appendChild(style);
    
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            link.removeAttribute('aria-current');
            
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
                link.setAttribute('aria-current', 'page');
            }
        });
    });
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero-section');
        
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
            hero.style.opacity = 1 - (scrolled / 500);
        }
    });
});