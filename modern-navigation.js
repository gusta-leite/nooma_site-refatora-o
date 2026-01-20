// ============================================
// NAVEGAÇÃO MODERNA - NOOMA DIGITAL
// ============================================

class ModernNavigation {
    constructor() {
        this.init();
        this.setupScrollIndicators();
        this.setupLazyLoading();
        this.setupParallax();
        this.setupCommandPalette();
    }

    init() {
        // Criar estrutura do Bottom Bar
        this.createBottomBar();
        this.createScrollIndicators();
        this.createCommandPalette();
        
        // Event listeners
        this.setupEventListeners();
        
        // Inicializar estado
        this.currentSection = 0;
        this.updateActiveSection();
    }

    createBottomBar() {
        const bottomBar = document.createElement('nav');
        bottomBar.className = 'modern-bottom-bar';
        bottomBar.innerHTML = `
            <div class="bar-item" data-section="home" data-label="Home">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                    <polyline points="9 22 9 12 15 12 15 22"/>
                </svg>
            </div>
            <div class="bar-item" data-section="solucoes" data-label="Soluções">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                </svg>
            </div>
            <div class="bar-item" data-section="casos" data-label="Casos">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <line x1="18" y1="20" x2="18" y2="10"/>
                    <line x1="12" y1="20" x2="12" y2="4"/>
                    <line x1="6" y1="20" x2="6" y2="14"/>
                </svg>
            </div>
            <div class="bar-separator"></div>
            <div class="bar-item" data-section="sobre" data-label="Sobre">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="12" y1="16" x2="12" y2="12"/>
                    <line x1="12" y1="8" x2="12.01" y2="8"/>
                </svg>
            </div>
            <div class="bar-item" data-section="carreiras" data-label="Carreiras">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
            </div>
            <div class="bar-separator"></div>
            <div class="bar-item special" data-action="contact" data-label="Contato">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
            </div>
        `;
        document.body.appendChild(bottomBar);
    }

    createScrollIndicators() {
        const indicator = document.createElement('div');
        indicator.className = 'modern-scroll-indicator';
        
        const sections = ['home', 'sobre', 'solucoes', 'casos', 'tecnologia', 'contato'];
        indicator.innerHTML = sections.map(section => 
            `<div class="indicator-dot" data-section="${section}"></div>`
        ).join('');
        
        document.body.appendChild(indicator);
    }

    createCommandPalette() {
        const cmdTrigger = document.createElement('div');
        cmdTrigger.className = 'cmd-trigger';
        cmdTrigger.innerHTML = `
            <span>Menu</span>
            <kbd>⌘K</kbd>
        `;
        document.body.appendChild(cmdTrigger);

        const cmdPalette = document.createElement('div');
        cmdPalette.className = 'cmd-palette';
        cmdPalette.id = 'cmdPalette';
        cmdPalette.innerHTML = `
            <div class="cmd-search">
                <input type="text" id="cmdSearch" placeholder="Digite para navegar ou buscar..." />
            </div>
            <div class="cmd-results" id="cmdResults">
                <div class="cmd-item" data-action="home">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                    </svg>
                    <span>Ir para Home</span>
                    <kbd>⌘1</kbd>
                </div>
                <div class="cmd-item" data-action="solucoes">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                    </svg>
                    <span>Ver Soluções</span>
                    <kbd>⌘2</kbd>
                </div>
                <div class="cmd-item" data-action="casos">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="20" x2="18" y2="10"/>
                        <line x1="12" y1="20" x2="12" y2="4"/>
                    </svg>
                    <span>Casos de Sucesso</span>
                    <kbd>⌘3</kbd>
                </div>
                <div class="cmd-item" data-action="contact">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07"/>
                    </svg>
                    <span>Entrar em Contato</span>
                    <kbd>⌘C</kbd>
                </div>
            </div>
        `;
        document.body.appendChild(cmdPalette);
    }

