// ─── INDUSTRY DATA ───────────────────────────────────────────────────────────
const INDUSTRIES = [
    { id: 'edu', icon: '📚', name: 'Education', niches: ['school', 'coaching center', 'IIT JEE coaching', 'NEET coaching', 'UPSC coaching', 'SSC coaching', 'banking exam coaching', 'spoken english class', 'computer course', 'digital marketing course', 'AWS training', 'DevOps training', 'online course', 'study abroad consultancy', 'college', 'university'] },
    { id: 're', icon: '🏠', name: 'Real Estate', niches: ['flat', 'apartment', 'villa', 'plot', 'commercial property', 'office space', 'warehouse', 'builder', 'property dealer', 'luxury home', 'rental property', 'PG hostel', 'interior designer'] },
    { id: 'hc', icon: '🏥', name: 'Healthcare', niches: ['hospital', 'dental clinic', 'skin clinic', 'hair transplant clinic', 'IVF center', 'eye hospital', 'diagnostic center', 'physiotherapy clinic', 'ayurveda clinic', 'homeopathy clinic', 'pharmacy', 'weight loss clinic', 'mental health clinic', 'veterinary clinic'] },
    { id: 'it', icon: '💻', name: 'IT Services', niches: ['web development agency', 'app development company', 'software development company', 'cloud services', 'AWS consulting', 'Azure consulting', 'DevOps services', 'cybersecurity company', 'SEO agency', 'digital marketing agency', 'PPC agency', 'UI UX design agency', 'graphic design agency', 'ERP implementation', 'CRM software', 'SaaS company'] },
    { id: 'ec', icon: '🛒', name: 'E-commerce', niches: ['fashion store', 'electronics store', 'mobile store', 'laptop store', 'grocery store', 'furniture store', 'home decor store', 'kitchen appliances', 'jewellery store', 'beauty products', 'footwear store', 'pet products', 'baby products'] },
    { id: 'fin', icon: '💰', name: 'Finance', niches: ['personal loan', 'home loan', 'business loan', 'credit card', 'insurance agent', 'CA services', 'GST consultant', 'tax consultant', 'investment advisor', 'mutual fund advisor', 'stock market advisor', 'trading academy', 'accounting services'] },
    { id: 'tr', icon: '✈️', name: 'Travel', niches: ['tour package', 'hotel', 'resort', 'flight booking', 'cab service', 'visa service', 'honeymoon package', 'adventure tour', 'religious tour', 'travel agency', 'holiday package'] },
    { id: 'hs', icon: '🔧', name: 'Home Services', niches: ['plumber', 'electrician', 'AC repair', 'home cleaning', 'pest control', 'RO service', 'painting contractor', 'carpenter', 'CCTV installation', 'home renovation', 'interior designer'] },
    { id: 'auto', icon: '🚗', name: 'Automobile', niches: ['car dealer', 'bike dealer', 'used car dealer', 'car service center', 'car repair shop', 'bike service', 'tyre shop', 'auto parts', 'electric vehicle dealer', 'driving school', 'car rental'] },
    { id: 'beau', icon: '💅', name: 'Beauty & Salon', niches: ['salon', 'spa', 'makeup artist', 'bridal makeup artist', 'nail studio', 'hair salon', 'skincare clinic', 'cosmetic clinic', 'tattoo studio'] },
    { id: 'leg', icon: '⚖️', name: 'Legal', niches: ['lawyer', 'divorce lawyer', 'criminal lawyer', 'property lawyer', 'corporate lawyer', 'trademark attorney', 'company registration consultant', 'legal consultant', 'documentation services'] },
    { id: 'mfg', icon: '🏭', name: 'Manufacturing', niches: ['steel manufacturer', 'cement supplier', 'plastic manufacturer', 'textile manufacturer', 'packaging manufacturer', 'machinery supplier', 'electronics manufacturer', 'chemical supplier', 'furniture manufacturer', 'industrial equipment'] },
    { id: 'rec', icon: '👥', name: 'Recruitment', niches: ['job consultancy', 'staffing agency', 'HR services', 'placement agency', 'overseas jobs consultancy', 'IT recruitment', 'BPO recruitment', 'executive search'] },
    { id: 'food', icon: '🍽️', name: 'Food', niches: ['restaurant', 'cafe', 'bakery', 'catering service', 'cloud kitchen', 'fast food', 'fine dining', 'sweet shop', 'pizza restaurant', 'tiffin service'] },
    { id: 'ev', icon: '🎉', name: 'Events', niches: ['wedding planner', 'event management company', 'photographer', 'videographer', 'banquet hall', 'DJ service', 'decoration service', 'catering service', 'birthday party planner'] },
    { id: 'fit', icon: '💪', name: 'Fitness', niches: ['gym', 'yoga class', 'zumba class', 'personal trainer', 'weight loss center', 'sports academy', 'cricket academy', 'swimming class', 'martial arts academy'] },
    { id: 'con', icon: '🏗️', name: 'Construction', niches: ['builder', 'contractor', 'architecture firm', 'civil contractor', 'waterproofing service', 'tiles supplier', 'roofing contractor', 'modular kitchen', 'false ceiling contractor'] },
    { id: 'b2b', icon: '🤝', name: 'B2B', niches: ['wholesale supplier', 'distributor', 'product supplier', 'exporter', 'importer', 'packaging supplier', 'logistics company', 'industrial supplies', 'corporate services'] },
    { id: 'tel', icon: '📡', name: 'Telecom', niches: ['broadband provider', 'internet provider', 'fiber internet', 'VoIP services', 'CCTV system', 'networking solutions', 'data center'] },
    { id: 'misc', icon: '⭐', name: 'Others', niches: ['astrologer', 'NGO', 'pet services', 'photography studio', 'printing press', 'security guard agency', 'courier service', 'packers and movers', 'franchise consultant'] },
];
  
