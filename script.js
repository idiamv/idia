/**
 * ID:IA Marketing Visual — Main Script
 * Handles: i18n Translations, Particle Canvas Background, Scroll Animations, Glow Effects, Mobile Menu
 */

/* ==========================================================================
   1. Translation Dictionary (i18n)
   ========================================================================== */
const translations = {
    'pt-br': {
        // Nav
        nav_home: "Início",
        nav_about: "Sobre",
        nav_manifesto: "Manifesto",
        nav_services: "Serviços",
        nav_portfolio: "Portfólio",
        nav_why_us: "Por Que Nós",
        nav_founder: "Fundador",
        nav_contact: "Contato",
        
        // Hero
        hero_title: "Não criamos o que todos veem.<br>Revelamos o que torna sua marca única.",
        hero_subtitle: "Toda marca já tem uma identidade. Nosso trabalho é revelá-la.",
        hero_btn_services: "Nossos Serviços",
        scroll_down: "Role para baixo",
        
        // About
        about_pretitle: "A ID:IA",
        about_title: "Mais que design.<br>Identidade.",
        about_lead: "A ID:IA Marketing Visual é um estúdio de design e branding premium dedicado a revelar a essência única de cada marca. Acreditamos que a identidade não é algo que se inventa, mas algo que se descobre e se lapida.",
        about_body: "Desenvolvemos marcas inteligentes, elegantes e confiantes. Nosso processo une sensibilidade estética, rigor técnico e estratégia de mercado. Através de soluções exclusivas, criamos pontos de contato que comunicam autoridade e diferenciam o seu negócio em um mercado saturado.",
        service_chip1: "Identidade Visual",
        service_chip2: "Design de Logotipo",
        service_chip3: "Sites Profissionais",
        service_chip4: "Branding",
        service_chip5: "Design de Marketing",
        service_chip6: "Estratégia Criativa",
        
        // Manifesto
        manifesto_pretitle: "Nosso Manifesto",
        manifesto_line1: "\"Acreditamos que toda grande marca já tem uma identidade.",
        manifesto_line2: "Não começamos com software.",
        manifesto_line3: "Começamos com observação.",
        manifesto_line4: "Não seguimos tendências.",
        manifesto_line5: "Buscamos significado.",
        manifesto_line6: "Não criamos o que todos veem.",
        manifesto_line7: "Revelamos o que torna cada marca única.",
        manifesto_line8: "Antes de desenhar...",
        manifesto_line9: "Aprendemos a ver.\"",
        
        // Services
        services_pretitle: "Soluções Criativas",
        services_title: "Nossos Serviços",
        service_title_1: "Identidade Visual",
        service_desc_1: "Criação de sistemas visuais completos, paletas de cores, tipografia e diretrizes de marca que transmitem elegância.",
        service_title_2: "Design de Logotipo",
        service_desc_2: "Marcas icônicas, memoráveis e atemporais desenvolvidas sob medida para sintetizar a essência da sua marca.",
        service_title_3: "Sites Profissionais",
        service_desc_3: "Desenvolvimento de portfólios e páginas institucionais com design premium, responsivas e otimizadas para SEO.",
        service_title_4: "Branding",
        service_desc_4: "Gestão de marca para alinhar propósito, comunicação visual e posicionamento estratégico para o seu negócio.",
        service_title_5: "Design de Marketing",
        service_desc_5: "Materiais corporativos digitais ou impressos de alto padrão para campanhas que convertem e valorizam a marca.",
        service_title_6: "Consultoria Criativa",
        service_desc_6: "Análise criativa e direcionamento estratégico para alinhar sua expressão estética com as metas de negócio.",
        
        // Portfolio
        portfolio_pretitle: "Nosso Trabalho",
        portfolio_title: "Projetos em Destaque",
        port_tag_web: "Web Design",
        portfolio_case_text: "Viva o extraordinário. Um website sob medida desenvolvido para traduzir mais de três décadas de excelência em consultoria de viagens de luxo e roteiros que iluminam vidas.",
        
        // Why Choose Us
        why_pretitle: "Diferenciais",
        why_title: "Por Que Nos Escolher",
        why_title_1: "Pensamento Criativo",
        why_desc_1: "Evitamos caminhos óbvios para criar soluções originais que destacam sua marca em um mercado saturado.",
        why_title_2: "Atenção ao Detalhe",
        why_desc_2: "Cada pixel, combinação de cores e palavra é meticulosamente planejado e executado com rigor.",
        why_title_3: "Design Premium",
        why_desc_3: "Estética sofisticada inspirada no minimalismo editorial, na arquitetura e nas marcas globais de luxo.",
        why_title_4: "Tecnologia Moderna",
        why_desc_4: "Desenvolvimento limpo, sites extremamente rápidos, seguros e otimizados para todos os dispositivos.",
        why_title_5: "Processo Centrado no Humano",
        why_desc_5: "Ouvimos com empatia para traduzir a verdadeira história da sua empresa em um design que ressoa nas pessoas.",
        why_title_6: "Branding Estratégico",
        why_desc_6: "Não projetamos apenas por estética. Conectamos beleza visual aos objetivos e resultados reais de negócios.",
        
        // Founder
        founder_pretitle: "O Fundador",
        founder_title: "A Arte de Observar",
        founder_quote_text: "\"Antes de desenhar, é fundamental aprender a enxergar as nuances invisíveis ao cotidiano corrido.\"",
        founder_bio_1: "Desenvolvi minha filosofia criativa ao longo de anos dedicados à fotografia profissional. Minha maior inspiração sempre foi observar os pequenos detalhes que a maioria das pessoas ignora em sua rotina rápida — a refração da luz, a geometria das sombras e a verdade oculta nas entrelinhas.",
        founder_bio_2: "Essa sensibilidade visual e atenção minuciosa ao que é invisível à primeira vista agora guiam cada projeto que realizamos na ID:IA Marketing Visual. Acreditamos que a verdadeira beleza e força de uma marca estão nos detalhes que revelam sua verdade mais profunda. Não criamos identidades artificiais; revelamos a essência autêntica que já existia nela.",
        
        // CTA & Contact & Footer
        cta_title: "Pronto para revelar a identidade da sua marca?",
        contact_phone_label: "Telefone & WhatsApp",
        contact_insta_label: "Siga-nos",
        contact_email_label: "E-mail corporativo",
        footer_tagline: "\"Mais do que design. Identidade.\"",
        footer_quote1: "\"Antes de desenhar... aprendemos a ver.\"",
        footer_quote2: "\"Toda identidade já existe. Nosso trabalho é revelá-la.\"",
        footer_copy: "© 2026 ID:IA Marketing Visual. Todos os direitos reservados.",
        
        // SEO (Title & Description)
        seo_title: "ID:IA Marketing Visual — Mais que design. Identidade.",
        seo_desc: "ID:IA Marketing Visual. Não criamos o que todos veem. Revelamos o que torna sua marca única. Identidade Visual, Sites Profissionais, Branding e Estratégia Criativa."
    },
    'en': {
        // Nav
        nav_home: "Home",
        nav_about: "About",
        nav_manifesto: "Manifesto",
        nav_services: "Services",
        nav_portfolio: "Portfolio",
        nav_why_us: "Why Us",
        nav_founder: "Founder",
        nav_contact: "Contact",
        
        // Hero
        hero_title: "We don't create what everyone sees.<br>We reveal what makes your brand unique.",
        hero_subtitle: "Every brand already has an identity. Our work is to reveal it.",
        hero_btn_services: "Our Services",
        scroll_down: "Scroll down",
        
        // About
        about_pretitle: "About ID:IA",
        about_title: "More than design.<br>Identity.",
        about_lead: "ID:IA Marketing Visual is a premium design and branding studio dedicated to revealing the unique essence of each brand. We believe identity is not something to be invented, but something to be discovered and refined.",
        about_body: "We develop intelligent, elegant, and confident brands. Our process unites aesthetic sensitivity, technical rigor, and market strategy. Through exclusive solutions, we create touchpoints that communicate authority and differentiate your business in a saturated market.",
        service_chip1: "Visual Identity",
        service_chip2: "Logo Design",
        service_chip3: "Professional Websites",
        service_chip4: "Branding",
        service_chip5: "Marketing Design",
        service_chip6: "Creative Strategy",
        
        // Manifesto
        manifesto_pretitle: "Our Manifesto",
        manifesto_line1: "\"We believe every great brand already has an identity.",
        manifesto_line2: "We don't begin with software.",
        manifesto_line3: "We begin with observation.",
        manifesto_line4: "We don't follow trends.",
        manifesto_line5: "We search for meaning.",
        manifesto_line6: "We don't create what everyone sees.",
        manifesto_line7: "We reveal what makes every brand unique.",
        manifesto_line8: "Before we design...",
        manifesto_line9: "We learn to see.\"",
        
        // Services
        services_pretitle: "Creative Solutions",
        services_title: "Our Services",
        service_title_1: "Visual Identity",
        service_desc_1: "Creation of complete visual systems, color palettes, typography, and brand guidelines that convey elegance.",
        service_title_2: "Logo Design",
        service_desc_2: "Iconic, memorable, and timeless logos custom-made to synthesize the core of your brand.",
        service_title_3: "Professional Websites",
        service_desc_3: "Development of high-end portfolios and institutional pages with premium design, responsive and SEO-optimized.",
        service_title_4: "Branding",
        service_desc_4: "Brand management to align purpose, visual communication, and strategic positioning for your business.",
        service_title_5: "Marketing Design",
        service_desc_5: "High-standard corporate materials, both digital and print, for campaigns that convert and enhance brand value.",
        service_title_6: "Creative Consulting",
        service_desc_6: "Creative analysis and strategic direction to align your aesthetic expression with business goals.",
        
        // Portfolio
        portfolio_pretitle: "Our Work",
        portfolio_title: "Featured Projects",
        port_tag_web: "Web Design",
        portfolio_case_text: "Experience the extraordinary. A custom website developed to translate more than three decades of excellence in luxury travel consulting and itineraries that illuminate lives.",
        
        // Why Choose Us
        why_pretitle: "Why Choose Us",
        why_title: "Why Choose Us",
        why_title_1: "Creative Thinking",
        why_desc_1: "We avoid obvious paths to create original solutions that make your brand stand out in a saturated market.",
        why_title_2: "Attention to Detail",
        why_desc_2: "Every pixel, color combination, and word is meticulously planned and executed with rigor.",
        why_title_3: "Premium Design",
        why_desc_3: "Sophisticated aesthetics inspired by editorial minimalism, architecture, and global luxury brands.",
        why_title_4: "Modern Technology",
        why_desc_4: "Clean development, extremely fast websites, secure and optimized for all devices.",
        why_title_5: "Human-Centered Process",
        why_desc_5: "We listen with empathy to translate your company's true story into design that resonates with people.",
        why_title_6: "Branding Strategic",
        why_desc_6: "We don't design just for aesthetics. We connect visual beauty to real business objectives and outcomes.",
        
        // Founder
        founder_pretitle: "The Founder",
        founder_title: "The Art of Observation",
        founder_quote_text: "\"Before designing, it is essential to learn to see the nuances that are invisible to the busy daily life.\"",
        founder_bio_1: "I developed my creative philosophy over years dedicated to professional photography. My greatest inspiration has always been observing the small details that most people ignore in their fast routine — the refraction of light, the geometry of shadows, and the hidden truth between the lines.",
        founder_bio_2: "This visual sensitivity and meticulous attention to what is invisible at first glance now guide every project we undertake at ID:IA Marketing Visual. We believe that the true beauty and strength of a brand lie in the details that reveal its deepest truth. We do not create artificial identities; we reveal the authentic essence that already existed within it.",
        
        // CTA & Contact & Footer
        cta_title: "Ready to reveal your brand's identity?",
        contact_phone_label: "Phone & WhatsApp",
        contact_insta_label: "Follow us",
        contact_email_label: "Corporate Email",
        footer_tagline: "\"More than design. Identity.\"",
        footer_quote1: "\"Before we design... we learn to see.\"",
        footer_quote2: "\"Every identity already exists. Our work is to reveal it.\"",
        footer_copy: "© 2026 ID:IA Marketing Visual. All rights reserved.",
        
        // SEO
        seo_title: "ID:IA Marketing Visual — More than design. Identity.",
        seo_desc: "ID:IA Marketing Visual. We don't create what everyone sees. We reveal what makes your brand unique. Visual Identity, Professional Websites, Branding, and Creative Strategy."
    },
    'es': {
        // Nav
        nav_home: "Inicio",
        nav_about: "Sobre",
        nav_manifesto: "Manifiesto",
        nav_services: "Servicios",
        nav_portfolio: "Portafolio",
        nav_why_us: "Por Qué Nosotros",
        nav_founder: "Fundador",
        nav_contact: "Contacto",
        
        // Hero
        hero_title: "No creamos lo que todo el mundo ve.<br>Revelamos lo que hace que tu marca sea única.",
        hero_subtitle: "Cada marca ya tiene una identidad. Nuestro trabajo es revelarla.",
        hero_btn_services: "Nuestros Servicios",
        scroll_down: "Deslizar hacia abajo",
        
        // About
        about_pretitle: "La ID:IA",
        about_title: "Más que diseño.<br>Identidad.",
        about_lead: "ID:IA Marketing Visual es un estudio de diseño y branding premium dedicado a revelar la esencia única de cada marca. Creemos que la identidad no es algo que se inventa, sino algo que se descubre y se pule.",
        about_body: "Desarrollamos marcas inteligentes, elegantes y seguras. Nuestro proceso une sensibilidad estética, rigor técnico y estrategia de mercado. A través de soluciones exclusivas, creamos puntos de contacto que comunican autoridad y diferencian su negocio en un mercado saturado.",
        service_chip1: "Identidad Visual",
        service_chip2: "Diseño de Logotipo",
        service_chip3: "Sitios Web Profesionales",
        service_chip4: "Branding",
        service_chip5: "Diseño de Marketing",
        service_chip6: "Estratégia Creativa",
        
        // Manifesto
        manifesto_pretitle: "Nuestro Manifiesto",
        manifesto_line1: "\"Creemos que cada gran marca ya tiene una identidad.",
        manifesto_line2: "No empezamos con software.",
        manifesto_line3: "Empezamos con la observación.",
        manifesto_line4: "No seguimos tendencias.",
        manifesto_line5: "Buscamos significado.",
        manifesto_line6: "No creamos lo que todo el mundo ve.",
        manifesto_line7: "Revelamos lo que hace que cada marca sea única.",
        manifesto_line8: "Antes de diseñar...",
        manifesto_line9: "Aprendemos a ver.\"",
        
        // Services
        services_pretitle: "Soluciones Creativas",
        services_title: "Nuestros Servicios",
        service_title_1: "Identidad Visual",
        service_desc_1: "Creación de sistemas visuales completos, paletas de colores, tipografía y directrices de marca que transmiten elegancia.",
        service_title_2: "Diseño de Logotipo",
        service_desc_2: "Marcas icónicas, memorables y atemporales diseñadas a medida para sintetizar la esencia de su negocio.",
        service_title_3: "Sitios Web Profesionales",
        service_desc_3: "Desarrollo de portafolios y páginas institucionales con diseño premium, responsivas y optimizadas para SEO.",
        service_title_4: "Branding",
        service_desc_4: "Gestión de marca para alinear propósito, comunicación visual y posicionamiento estratégico para su negocio.",
        service_title_5: "Diseño de Marketing",
        service_desc_5: "Materiales corporativos digitales o impresos de alto nivel para campañas que convierten y valoran la marca.",
        service_title_6: "Consultoría Creativa",
        service_desc_6: "Análisis creativo y dirección estratégica para alinear su expresión estética con los objetivos del negocio.",
        
        // Portfolio
        portfolio_pretitle: "Nuestro Trabajo",
        portfolio_title: "Proyectos Destacados",
        port_tag_web: "Diseño Web",
        portfolio_case_text: "Viva lo extraordinario. Un sitio web a medida desarrollado para traducir más de tres décadas de excelencia en consultoría de viajes de lujo y rutas que iluminan vidas.",
        
        // Why Choose Us
        why_pretitle: "Por Qué Elegirnos",
        why_title: "Por Qué Elegirnos",
        why_title_1: "Pensamiento Creativo",
        why_desc_1: "Evitamos caminos obvios para crear soluciones originales que destacan su marca en un mercado saturado.",
        why_title_2: "Atención al Detalle",
        why_desc_2: "Cada píxel, combinación de colores y palabra está meticulosamente planificado y ejecutado con rigor.",
        why_title_3: "Diseño Premium",
        why_desc_3: "Estética sofisticada inspirada en el minimalismo editorial, la arquitectura y las marcas globales de lujo.",
        why_title_4: "Tecnología Moderna",
        why_desc_4: "Desarrollo limpio, sitios extremadamente rápidos, seguros y optimizados para todos los dispositivos.",
        why_title_5: "Proceso Centrado en el Humano",
        why_desc_5: "Escuchamos con empatía para traducir la verdadera historia de su empresa en un diseño que conecta con las personas.",
        why_title_6: "Branding Estratégico",
        why_desc_6: "No diseñamos solo por estética. Conectamos la belleza visual con los objetivos y resultados reales de negocio.",
        
        // Founder
        founder_pretitle: "El Fundador",
        founder_title: "El Arte de Observar",
        founder_quote_text: "\"Antes de diseñar, es fundamental aprender a ver las sutilezas que son invisibles en el ajetreado día a día.\"",
        founder_bio_1: "Desarrollé mi filosofía creativa a lo largo de años dedicados a la fotografía profesional. Mi mayor inspiración siempre ha sido observar los pequeños detalles que la mayoría de la gente ignora en su rápida rutina: la refracción de la luz, la geometría de las sombras y la verdad oculta entre líneas.",
        founder_bio_2: "Esta sensibilidad visual y atención minuciosa a lo que es invisible a primera vista guían ahora cada proyecto que realizamos en ID:IA Marketing Visual. Creemos que la verdadera belleza y fuerza de una marca residen en los detalles que revelan su verdad más profunda. No creamos identidades artificiales; revelamos la esencia auténtica que ya existía en ella.",
        
        // CTA & Contact & Footer
        cta_title: "¿Listo para revelar la identidad de tu marca?",
        contact_phone_label: "Teléfono & WhatsApp",
        contact_insta_label: "Síguenos",
        contact_email_label: "Correo Corporativo",
        footer_tagline: "\"Más que diseño. Identidad.\"",
        footer_quote1: "\"Antes de diseñar... aprendemos a ver.\"",
        footer_quote2: "\"Toda identidad ya existe. Nuestro trabajo es revelarla.\"",
        footer_copy: "© 2026 ID:IA Marketing Visual. Todos los derechos reservados.",
        
        // SEO
        seo_title: "ID:IA Marketing Visual — Más que diseño. Identidad.",
        seo_desc: "ID:IA Marketing Visual. No creamos lo que todo el mundo ve. Revelamos lo que hace que tu marca sea única. Identidad Visual, Sitios Web Profesionales, Branding y Estrategia Creativa."
    }
};

