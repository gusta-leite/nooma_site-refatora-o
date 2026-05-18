/* === script.js === */
// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    });
});

// Add scroll animation to elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

// Apply animation to cards and sections
document
    .querySelectorAll(
        ".service-card, .solution-card, .tech-item",
    )
    .forEach((el) => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
        observer.observe(el);
    });

// Form handling (for future contact forms)
function handleFormSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries());

    // Simulate form submission
    console.log("Form submitted:", data);

    // Show success message
    showNotification(
        "Mensagem enviada com sucesso! Entraremos em contato em breve.",
    );

    // Reset form
    event.target.reset();
}

// Notification system
function showNotification(message, type = "success") {
    const notification = document.createElement("div");
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === "success" ? "#10b981" : "#ef4444"};
        color: white;
        padding: 1rem 2rem;
        border-radius: 0.5rem;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = "slideOut 0.3s ease";
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add CSS animations dynamically
const style = document.createElement("style");
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .hamburger.active span:nth-child(1) {
        transform: rotate(-45deg) translate(-5px, 6px);
    }
    
    .hamburger.active span:nth-child(2) {
        opacity: 0;
    }
    
    .hamburger.active span:nth-child(3) {
        transform: rotate(45deg) translate(-5px, -6px);
    }
`;
document.head.appendChild(style);

// Dynamic year in footer
document.addEventListener("DOMContentLoaded", () => {
    const yearElements = document.querySelectorAll(".current-year");
    const currentYear = new Date().getFullYear();
    yearElements.forEach((el) => (el.textContent = currentYear));
});



// Add hover effects to buttons
document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("mouseenter", function (e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const ripple = document.createElement("span");
        ripple.style.cssText = `
            position: absolute;
            background: rgba(255, 255, 255, 0.5);
            border-radius: 50%;
            pointer-events: none;
            width: 100px;
            height: 100px;
            transform: translate(-50%, -50%);
            left: ${x}px;
            top: ${y}px;
            animation: ripple 0.6s ease-out;
        `;

        this.style.position = "relative";
        this.style.overflow = "hidden";
        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation
const rippleStyle = document.createElement("style");
rippleStyle.textContent = `
    @keyframes ripple {
        from {
            width: 0;
            height: 0;
            opacity: 1;
        }
        to {
            width: 300px;
            height: 300px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(rippleStyle);

/* === modern-navigation.js === */
// ============================================
// NAVEGAÇÃO MODERNA - NOOMA DIGITAL
// ============================================

class ModernNavigation {
    constructor() {
        this.init();
        this.setupLazyLoading();
        this.setupParallax();
    }

    init() {
        this.createCommandPalette();

        // Event listeners
        this.setupEventListeners();

        // Inicializar estado
        this.currentSection = 0;
    }

    createCommandPalette() {
        if (document.querySelector(".cmd-trigger")) return;

        const cmdTrigger = document.createElement("div");
        cmdTrigger.className = "cmd-trigger";
        cmdTrigger.innerHTML = `
            <span>Menu</span>
            <kbd>⌘K</kbd>
        `;
        document.body.appendChild(cmdTrigger);

        const path = window.location.pathname;
        const a = (flag) => flag ? `<kbd>atual</kbd>` : "";
        const isHome = path === "/" || path.endsWith("index.html") || path.endsWith("/");
        const isSolucoes = path.includes("solucoes");
        const isBlog = path.includes("blog") && !path.includes("/blog/");
        const isCarreiras = path.includes("carreiras");
        const isContato = path.includes("contato");

        const cmdPalette = document.createElement("div");
        cmdPalette.className = "cmd-palette";
        cmdPalette.id = "cmdPalette";
        cmdPalette.innerHTML = `
            <div class="cmd-search">
                <input type="text" id="cmdSearch" placeholder="Buscar páginas, soluções..." />
            </div>
            <div class="cmd-results" id="cmdResults">
                <div class="cmd-item" onclick="window.location.href='/'">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                    </svg>
                    Página Inicial
                    ${a(isHome)}
                </div>
                <div class="cmd-item" onclick="window.location.href='/pages/solucoes.html'">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="3"/>
                    </svg>
                    Soluções
                    ${a(isSolucoes)}
                </div>
                <div class="cmd-item" onclick="window.location.href='/pages/blog.html'">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
                        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
                    </svg>
                    Blog
                    ${a(isBlog)}
                </div>
                <div class="cmd-item" onclick="window.location.href='/pages/carreiras.html'">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                    </svg>
                    Carreiras
                    ${a(isCarreiras)}
                </div>
                <div class="cmd-item" onclick="window.location.href='/pages/contato.html'">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                    </svg>
                    Contato
                    ${a(isContato)}
                </div>
            </div>
        `;
        document.body.appendChild(cmdPalette);
    }

    setupEventListeners() {
        // Command palette
        document.addEventListener("keydown", (e) => {
            // CMD+K to open palette
            if ((e.metaKey || e.ctrlKey) && e.key === "k") {
                e.preventDefault();
                this.toggleCommandPalette();
            }

            // ESC to close palette
            if (e.key === "Escape") {
                this.closeCommandPalette();
            }

            // Shortcuts
            if (e.metaKey || e.ctrlKey) {
                switch (e.key) {
                    case "1":
                        this.navigateToSection("home");
                        break;
                    case "2":
                        this.navigateToSection("solucoes");
                        break;
                    case "3":
                        this.navigateToSection("casos");
                        break;
                    case "c":
                        window.location.href = "contato.html";
                        break;
                }
            }
        });

        // CMD trigger click
        document
            .querySelector(".cmd-trigger")
            ?.addEventListener("click", () => {
                this.toggleCommandPalette();
            });

        // Close on click outside
        document.addEventListener("click", (e) => {
            const palette = document.getElementById("cmdPalette");
            const trigger = document.querySelector(".cmd-trigger");
            if (
                palette?.classList.contains("active") &&
                !palette.contains(e.target) &&
                !trigger?.contains(e.target)
            ) {
                this.closeCommandPalette();
            }
        });

        // CMD palette items
        document.querySelectorAll(".cmd-item").forEach((item) => {
            item.addEventListener("click", (e) => {
                const action = e.currentTarget.dataset.action;
                this.executeCommand(action);
            });
        });
    }

    navigateToSection(sectionId) {
        // Verifica se estamos na página index
        const isIndexPage =
            window.location.pathname.endsWith("index.html") ||
            window.location.pathname === "/" ||
            window.location.pathname.endsWith("/");

        // Se não estamos na página index e a seção é uma das principais
        if (
            !isIndexPage &&
            ["home", "sobre", "solucoes", "casos", "tecnologia"].includes(
                sectionId,
            )
        ) {
            // Redireciona para index.html com a âncora
            if (sectionId === "home") {
                window.location.href = "index.html";
            } else {
                window.location.href = `index.html#${sectionId}`;
            }
            return;
        }

        // Se estamos na página index, tenta fazer scroll para a seção
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (sectionId === "carreiras") {
            window.location.href = "carreiras.html";
        } else if (sectionId === "home" && !element) {
            // Se não encontrar seção home, vai para o topo ou index.html
            window.location.href = "index.html";
        }
        this.closeCommandPalette();
    }

    toggleCommandPalette() {
        const palette = document.getElementById("cmdPalette");
        const isOpen = palette.classList.contains("active");

        if (isOpen) {
            this.closeCommandPalette();
        } else {
            palette.classList.add("active");
        }
    }

    closeCommandPalette() {
        document.getElementById("cmdPalette")?.classList.remove("active");
    }

    executeCommand(action) {
        switch (action) {
            case "home":
            case "sobre":
            case "solucoes":
            case "casos":
            case "tecnologia":
                this.navigateToSection(action);
                break;
            case "contact":
                window.location.href = "contato.html";
                break;
            case "carreiras":
                window.location.href = "carreiras.html";
                break;
        }
        this.closeCommandPalette();
    }

    filterCommands(query) {
        const items = document.querySelectorAll(".cmd-item");
        items.forEach((item) => {
            const text = item.textContent.toLowerCase();
            item.style.display = text.includes(query.toLowerCase())
                ? "flex"
                : "none";
        });
    }

    // ============================================
    // LAZY LOADING
    // ============================================
    setupLazyLoading() {
        // Configurar Intersection Observer para lazy loading
        const imageObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        const img = entry.target;

                        // Se a imagem tem data-src, carrega a imagem
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.classList.add("loaded");

                            // Remove data-src após carregar
                            img.removeAttribute("data-src");

                            // Para de observar esta imagem
                            observer.unobserve(img);
                        }
                    }
                });
            },
            {
                root: null,
                rootMargin: "50px",
                threshold: 0.01,
            },
        );

        // Aplicar lazy loading em todas as imagens com data-src
        document.querySelectorAll("img[data-src]").forEach((img) => {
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
        document.querySelectorAll(".section-pattern").forEach((el) => {
            this.parallaxElements.push({
                element: el,
                speed: 0.3,
                offset: 0,
            });
        });

        // Cards com efeito muito sutil
        document
            .querySelectorAll(".solution-card-modern, .case-card, .value-card")
            .forEach((el, index) => {
                this.parallaxElements.push({
                    element: el,
                    speed: 0.05, // Muito mais sutil
                    offset: 0,
                    type: "card",
                });
            });

        // Section headers com efeito sutil
        document.querySelectorAll(".section-header").forEach((el) => {
            this.parallaxElements.push({
                element: el,
                speed: 0.03,
                offset: 0,
                type: "text",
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
        window.addEventListener("scroll", requestTick);
        window.addEventListener("resize", () => {
            this.updateParallax();
        });
    }

    updateParallax() {
        const scrolled = window.pageYOffset;
        const winHeight = window.innerHeight;

        this.parallaxElements.forEach((item) => {
            const element = item.element;
            const rect = element.getBoundingClientRect();
            const speed = item.speed;

            // Só aplica parallax se elemento está visível
            if (rect.bottom >= -100 && rect.top <= winHeight + 100) {
                // Calcular o deslocamento baseado na posição do elemento na viewport
                const elementTop = rect.top + scrolled;
                const elementCenter = elementTop + element.offsetHeight / 2;
                const screenCenter = scrolled + winHeight / 2;
                const distance = elementCenter - screenCenter;
                const yPos = distance * speed * 0.1; // Reduzido para ser mais sutil

                if (item.type === "card") {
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
                element.style.transform = "translateY(0)";
            }
        });
    }
}

// Inicializar quando DOM estiver pronto
if (!window.modernNav) {
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => {
            window.modernNav = new ModernNavigation();
        });
    } else {
        window.modernNav = new ModernNavigation();
    }
}

(function () {
    const canvas = document.getElementById("dot-grid");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const SP = 8;
    const DR = 0.82;
    const BASE = 0.115;
    const GLOW_THRESHOLD = 0.18;

    let W, H, COLS, ROWS, N, bright, locked;
    let staticCanvas = null;

    const C = {
        dimDot: "rgba(195,190,182, 0.130)",
        glowA: (a) => `rgba(248,244,236,${a})`,
        glowB: (a) => `rgba(210,203,190,${a})`,
        glowC: (a) => `rgba(162,155,144,${a})`,
        core: (a) => `rgba(255,252,244,${a})`,
    };

    const tweenPool = [];

    function easeOut(t) {
        return 1 - (1 - t) * (1 - t);
    }

    function addTween(i, peak, totalDuration, delay) {
        tweenPool.push({
            i,
            peak,
            totalDuration,
            delay: delay || 0,
            elapsed: 0,
        });
    }

    function updateTweens(dtSec) {
        for (let j = tweenPool.length - 1; j >= 0; j--) {
            const tw = tweenPool[j];
            if (tw.delay > 0) {
                tw.delay -= dtSec;
                continue;
            }
            tw.elapsed += dtSec;
            const half = tw.totalDuration * 0.5;
            if (tw.elapsed < half) {
                bright[tw.i] =
                    BASE + (tw.peak - BASE) * easeOut(tw.elapsed / half);
            } else if (tw.elapsed < tw.totalDuration) {
                bright[tw.i] =
                    tw.peak -
                    (tw.peak - BASE) * easeOut((tw.elapsed - half) / half);
            } else {
                bright[tw.i] = BASE;
                locked[tw.i] = 0;
                tweenPool[j] = tweenPool[tweenPool.length - 1];
                tweenPool.pop();
            }
        }
    }

    function buildStaticGrid() {
        staticCanvas = document.createElement("canvas");
        staticCanvas.width = W;
        staticCanvas.height = H;
        const sCtx = staticCanvas.getContext("2d");
        sCtx.fillStyle = C.dimDot;
        sCtx.beginPath();
        for (let i = 0; i < N; i++) {
            const col = i % COLS,
                row = (i / COLS) | 0;
            const x = col * SP + SP * 0.5,
                y = row * SP + SP * 0.5;
            sCtx.moveTo(x + DR, y);
            sCtx.arc(x, y, DR, 0, Math.PI * 2);
        }
        sCtx.fill();
    }

    function initGrid() {
        W = canvas.width = window.innerWidth;
        H = canvas.height = window.innerHeight;
        COLS = Math.ceil(W / SP) + 1;
        ROWS = Math.ceil(H / SP) + 1;
        N = COLS * ROWS;
        bright = new Float32Array(N).fill(BASE);
        locked = new Uint8Array(N);
        tweenPool.length = 0;
        buildStaticGrid();
    }

    initGrid();
    window.addEventListener("resize", initGrid);

    function sparkle() {
        const c = Math.floor(Math.random() * COLS);
        const r = Math.floor(Math.random() * ROWS);
        const i = r * COLS + c;
        if (locked[i]) return;
        locked[i] = 1;
        addTween(
            i,
            BASE + 0.06 + Math.random() * 0.14,
            (0.18 + Math.random() * 0.36) * 2,
            0,
        );
    }

    let sparkleTimer = null;
    let rafId = null;

    function startSparkle() {
        if (sparkleTimer !== null) return;
        (function loop() {
            sparkle();
            sparkleTimer = setTimeout(loop, 80 + Math.random() * 180);
        })();
    }

    function stopSparkle() {
        clearTimeout(sparkleTimer);
        sparkleTimer = null;
    }

    const FRAME_MS = 1000 / 30;
    let lastFrameTime = 0;

    function render(now) {
        rafId = requestAnimationFrame(render);
        const elapsed = now - lastFrameTime;
        if (elapsed < FRAME_MS) return;
        lastFrameTime = now - (elapsed % FRAME_MS);

        updateTweens(Math.min(elapsed, 100) / 1000);

        const w = canvas.width,
            h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        ctx.globalCompositeOperation = "source-over";
        if (staticCanvas) ctx.drawImage(staticCanvas, 0, 0);

        ctx.globalCompositeOperation = "lighter";
        for (let i = 0; i < N; i++) {
            const b = bright[i];
            if (b < GLOW_THRESHOLD) continue;
            const col = i % COLS,
                row = (i / COLS) | 0;
            const x = col * SP + SP * 0.5,
                y = row * SP + SP * 0.5;
            const glowR = DR * 1.4 + b * 5.5;
            const grd = ctx.createRadialGradient(x, y, 0, x, y, glowR);
            grd.addColorStop(0, C.glowA(b * 0.19));
            grd.addColorStop(0.28, C.glowB(b * 0.09));
            grd.addColorStop(0.62, C.glowC(b * 0.032));
            grd.addColorStop(1, "rgba(90,86,80,0)");
            ctx.fillStyle = grd;
            ctx.beginPath();
            ctx.arc(x, y, glowR, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.globalCompositeOperation = "source-over";
        for (let i = 0; i < N; i++) {
            const b = bright[i];
            if (b < GLOW_THRESHOLD) continue;
            const col = i % COLS,
                row = (i / COLS) | 0;
            const x = col * SP + SP * 0.5,
                y = row * SP + SP * 0.5;
            ctx.fillStyle = C.core(Math.min(1, b * 1.18));
            ctx.beginPath();
            ctx.arc(x, y, DR * (1.05 + b * 0.38), 0, Math.PI * 2);
            ctx.fill();
        }
    }

    rafId = requestAnimationFrame(render);
    startSparkle();

    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            cancelAnimationFrame(rafId);
            rafId = null;
            stopSparkle();
        } else {
            if (rafId === null) rafId = requestAnimationFrame(render);
            startSparkle();
        }
    });
})();