// ─── PATTERNS ────────────────────────────────────────────────────────────────
const PATTERNS = [
    {
        id: 'p_intent', name: 'Intent + Location', sub: 'best/top/trusted [niche] in [city]',
        gen(N, L) { const m = ['best', 'top', 'trusted', 'professional', 'certified', 'reliable', 'expert', 'quality', 'local', 'affordable']; return cx(N, L, (n, l) => m.map(x => K(`${x} ${n} in ${l}`, 'intent'))); }
    },
    {
        id: 'p_nearme', name: '"Near Me" Variants', sub: '[modifier] [niche] near me',
        gen(N) { const m = ['best', 'top', 'trusted', 'affordable', 'certified', '24/7', 'emergency', 'open now', 'professional', 'nearest']; const o = []; N.forEach(n => { o.push(K(`${n} near me`, 'intent')); m.forEach(x => o.push(K(`${x} ${n} near me`, 'intent'))); }); return o; }
    },
    {
        id: 'p_action', name: 'Action + Location', sub: 'hire/book/call [niche] in [city]',
        gen(N, L) { const v = ['hire', 'find', 'get', 'book', 'call', 'contact', 'consult', 'schedule', 'visit']; return cx(N, L, (n, l) => v.map(x => K(`${x} ${n} in ${l}`, 'action'))); }
    },
    {
        id: 'p_price', name: 'Price / Cost Signals', sub: '[niche] price/rates/quotes in [city]',
        gen(N, L, S) { const t = ['cost', 'price', 'rates', 'quotes', 'packages', 'charges', 'fees', 'free estimate', 'free consultation']; const o = cx(N, L, (n, l) => t.map(x => K(`${n} ${x} in ${l}`, 'price'))); S.prices.forEach(p => cx(N, L, (n, l) => { o.push(K(`${p} ${n} in ${l}`, 'price')); })); return o; }
    },
    {
        id: 'p_audience', name: 'Audience Targeted', sub: '[niche] for [homeowners / families…]',
        gen(N, L, S) { const a = [...S.custs]; if (!a.length) return []; const o = []; a.forEach(x => N.forEach(n => { o.push(K(`${n} ${x}`, 'audience')); L.forEach(l => { o.push(K(`${n} ${x} in ${l}`, 'audience')); o.push(K(`best ${n} ${x} in ${l}`, 'audience')); }); })); return o; }
    },
    {
        id: 'p_urgency', name: 'Urgency / Timing', sub: 'emergency/same-day/24-7 [niche]',
        gen(N, L, S) { const u = S.urgs.length ? S.urgs : ['same day', 'emergency', '24/7', 'open now']; const o = []; u.forEach(x => cx(N, L, (n, l) => { o.push(K(`${x} ${n} in ${l}`, 'urgency')); o.push(K(`${n} available ${x} in ${l}`, 'urgency')); })); return o; }
    },
    {
        id: 'p_mode', name: 'Delivery Mode', sub: 'online/home visit/doorstep [niche]',
        gen(N, L, S) { if (!S.modes.length) return []; return cx(N, L, (n, l) => S.modes.map(x => K(`${x} ${n} in ${l}`, 'action'))); }
    },
    {
        id: 'p_trust', name: 'Trust & Social Proof', sub: 'top-rated/5-star/licensed [niche]',
        gen(N, L) { const t = ['top-rated', '5 star', 'highly rated', 'licensed', 'insured', 'certified', 'award winning', 'verified', 'recommended', 'government approved', 'ISO certified']; return cx(N, L, (n, l) => [...t.map(x => K(`${x} ${n} in ${l}`, 'trust')), K(`${n} reviews in ${l}`, 'trust'), K(`best rated ${n} in ${l}`, 'trust')]); }
    },
    {
        id: 'p_lang', name: 'Language / Demo', sub: 'hindi/NRI/local [niche]',
        gen(N, L, S) { if (!S.langs.length) return []; return cx(N, L, (n, l) => S.langs.map(x => K(`${x} ${n} in ${l}`, 'audience'))); }
    },
    {
        id: 'p_branded', name: 'Branded Keywords', sub: '[brand] [niche] official/contact',
        gen(N, L, S) { if (!S.brands.length) return []; const o = []; S.brands.forEach(b => N.forEach(n => { o.push(K(`${b} ${n}`, 'intent')); o.push(K(`${b} official ${n}`, 'intent')); o.push(K(`contact ${b}`, 'intent')); L.forEach(l => o.push(K(`${b} ${n} in ${l}`, 'intent'))); })); return o; }
    },
    {
        id: 'p_competitor', name: 'Competitor Targeting', sub: '[competitor] vs / alternative',
        gen(N, L, S) { if (!S.comps.length) return []; const o = []; S.comps.forEach(c => N.forEach(n => { o.push(K(`${c} alternative`, 'comparison')); o.push(K(`better than ${c}`, 'comparison')); o.push(K(`${c} vs ${S.brands[0] || n}`, 'comparison')); o.push(K(`${c} competitor`, 'comparison')); L.forEach(l => o.push(K(`${c} alternative in ${l}`, 'comparison'))); })); return o; }
    },
    {
        id: 'p_comparison', name: 'Generic Comparison', sub: 'compare / top companies / best options',
        gen(N, L) { const o = []; N.forEach(n => { o.push(K(`best ${n} alternatives`, 'comparison')); o.push(K(`compare ${n} services`, 'comparison')); o.push(K(`top ${n} companies`, 'comparison')); o.push(K(`which ${n} is best`, 'comparison')); L.forEach(l => { o.push(K(`best ${n} options in ${l}`, 'comparison')); o.push(K(`top ${n} in ${l}`, 'comparison')); }); }); return o; }
    },
    {
        id: 'p_question', name: 'Question-Based (ToFu)', sub: 'how to / what does / when to hire',
        gen(N, L) { const o = []; N.forEach(n => { o.push(K(`how to find a good ${n}`, 'question')); o.push(K(`how to hire a ${n}`, 'question')); o.push(K(`what does a ${n} cost`, 'question')); o.push(K(`which ${n} is best`, 'question')); o.push(K(`when to hire a ${n}`, 'question')); o.push(K(`how much does a ${n} charge`, 'question')); L.forEach(l => { o.push(K(`how to find a ${n} in ${l}`, 'question')); o.push(K(`best ${n} to hire in ${l}`, 'question')); }); }); return o; }
    },
    {
        id: 'p_custom', name: 'Custom Modifiers', sub: '[your modifier] + [niche]',
        gen(N, L, S) { if (!S.customs.length) return []; return cx(N, L, (n, l) => S.customs.map(x => K(`${x} ${n} in ${l}`, 'intent'))); }
    },
    {
        id: 'p_branded_loc', name: 'Brand + Location', sub: '[brand] in [city] / [brand] [city] branch',
        gen(N, L, S) { if (!S.brands.length) return []; const o = []; S.brands.forEach(b => L.forEach(l => { o.push(K(`${b} in ${l}`, 'intent')); o.push(K(`${b} ${l} branch`, 'intent')); o.push(K(`${b} ${l} address`, 'intent')); o.push(K(`${b} ${l} contact`, 'intent')); })); return o; }
    },
];

