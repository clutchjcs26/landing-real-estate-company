const CURRENCIES = {
    AOA: { rate: 1, fmt: (v) => `${Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")} Kz` },
    USD: { rate: 1 / 920, fmt: (v) => `US$ ${Math.round(v).toLocaleString("en-US")}` },
    EUR: { rate: 1 / 1000, fmt: (v) => `€ ${Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")}` },
    BRL: { rate: 1 / 160, fmt: (v) => `R$ ${Math.round(v).toLocaleString("pt-BR")}` },
};

const TRANSLATIONS = {
    pt: {
        pageTitle: "Áurea Imobiliária — Arquitetura & Alto Padrão · Luanda",
        "brand.sub": "Private Real Estate · Luanda",
        "nav.portfolio": "Coleção",
        "nav.concierge": "Concierge",
        "nav.visit": "Visita Privada",
        "header.cta": "Agendar Visita ↗",
        "header.ctaMobile": "Agendar no WhatsApp",
        "hero.status": "TALATONA · ILHA DE LUANDA · MIRAMAR",
        "hero.dossier": "Ver Dossier →",
        "hero.explore": "Coleção (06)",
        "modal.book": "Agendar Visita para este Imóvel →",
        "list.eyebrow": "Coleção Privada · 2026",
        "list.title": "Arquitetura rara,<br><em>selecionada a rigor.</em>",
        "filter.all": "Todos (06)",
        "filter.sale": "Venda",
        "filter.rent": "Arrendamento",
        "conc.eyebrow": "Private Advisory · Luanda & Diáspora",
        "conc.title": "Discrição absoluta da visita <em>até à escritura.</em>",
        "conc.s1.t": "Auditoria Documental",
        "conc.s1.d": "Todos os imóveis apresentados possuem registo predial e certidão validados antes da primeira visita.",
        "conc.s2.t": "Tour em Vídeo HD",
        "conc.s2.d": "Investidores em Portugal, Brasil ou Europa podem inspecionar cada divisão ao vivo por videochamada.",
        "conc.s3.t": "Negociação Discreta",
        "conc.s3.d": "Acompanhamento jurídico e contratual confidencial do primeiro contacto até à entrega das chaves.",
        "visit.eyebrow": "Atendimento Privado · WhatsApp",
        "visit.title": "Agende a sua visita <em>em total discrição.</em>",
        "visit.lead": "Selecione o imóvel de interesse e o formato de visita para receber plantas, fotografias em alta resolução e agenda disponível no WhatsApp.",
        "visit.selectedLabel": "IMÓVEL EM CONSULTA",
        "form.kicker": "DOSSIER & VISITA",
        "form.heading": "Pedido de visita privada",
        "form.nameLabel": "Nome completo",
        "form.namePlaceholder": "Ex.: Miguel Andrade",
        "form.propLabel": "Imóvel de interesse",
        "form.modeLabel": "Formato da visita",
        "form.inPerson": "Presencial Privada",
        "form.video": "Tour em Vídeo HD",
        "form.whenLabel": "Disponibilidade",
        "form.week": "Esta semana",
        "form.weekend": "Fim de semana",
        "form.nextWeek": "Próxima semana",
        "form.submit": "Solicitar Dossier no WhatsApp",
        "footer.credit": 'Demo interativa por <a href="https://clutchjcs26.github.io/portfolio/" target="_blank" rel="noopener noreferrer">Clutch.jcs Solutions</a>',
        dossierBtn: "Dossier",
        visitBtn: "Visitar →",
        perMonth: "/mês",
        errName: "Indica o teu nome completo para solicitar o dossier.",
        okWa: "A abrir o WhatsApp com o pedido pronto...",
        waHead: "Olá Áurea Imobiliária! Gostaria de receber o dossier e agendar visita para:",
        waClient: "Cliente",
        waProp: "Imóvel",
        waMode: "Formato",
        waWhen: "Disponibilidade",
        waPrice: "Valor referência",
    },
    en: {
        pageTitle: "Áurea Real Estate — Architectural Living · Luanda",
        "brand.sub": "Private Real Estate · Luanda",
        "nav.portfolio": "Collection",
        "nav.concierge": "Concierge",
        "nav.visit": "Private Tour",
        "header.cta": "Private Tour ↗",
        "header.ctaMobile": "Book on WhatsApp",
        "hero.status": "TALATONA · ILHA DE LUANDA · MIRAMAR",
        "hero.dossier": "View Dossier →",
        "hero.explore": "Collection (06)",
        "modal.book": "Book Tour for this Property →",
        "list.eyebrow": "Private Collection · 2026",
        "list.title": "Rare architecture,<br><em>curated with rigor.</em>",
        "filter.all": "All (06)",
        "filter.sale": "For Sale",
        "filter.rent": "For Lease",
        "conc.eyebrow": "Private Advisory · Luanda & Diaspora",
        "conc.title": "Total discretion from private tour <em>to deed handover.</em>",
        "conc.s1.t": "Verified Documentation",
        "conc.s1.d": "Every listing undergoes full land-registry and title verification prior to your private showing.",
        "conc.s2.t": "Live HD Video Tours",
        "conc.s2.d": "International buyers in Europe, Brazil, or the US can inspect every room live with a senior advisor.",
        "conc.s3.t": "Discreet Advisory",
        "conc.s3.d": "Confidential legal and contractual guidance from initial dossier to key handover.",
        "visit.eyebrow": "Private Advisory · WhatsApp",
        "visit.title": "Schedule your tour <em>in full discretion.</em>",
        "visit.lead": "Select your property of interest and preferred viewing format to receive floor plans and available slots on WhatsApp.",
        "visit.selectedLabel": "SELECTED PROPERTY",
        "form.kicker": "DOSSIER & VIEWING",
        "form.heading": "Request private viewing",
        "form.nameLabel": "Full name",
        "form.namePlaceholder": "e.g., James Monteiro",
        "form.propLabel": "Property of interest",
        "form.modeLabel": "Viewing format",
        "form.inPerson": "Private In-Person Tour",
        "form.video": "Live HD Video Tour",
        "form.whenLabel": "Availability",
        "form.week": "This week",
        "form.weekend": "Weekend",
        "form.nextWeek": "Next week",
        "form.submit": "Request Dossier on WhatsApp",
        "footer.credit": 'Interactive demo by <a href="https://clutchjcs26.github.io/portfolio/" target="_blank" rel="noopener noreferrer">Clutch.jcs Solutions</a>',
        dossierBtn: "Dossier",
        visitBtn: "Tour →",
        perMonth: "/mo",
        errName: "Please enter your full name to request the dossier.",
        okWa: "Opening WhatsApp with your private viewing request...",
        waHead: "Hi Áurea Real Estate! I would like the dossier and to schedule a viewing for:",
        waClient: "Client",
        waProp: "Property",
        waMode: "Format",
        waWhen: "Availability",
        waPrice: "Reference price",
    },
};