/* ==========================================================================
   2. i18n Controller
   ========================================================================== */
class TranslationManager {
    constructor() {
        this.currentLang = localStorage.getItem('preferred-language') || 'pt-br';
        this.init();
    }

    init() {
        this.setLanguage(this.currentLang);
        this.setupButtons();
    }

    setupButtons() {
        const langBtns = document.querySelectorAll('.lang-btn');
        langBtns.forEach(btn => {
            // Highlight active lang btn initially
            if (btn.getAttribute('data-lang') === this.currentLang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }

            btn.addEventListener('click', (e) => {
                const targetLang = e.target.getAttribute('data-lang');
                this.setLanguage(targetLang);
            });
        });
    }

    setLanguage(lang) {
        if (!translations[lang]) return;
        this.currentLang = lang;
        localStorage.setItem('preferred-language', lang);

        // Update active class on all buttons
        const langBtns = document.querySelectorAll('.lang-btn');
        langBtns.forEach(btn => {
            if (btn.getAttribute('data-lang') === lang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Translate nodes
        const i18nElements = document.querySelectorAll('[data-i18n]');
        i18nElements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            const translation = translations[lang][key];
            if (translation) {
                // If it contains HTML elements like <br>, use innerHTML, otherwise use textContent
                if (translation.includes('<br>') || translation.includes('"')) {
                    el.innerHTML = translation;
                } else {
                    el.textContent = translation;
                }
            }
        });

        // Update HTML Lang Tag
        document.documentElement.setAttribute('lang', lang === 'pt-br' ? 'pt-BR' : lang);

        // Update SEO Meta tags dynamically
        document.title = translations[lang]['seo_title'];
        const metaDesc = document.getElementById('seo-description');
        if (metaDesc) {
            metaDesc.setAttribute('content', translations[lang]['seo_desc']);
        }
        
        // Update Open Graph metadata
        const ogTitle = document.getElementById('og-title');
        const ogDesc = document.getElementById('og-description');
        if (ogTitle) ogTitle.setAttribute('content', translations[lang]['seo_title']);
        if (ogDesc) ogDesc.setAttribute('content', translations[lang]['seo_desc']);

        // Update Twitter card metadata
        const twTitle = document.getElementById('twitter-title');
        const twDesc = document.getElementById('twitter-description');
        if (twTitle) twTitle.setAttribute('content', translations[lang]['seo_title']);
        if (twDesc) twDesc.setAttribute('content', translations[lang]['seo_desc']);
    }
}

/* ==========================================================================
   3. Interactive Particle Canvas Background (Hero)
   ========================================================================== */
class ParticleBackground {
    constructor() {
        this.canvas = document.getElementById('hero-canvas');
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.mouse = { x: null, y: null, radius: 150 };
        this.init();
    }