// ─── NEGATIVES ───────────────────────────────────────────────────────────────
const NEG_PRESETS = {
    jobs: ['jobs', 'vacancy', 'hiring', 'salary', 'career', 'work from home', 'job opening', 'apprenticeship', 'internship', 'part time job', 'full time job', 'employment', 'job portal', 'naukri', 'fresher jobs'],
    diy: ['DIY', 'how to', 'do it yourself', 'tutorial', 'guide', 'tips', 'step by step', 'self', 'manual', 'yourself', 'make at home'],
    free: ['free', 'no cost', 'gratis', 'open source', 'freeware', 'free download', 'at no charge', 'unpaid'],
    edu: ['course', 'training', 'certification', 'exam', 'degree', 'diploma', 'school admission', 'coaching classes', 'study material', 'learn', 'study', 'notes', 'syllabus'],
    misc: ['wikipedia', 'reddit', 'definition', 'meaning', 'history', 'what is', 'review blog', 'forum', 'quora', 'youtube', 'news', 'comparison article', 'wiki', 'vs article'],
};

// ─── STATE ───────────────────────────────────────────────────────────────────
const S = {
    activeInd: null, activeNiches: [],
    locs: [], brands: [], comps: [], customs: [],
    prices: [], custs: [], urgs: [], modes: [], langs: [],
    negs: new Set(), customNegs: [],
    patterns: new Set(),
    keywords: [],
};