    setupEventListeners() {
        // Bottom bar navigation
        document.querySelectorAll('.bar-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const section = e.currentTarget.dataset.section;
                const action = e.currentTarget.dataset.action;
                
                if (section) {
                    this.navigateToSection(section);
                } else if (action === 'contact') {
                    window.location.href = 'contato.html';
                }
            });
        });

        // Scroll indicators
        document.querySelectorAll('.indicator-dot').forEach(dot => {
            dot.addEventListener('click', (e) => {
                const section = e.currentTarget.dataset.section;
                this.navigateToSection(section);
            });
        });

        // Command palette
        document.addEventListener('keydown', (e) => {
            // CMD+K to open palette
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                this.toggleCommandPalette();
            }
            
            // ESC to close palette
            if (e.key === 'Escape') {
                this.closeCommandPalette();
            }
            
            // Shortcuts
            if (e.metaKey || e.ctrlKey) {
                switch(e.key) {
                    case '1': this.navigateToSection('home'); break;
                    case '2': this.navigateToSection('solucoes'); break;
                    case '3': this.navigateToSection('casos'); break;
                    case 'c': window.location.href = 'contato.html'; break;
                }
            }
        });

        // CMD trigger click
        document.querySelector('.cmd-trigger')?.addEventListener('click', () => {
            this.toggleCommandPalette();
        });

        // CMD palette items
        document.querySelectorAll('.cmd-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const action = e.currentTarget.dataset.action;
                this.executeCommand(action);
            });
        });

        // CMD search
        const cmdSearch = document.getElementById('cmdSearch');
        if (cmdSearch) {
            cmdSearch.addEventListener('input', (e) => {
                this.filterCommands(e.target.value);
            });
        }

        // Scroll event for indicators
        window.addEventListener('scroll', () => {
            this.updateActiveSection();
        });
    }

    navigateToSection(sectionId) {
        // Verifica se estamos na página index
        const isIndexPage = window.location.pathname.endsWith('index.html') || 
                           window.location.pathname === '/' || 
                           window.location.pathname.endsWith('/');
        
        // Se não estamos na página index e a seção é uma das principais
        if (!isIndexPage && ['home', 'sobre', 'solucoes', 'casos', 'tecnologia'].includes(sectionId)) {
            // Redireciona para index.html com a âncora
            if (sectionId === 'home') {
                window.location.href = 'index.html';
            } else {
                window.location.href = `index.html#${sectionId}`;
            }
            return;
        }
        
        // Se estamos na página index, tenta fazer scroll para a seção
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (sectionId === 'carreiras') {
            window.location.href = 'carreiras.html';
        } else if (sectionId === 'home' && !element) {
            // Se não encontrar seção home, vai para o topo ou index.html
            window.location.href = 'index.html';
        }
        this.closeCommandPalette();
    }

    toggleCommandPalette() {
        const palette = document.getElementById('cmdPalette');
        const isOpen = palette.classList.contains('active');
        
        if (isOpen) {
            this.closeCommandPalette();
        } else {
            palette.classList.add('active');
            document.getElementById('cmdSearch')?.focus();
        }
    }

    closeCommandPalette() {
        document.getElementById('cmdPalette')?.classList.remove('active');
        document.getElementById('cmdSearch').value = '';
        this.filterCommands('');
    }

    executeCommand(action) {
        switch(action) {
            case 'home':
            case 'sobre':
            case 'solucoes':
            case 'casos':
            case 'tecnologia':
                this.navigateToSection(action);
                break;
            case 'contact':
                window.location.href = 'contato.html';
                break;
            case 'carreiras':
                window.location.href = 'carreiras.html';
                break;
        }
        this.closeCommandPalette();
    }

    filterCommands(query) {
        const items = document.querySelectorAll('.cmd-item');
        items.forEach(item => {
            const text = item.textContent.toLowerCase();
            item.style.display = text.includes(query.toLowerCase()) ? 'flex' : 'none';
        });
    }


    updateActiveSection() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + window.innerHeight / 2;

        sections.forEach((section, index) => {
            const top = section.offsetTop;
            const bottom = top + section.offsetHeight;

            if (scrollPosition >= top && scrollPosition <= bottom) {
                // Update indicators
                document.querySelectorAll('.indicator-dot').forEach(dot => {
                    dot.classList.remove('active');
                });
                
                const activeDot = document.querySelector(`.indicator-dot[data-section="${section.id}"]`);
                if (activeDot) {
                    activeDot.classList.add('active');
                }

                // Update bottom bar
                document.querySelectorAll('.bar-item').forEach(item => {
                    item.classList.remove('active');
                });
                
                const activeItem = document.querySelector(`.bar-item[data-section="${section.id}"]`);
                if (activeItem) {
                    activeItem.classList.add('active');
                }
            }
        });
    }

    setupScrollIndicators() {
        // Smooth scroll behavior
        document.documentElement.style.scrollBehavior = 'smooth';
    }

    // ============================================
    // LAZY LOADING
    // ============================================
    setupLazyLoading() {
        // Configurar Intersection Observer para lazy loading
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    
                    // Se a imagem tem data-src, carrega a imagem
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.classList.add('loaded');
                        
                        // Remove data-src após carregar
                        img.removeAttribute('data-src');
                        
                        // Para de observar esta imagem
                        observer.unobserve(img);
                    }
                }
            });
        }, {
            root: null,
            rootMargin: '50px',
            threshold: 0.01
        });

        // Aplicar lazy loading em todas as imagens com data-src
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });

        // Converter imagens existentes para lazy loading
        this.convertToLazyLoading();
    }

    convertToLazyLoading() {
        // Desabilitado por agora - as imagens já estão carregadas
        // Esta função estava causando o problema de imagens sumindo
        return;
        
        // Código comentado para referência futura
        /*
        // Pegar todas as imagens exceto logos e ícones pequenos
        const images = document.querySelectorAll('img:not(.no-lazy)');
        
        images.forEach((img, index) => {
            // Skip logo e imagens muito pequenas
            if (img.src.includes('Logo') || img.width < 100) {
                img.classList.add('no-lazy');
                return;
            }

            // Se está abaixo do fold (não visível inicialmente)
            if (img.getBoundingClientRect().top > window.innerHeight) {
                const originalSrc = img.src;
                img.dataset.src = originalSrc;
                
                // Placeholder com blur
                img.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"%3E%3Crect width="1" height="1" fill="%23333"%3E%3C/rect%3E%3C/svg%3E';
                img.classList.add('lazy-load');
                
                // Re-observar com o novo setup
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            const lazyImg = entry.target;
                            lazyImg.src = lazyImg.dataset.src;
                            lazyImg.classList.add('loaded');
                            lazyImg.classList.remove('lazy-load');
                            observer.unobserve(lazyImg);
                        }
                    });
                }, { rootMargin: '50px' });
                
                observer.observe(img);
            }
        });
        */
    }

    // ============================================
    // PARALLAX EFFECTS
    // ============================================
    setupParallax() {
        // Identificar elementos para parallax
        this.parallaxElements = [];

        // REMOVIDO: Parallax de imagens para evitar problemas de visibilidade
        // Apenas aplicar em elementos decorativos e cards

        // Background patterns (se existirem)
        document.querySelectorAll('.section-pattern').forEach(el => {
            this.parallaxElements.push({
                element: el,
                speed: 0.3,
                offset: 0
            });
        });

        // Cards com efeito muito sutil
        document.querySelectorAll('.solution-card-modern, .case-card, .value-card').forEach((el, index) => {
            this.parallaxElements.push({
                element: el,
                speed: 0.05, // Muito mais sutil
                offset: 0,
                type: 'card'
            });
        });

        // Section headers com efeito sutil
        document.querySelectorAll('.section-header').forEach((el) => {
            this.parallaxElements.push({
                element: el,
                speed: 0.03,
                offset: 0,
                type: 'text'
            });
        });

        // Iniciar parallax apenas se não for mobile
        if (window.innerWidth > 768) {
            this.initParallax();
        }
    }

    initParallax() {
        // Aplicar transformação inicial
        this.updateParallax();

        // Throttle para performance
        let ticking = false;
        
        const requestTick = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    this.updateParallax();
                    ticking = false;
                });
                ticking = true;
            }
        };

        // Eventos
        window.addEventListener('scroll', requestTick);
        window.addEventListener('resize', () => {
            this.updateParallax();
        });
    }

    updateParallax() {
        const scrolled = window.pageYOffset;
        const winHeight = window.innerHeight;

        this.parallaxElements.forEach(item => {
            const element = item.element;
            const rect = element.getBoundingClientRect();
            const speed = item.speed;
            
            // Só aplica parallax se elemento está visível
            if (rect.bottom >= -100 && rect.top <= winHeight + 100) {
                // Calcular o deslocamento baseado na posição do elemento na viewport
                const elementTop = rect.top + scrolled;
                const elementCenter = elementTop + (element.offsetHeight / 2);
                const screenCenter = scrolled + (winHeight / 2);
                const distance = elementCenter - screenCenter;
                const yPos = distance * speed * 0.1; // Reduzido para ser mais sutil
                
                if (item.type === 'card') {
                    // Para cards, efeito muito mais sutil
                    const cardTransform = `translateY(${yPos * 0.2}px)`;
                    element.style.transform = cardTransform;
                } else {
                    // Para imagens - efeito mais controlado
                    // Limitar o movimento para não sair do container
                    const limitedYPos = Math.max(-50, Math.min(50, yPos));
                    element.style.transform = `translateY(${limitedYPos}px)`;
                }
            } else {
                // Reset transform quando fora da viewport
                element.style.transform = 'translateY(0)';
            }
        });
    }
}

// Inicializar quando DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.modernNav = new ModernNavigation();
    });
} else {
    window.modernNav = new ModernNavigation();
}