    init() {
        this.resize();
        this.createParticles();
        this.bindEvents();
        this.animate();
    }

    resize() {
        this.width = this.canvas.width = this.canvas.offsetWidth;
        this.height = this.canvas.height = this.canvas.offsetHeight;
    }

    bindEvents() {
        window.addEventListener('resize', () => {
            this.resize();
            this.createParticles();
        });

        window.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            this.mouse.x = e.clientX - rect.left;
            this.mouse.y = e.clientY - rect.top;
        });

        window.addEventListener('mouseleave', () => {
            this.mouse.x = null;
            this.mouse.y = null;
        });
    }

    createParticles() {
        this.particles = [];
        // Scale number of particles based on screen width
        const numberOfParticles = Math.floor((this.width * this.height) / 18000);
        const cappedParticles = Math.min(numberOfParticles, 70); // cap to keep performance buttery smooth

        for (let i = 0; i < cappedParticles; i++) {
            const size = Math.random() * 1.5 + 0.5;
            const x = Math.random() * (this.width - size * 2) + size;
            const y = Math.random() * (this.height - size * 2) + size;
            const directionX = (Math.random() - 0.5) * 0.4;
            const directionY = (Math.random() - 0.5) * 0.4;
            // High-end agency colors
            const color = Math.random() > 0.5 ? 'rgba(37, 99, 235, 0.4)' : 'rgba(109, 40, 217, 0.4)';

            this.particles.push({ x, y, directionX, directionY, size, color });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.width, this.height);

        for (let i = 0; i < this.particles.length; i++) {
            const p = this.particles[i];
            
            // Mouse Interaction (subtle magnetic repel effect)
            if (this.mouse.x !== null && this.mouse.y !== null) {
                const dx = p.x - this.mouse.x;
                const dy = p.y - this.mouse.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < this.mouse.radius) {
                    const force = (this.mouse.radius - distance) / this.mouse.radius;
                    p.x += (dx / distance) * force * 1.5;
                    p.y += (dy / distance) * force * 1.5;
                }
            }

            // Move particle
            p.x += p.directionX;
            p.y += p.directionY;

            // Bounce off edges
            if (p.x < 0 || p.x > this.width) p.directionX = -p.directionX;
            if (p.y < 0 || p.y > this.height) p.directionY = -p.directionY;

            // Draw particle
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2, false);
            this.ctx.fillStyle = p.color;
            this.ctx.fill();
        }

        // Draw connecting lines between close particles
        this.connect();
        requestAnimationFrame(() => this.animate());
    }

    connect() {
        const maxDistance = 140;
        for (let a = 0; a < this.particles.length; a++) {
            for (let b = a + 1; b < this.particles.length; b++) {
                const p1 = this.particles[a];
                const p2 = this.particles[b];
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < maxDistance) {
                    // Line opacity fades as distance increases
                    const opacity = (1 - (distance / maxDistance)) * 0.12;
                    this.ctx.strokeStyle = `rgba(255, 255, 255, ${opacity})`;
                    this.ctx.lineWidth = 0.5;
                    this.ctx.beginPath();
                    this.ctx.moveTo(p1.x, p1.y);
                    this.ctx.lineTo(p2.x, p2.y);
                    this.ctx.stroke();
                }
            }
        }
    }
}