// ─── HELPERS ─────────────────────────────────────────────────────────────────
function cx(a, b, fn) { const o = []; a.forEach(x => b.forEach(y => { const r = fn(x, y); if (Array.isArray(r)) o.push(...r); else if (r) o.push(r); })); return o; }
function K(text, cat) { return { kw: text.trim().toLowerCase(), cat }; }

// ─── INIT INDUSTRY GRID ──────────────────────────────────────────────────────
function buildIndustryGrid() {
    const g = document.getElementById('indGrid');
    INDUSTRIES.forEach(ind => {
        const d = document.createElement('button');
        d.className = 'ind-btn';
        d.dataset.id = ind.id;
        d.innerHTML = `<span class="ind-icon">${ind.icon}</span><span class="ind-name">${ind.name}</span>`;
        d.addEventListener('click', () => selectIndustry(ind.id));
        g.appendChild(d);
    });
}

function selectIndustry(id) {
    S.activeInd = id;
    S.activeNiches = [];
    document.querySelectorAll('.ind-btn').forEach(b => { b.classList.toggle('on', b.dataset.id === id); });
    const ind = INDUSTRIES.find(i => i.id === id);
    document.getElementById('hIndustry').textContent = ind.name;
    buildSubGrid(ind);
}

function buildSubGrid(ind) {
    const wrap = document.getElementById('subWrap');
    const g = document.getElementById('subGrid');
    g.innerHTML = '';
    wrap.classList.add('show');
    ind.niches.forEach(n => {
        const p = document.createElement('button');
        p.className = 'sub-pill';
        p.textContent = n;
        p.addEventListener('click', () => {
            if (S.activeNiches.includes(n)) { S.activeNiches.splice(S.activeNiches.indexOf(n), 1); p.classList.remove('on'); }
            else { S.activeNiches.push(n); p.classList.add('on'); }
        });
        g.appendChild(p);
    });
}

