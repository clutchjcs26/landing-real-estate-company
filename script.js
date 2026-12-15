const CURRENCIES = {
    AOA: { rate: 1, fmt: (v) => `${Math.round(v).toLocaleString("pt-PT")} Kz` },
    USD: { rate: 1 / 920, fmt: (v) => `US$ ${Math.round(v).toLocaleString("en-US")}` },
    EUR: { rate: 1 / 1000, fmt: (v) => `€ ${Math.round(v).toLocaleString("pt-PT")}` },
    BRL: { rate: 1 / 160, fmt: (v) => `R$ ${Math.round(v).toLocaleString("pt-BR")}` },
};

const TRANSLATIONS = {
    pt: {
        pageTitle: "Áurea Imobiliária — Arquitetura & Alto Padrão · Luanda",
        "brand.sub": "Private Real Estate · Luanda",
        "nav.portfolio": "Portfólio",
        "nav.concierge": "Concierge",
        "nav.visit": "Visita Privada",
        "header.cta": "Agendar Visita ↗",
        "header.ctaMobile": "Agendar no WhatsApp",
        "hero.status": "Talatona · Ilha de Luanda · Miramar",
        "hero.title": '<span class="mask-line"><span class="mask-inner">Arquitetura rara,</span></span><span class="mask-line"><span class="mask-inner"><em>residências que</em></span></span><span class="mask-line"><span class="mask-inner">definem património.</span></span>',
        "hero.lead": "Curadoria privada de villas, penthouses vista mar e pisos corporativos em Luanda — com conversão imediata em 4 moedas e visita presencial ou em vídeo HD.",
        "hero.ctaPrimary": "Agendar Visita Privada",
        "hero.ctaSecondary": "Explorar Coleção",
        "hero.scroll": "Scroll para explorar",
        "stage.pick": "Pedir dossier",
        "stage.t0": "Talatona",
        "stage.t1": "Ilha",
        "stage.t2": "Miramar",
        "marquee.text": "<span>IMÓVEIS VERIFICADOS COM ESCRITURA</span><i>✦</i><span>VISITAS PRESENCIAIS &amp; VÍDEO HD</span><i>✦</i><span>COTAÇÃO LIVE EM KZ · € · US$ · R$</span><i>✦</i><span>CONCIERGE PARA DIÁSPORA &amp; INVESTIDORES</span><i>✦</i>",
        "list.eyebrow": "Coleção Privada · 2026",
        "list.title": "Seis residências raras,<br><em>selecionadas a rigor.</em>",
        "filter.all": "Todos",
        "filter.sale": "Venda",
        "filter.rent": "Arrendamento",
        "manifesto.lines": '<span>LUZ.</span><span class="serif-line">Espaço &amp; Silêncio.</span><span>VALOR PERENE.</span>',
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
        "nav.portfolio": "Portfolio",
        "nav.concierge": "Concierge",
        "nav.visit": "Private Tour",
        "header.cta": "Private Tour ↗",
        "header.ctaMobile": "Book on WhatsApp",
        "hero.status": "Talatona · Ilha de Luanda · Miramar",
        "hero.title": '<span class="mask-line"><span class="mask-inner">Rare architecture,</span></span><span class="mask-line"><span class="mask-inner"><em>residences built</em></span></span><span class="mask-line"><span class="mask-inner">for lasting legacy.</span></span>',
        "hero.lead": "Private curation of villas, oceanview penthouses, and corporate floors in Luanda — with live 4-currency pricing and in-person or HD video tours.",
        "hero.ctaPrimary": "Book Private Tour",
        "hero.ctaSecondary": "Explore Collection",
        "hero.scroll": "Scroll to explore",
        "stage.pick": "Request dossier",
        "stage.t0": "Talatona",
        "stage.t1": "Ilha",
        "stage.t2": "Miramar",
        "marquee.text": "<span>TITLE-VERIFIED PROPERTIES</span><i>✦</i><span>IN-PERSON &amp; HD VIDEO TOURS</span><i>✦</i><span>LIVE PRICING IN KZ · € · US$ · R$</span><i>✦</i><span>DIASPORA &amp; INVESTOR CONCIERGE</span><i>✦</i>",
        "list.eyebrow": "Private Collection · 2026",
        "list.title": "Six rare properties,<br><em>curated with rigor.</em>",
        "filter.all": "All",
        "filter.sale": "For Sale",
        "filter.rent": "For Lease",
        "manifesto.lines": '<span>LIGHT.</span><span class="serif-line">Space &amp; Stillness.</span><span>ENDURING VALUE.</span>',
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

const HERO_UNIVERSES = [
    { id: "villa-talatona", word: "TALATONA", edge: "#090a0d", center: "#362b1c", accent: "#d4af68", glow: "rgba(212,175,104,0.34)", priceAoa: 320000000, type: "sale", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85", pt: { idx: "01 / 03 — VENDA EXCLUSIVA", badge: "Venda · Talatona", specs: "T4 · 420 m²", title: "Villa Contemporânea Talatona", desc: "Piscina privativa, jardim paisagístico e segurança 24h em condomínio fechado." }, en: { idx: "01 / 03 — EXCLUSIVE SALE", badge: "Sale · Talatona", specs: "4BR · 420 m²", title: "Contemporary Talatona Villa", desc: "Private pool, landscaped garden, and 24/7 security in a gated estate." } },
    { id: "penthouse-ilha", word: "OCEANVIEW", edge: "#070c14", center: "#143554", accent: "#7dd3fc", glow: "rgba(125,211,252,0.3)", priceAoa: 460000000, type: "sale", img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85", pt: { idx: "02 / 03 — PENTHOUSE", badge: "Exclusivo · Ilha", specs: "T3 · 310 m²", title: "Penthouse Vista Mar", desc: "Terraço panorâmico sobre a baía de Luanda com acabamentos italianos." }, en: { idx: "02 / 03 — PENTHOUSE", badge: "Exclusive · Ilha", specs: "3BR · 310 m²", title: "Oceanview Penthouse", desc: "Panoramic terrace over Luanda bay with bespoke architectural finishes." } },
    { id: "miramar-t3", word: "MIRAMAR", edge: "#07100e", center: "#153a31", accent: "#6ee7b7", glow: "rgba(110,231,183,0.3)", priceAoa: 2400000, type: "rent", img: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85", pt: { idx: "03 / 03 — ARRENDAMENTO", badge: "Arrendamento · Miramar", specs: "T3 · Mobilado", title: "Apartamento Executivo Miramar", desc: "Pronto a habitar com vista privilegiada, ginásio e receção 24 horas." }, en: { idx: "03 / 03 — EXECUTIVE LEASE", badge: "Lease · Miramar", specs: "3BR · Furnished", title: "Miramar Executive Suite", desc: "Move-in ready residence with bay views, fitness lounge, and 24h concierge." } },
];

const PROPERTIES = [
    { id: "villa-talatona", num: "01", type: "sale", priceAoa: 320000000, loc: "Talatona, Luanda", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85", pt: { badge: "Venda", name: "Villa Contemporânea T4", specs: "4 Suítes · Piscina · 420 m²" }, en: { badge: "For Sale", name: "Contemporary 4BR Villa", specs: "4 En-suites · Pool · 420 m²" } },
    { id: "penthouse-ilha", num: "02", type: "sale", priceAoa: 460000000, loc: "Ilha de Luanda", img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=85", pt: { badge: "Venda", name: "Penthouse Vista Mar", specs: "3 Suítes · Terraço 360° · 310 m²" }, en: { badge: "For Sale", name: "Oceanview Penthouse", specs: "3 En-suites · 360° Terrace · 310 m²" } },
    { id: "miramar-t3", num: "03", type: "rent", priceAoa: 2400000, loc: "Miramar, Luanda", img: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=85", pt: { badge: "Arrendamento", name: "Apartamento Executivo T3", specs: "Mobilado · Garagem · 210 m²" }, en: { badge: "For Lease", name: "Executive 3BR Residence", specs: "Furnished · Garage · 210 m²" } },
    { id: "alvalade-loft", num: "04", type: "rent", priceAoa: 1650000, loc: "Alvalade, Luanda", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85", pt: { badge: "Arrendamento", name: "Residência Duplex T2", specs: "Varanda · Gerador 24h · 155 m²" }, en: { badge: "For Lease", name: "Duplex 2BR Suite", specs: "Balcony · 24h Power · 155 m²" } },
    { id: "office-ingombota", num: "05", type: "rent", priceAoa: 3800000, loc: "Ingombota, Luanda", img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=85", pt: { badge: "Corporativo", name: "Piso Empresarial Premium", specs: "Open Space · 6 Lugares · 290 m²" }, en: { badge: "Commercial", name: "Prime Corporate Floor", specs: "Open Plan · 6 Parking · 290 m²" } },
    { id: "condo-talatona", num: "06", type: "sale", priceAoa: 185000000, loc: "Talatona, Luanda", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85", pt: { badge: "Venda", name: "Moradia Jardim T3", specs: "Condomínio Fechado · 260 m²" }, en: { badge: "For Sale", name: "Garden 3BR Townhouse", specs: "Gated Estate · 260 m²" } },
];

const params = new URLSearchParams(window.location.search);
let currentLang = params.get("lang") === "en" ? "en" : "pt";
let currentCur = CURRENCIES[params.get("cur")?.toUpperCase()] ? params.get("cur").toUpperCase() : "AOA";
let currentStage = 0;
let activePropId = "villa-talatona";
let currentFilter = "all";
let slideSlot = "a";
let autoTimer = null;
let hasInitializedLang = false;

function formatPrice(aoa, isRent = false) {
    const c = CURRENCIES[currentCur];
    return `${c.fmt(aoa * c.rate)}${isRent ? TRANSLATIONS[currentLang].perMonth : ""}`;
}

const rootEl = document.documentElement;
const giantWordEl = document.getElementById("hero-giant-word");
function setUniverse(idx, animate = true) {
    currentStage = idx;
    const u = HERO_UNIVERSES[idx];
    const copy = u[currentLang];
    rootEl.style.setProperty("--hero-edge", u.edge);
    rootEl.style.setProperty("--hero-center", u.center);
    rootEl.style.setProperty("--accent", u.accent);
    rootEl.style.setProperty("--accent-glow", u.glow);

    if (animate && giantWordEl.textContent !== u.word) {
        giantWordEl.classList.add("is-switching");
        setTimeout(() => { giantWordEl.textContent = u.word; giantWordEl.classList.remove("is-switching"); }, 180);
    } else { giantWordEl.textContent = u.word; }

    document.getElementById("hero-index").textContent = copy.idx;
    document.getElementById("dossier-badge").textContent = copy.badge;
    document.getElementById("dossier-specs").textContent = copy.specs;
    document.getElementById("dossier-title").textContent = copy.title;
    document.getElementById("dossier-desc").textContent = copy.desc;
    document.getElementById("dossier-price").textContent = formatPrice(u.priceAoa, u.type === "rent");

    const cur = slideSlot === "a" ? document.getElementById("hero-slide-a") : document.getElementById("hero-slide-b");
    const next = slideSlot === "a" ? document.getElementById("hero-slide-b") : document.getElementById("hero-slide-a");
    if (animate && cur.src !== u.img) {
        next.classList.remove("is-exiting", "is-active");
        next.src = u.img; next.alt = copy.title; next.removeAttribute("aria-hidden");
        void next.offsetWidth;
        cur.classList.remove("is-active"); cur.classList.add("is-exiting"); cur.setAttribute("aria-hidden", "true");
        next.classList.add("is-active");
        slideSlot = slideSlot === "a" ? "b" : "a";
    } else { cur.src = u.img; cur.alt = copy.title; }

    document.querySelectorAll(".orb-item").forEach((b, i) => { b.classList.toggle("is-active", i === idx); b.setAttribute("aria-selected", String(i === idx)); });
}
function startAuto() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    clearInterval(autoTimer);
    autoTimer = setInterval(() => setUniverse((currentStage + 1) % HERO_UNIVERSES.length, true), 5800);
}
document.querySelectorAll(".orb-item").forEach((b) => b.addEventListener("click", () => { setUniverse(Number(b.dataset.stage), true); startAuto(); }));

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
    renderProperties();
    if (scrollToForm) {
        document.getElementById("visita").scrollIntoView({ behavior: "smooth" });
        revealTargetSection("#visita");
    }
}
document.getElementById("dossier-pick").addEventListener("click", () => syncSelectedProp(HERO_UNIVERSES[currentStage].id, true));
propSelectEl.addEventListener("change", () => syncSelectedProp(propSelectEl.value, false));

const ledgerEl = document.getElementById("property-ledger");
const previewFrame = document.getElementById("prop-preview-frame");
const previewImg = document.getElementById("prop-preview-img");
function updatePreview(p) {
    if (previewImg.src !== p.img) {
        previewFrame.classList.add("is-swapping");
        setTimeout(() => { previewImg.src = p.img; previewImg.alt = p[currentLang].name; previewFrame.classList.remove("is-swapping"); }, 130);
    }
    document.getElementById("prop-preview-badge").textContent = p[currentLang].badge;
    document.getElementById("prop-preview-loc").textContent = p.loc;
    document.getElementById("prop-preview-name").textContent = p[currentLang].name;
    document.getElementById("prop-preview-specs").textContent = p[currentLang].specs;
}
function renderProperties() {
    ledgerEl.innerHTML = PROPERTIES.map((p) => {
        const hidden = currentFilter !== "all" && p.type !== currentFilter;
        return `
            <button type="button" class="prop-row${hidden ? " is-hidden" : ""}${p.id === activePropId ? " is-active" : ""}" data-id="${p.id}" data-cursor="DOSSIER">
                <span class="p-num">${p.num}</span>
                <span class="p-main">
                    <h3>${p[currentLang].name}</h3>
                    <p>${p.loc} · ${p[currentLang].specs}</p>
                    <img class="p-mobile-img" src="${p.img}" alt="${p[currentLang].name}" loading="lazy">
                </span>
                <span class="p-right">
                    <strong class="p-price">${formatPrice(p.priceAoa, p.type === "rent")}</strong>
                    <span class="p-badge">${p[currentLang].badge}</span>
                </span>
            </button>
        `;
    }).join("");
    ledgerEl.querySelectorAll(".prop-row").forEach((row) => {
        const p = PROPERTIES.find((x) => x.id === row.dataset.id);
        row.addEventListener("mouseenter", () => updatePreview(p));
        row.addEventListener("click", () => { updatePreview(p); syncSelectedProp(p.id, true); });
    });
    bindCursorTargets();
}
document.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
        currentFilter = tab.dataset.filter;
        document.querySelectorAll(".filter-tab").forEach((t) => { t.classList.toggle("is-active", t === tab); t.setAttribute("aria-pressed", String(t === tab)); });
        renderProperties();
    });
});

const curDesktop = document.getElementById("currency-select");
const curMobile = document.getElementById("currency-select-mobile");
function setCurrency(cur) { if (!CURRENCIES[cur]) return; currentCur = cur; curDesktop.value = cur; curMobile.value = cur; setUniverse(currentStage, false); syncSelectedProp(activePropId, false); }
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
    setUniverse(currentStage, false);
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
const giantLayer = document.getElementById("hero-giant-layer");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealEls = Array.from(document.querySelectorAll(".reveal"));
function revealInView() {
    const threshold = window.innerHeight * 0.98;
    revealEls.forEach((el) => { if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top <= threshold) el.classList.add("is-visible"); });
}
function revealTargetSection(hash) {
    if (!hash || hash === "#") return;
    const t = document.querySelector(hash);
    if (t) {
        const limitY = t.getBoundingClientRect().top + window.scrollY + window.innerHeight;
        revealEls.forEach((el) => {
            const elY = el.getBoundingClientRect().top + window.scrollY;
            if (elY <= limitY || t.contains(el)) el.classList.add("is-visible");
        });
    }
    setTimeout(revealInView, 150);
    setTimeout(revealInView, 500);
}
window.addEventListener("scroll", () => {
    const st = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = max > 0 ? `${(st / max) * 100}%` : "0%";
    siteHeader.classList.toggle("is-scrolled", st > 24);
    if (!reducedMotion && st < window.innerHeight * 1.2) giantLayer.style.transform = `translateY(${st * 0.15}px)`;
    if (!reducedMotion) {
        document.querySelectorAll("[data-parallax]").forEach((el) => {
            const offset = (el.getBoundingClientRect().top - window.innerHeight * 0.5) * (Number(el.dataset.parallax) || 0.05);
            el.style.transform = `translateY(${offset.toFixed(1)}px)`;
        });
    }
    revealInView();
}, { passive: true });
if ("IntersectionObserver" in window && !reducedMotion) {
    const obs = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); obs.unobserve(en.target); } }), { threshold: 0.01, rootMargin: "0px 0px 40px 0px" });
    revealEls.forEach((el) => obs.observe(el));
} else { revealEls.forEach((el) => el.classList.add("is-visible")); }
document.querySelectorAll('a[href^="#"]').forEach((l) => l.addEventListener("click", () => revealTargetSection(l.getAttribute("href"))));
window.addEventListener("hashchange", () => revealTargetSection(window.location.hash));