/* ==========================================================================
   4. Scroll Animations & Effects (Observer & Parallax)
   ========================================================================== */
class AnimationManager {
    constructor() {
        this.initHeroParallax();
        this.initRevealObserver();
        this.initHeaderScroll();
        this.initSmoothScrollNavigation();
        this.initScrollProgress();
    }

    initScrollProgress() {
        const progressBar = document.getElementById('scroll-progress');
        if (!progressBar) return;
        window.addEventListener('scroll', () => {
            const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = scrollHeight > 0 ? (window.scrollY / scrollHeight) : 0;
            progressBar.style.transform = `scaleX(${scrolled.toFixed(3)})`;
        });
    }

    initHeroParallax() {
        const heroBg = document.getElementById('hero-bg-image');
        if (!heroBg) return;

        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            if (scrollY < window.innerHeight) {
                heroBg.style.transform = `translate3d(0, ${(scrollY * 0.25).toFixed(1)}px, 0)`;
            }
        });
    }

    initRevealObserver() {
        // Observers for standard elements (about, services grid, why us, manifesto lines, etc)
        const revealElements = document.querySelectorAll('.scroll-reveal, .reveal-slide-up, .reveal-line');
        
        const observerOptions = {
            root: null,
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        };

        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target); // Animates only once
                }
            });
        }, observerOptions);

        revealElements.forEach(el => revealObserver.observe(el));
    }

    initHeaderScroll() {
        const header = document.querySelector('.main-header');
        if (!header) return;

        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    initSmoothScrollNavigation() {
        const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link, .footer-nav-link');
        const sections = document.querySelectorAll('section');

        // Smooth scroll for nav clicks
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const targetId = link.getAttribute('href');
                if (targetId.startsWith('#')) {
                    e.preventDefault();
                    const targetSection = document.querySelector(targetId);
                    if (targetSection) {
                        const headerOffset = 80;
                        const elementPosition = targetSection.getBoundingClientRect().top;
                        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                        window.scrollTo({
                            top: offsetPosition,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });

        // Update active nav link on scroll
        window.addEventListener('scroll', () => {
            let current = '';
            const scrollPos = window.scrollY + 120; // threshold offset

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                
                if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });
    }
}

/* ==========================================================================
   5. Interactive Mouse-Move Glow & Card Tilts
   ========================================================================== */
class CardInteractions {
    constructor() {
        this.cards = document.querySelectorAll('.service-card, .founder-window');
        this.initGlow();
        this.initTilt();
    }

    initGlow() {
        this.cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);
            });
        });
    }

    initTilt() {
        this.cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const cardWidth = rect.width;
                const cardHeight = rect.height;
                const centerX = rect.left + cardWidth / 2;
                const centerY = rect.top + cardHeight / 2;
                
                const mouseX = e.clientX - centerX;
                const mouseY = e.clientY - centerY;
                
                // Fine-tune rotate parameters for a extremely subtle and luxury tilt
                const rotateX = (-1.5 * (mouseY / (cardHeight / 2))).toFixed(2);
                const rotateY = (1.5 * (mouseX / (cardWidth / 2))).toFixed(2);

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
            });
        });
    }
}