// ─── TAG INPUTS ──────────────────────────────────────────────────────────────
const arrMap = {};
function makeTag(wId, iId, arr, cls) {
    const wrap = document.getElementById(wId);
    const inp = document.getElementById(iId);
    function add(v) { const c = v.trim().replace(/,$/, '').replace(/^-/, '').toLowerCase(); if (c && !arr.includes(c)) { arr.push(c); render(); } }
    function render() { wrap.querySelectorAll('.tag').forEach(p => p.remove()); arr.forEach((t, i) => { const p = document.createElement('span'); p.className = `tag ${cls}`; p.innerHTML = `${t}<button onclick="rmT('${wId}',${i})">×</button>`; wrap.insertBefore(p, inp); }); }
    inp.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ',') && inp.value.trim()) { e.preventDefault(); add(inp.value); inp.value = ''; } if (e.key === 'Backspace' && !inp.value && arr.length) { arr.pop(); render(); } });
    inp.addEventListener('blur', () => { if (inp.value.trim()) { add(inp.value); inp.value = ''; } });
    wrap.addEventListener('click', e => { if (e.target === wrap || e.target === wrap.parentElement) inp.focus(); });
    arrMap[wId] = [arr, render];
}
window.rmT = function (wId, i) { const [arr, fn] = arrMap[wId]; arr.splice(i, 1); fn(); };

// ─── PILL GROUPS ─────────────────────────────────────────────────────────────
function pillGroup(id, arr) {
    document.getElementById(id).querySelectorAll('.opt-pill').forEach(btn => {
        btn.addEventListener('click', () => { const v = btn.dataset.v; if (arr.includes(v)) { arr.splice(arr.indexOf(v), 1); btn.classList.remove('on'); } else { arr.push(v); btn.classList.add('on'); } });
    });
}

// ─── PATTERNS GRID ───────────────────────────────────────────────────────────
function buildPatterns() {
    const g = document.getElementById('pattGrid');
    g.innerHTML = '';
    PATTERNS.forEach(p => {
        S.patterns.add(p.id);
        const d = document.createElement('div');
        d.className = 'patt on';
        d.dataset.id = p.id;
        d.innerHTML = `<div class="patt-cb">✓</div><div><div class="patt-name">${p.name}</div><div class="patt-sub">${p.sub}</div></div>`;
        d.addEventListener('click', () => {
            if (S.patterns.has(p.id)) { S.patterns.delete(p.id); d.classList.remove('on'); d.querySelector('.patt-cb').textContent = ''; }
            else { S.patterns.add(p.id); d.classList.add('on'); d.querySelector('.patt-cb').textContent = '✓'; }
            document.getElementById('hPatterns').textContent = S.patterns.size;
        });
        g.appendChild(d);
    });
    document.getElementById('hPatterns').textContent = S.patterns.size;
}
window.selAll = () => { PATTERNS.forEach(p => S.patterns.add(p.id)); buildPatterns(); };
window.selNone = () => { S.patterns.clear(); document.querySelectorAll('.patt').forEach(d => { d.classList.remove('on'); d.querySelector('.patt-cb').textContent = ''; }); document.getElementById('hPatterns').textContent = 0; };

// ─── NEGATIVES GRID ──────────────────────────────────────────────────────────
const customNegArr = [];
function buildNegGrid() {
    Object.entries(NEG_PRESETS).forEach(([key, words]) => {
        const g = document.getElementById(`neg-${key}`);
        words.forEach(w => {
            const p = document.createElement('button');
            p.className = 'neg-pill';
            p.textContent = `-${w}`;
            p.addEventListener('click', () => {
                if (S.negs.has(w)) { S.negs.delete(w); p.classList.remove('on'); }
                else { S.negs.add(w); p.classList.add('on'); }
                updNeg();
            });
            g.appendChild(p);
        });
    });
    // custom
    const wrap = document.getElementById('w-neg');
    const inp = document.getElementById('i-neg');
    function renderCN() {
        document.getElementById('neg-custom-out').innerHTML = customNegArr.map((t, i) => `<span class="neg-out-pill">-${t}<button style="background:none;border:none;color:inherit;cursor:pointer;margin-left:4px;opacity:.6" onclick="rmCN(${i})">×</button></span>`).join('');
        S.customNegs = [...customNegArr]; updNeg();
    }
    window.rmCN = function (i) { customNegArr.splice(i, 1); renderCN(); };
    inp.addEventListener('keydown', e => {
        if ((e.key === 'Enter' || e.key === ',') && inp.value.trim()) { e.preventDefault(); const v = inp.value.trim().replace(/^-/, '').toLowerCase(); if (!customNegArr.includes(v)) { customNegArr.push(v); renderCN(); } inp.value = ''; }
        if (e.key === 'Backspace' && !inp.value && customNegArr.length) { customNegArr.pop(); renderCN(); }
    });
    inp.addEventListener('blur', () => { if (inp.value.trim()) { const v = inp.value.trim().replace(/^-/, '').toLowerCase(); if (!customNegArr.includes(v)) { customNegArr.push(v); renderCN(); } inp.value = ''; } });
    wrap.addEventListener('click', e => { if (e.target === wrap) inp.focus(); });
}
function updNeg() { document.getElementById('hNeg').textContent = [...S.negs].length + customNegArr.length; }