const PROPERTIES = [
    { id: "villa-talatona", type: "sale", priceAoa: 320000000, loc: "Talatona, Luanda", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1600&q=85", pt: { badge: "Venda", name: "Villa Contemporânea T4", specs: "4 Suítes · Piscina · 420 m²", desc: "Residência arquitetónica em condomínio fechado de referência com piscina privativa, jardim paisagístico e segurança 24h." }, en: { badge: "For Sale", name: "Contemporary 4BR Villa", specs: "4 En-suites · Pool · 420 m²", desc: "Architectural residence inside a premier gated estate with private pool, landscaped gardens, and 24/7 security." } },
    { id: "penthouse-ilha", type: "sale", priceAoa: 460000000, loc: "Ilha de Luanda", img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=85", pt: { badge: "Venda", name: "Penthouse Vista Mar", specs: "3 Suítes · Terraço 360° · 310 m²", desc: "Terraço panorâmico sobre a baía de Luanda, acabamentos em pedra natural e elevador privativo." }, en: { badge: "For Sale", name: "Oceanview Penthouse", specs: "3 En-suites · 360° Terrace · 310 m²", desc: "Panoramic terrace over Luanda bay, bespoke stone finishes, and private elevator access." } },
    { id: "miramar-t3", type: "rent", priceAoa: 2400000, loc: "Miramar, Luanda", img: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1600&q=85", pt: { badge: "Arrendamento", name: "Apartamento Executivo T3", specs: "Mobilado · Garagem · 210 m²", desc: "Pronto a habitar com vista privilegiada, ginásio residente, gerador industrial e receção 24 horas." }, en: { badge: "For Lease", name: "Executive 3BR Residence", specs: "Furnished · Garage · 210 m²", desc: "Move-in ready diplomatic suite with bay views, fitness lounge, 24h power, and concierge." } },
    { id: "alvalade-loft", type: "rent", priceAoa: 1650000, loc: "Alvalade, Luanda", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85", pt: { badge: "Arrendamento", name: "Residência Duplex T2", specs: "Varanda · Gerador 24h · 155 m²", desc: "Duplex luminoso em rua calma de Alvalade com cozinha equipada e estacionamento privativo." }, en: { badge: "For Lease", name: "Duplex 2BR Suite", specs: "Balcony · 24h Power · 155 m²", desc: "Sunlit duplex on a quiet Alvalade street with fitted kitchen and private parking." } },
    { id: "office-ingombota", type: "rent", priceAoa: 3800000, loc: "Ingombota, Luanda", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85", pt: { badge: "Arrendamento · Corporativo", name: "Piso Empresarial Premium", specs: "Open Space · 6 Lugares · 290 m²", desc: "Piso técnico classe A no centro financeiro com fibra redundante, sala de conselho e segurança biométrica." }, en: { badge: "For Lease · Commercial", name: "Prime Corporate Floor", specs: "Open Plan · 6 Parking · 290 m²", desc: "Class-A executive floor in the financial district with redundant fiber, boardroom, and biometric access." } },
    { id: "condo-talatona", type: "sale", priceAoa: 185000000, loc: "Talatona, Luanda", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85", pt: { badge: "Venda", name: "Moradia Jardim T3", specs: "Condomínio Fechado · 260 m²", desc: "Moradia familiar de linhas limpas com quintal verdejante e acesso rápido a colégios internacionais." }, en: { badge: "For Sale", name: "Garden 3BR Townhouse", specs: "Gated Estate · 260 m²", desc: "Clean-lined family townhouse with private garden minutes from international schools." } },
];

const HERO_IDS = ["villa-talatona", "penthouse-ilha", "miramar-t3"];
const params = new URLSearchParams(window.location.search);
let currentLang = params.get("lang") === "en" ? "en" : "pt";
let currentCur = CURRENCIES[params.get("cur")?.toUpperCase()] ? params.get("cur").toUpperCase() : "AOA";
let heroIdx = 0;
let slideSlot = "a";
let activePropId = "villa-talatona";
let currentFilter = "all";
let modalPropId = "villa-talatona";
let hasInitializedLang = false;

function formatPrice(aoa, isRent = false) { const c = CURRENCIES[currentCur]; return `${c.fmt(aoa * c.rate)}${isRent ? TRANSLATIONS[currentLang].perMonth : ""}`; }

/* Edge-to-Edge Cinema Hero */
function setHeroSlide(idx, animate = true) {
    heroIdx = (idx + HERO_IDS.length) % HERO_IDS.length;
    const p = PROPERTIES.find((x) => x.id === HERO_IDS[heroIdx]);
    const copy = p[currentLang];
    document.getElementById("estate-counter").textContent = `0${heroIdx + 1} / 0${HERO_IDS.length}`;
    document.getElementById("estate-badge").textContent = `${copy.badge} · ${p.loc} · ${copy.specs}`;
    document.getElementById("estate-title").textContent = copy.name;
    document.getElementById("estate-price").textContent = formatPrice(p.priceAoa, p.type === "rent");

    const cur = slideSlot === "a" ? document.getElementById("estate-slide-a") : document.getElementById("estate-slide-b");
    const next = slideSlot === "a" ? document.getElementById("estate-slide-b") : document.getElementById("estate-slide-a");
    if (animate && cur.src !== p.img) {
        next.src = p.img;
        cur.classList.remove("is-active");
        next.classList.add("is-active");
        slideSlot = slideSlot === "a" ? "b" : "a";
    } else { cur.src = p.img; }

    document.querySelectorAll(".g-dot").forEach((d, i) => d.classList.toggle("is-active", i === heroIdx));
}
document.getElementById("hero-prev").addEventListener("click", () => setHeroSlide(heroIdx - 1, true));
document.getElementById("hero-next").addEventListener("click", () => setHeroSlide(heroIdx + 1, true));
document.querySelectorAll(".g-dot").forEach((d) => d.addEventListener("click", () => setHeroSlide(Number(d.dataset.stage), true)));
document.getElementById("estate-open-modal").addEventListener("click", () => openModal(HERO_IDS[heroIdx]));

/* Quick-View Property Modal */
const modalEl = document.getElementById("prop-modal");
const modalBackdrop = document.getElementById("modal-backdrop");
function openModal(id) {
    const p = PROPERTIES.find((x) => x.id === id) || PROPERTIES[0];
    modalPropId = p.id;
    const copy = p[currentLang];
    document.getElementById("modal-img").src = p.img;
    document.getElementById("modal-img").alt = copy.name;
    document.getElementById("modal-badge").textContent = `${copy.badge} · ${p.loc}`;
    document.getElementById("modal-title").textContent = copy.name;
    document.getElementById("modal-price").textContent = formatPrice(p.priceAoa, p.type === "rent");
    document.getElementById("modal-specs").textContent = copy.specs;
    document.getElementById("modal-desc").textContent = copy.desc;
    modalBackdrop.hidden = false;
    if (!modalEl.open) modalEl.show();
    document.body.classList.add("drawer-open");
}
function closeModal() {
    if (modalEl.open) modalEl.close();
    modalBackdrop.hidden = true;
    document.body.classList.remove("drawer-open");
}
document.getElementById("modal-close").addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);
document.getElementById("modal-book-btn").addEventListener("click", () => {
    closeModal();
    syncSelectedProp(modalPropId, true);
});

/* Asymmetric Architectural Gallery */
const galleryEl = document.getElementById("property-gallery");
const propSelectEl = document.getElementById("v-prop");
const selectedPropDisplay = document.getElementById("selected-prop-display");
function populateSelect() {
    propSelectEl.innerHTML = PROPERTIES.map((p) => `<option value="${p.id}">${p[currentLang].name} — ${p.loc}</option>`).join("");
    propSelectEl.value = activePropId;
}
function syncSelectedProp(id, scrollToForm = false) {
    activePropId = id;
    propSelectEl.value = id;
    const p = PROPERTIES.find((x) => x.id === id) || PROPERTIES[0];
    selectedPropDisplay.textContent = `${p[currentLang].name} · ${formatPrice(p.priceAoa, p.type === "rent")}`;
    if (scrollToForm) {
        revealTargetSection("#visita");
        document.getElementById("visita").scrollIntoView({ behavior: "smooth" });
    }
}
propSelectEl.addEventListener("change", () => syncSelectedProp(propSelectEl.value, false));

function renderGallery() {
    const dict = TRANSLATIONS[currentLang];
    let visibleIdx = 0;
    galleryEl.innerHTML = PROPERTIES.map((p) => {
        const hidden = currentFilter !== "all" && p.type !== currentFilter;
        const isFeatured = !hidden && visibleIdx === 0;
        if (!hidden) visibleIdx++;
        return `
            <article class="arch-card${isFeatured ? " arch-card--featured" : ""}${hidden ? " is-hidden" : ""}">
                <div class="arch-media">
                    <img src="${p.img}" alt="${p[currentLang].name}" loading="lazy">
                    <span class="arch-badge">${p[currentLang].badge}</span>
                </div>
                <div class="arch-body">
                    <div>
                        <span class="arch-loc">${p.loc}</span>
                        <h3>${p[currentLang].name}</h3>
                        <p class="arch-specs">${p[currentLang].specs}</p>
                    </div>
                    <div class="arch-foot">
                        <strong class="arch-price">${formatPrice(p.priceAoa, p.type === "rent")}</strong>
                        <div class="arch-actions">
                            <button type="button" class="arch-btn" data-dossier="${p.id}">${dict.dossierBtn}</button>
                            <button type="button" class="arch-btn arch-btn--fill" data-visit="${p.id}">${dict.visitBtn}</button>
                        </div>
                    </div>
                </div>
            </article>
        `;
    }).join("");

    galleryEl.querySelectorAll("[data-dossier]").forEach((b) => b.addEventListener("click", () => openModal(b.dataset.dossier)));
    galleryEl.querySelectorAll("[data-visit]").forEach((b) => b.addEventListener("click", () => syncSelectedProp(b.dataset.visit, true)));
}

document.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
        currentFilter = tab.dataset.filter;
        document.querySelectorAll(".filter-tab").forEach((t) => { t.classList.toggle("is-active", t === tab); t.setAttribute("aria-pressed", String(t === tab)); });
        renderGallery();
        if (window.gsap && !reducedMotion) {
            gsap.fromTo(".arch-card:not(.is-hidden)", { y: 10, opacity: 0.65 }, { y: 0, opacity: 1, duration: 0.26, stagger: 0.04, ease: "power2.out", overwrite: "auto" });
        }
    });
});

const curDesktop = document.getElementById("currency-select");
const curMobile = document.getElementById("currency-select-mobile");
function setCurrency(cur) { if (!CURRENCIES[cur]) return; currentCur = cur; curDesktop.value = cur; curMobile.value = cur; setHeroSlide(heroIdx, false); renderGallery(); syncSelectedProp(activePropId, false); }
curDesktop.addEventListener("change", () => setCurrency(curDesktop.value));
curMobile.addEventListener("change", () => setCurrency(curMobile.value));

function setLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    if (hasInitializedLang) document.body.classList.add("lang-switched");
    currentLang = lang;
    const dict = TRANSLATIONS[lang];
    document.documentElement.lang = lang === "pt" ? "pt-AO" : "en";
    document.title = dict.pageTitle;
    document.querySelectorAll("[data-i18n]").forEach((el) => { if (dict[el.dataset.i18n]) el.textContent = dict[el.dataset.i18n]; });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => { if (dict[el.dataset.i18nHtml]) el.innerHTML = dict[el.dataset.i18nHtml]; });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { if (dict[el.dataset.i18nPlaceholder]) el.setAttribute("placeholder", dict[el.dataset.i18nPlaceholder]); });
    document.querySelectorAll(".lang-btn").forEach((b) => { b.classList.toggle("is-active", b.dataset.lang === lang); b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    populateSelect();
    setHeroSlide(heroIdx, false);
    renderGallery();
    syncSelectedProp(activePropId, false);
    revealInView();
    hasInitializedLang = true;
}
document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => setLanguage(b.dataset.lang)));