/* ==========================================================================
   6. Mobile Menu Overlay Manager
   ========================================================================== */
class MobileMenuManager {
    constructor() {
        this.toggleBtn = document.getElementById('mobile-toggle');
        this.menu = document.getElementById('mobile-menu');
        this.links = document.querySelectorAll('.mobile-nav-link');
        this.isOpen = false;
        
        if (this.toggleBtn && this.menu) {
            this.init();
        }
    }

    init() {
        this.toggleBtn.addEventListener('click', () => this.toggleMenu());
        
        // Close menu on link clicks
        this.links.forEach(link => {
            link.addEventListener('click', () => this.closeMenu());
        });

        // Close menu on escape key
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) {
                this.closeMenu();
            }
        });
    }

    toggleMenu() {
        this.isOpen = !this.isOpen;
        this.toggleBtn.classList.toggle('open', this.isOpen);
        this.menu.classList.toggle('open', this.isOpen);
        this.toggleBtn.setAttribute('aria-expanded', this.isOpen.toString());
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = this.isOpen ? 'hidden' : '';
    }

    closeMenu() {
        this.isOpen = false;
        this.toggleBtn.classList.remove('open');
        this.menu.classList.remove('open');
        this.toggleBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }
}

/* ==========================================================================
   7. Advanced Technological Interactivity Classes
   ========================================================================== */