// ─── TABS ────────────────────────────────────────────────────────────────────
window.showTab = function (id, btn) {
    document.querySelectorAll('.tpanel').forEach(p => p.classList.remove('on'));
    document.querySelectorAll('.tnav').forEach(b => b.classList.remove('on'));
    document.getElementById(id).classList.add('on');
    if (btn) btn.classList.add('on');
};

// ─── GENERATE ────────────────────────────────────────────────────────────────
window.generate = function () {
    // flush tag inputs
    [['i-loc', S.locs, 'w-loc'], ['i-brand', S.brands, 'w-brand'], ['i-comp', S.comps, 'w-comp'], ['i-custom', S.customs, 'w-custom']].forEach(([iId, arr, wId]) => {
        const el = document.getElementById(iId);
        if (el && el.value.trim()) { const v = el.value.trim().toLowerCase(); if (!arr.includes(v)) arr.push(v); el.value = ''; if (arrMap[wId]) arrMap[wId][1](); }
    });

    if (!S.activeInd) { alert('Please select an industry first.'); return; }
    if (!S.activeNiches.length) { alert('Please select at least one sub-niche.'); return; }
    if (!S.locs.length) { alert('Please add at least one location.'); return; }

    const N = S.activeNiches;
    const L = S.locs;
    const raw = []; const seen = new Set();

    PATTERNS.forEach(p => {
        if (!S.patterns.has(p.id)) return;
        try {
            p.gen(N, L, S).forEach(k => { if (!seen.has(k.kw)) { seen.add(k.kw); raw.push(k); } });
        } catch (e) { console.error(p.id, e); }
    });

    // apply match types
    const out = [];
    raw.forEach(k => {
        out.push({ ...k, formatted: k.kw, match: 'broad' });
    });
    S.keywords = out;
    document.getElementById('hTotal').textContent = out.length;

    renderOutput();
    showTab('t-output', document.querySelectorAll('.tnav')[2]);
};

// ─── RENDER OUTPUT ───────────────────────────────────────────────────────────
const CAT_CLS = { intent: 'ci', action: 'ca', price: 'cp', audience: 'cau', urgency: 'cu', trust: 'ct', comparison: 'cc', question: 'cq', branded: 'cb' };
let curCat = 'all', curSearch = '';

function renderOutput() {
    document.getElementById('out-empty').style.display = 'none';
    document.getElementById('out-main').style.display = 'block';

    const cats = {};
    S.keywords.forEach(k => { cats[k.cat] = (cats[k.cat] || 0) + 1; });

    const sb = document.getElementById('sumBar');
    sb.innerHTML = `<div class="out-card"><div class="out-n">${S.keywords.length}</div><div class="out-l">Total</div></div>`;
    Object.entries(cats).forEach(([c, n]) => sb.innerHTML += `<div class="out-card"><div class="out-n">${n}</div><div class="out-l">${c}</div></div>`);

    const fb = document.getElementById('filterBar');
    fb.innerHTML = '';
    ['all', ...Object.keys(cats)].forEach(c => {
        const b = document.createElement('button');
        b.className = `fb${c === curCat ? ' on' : ''}`;
        b.textContent = c === 'all' ? 'All' : c;
        b.onclick = () => { curCat = c; document.querySelectorAll('.fb').forEach(x => x.classList.remove('on')); b.classList.add('on'); renderList(); };
        fb.appendChild(b);
    });
    const sr = document.createElement('input');
    sr.className = 'ksearch'; sr.placeholder = 'Search…'; sr.value = curSearch;
    sr.oninput = () => { curSearch = sr.value.toLowerCase(); renderList(); };
    fb.appendChild(sr);

    renderList();
    renderNegOut();
}