const visitForm = document.getElementById("visit-form");
const formStatus = document.getElementById("form-status");
visitForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const dict = TRANSLATIONS[currentLang];
    const name = visitForm.elements.name.value.trim();
    formStatus.classList.remove("is-error");
    if (!name) { formStatus.textContent = dict.errName; formStatus.classList.add("is-error"); return; }
    const p = PROPERTIES.find((x) => x.id === visitForm.elements.property.value) || PROPERTIES[0];
    const msg = `${dict.waHead}\n\n${dict.waClient}: ${name}\n${dict.waProp}: ${p[currentLang].name} (${p.loc})\n${dict.waPrice}: ${formatPrice(p.priceAoa, p.type === "rent")}\n${dict.waMode}: ${visitForm.elements.mode.value}\n${dict.waWhen}: ${visitForm.elements.when.value}`;
    formStatus.textContent = dict.okWa;
    window.open(`https://wa.me/244959863822?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
});

const progressBar = document.getElementById("scroll-progress");
const siteHeader = document.getElementById("top");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches && !reducedMotion;
const revealEls = Array.from(document.querySelectorAll(".reveal"));
function revealInView() {
    const threshold = window.innerHeight * 1.02;
    revealEls.forEach((el) => { if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top <= threshold) el.classList.add("is-visible"); });
}
function revealTargetSection(hash) {
    if (!hash || hash === "#") return;
    const t = document.querySelector(hash);
    if (t) {
        const limitY = t.getBoundingClientRect().top + window.scrollY + window.innerHeight;
        revealEls.forEach((el) => { if (el.getBoundingClientRect().top + window.scrollY <= limitY || t.contains(el)) el.classList.add("is-visible"); });
    }
    setTimeout(revealInView, 150);
}
window.addEventListener("scroll", () => {
    const st = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = max > 0 ? `${(st / max) * 100}%` : "0%";
    siteHeader.classList.toggle("is-scrolled", st > 24);
    revealInView();
}, { passive: true });
if ("IntersectionObserver" in window && !reducedMotion) {
    const obs = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); obs.unobserve(en.target); } }), { threshold: 0.01, rootMargin: "0px 0px 40px 0px" });
    revealEls.forEach((el) => obs.observe(el));
} else { revealEls.forEach((el) => el.classList.add("is-visible")); }
window.addEventListener("hashchange", () => revealTargetSection(window.location.hash));

const menuToggle = document.getElementById("menu-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");
const drawerBackdrop = document.getElementById("drawer-backdrop");
const drawerClose = document.getElementById("drawer-close");
function openDrawer() { mobileDrawer.classList.add("is-open"); mobileDrawer.setAttribute("aria-hidden", "false"); drawerBackdrop.hidden = false; requestAnimationFrame(() => drawerBackdrop.classList.add("is-visible")); menuToggle.setAttribute("aria-expanded", "true"); document.body.classList.add("drawer-open"); drawerClose.focus(); }
function closeDrawer() { mobileDrawer.classList.remove("is-open"); mobileDrawer.setAttribute("aria-hidden", "true"); drawerBackdrop.classList.remove("is-visible"); menuToggle.setAttribute("aria-expanded", "false"); document.body.classList.remove("drawer-open"); setTimeout(() => { if (!mobileDrawer.classList.contains("is-open")) drawerBackdrop.hidden = true; }, 240); }
menuToggle.addEventListener("click", openDrawer);
drawerClose.addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);
document.querySelectorAll("[data-drawer-close]").forEach((el) => {
    el.addEventListener("click", (e) => {
        const href = el.getAttribute("href");
        closeDrawer();
        if (href && href.startsWith("#")) {
            e.preventDefault();
            revealTargetSection(href);
            const target = document.querySelector(href);
            if (target) { history.replaceState(null, "", href); requestAnimationFrame(() => target.scrollIntoView({ behavior: "smooth" })); }
        }
    });
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { if (modalEl.open) closeModal(); if (mobileDrawer.classList.contains("is-open")) closeDrawer(); } });
window.addEventListener("resize", () => { if (window.innerWidth > 1040 && mobileDrawer.classList.contains("is-open")) closeDrawer(); });

setCurrency(currentCur);
setLanguage(currentLang);

/* Le Cercle GSAP + ScrollTrigger + Lenis Cinema Parallax */
(function initAureaMotion() {
    if (reducedMotion || !window.gsap) return;
    gsap.registerPlugin(ScrollTrigger);

    let lenis = null;
    if (window.Lenis && finePointer) {
        lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.add((t) => lenis.raf(t * 1000));
        gsap.ticker.lagSmoothing(0);
    }

    document.querySelectorAll('a[href^="#"]').forEach((a) => {
        if (a.hasAttribute("data-drawer-close")) return;
        a.addEventListener("click", (e) => {
            const hash = a.getAttribute("href");
            if (hash === "#top" || hash === "#hero") {
                e.preventDefault();
                if (lenis) {
                    lenis.scrollTo(0, { duration: 0.75, force: true });
                    setTimeout(() => { if (window.scrollY > 60) window.scrollTo(0, 0); }, 850);
                } else {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                }
                history.replaceState(null, "", "#hero");
                return;
            }
            const target = hash && hash !== "#" ? document.querySelector(hash) : null;
            if (target) {
                revealTargetSection(hash);
                if (lenis) { e.preventDefault(); lenis.scrollTo(target, { offset: -64, duration: 0.95 }); history.replaceState(null, "", hash); }
            }
        });
    });

    gsap.to(".estate-slide", { yPercent: 10, ease: "none", scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: 0.9 } });
    gsap.fromTo(".atelier-bg img", { yPercent: -7 }, { yPercent: 7, ease: "none", scrollTrigger: { trigger: "#visita", start: "top bottom", end: "bottom top", scrub: 0.9 } });
})();