/**
 * Magnetic Button Effect
 * Pulls elements sutilmente towards the mouse cursor
 */
class MagneticEffect {
    constructor() {
        this.elements = document.querySelectorAll('[data-magnetic]');
        if (window.innerWidth > 768) {
            this.init();
        }
    }

    init() {
        this.elements.forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - (rect.left + rect.width / 2);
                const y = e.clientY - (rect.top + rect.height / 2);

                // Pull factor (0.35 offset translates to 35% movement towards mouse)
                el.style.transform = `translate3d(${x * 0.35}px, ${y * 0.35}px, 0)`;

                // Pull icon/text inside button sutilmente less (creates 3D parallax feel)
                const inner = el.querySelector('span, svg');
                if (inner) {
                    inner.style.transform = `translate3d(${x * 0.15}px, ${y * 0.15}px, 0)`;
                }
            });

            el.addEventListener('mouseleave', () => {
                el.style.transform = 'translate3d(0, 0, 0)';
                const inner = el.querySelector('span, svg');
                if (inner) {
                    inner.style.transform = 'translate3d(0, 0, 0)';
                }
            });
        });
    }
}

/**
 * Text Decrypt Effect
 * Scrambles characters on hover for a futuristic feel
 */
class DecryptEffect {
    constructor() {
        this.links = document.querySelectorAll('.nav-link, .footer-nav-link');
        this.chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&';
        this.init();
    }