const finePointer = window.matchMedia("(pointer: fine)").matches && !reducedMotion;
const cursorEl = document.getElementById("custom-cursor");
const cursorLabel = document.getElementById("cursor-label");
const visualFrame = document.getElementById("visual-frame");
if (finePointer) {
    let cx = 0, cy = 0, tx = 0, ty = 0;
    document.addEventListener("mousemove", (e) => { tx = e.clientX; ty = e.clientY; cursorEl.classList.add("is-visible"); });
    document.addEventListener("mouseleave", () => cursorEl.classList.remove("is-visible"));
    (function loop() { cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18; cursorEl.style.left = `${cx}px`; cursorEl.style.top = `${cy}px`; requestAnimationFrame(loop); })();
    const heroEl = document.getElementById("hero");
    heroEl.addEventListener("mousemove", (e) => { const r = heroEl.getBoundingClientRect(); visualFrame.style.transform = `translate3d(${((e.clientX - r.left) / r.width - 0.5) * -14}px, ${((e.clientY - r.top) / r.height - 0.5) * -10}px, 0)`; });
    heroEl.addEventListener("mouseleave", () => { visualFrame.style.transform = ""; });
    document.querySelectorAll(".magnetic").forEach((btn) => {
        btn.addEventListener("mousemove", (e) => { const r = btn.getBoundingClientRect(); btn.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) * 0.16}px, ${(e.clientY - (r.top + r.height / 2)) * 0.16}px)`; });
        btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
    });
}
function bindCursorTargets() {
    if (!finePointer) return;
    document.querySelectorAll("[data-cursor]").forEach((el) => {
        if (el.dataset.cursorBound) return;
        el.dataset.cursorBound = "1";
        el.addEventListener("mouseenter", () => { cursorLabel.textContent = el.dataset.cursor; cursorEl.classList.add("is-expanded"); });
        el.addEventListener("mouseleave", () => { cursorEl.classList.remove("is-expanded"); cursorLabel.textContent = ""; });
    });
}

const menuToggle = document.getElementById("menu-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");
const drawerBackdrop = document.getElementById("drawer-backdrop");
const drawerClose = document.getElementById("drawer-close");
function openDrawer() { mobileDrawer.classList.add("is-open"); mobileDrawer.setAttribute("aria-hidden", "false"); drawerBackdrop.hidden = false; requestAnimationFrame(() => drawerBackdrop.classList.add("is-visible")); menuToggle.setAttribute("aria-expanded", "true"); document.body.classList.add("drawer-open"); drawerClose.focus(); }
function closeDrawer() { mobileDrawer.classList.remove("is-open"); mobileDrawer.setAttribute("aria-hidden", "true"); drawerBackdrop.classList.remove("is-visible"); menuToggle.setAttribute("aria-expanded", "false"); document.body.classList.remove("drawer-open"); setTimeout(() => { if (!mobileDrawer.classList.contains("is-open")) drawerBackdrop.hidden = true; }, 240); }
menuToggle.addEventListener("click", openDrawer);
drawerClose.addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);
document.querySelectorAll("[data-drawer-close]").forEach((el) => el.addEventListener("click", closeDrawer));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && mobileDrawer.classList.contains("is-open")) closeDrawer(); });

setCurrency(currentCur);
setLanguage(currentLang);
bindCursorTargets();
startAuto();