function renderList() {
    const list = S.keywords.filter(k => (curCat === 'all' || k.cat === curCat) && (!curSearch || k.formatted.includes(curSearch) || k.kw.includes(curSearch)));
    document.getElementById('visCount').textContent = `${list.length} shown`;
    const c = document.getElementById('kwList');
    if (!list.length) { c.innerHTML = '<div class="empty">No keywords match.</div>'; return; }
    c.innerHTML = list.map(k => `<div class="kw-row">
    <span class="kw-cat ${CAT_CLS[k.cat] || 'cq'}">${k.cat}</span>
    <span class="kw-text">${k.formatted}</span>
    <button class="kw-cp" onclick="cpSingle(this,'${k.formatted.replace(/'/g, "\\'").replace(/"/g, '&quot;')}')">copy</button>
  </div>`).join('');
}

function renderNegOut() {
    const all = [...S.negs, ...(S.customNegs || [])];
    document.getElementById('negFinalOut').innerHTML = all.length
        ? all.map(n => `<span class="neg-out-pill">-${n}</span>`).join('')
        : '<span style="font-size:10px;color:var(--muted);font-family:\'Space Mono\',monospace">None selected.</span>';
}

// ─── COPY / EXPORT ───────────────────────────────────────────────────────────
window.cpSingle = function (btn, text) { navigator.clipboard.writeText(text); btn.textContent = '✓'; btn.classList.add('ok'); setTimeout(() => { btn.textContent = 'copy'; btn.classList.remove('ok'); }, 1200); };
window.copyAll = function () {
    const sr = document.querySelector('.ksearch'); const search = sr ? sr.value.toLowerCase() : '';
    const list = S.keywords.filter(k => (curCat === 'all' || k.cat === curCat) && (!search || k.formatted.includes(search))).map(k => k.formatted);
    navigator.clipboard.writeText(list.join('\n'));
    const btn = event.target; btn.textContent = '✓ Copied!'; setTimeout(() => btn.textContent = 'Copy visible', 1500);
};
window.copyNeg = function () {
    const all = [...S.negs, ...(S.customNegs || [])].map(n => `-${n}`).join('\n');
    navigator.clipboard.writeText(all || '(none)');
    const btn = event.target; btn.textContent = '✓ Copied!'; setTimeout(() => btn.textContent = 'Copy negatives', 1500);
};
window.exportCSV = function () {
    const rows = [['Keyword', 'Base Keyword', 'Category', 'Match Type'], ...S.keywords.map(k => [`"${k.formatted}"`, `"${k.kw}"`, k.cat, k.match])];
    dl('keywords.csv', 'data:text/csv;charset=utf-8,' + encodeURIComponent(rows.map(r => r.join(',')).join('\n')));
};
window.exportTxt = function () {
    dl('keywords.txt', 'data:text/plain;charset=utf-8,' + encodeURIComponent(S.keywords.map(k => k.formatted).join('\n')));
};
function dl(name, href) { const a = document.createElement('a'); a.href = href; a.download = name; a.click(); }

// ─── INIT ─────────────────────────────────────────────────────────────────────
buildIndustryGrid();
makeTag('w-loc', 'i-loc', S.locs, 'b');
makeTag('w-brand', 'i-brand', S.brands, 'o');
makeTag('w-comp', 'i-comp', S.comps, 'r');
makeTag('w-custom', 'i-custom', S.customs, '');
pillGroup('price-p', S.prices);
pillGroup('cust-p', S.custs);
pillGroup('urg-p', S.urgs);
pillGroup('mode-p', S.modes);
pillGroup('lang-p', S.langs);
buildPatterns();
buildNegGrid();