    init() {
        this.links.forEach(link => {
            let originalText = '';
            let isAnimating = false;

            link.addEventListener('mouseenter', () => {
                if (isAnimating) return;
                isAnimating = true;
                originalText = link.textContent.trim();
                let iterations = 0;

                const interval = setInterval(() => {
                    link.textContent = originalText
                        .split('')
                        .map((char, index) => {
                            if (char === ' ') return ' ';
                            if (index < iterations) {
                                return originalText[index];
                            }
                            return this.chars[Math.floor(Math.random() * this.chars.length)];
                        })
                        .join('');

                    if (iterations >= originalText.length) {
                        clearInterval(interval);
                        link.textContent = originalText;
                        isAnimating = false;
                    }
                    iterations += 1/3;
                }, 30);
            });
        });
    }
}

/**
 * Custom Fluid Cursor
 * Custom mouse cursor following the mouse with lerp spring physics
 */
class CustomCursor {
    constructor() {
        this.dot = document.getElementById('cursor-dot');
        this.outline = document.getElementById('cursor-outline');
        if (!this.dot || !this.outline) return;

        this.mouseX = 0;
        this.mouseY = 0;
        this.cursorX = 0;
        this.cursorY = 0;

        if (window.innerWidth > 768) {
            this.init();
        }
    }

    init() {
        // Track mouse position
        document.addEventListener('mousemove', (e) => {
            this.mouseX = e.clientX;
            this.mouseY = e.clientY;

            // Instantly position the small dot
            this.dot.style.left = `${this.mouseX}px`;
            this.dot.style.top = `${this.mouseY}px`;
        });

        // Loop to animate the outline with inertia (linear interpolation)
        const render = () => {
            const lerpFactor = 0.12;
            this.cursorX += (this.mouseX - this.cursorX) * lerpFactor;
            this.cursorY += (this.mouseY - this.cursorY) * lerpFactor;

            this.outline.style.left = `${this.cursorX}px`;
            this.outline.style.top = `${this.cursorY}px`;

            requestAnimationFrame(render);
        };
        requestAnimationFrame(render);

        // Hover expand classes for links and interactive targets
        const targets = document.querySelectorAll('a, button, .service-card, .founder-window, [data-magnetic], .lang-btn');
        targets.forEach(el => {
            el.addEventListener('mouseenter', () => {
                this.dot.classList.add('hovered');
                this.outline.classList.add('hovered');
            });
            el.addEventListener('mouseleave', () => {
                this.dot.classList.remove('hovered');
                this.outline.classList.remove('hovered');
            });
        });
    }
}

/* ==========================================================================
   8. Application Bootstrapper
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize translation manager (loads preferences, maps nodes, updates meta titles)
    const translationManager = new TranslationManager();

    // 2. Initialize interactive floating particle constellation
    new ParticleBackground();

    // 3. Initialize scroll-reveal observers and headers transitions
    new AnimationManager();

    // 4. Initialize premium mouse glows & card tilts
    new CardInteractions();

    // 5. Initialize hamburger toggle and responsive menu overlay
    new MobileMenuManager();

    // 6. Initialize magnetic pulls on buttons
    new MagneticEffect();

    // 7. Initialize letter decrypt scramble on menu links
    new DecryptEffect();

    // 8. Initialize fluid cursor trail
    new CustomCursor();

    // 9. Force initial trigger for Hero reveal-slide-up elements on page ready
    setTimeout(() => {
        const heroElements = document.querySelectorAll('.hero-section .reveal-slide-up');
        heroElements.forEach(el => el.classList.add('active'));
    }, 100);
});
