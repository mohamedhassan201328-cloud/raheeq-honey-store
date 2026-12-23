/* =========================================================
   مناحل رحيق — Raheeq Honey Storefront Logic
   Vanilla JS: Catalog, Quick-View, Finder, Cart & WhatsApp Checkout
   ========================================================= */

(function () {
  'use strict';

  const STORE_CONFIG = {
    name: 'مناحل رحيق',
    whatsappNumber: '201000000000', // عدّل الرقم برقم الواتساب الفعلي الخاص بمتجرك
    freeShippingThreshold: 1000,
    promoCode: 'RAHEEQ10',
    promoDiscountRate: 0.10,
    dipperUpsell: {
      id: 'olive-dipper',
      name: 'ملعقة عسل خشب زيتون',
      sizeLabel: 'قطعة واحدة',
      price: 45,
      image: 'assets/hero_honey.jpg'
    },
    shippingRates: {
      'القاهرة': 45,
      'الجيزة': 45,
      'الإسكندرية': 55,
      'القليوبية': 50,
      'الدقهلية': 60,
      'الشرقية': 60,
      'الغربية': 60,
      'المنوفية': 60,
      'الإسماعيلية': 60,
      'بورسعيد': 60,
      'السويس': 60,
      'الفيوم': 60,
      'بني سويف': 65,
      'المنيا': 65,
      'أسيوط': 70,
      'سوهاج': 70,
      'قنا': 75,
      'الأقصر': 75,
      'أسوان': 80,
      'مطروح': 80,
      'البحر الأحمر': 85,
      'جنوب سيناء': 85
    }
  };

  // Catalog — using genuine studio photography assets
  const PRODUCTS = [
    {
      id: 'sidr-mountain',
      name: 'عسل سدر جبلي فاخر',
      category: 'monofloral',
      categoryLabel: 'عسل أحادي الزهرة',
      origin: 'جبال سيوة والصحراء الغربية',
      season: 'موسم الخريف',
      badge: 'الأكثر مبيعاً',
      badgeType: 'bestseller',
      rating: 4.9,
      reviews: 128,
      popularity: 100,
      image: 'assets/sidr_honey.jpg',
      shortDesc: 'عسل خام ثقيل القوام بنكهة كراميل طبيعية دافئة، مستخلص من رحيق أزهار السدر البري بدون أي معالجة حرارية.',
      longDesc: 'يُقطف عسل السدر الجبلي مرة واحدة سنوياً من أودية صحراوية بعيدة عن الملوثات. يتميز بكثافته العالية ورائحته الخشبية المميزة وقيمته الغذائية الفريدة، مما يجعله الخيار الأول لدعم المناعة أو الإهداء الفاخر.',
      usageTip: 'ملعقة خشبية صباحاً على الريق بمفردها أو مع ماء دافئ (وليس مغلياً).',
      lab: { sucrose: 'أقل من 1.8%', moisture: '15.9%', diastase: '22.4 DN' },
      flavor: { sweetness: 82, thickness: 96, aroma: 92 },
      variants: [
        { key: '250g', label: '250 جم', price: 420 },
        { key: '500g', label: '500 جم', price: 790, oldPrice: 840 },
        { key: '1kg', label: '1 كجم', price: 1490, oldPrice: 1620 }
      ]
    },
    {
      id: 'clover-raw',
      name: 'عسل برسيم طبيعي خام',
      category: 'monofloral',
      categoryLabel: 'عسل أحادي الزهرة',
      origin: 'حقول المنيا وبني سويف',
      season: 'موسم الربيع',
      badge: 'مثالي لليومي',
      badgeType: 'default',
      rating: 4.8,
      reviews: 214,
      popularity: 94,
      image: 'assets/clover_honey.jpg',
      shortDesc: 'لون ذهبي صافٍ ومذاق ناعم محبب للأطفال والعائلة، مثالي للتحلية اليومية والمشروبات الدافئة والزبادي.',
      longDesc: 'من أشهر أنواع العسل المصري الأصيل وألطفها طعماً. يُفرز على البارد من مناحلنا في صعيد مصر ليحتفظ بكافة الإنزيمات وحبوب اللقاح الدقيقة. خفيف على المعدة ومناسب للاستخدام اليومي لجميع أفراد الأسرة.',
      usageTip: 'مناسب على الفطور، الشوفان، الزبادي، والخبز البلدي الدافئ.',
      lab: { sucrose: 'أقل من 2.4%', moisture: '16.5%', diastase: '18.2 DN' },
      flavor: { sweetness: 74, thickness: 68, aroma: 76 },
      variants: [
        { key: '250g', label: '250 جم', price: 145 },
        { key: '500g', label: '500 جم', price: 265, oldPrice: 290 },
        { key: '1kg', label: '1 كجم', price: 495, oldPrice: 540 }
      ]
    },
    {
      id: 'black-seed',
      name: 'عسل حبة البركة الأصلي',
      category: 'monofloral',
      categoryLabel: 'عسل أحادي الزهرة',
      origin: 'مزارع الفيوم والوادي الجديد',
      season: 'موسم الصيف',
      badge: 'موسمي نادر',
      badgeType: 'default',
      rating: 4.9,
      reviews: 96,
      popularity: 88,
      image: 'assets/black_seed_honey.jpg',
      shortDesc: 'عسل داكن غني ناتج عن رحيق زهور الحبة السوداء نفسها، بنكهة عشبية عميقة وقوة طبيعية للصدر والمناعة.',
      longDesc: 'بعكس الخلطات التجارية، يتغذى النحل هنا مباشرة على حقول مزروعة بحبة البركة المزهرة. لونه عنبري داكن لامع ومذاقه غني ومميز يفضّله من يبحثون عن عسل طبيعي قوي لموسم الشتاء وتقلب الفصول.',
      usageTip: 'ملعقة صغيرة صباحاً ومساءً، وخاصة في فصلي الخريف والشتاء.',
      lab: { sucrose: 'أقل من 2.0%', moisture: '16.2%', diastase: '20.6 DN' },
      flavor: { sweetness: 68, thickness: 86, aroma: 95 },
      variants: [
        { key: '250g', label: '250 جم', price: 210 },
        { key: '500g', label: '500 جم', price: 390, oldPrice: 420 },
        { key: '1kg', label: '1 كجم', price: 740, oldPrice: 800 }
      ]
    },
    {
      id: 'royal-nuts',
      name: 'عسل بالمكسرات الملكية',
      category: 'blends',
      categoryLabel: 'خلطات ومقويات',
      origin: 'خلطة مناحل رحيق الخاصة',
      season: 'طوال العام',
      badge: 'غني بالطاقة',
      badgeType: 'bestseller',
      rating: 4.9,
      reviews: 142,
      popularity: 92,
      image: 'assets/nuts_honey.jpg',
      shortDesc: 'لوز، عين جمل، فستق، وكاجو محمّص تحميصاً خفيفاً بدون ملح، مغمور في عسل سدر وبرسيم خام فاخر.',
      longDesc: 'نختار المكسرات الكاملة درجة أولى ونحمّصها بهواء ساخن خفيف لإبراز قرمشتها دون زيوت، ثم نغمرها فوراً في مزيج متوازن من العسل الخام. وجبة طاقة طبيعية مثالية للرياضيين والطلاب وضبط النشاط اليومي.',
      usageTip: 'ملعقتان قبل التمرين أو المذاكرة، أو كتحلية صحية غنية بعد الغداء.',
      lab: { sucrose: 'خالي من السكر المضاف', moisture: '16.0%', diastase: 'طبيعي 100%' },
      flavor: { sweetness: 78, thickness: 90, aroma: 88 },
      variants: [
        { key: '250g', label: '250 جم', price: 295 },
        { key: '500g', label: '500 جم', price: 560, oldPrice: 590 },
        { key: '1kg', label: '1 كجم', price: 1050, oldPrice: 1120 }
      ]
    },
    {
      id: 'raw-honeycomb',
      name: 'قرص شمع عسل طبيعي خام',
      category: 'comb',
      categoryLabel: 'عسل شمع',
      origin: 'مناحل الواحات البحرية',
      season: 'قطفة طازجة',
      badge: 'من الخلية مباشرة',
      badgeType: 'default',
      rating: 4.8,
      reviews: 64,
      popularity: 78,
      image: 'assets/honeycomb_box.jpg',
      shortDesc: 'قطعة شمع طبيعي كاملة يبنيها النحل بنفسه مملوءة بالعسل الصافي، تصل إليك في علبة خشبية أنيقة.',
      longDesc: 'لا يوجد ما هو أقرب للطبيعة من شمع العسل الخام المقطوع مباشرة من البرواز دون فرز أو تصفية. يمكنك مضغه ببطء للاستمتاع بالعسل الدافئ وحبوب اللقاح الدقيقة المحفوظة داخل كل خلية سداسية.',
      usageTip: 'تُقطع شريحة صغيرة وتُمضغ جيداً للاستمتاع بنكهتها الطبيعية الفريدة.',
      lab: { sucrose: 'أقل من 1.9%', moisture: '16.4%', diastase: '21.1 DN' },
      flavor: { sweetness: 84, thickness: 98, aroma: 90 },
      variants: [
        { key: '400g', label: '400 جم', price: 360 },
        { key: '800g', label: '800 جم', price: 680, oldPrice: 720 },
        { key: '1.2kg', label: '1.2 كجم', price: 980, oldPrice: 1060 }
      ]
    },
    {
      id: 'royal-trio',
      name: 'باقة رحيق الملكية للتذوق',
      category: 'bundles',
      categoryLabel: 'باقات التوفير',
      origin: 'سدر + حبة البركة + برسيم',
      season: 'تشكيلة مختارة',
      badge: 'وفر 180 ج.م',
      badgeType: 'save',
      rating: 5.0,
      reviews: 87,
      popularity: 96,
      isBundle: true,
      collageImages: ['assets/sidr_honey.jpg', 'assets/black_seed_honey.jpg', 'assets/clover_honey.jpg'],
      image: 'assets/sidr_honey.jpg',
      shortDesc: 'ثلاثة برطمانات فاخرة تجمع أشهر أنواع عسلنا في صندوق إهداء راقٍ: سدر جبلي، حبة البركة، وبرسيم طبيعي.',
      longDesc: 'مناسبة لتجربة أذواق مناحل رحيق المختلفة في طلب واحد أو تقديمها كهدية أنيقة للأهل والأصدقاء في المناسبات. تأتي مع ملعقة عسل خشب زيتون مجانية وتغليف محمي بالكامل ضد الكسر.',
      usageTip: 'ابدأ بالبرسيم للتحلية اليومية، وحبة البركة شتاءً، والسدر الجبلي صباحاً.',
      lab: { sucrose: 'مفحوصة بالكامل', moisture: '15.9 - 16.5%', diastase: '18 - 22 DN' },
      flavor: { sweetness: 78, thickness: 85, aroma: 90 },
      variants: [
        { key: '3x250', label: '3×250 جم', price: 695, oldPrice: 775 },
        { key: '3x500', label: '3×500 جم', price: 1265, oldPrice: 1445 }
      ]
    }
  ];

  // Interactive Finder mapping
  const FINDER_GOALS = {
    immunity: {
      label: 'دعم المناعة والشتاء',
      productId: 'sidr-mountain',
      reason: 'عسل السدر الجبلي يجمع بين أعلى كثافة طبيعية ونشاط إنزيمي مرتفع لدعم جسمك صباحاً.'
    },
    daily: {
      label: 'استخدام يومي وتحلية',
      productId: 'clover-raw',
      reason: 'عسل البرسيم الخام طعمه ناعم وخفيف، ممتاز مع الشاي الدافئ والزبادي ووجبة الفطور.'
    },
    energy: {
      label: 'طاقة ونشاط للرياضة',
      productId: 'royal-nuts',
      reason: 'خلطة المكسرات المحمّصة بدون ملح مع العسل الخام توفر طاقة طبيعية مستمرة ودهون صحية.'
    },
    gift: {
      label: 'هدية راقية للعائلة',
      productId: 'royal-trio',
      reason: 'باقة التذوق الثلاثية تجمع أفضل 3 أنواع مع تغليف فاخر وخصم مميز وملعقة خشب هدية.'
    }
  };

  // Safe localStorage wrapper
  function loadCart() {
    try {
      const saved = localStorage.getItem('raheeq_cart_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem('raheeq_cart_v1', JSON.stringify(state.cart));
    } catch {
      // Ignore storage errors inside restricted sandboxes
    }
  }

  // Application State
  const state = {
    category: 'all',
    search: '',
    sort: 'popular',
    selectedVariants: {},
    finderGoal: 'immunity',
    highlightedProductId: null,
    cart: loadCart(),
    promoApplied: false,
    drawerMode: 'cart', // 'cart' | 'checkout' | 'confirm'
    governorate: 'القاهرة',
    modalProductId: null,
    modalQty: 1,
    lastOrder: null
  };

  // Pre-select default middle variant (usually 500g) for nice UX
  PRODUCTS.forEach((p) => {
    state.selectedVariants[p.id] = p.variants[p.variants.length > 1 ? 1 : 0].key;
  });

  // Formatting helpers
  const formatPrice = (n) => Math.round(n).toLocaleString('en-US');

  function getProduct(id) {
    return PRODUCTS.find((p) => p.id === id);
  }

  function getVariant(product, key) {
    return product.variants.find((v) => v.key === key) || product.variants[0];
  }

  // Toast helper
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('is-visible');
    }, 2700);
  }

  // =========================================================
  // Render Product Catalog
  // =========================================================
  function getFilteredProducts() {
    const q = state.search.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const catMatch = state.category === 'all' || p.category === state.category;
      const searchMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q);
      return catMatch && searchMatch;
    });

    if (state.sort === 'price-asc') {
      list = [...list].sort((a, b) => a.variants[0].price - b.variants[0].price);
    } else if (state.sort === 'price-desc') {
      list = [...list].sort((a, b) => b.variants[0].price - a.variants[0].price);
    } else {
      list = [...list].sort((a, b) => b.popularity - a.popularity);
    }
    return list;
  }

  function renderProductVisual(p) {
    if (p.isBundle && p.collageImages) {
      return `
        <div class="bundle-collage" aria-label="${p.name}">
          ${p.collageImages.map((src, i) => `<img src="${src}" alt="${p.name} - ${i + 1}" />`).join('')}
        </div>
      `;
    }
    return `<img src="${p.image}" alt="${p.name}" />`;
  }

  function ensureProductCardsMounted(grid) {
    if (grid.dataset.mounted === 'true') return;
    const cardsHtml = PRODUCTS.map((p) => {
      const activeKey = state.selectedVariants[p.id];
      const variant = getVariant(p, activeKey);
      const tagClass =
        p.badgeType === 'save'
          ? 'product-tag product-tag--save'
          : p.badgeType === 'bestseller'
            ? 'product-tag product-tag--bestseller'
            : 'product-tag';

      return `
        <article class="product-card" data-product-id="${p.id}">
          <div class="product-media" data-open-modal="${p.id}">
            ${renderProductVisual(p)}
            <span class="${tagClass}">${p.badge}</span>
            <button type="button" class="quick-view-btn" data-open-modal="${p.id}" aria-label="عرض تفاصيل ${p.name}">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
              تفاصيل الفحص
            </button>
          </div>
          <div class="product-body">
            <div class="product-meta-row">
              <span class="product-origin">${p.origin}</span>
              <span class="product-rating" aria-label="تقييم ${p.rating} من 5">
                <span class="star">★</span> ${p.rating.toFixed(1)} (${p.reviews})
              </span>
            </div>
            <h3 class="product-title" data-open-modal="${p.id}">${p.name}</h3>
            <p class="product-desc">${p.shortDesc}</p>
            <div class="size-selector" role="group" aria-label="اختيار الوزن">
              ${p.variants.map((v) => `
                <button
                  type="button"
                  class="size-btn ${v.key === variant.key ? 'is-selected' : ''}"
                  data-select-size="${p.id}"
                  data-size-key="${v.key}"
                  aria-pressed="${v.key === variant.key}"
                >${v.label}</button>
              `).join('')}
            </div>
            <div class="product-footer">
              <div class="price-wrap" data-price-wrap="${p.id}"></div>
              <button
                type="button"
                class="add-btn"
                data-add-cart="${p.id}"
                aria-label="أضف ${p.name} إلى السلة"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
                أضف للسلة
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    const emptyHtml = `
      <div class="empty-state" id="catalogEmptyState" hidden>
        <h3>ملقيناش منتجات مطابقة لبحثك</h3>
        <p>جرّب كلمة تانية أو اعرض كل منتجات العسل الطبيعي.</p>
        <button type="button" class="btn btn--outline" id="resetFiltersBtn">عرض كل المنتجات</button>
      </div>
    `;

    grid.innerHTML = cardsHtml + emptyHtml;
    grid.dataset.mounted = 'true';
    const resetBtn = document.getElementById('resetFiltersBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.category = 'all';
        state.search = '';
        const searchEl = document.getElementById('searchInput');
        if (searchEl) searchEl.value = '';
        syncFilterPills();
        renderProducts();
      });
    }
  }

  function renderProducts() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    ensureProductCardsMounted(grid);
    const list = getFilteredProducts();
    const visibleOrder = new Map(list.map((p, idx) => [p.id, idx]));

    PRODUCTS.forEach((p) => {
      const card = grid.querySelector(`[data-product-id="${p.id}"]`);
      if (!card) return;
      const isVisible = visibleOrder.has(p.id);
      card.hidden = !isVisible;
      card.style.display = isVisible ? '' : 'none';
      if (isVisible) card.style.order = String(visibleOrder.get(p.id));
      card.classList.toggle('is-highlighted', state.highlightedProductId === p.id);

      const variant = getVariant(p, state.selectedVariants[p.id]);
      card.querySelectorAll('[data-select-size]').forEach((btn) => {
        const selected = btn.dataset.sizeKey === variant.key;
        btn.classList.toggle('is-selected', selected);
        btn.setAttribute('aria-pressed', String(selected));
      });
      const priceWrap = card.querySelector(`[data-price-wrap="${p.id}"]`);
      if (priceWrap) {
        priceWrap.innerHTML = `
          ${variant.oldPrice ? `<span class="price-old">${formatPrice(variant.oldPrice)} ج.م</span>` : ''}
          <span class="price-current">${formatPrice(variant.price)}<span class="price-currency">ج.م</span></span>
        `;
      }
    });

    const emptyEl = document.getElementById('catalogEmptyState');
    if (emptyEl) {
      emptyEl.hidden = list.length > 0;
      emptyEl.style.display = list.length > 0 ? 'none' : '';
    }
  }

  function syncFilterPills() {
    document.querySelectorAll('[data-filter]').forEach((btn) => {
      const active = btn.dataset.filter === state.category;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active);
    });
  }

  // =========================================================
  // Interactive Honey Finder
  // =========================================================
  function renderFinder() {
    const resultEl = document.getElementById('finderResult');
    if (!resultEl) return;

    document.querySelectorAll('[data-goal]').forEach((btn) => {
      const active = btn.dataset.goal === state.finderGoal;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active);
    });

    const goal = FINDER_GOALS[state.finderGoal];
    const product = getProduct(goal.productId);
    if (!product) return;
    const defaultVariant = product.variants[product.variants.length > 1 ? 1 : 0];

    resultEl.innerHTML = `
      <img src="${product.image}" alt="${product.name}" class="finder-result__img" />
      <div>
        <div class="finder-result__badge">نرشّح لك الأفضل</div>
        <h3 class="finder-result__name">${product.name}</h3>
        <p class="finder-result__reason">${goal.reason}</p>
        <div class="finder-result__actions">
          <button type="button" class="btn btn--primary btn--sm" data-finder-add="${product.id}" data-variant="${defaultVariant.key}">
            أضف (${defaultVariant.label}) — ${formatPrice(defaultVariant.price)} ج.م
          </button>
          <button type="button" class="btn btn--outline btn--sm" data-open-modal="${product.id}">
            التفاصيل
          </button>
        </div>
      </div>
    `;
  }

  // =========================================================
  // Product Quick-View Modal
  // =========================================================
  function openModal(productId) {
    const product = getProduct(productId);
    if (!product) return;
    state.modalProductId = productId;
    state.modalQty = 1;
    renderModalContent();
    const overlay = document.getElementById('productModal');
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    const overlay = document.getElementById('productModal');
    if (!overlay) return;
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
    state.modalProductId = null;
  }

  function renderModalContent() {
    const container = document.getElementById('modalCard');
    const product = getProduct(state.modalProductId);
    if (!container || !product) return;

    const variantKey = state.selectedVariants[product.id];
    const variant = getVariant(product, variantKey);

    container.innerHTML = `
      <button type="button" class="modal-close" id="modalCloseBtn" aria-label="إغلاق">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
      <div class="modal-media">
        ${renderProductVisual(product)}
      </div>
      <div class="modal-body">
        <div class="product-meta-row">
          <span class="product-origin">${product.origin} · ${product.season}</span>
          <span class="product-rating"><span class="star">★</span> ${product.rating.toFixed(1)} (${product.reviews} تقييم)</span>
        </div>
        <h2 class="modal-title">${product.name}</h2>
        <p class="modal-desc">${product.longDesc}</p>

        <div class="lab-grid" aria-label="بيانات الفحص المعملي">
          <div class="lab-cell">
            <strong>${product.lab.sucrose}</strong>
            <span>نسبة السكروز</span>
          </div>
          <div class="lab-cell">
            <strong>${product.lab.moisture}</strong>
            <span>نسبة الرطوبة</span>
          </div>
          <div class="lab-cell">
            <strong>${product.lab.diastase}</strong>
            <span>إنزيم الدياستيز</span>
          </div>
        </div>

        <div class="flavor-bars">
          <div class="flavor-row">
            <span>الحلاوة</span>
            <div class="flavor-track"><div class="flavor-fill" style="width:${product.flavor.sweetness}%"></div></div>
          </div>
          <div class="flavor-row">
            <span>الكثافة</span>
            <div class="flavor-track"><div class="flavor-fill" style="width:${product.flavor.thickness}%"></div></div>
          </div>
          <div class="flavor-row">
            <span>العطرية</span>
            <div class="flavor-track"><div class="flavor-fill" style="width:${product.flavor.aroma}%"></div></div>
          </div>
        </div>

        <p style="font-size:0.84rem;color:var(--ink-secondary);background:var(--amber-soft);padding:10px 12px;border-radius:10px;">
          <strong>طريقة الاستخدام:</strong> ${product.usageTip}
        </p>

        <div class="size-selector" style="margin-bottom:4px;">
          ${product.variants.map((v) => `
            <button
              type="button"
              class="size-btn ${v.key === variant.key ? 'is-selected' : ''}"
              data-modal-size="${v.key}"
            >${v.label} — ${formatPrice(v.price)} ج.م</button>
          `).join('')}
        </div>

        <div class="modal-actions">
          <div class="qty-stepper" aria-label="الكمية">
            <button type="button" id="modalQtyMinus" aria-label="إنقاص">−</button>
            <span id="modalQtyVal">${state.modalQty}</span>
            <button type="button" id="modalQtyPlus" aria-label="زيادة">+</button>
          </div>
          <button type="button" class="btn btn--primary btn--block" id="modalAddBtn">
            أضف للسلة — ${formatPrice(variant.price * state.modalQty)} ج.م
          </button>
        </div>
      </div>
    `;
  }

  // =========================================================
  // Cart Calculations & Rendering
  // =========================================================
  function getCartTotals() {
    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const itemCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const discount = state.promoApplied ? Math.round(subtotal * STORE_CONFIG.promoDiscountRate) : 0;
    const afterDiscount = subtotal - discount;
    const isFreeShipping = afterDiscount >= STORE_CONFIG.freeShippingThreshold;
    const shipping = subtotal === 0 ? 0 : (isFreeShipping ? 0 : (STORE_CONFIG.shippingRates[state.governorate] || 65));
    const total = afterDiscount + shipping;
    const remainingForFree = Math.max(0, STORE_CONFIG.freeShippingThreshold - afterDiscount);
    return { subtotal, itemCount, discount, shipping, isFreeShipping, total, remainingForFree };
  }

  function updateCartBadge(bump = false) {
    const { itemCount } = getCartTotals();
    const badge = document.getElementById('cartBadge');
    const btn = document.getElementById('openCartBtn');
    if (badge) badge.textContent = itemCount;
    if (bump && btn) {
      btn.classList.remove('is-bumped');
      void btn.offsetWidth;
      btn.classList.add('is-bumped');
    }
  }

  function addToCart(productId, variantKey, qty = 1, buttonEl = null) {
    const product = getProduct(productId);
    if (!product) return;
    const variant = getVariant(product, variantKey || state.selectedVariants[product.id]);
    const cartKey = `${product.id}__${variant.key}`;
    const existing = state.cart.find((i) => i.key === cartKey);

    if (existing) {
      existing.qty += qty;
    } else {
      state.cart.push({
        key: cartKey,
        productId: product.id,
        name: product.name,
        sizeLabel: variant.label,
        price: variant.price,
        image: product.image,
        qty
      });
    }

    saveCart();
    updateCartBadge(true);
    showToast(`تمت إضافة "${product.name}" (${variant.label}) إلى السلة`);

    if (buttonEl) {
      const original = buttonEl.innerHTML;
      buttonEl.classList.add('is-added');
      buttonEl.textContent = '✓ أُضيف للسلة';
      setTimeout(() => {
        buttonEl.classList.remove('is-added');
        buttonEl.innerHTML = original;
      }, 1250);
    }

    if (document.getElementById('cartDrawer').classList.contains('is-open')) {
      renderDrawer();
    }
  }

  function addUpsellDipper() {
    const u = STORE_CONFIG.dipperUpsell;
    const existing = state.cart.find((i) => i.key === u.id);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        key: u.id,
        productId: u.id,
        name: u.name,
        sizeLabel: u.sizeLabel,
        price: u.price,
        image: u.image,
        qty: 1
      });
    }
    saveCart();
    updateCartBadge(true);
    renderDrawer();
    showToast('تمت إضافة ملعقة العسل الخشب إلى السلة');
  }

  function openCartDrawer(mode = 'cart') {
    state.drawerMode = mode;
    renderDrawer();
    document.getElementById('cartDrawer').classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeCartDrawer() {
    document.getElementById('cartDrawer').classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function buildWhatsAppOrderText(order) {
    const lines = [
      `مرحباً ${STORE_CONFIG.name} 🍯`,
      `أرغب في تأكيد طلبي رقم: ${order.id}`,
      ``,
      `*المنتجات:*`,
      ...order.items.map((i) => `- ${i.name} (${i.sizeLabel}) × ${i.qty} = ${formatPrice(i.price * i.qty)} ج.م`),
      ``,
      `المجموع الفرعي: ${formatPrice(order.subtotal)} ج.م`,
      order.discount > 0 ? `الخصم (${STORE_CONFIG.promoCode}): -${formatPrice(order.discount)} ج.م` : null,
      `الشحن (${order.governorate}): ${order.shipping === 0 ? 'مجاني' : `${formatPrice(order.shipping)} ج.م`}`,
      `*الإجمالي المطلوب: ${formatPrice(order.total)} ج.م*`,
      ``,
      `*بيانات التوصيل:*`,
      `الاسم: ${order.customerName}`,
      `الموبايل: ${order.phone}`,
      `المحافظة: ${order.governorate}`,
      `العنوان: ${order.address}`,
      `طريقة الدفع: ${order.payment}`,
      order.notes ? `ملاحظات: ${order.notes}` : null
    ].filter(Boolean);
    return lines.join('\n');
  }

  function renderDrawer() {
    const headTitle = document.getElementById('drawerTitle');
    const shippingBar = document.getElementById('drawerShipping');
    const body = document.getElementById('drawerBody');
    const foot = document.getElementById('drawerFoot');
    const totals = getCartTotals();

    if (state.drawerMode === 'confirm' && state.lastOrder) {
      headTitle.textContent = 'تم استلام طلبك';
      shippingBar.style.display = 'none';
      const waText = encodeURIComponent(buildWhatsAppOrderText(state.lastOrder));
      const waUrl = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${waText}`;

      body.innerHTML = `
        <div class="confirm-card">
          <div class="confirm-icon">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <h3>شكراً لطلبك من مناحل رحيق!</h3>
          <span class="confirm-id">${state.lastOrder.id}</span>
          <p style="font-size:0.88rem;color:var(--ink-secondary);line-height:1.7;">
            سنتواصل معك هاتفياً أو عبر واتساب خلال ساعتين لتأكيد موعد التوصيل إلى <strong>${state.lastOrder.governorate}</strong>.
          </p>
          <div class="confirm-summary">
            <div><strong>العميل:</strong> ${state.lastOrder.customerName}</div>
            <div><strong>رقم التواصل:</strong> <span dir="ltr">${state.lastOrder.phone}</span></div>
            <div><strong>طريقة الدفع:</strong> ${state.lastOrder.payment}</div>
            <div><strong>الإجمالي:</strong> ${formatPrice(state.lastOrder.total)} ج.م</div>
          </div>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp btn--block">
            أرسل تفاصيل الطلب عبر واتساب
          </a>
          <button type="button" class="btn btn--outline btn--block" id="copyOrderBtn">
            نسخ ملخص الطلب
          </button>
          <button type="button" class="btn btn--dark btn--block" id="continueShopBtn">
            العودة للمتجر
          </button>
        </div>
      `;
      foot.innerHTML = '';
      foot.style.display = 'none';
      return;
    }

    if (state.drawerMode === 'checkout') {
      headTitle.textContent = 'إتمام الطلب';
      shippingBar.style.display = 'none';
      foot.style.display = 'flex';

      const govOptions = Object.keys(STORE_CONFIG.shippingRates)
        .map((g) => `<option value="${g}" ${g === state.governorate ? 'selected' : ''}>${g} (${totals.isFreeShipping ? 'مجاني' : `${STORE_CONFIG.shippingRates[g]} ج.م`})</option>`)
        .join('');

      body.innerHTML = `
        <button type="button" class="btn btn--outline btn--sm" id="backToCartBtn" style="align-self:flex-start;">
          → رجوع للسلة
        </button>
        <form id="checkoutForm" class="checkout-form" novalidate>
          <div class="field">
            <label for="custName">الاسم بالكامل *</label>
            <input id="custName" name="customerName" type="text" placeholder="مثال: أحمد محمود" required />
            <span class="field-error" id="errName"></span>
          </div>
          <div class="field">
            <label for="custPhone">رقم الموبايل (واتساب) *</label>
            <input id="custPhone" name="phone" type="tel" dir="ltr" placeholder="010xxxxxxxx" required />
            <span class="field-error" id="errPhone"></span>
          </div>
          <div class="field">
            <label for="custGov">المحافظة *</label>
            <select id="custGov" name="governorate">${govOptions}</select>
          </div>
          <div class="field">
            <label for="custAddress">العنوان بالتفصيل *</label>
            <textarea id="custAddress" name="address" rows="2" placeholder="الحي، الشارع، رقم العمارة والشقة" required></textarea>
            <span class="field-error" id="errAddress"></span>
          </div>
          <div class="field">
            <label>طريقة الدفع</label>
            <div class="payment-options">
              <label class="payment-opt">
                <input type="radio" name="payment" value="الدفع عند الاستلام" checked />
                الدفع عند الاستلام (مع حق المعاينة)
              </label>
              <label class="payment-opt">
                <input type="radio" name="payment" value="إنستاباي (InstaPay)" />
                تحويل إنستاباي (InstaPay)
              </label>
              <label class="payment-opt">
                <input type="radio" name="payment" value="فودافون كاش" />
                محفظة فودافون كاش
              </label>
            </div>
          </div>
          <div class="field">
            <label for="custNotes">ملاحظات إضافية (اختياري)</label>
            <input id="custNotes" name="notes" type="text" placeholder="مثال: تغليف هدية أو وقت توصيل مفضل" />
          </div>
        </form>
      `;

      foot.innerHTML = `
        <div class="summary-row"><span>المجموع الفرعي</span><span>${formatPrice(totals.subtotal)} ج.م</span></div>
        ${totals.discount > 0 ? `<div class="summary-row summary-row--discount"><span>خصم (${STORE_CONFIG.promoCode})</span><span><span dir="ltr">-${formatPrice(totals.discount)}</span> ج.م</span></div>` : ''}
        <div class="summary-row"><span>الشحن (${state.governorate})</span><span>${totals.shipping === 0 ? 'مجاني' : `${formatPrice(totals.shipping)} ج.م`}</span></div>
        <div class="summary-row summary-row--total"><span>الإجمالي</span><span>${formatPrice(totals.total)} ج.م</span></div>
        <button type="submit" form="checkoutForm" class="btn btn--primary btn--block">تأكيد الطلب الآن</button>
      `;
      return;
    }

    // Default: Cart view
    headTitle.textContent = `سلة التسوق (${totals.itemCount})`;
    if (state.cart.length === 0) {
      shippingBar.style.display = 'none';
      foot.style.display = 'none';
      body.innerHTML = `
        <div class="cart-empty">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
          <p style="font-weight:700;color:var(--ink);margin-bottom:6px;">سلة التسوق فارغة حالياً</p>
          <p style="font-size:0.86rem;margin-bottom:18px;">استكشف تشكيلتنا من العسل الطبيعي الخام واختر ما يناسبك.</p>
          <button type="button" class="btn btn--primary btn--sm" id="shopNowFromCart">تسوّق المنتجات</button>
        </div>
      `;
      return;
    }

    // Free shipping progress bar
    shippingBar.style.display = 'block';
    const pct = Math.min(100, Math.round(((STORE_CONFIG.freeShippingThreshold - totals.remainingForFree) / STORE_CONFIG.freeShippingThreshold) * 100));
    shippingBar.innerHTML = totals.isFreeShipping
      ? `<div>🎉 مبروك! حصلت على <strong>شحن مجاني</strong> لجميع المحافظات.</div>
         <div class="shipping-track"><div class="shipping-fill is-free" style="width:100%"></div></div>`
      : `<div>أضف <strong>${formatPrice(totals.remainingForFree)} ج.م</strong> أخرى للحصول على شحن مجاني.</div>
         <div class="shipping-track"><div class="shipping-fill" style="width:${pct}%"></div></div>`;

    const hasDipper = state.cart.some((i) => i.key === STORE_CONFIG.dipperUpsell.id);
    const itemsHtml = state.cart.map((item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" class="cart-item__img" />
        <div>
          <div class="cart-item__head">
            <div>
              <div class="cart-item__name">${item.name}</div>
              <div class="cart-item__size">${item.sizeLabel}</div>
            </div>
            <button type="button" class="cart-remove" data-remove-key="${item.key}" aria-label="حذف ${item.name}">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/></svg>
            </button>
          </div>
          <div class="cart-item__foot">
            <div class="cart-qty">
              <button type="button" data-qty-change="-1" data-qty-key="${item.key}" aria-label="إنقاص">−</button>
              <span>${item.qty}</span>
              <button type="button" data-qty-change="1" data-qty-key="${item.key}" aria-label="زيادة">+</button>
            </div>
            <span class="cart-item__price">${formatPrice(item.price * item.qty)} ج.م</span>
          </div>
        </div>
      </div>
    `).join('');

    const upsellHtml = hasDipper ? '' : `
      <div class="upsell-box">
        <div>
          <strong>ملعقة عسل خشب زيتون طبيعي</strong>
          <span>مثالية للحفاظ على إنزيمات العسل — ${STORE_CONFIG.dipperUpsell.price} ج.م</span>
        </div>
        <button type="button" class="btn btn--outline btn--sm" id="addUpsellBtn">+ أضف</button>
      </div>
    `;

    const promoHtml = `
      <div>
        <div class="promo-row">
          <input type="text" id="promoInput" class="promo-input" placeholder="كود الخصم: RAHEEQ10" value="${state.promoApplied ? STORE_CONFIG.promoCode : ''}" />
          <button type="button" class="btn btn--dark btn--sm" id="applyPromoBtn">${state.promoApplied ? 'مُفعّل' : 'تطبيق'}</button>
        </div>
        <div id="promoMsg" class="promo-msg ${state.promoApplied ? 'is-ok' : ''}">
          ${state.promoApplied ? 'تم تطبيق خصم 10% بنجاح!' : ''}
        </div>
      </div>
    `;

    body.innerHTML = itemsHtml + upsellHtml + promoHtml;
    foot.style.display = 'flex';
    foot.innerHTML = `
      <div class="summary-row"><span>المجموع الفرعي</span><span>${formatPrice(totals.subtotal)} ج.م</span></div>
      ${totals.discount > 0 ? `<div class="summary-row summary-row--discount"><span>خصم (${STORE_CONFIG.promoCode})</span><span><span dir="ltr">-${formatPrice(totals.discount)}</span> ج.م</span></div>` : ''}
      <div class="summary-row"><span>الشحن التقديري (${state.governorate})</span><span>${totals.shipping === 0 ? 'مجاني' : `${formatPrice(totals.shipping)} ج.م`}</span></div>
      <div class="summary-row summary-row--total"><span>الإجمالي</span><span>${formatPrice(totals.total)} ج.م</span></div>
      <button type="button" class="btn btn--primary btn--block" id="goCheckoutBtn">إتمام الطلب</button>
    `;
  }

  // =========================================================
  // Event Delegation & Initialization
  // =========================================================
  function initEvents() {
    // Sticky header shadow
    const header = document.getElementById('siteHeader');
    window.addEventListener('scroll', () => {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 16);
    }, { passive: true });

    // Mobile drawer
    const mobileNav = document.getElementById('mobileNav');
    document.getElementById('menuToggle')?.addEventListener('click', () => mobileNav.classList.add('is-open'));
    document.getElementById('mobileNavClose')?.addEventListener('click', () => mobileNav.classList.remove('is-open'));
    document.getElementById('mobileNavBackdrop')?.addEventListener('click', () => mobileNav.classList.remove('is-open'));
    mobileNav?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => mobileNav.classList.remove('is-open')));

    // Copy promo code from announcement bar
    document.getElementById('copyPromoBar')?.addEventListener('click', () => {
      navigator.clipboard?.writeText(STORE_CONFIG.promoCode).catch(() => {});
      showToast(`تم نسخ كود الخصم: ${STORE_CONFIG.promoCode}`);
    });

    // Category filter pills
    document.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.category = btn.dataset.filter;
        syncFilterPills();
        renderProducts();
      });
    });

    // Search input & sort select
    document.getElementById('searchInput')?.addEventListener('input', (e) => {
      state.search = e.target.value;
      renderProducts();
    });

    document.getElementById('sortSelect')?.addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderProducts();
    });

    // Finder buttons
    document.querySelectorAll('[data-goal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.finderGoal = btn.dataset.goal;
        renderFinder();
      });
    });

    // Guide Tabs
    document.querySelectorAll('[data-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.dataset.tab;
        document.querySelectorAll('[data-tab]').forEach((b) => {
          b.classList.toggle('is-active', b.dataset.tab === target);
          b.setAttribute('aria-selected', b.dataset.tab === target);
        });
        document.querySelectorAll('[data-tab-panel]').forEach((panel) => {
          panel.classList.toggle('is-active', panel.dataset.tabPanel === target);
        });
      });
    });

    // FAQ Accordion
    document.querySelectorAll('.faq-question').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const answer = item.querySelector('.faq-answer');
        const isOpen = item.classList.contains('is-open');

        document.querySelectorAll('.faq-item').forEach((other) => {
          other.classList.remove('is-open');
          other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
          other.querySelector('.faq-answer').style.maxHeight = null;
        });

        if (!isOpen) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      });
    });

    // Newsletter form
    document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('newsletterInput');
      if (!input.value.trim() || !input.value.includes('@')) {
        showToast('من فضلك أدخل بريد إلكتروني صحيح');
        return;
      }
      input.value = '';
      showToast('تم اشتراكك بنجاح! سنصلك بأحدث عروض القطفات الجديدة.');
    });

    // Open cart drawer
    document.getElementById('openCartBtn')?.addEventListener('click', () => openCartDrawer('cart'));
    document.getElementById('closeCartBtn')?.addEventListener('click', closeCartDrawer);
    document.getElementById('cartBackdrop')?.addEventListener('click', closeCartDrawer);

    // Close modal on backdrop
    document.getElementById('productModal')?.addEventListener('click', (e) => {
      if (e.target.id === 'productModal') closeModal();
    });

    // Escape key closes modal/drawer/mobileNav
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal();
        closeCartDrawer();
        mobileNav?.classList.remove('is-open');
      }
    });

    // Global delegated clicks
    document.addEventListener('click', (e) => {
      // Size selector on product card
      const sizeBtn = e.target.closest('[data-select-size]');
      if (sizeBtn) {
        const pid = sizeBtn.dataset.selectSize;
        state.selectedVariants[pid] = sizeBtn.dataset.sizeKey;
        renderProducts();
        return;
      }

      // Add to cart on product card
      const addBtn = e.target.closest('[data-add-cart]');
      if (addBtn) {
        addToCart(addBtn.dataset.addCart, null, 1, addBtn);
        return;
      }

      // Add from Finder
      const finderAdd = e.target.closest('[data-finder-add]');
      if (finderAdd) {
        addToCart(finderAdd.dataset.finderAdd, finderAdd.dataset.variant, 1, finderAdd);
        return;
      }

      // Open quick-view modal
      const modalTrigger = e.target.closest('[data-open-modal]');
      if (modalTrigger) {
        openModal(modalTrigger.dataset.openModal);
        return;
      }

      // Modal internal buttons
      if (e.target.closest('#modalCloseBtn')) {
        closeModal();
        return;
      }
      const modalSizeBtn = e.target.closest('[data-modal-size]');
      if (modalSizeBtn && state.modalProductId) {
        state.selectedVariants[state.modalProductId] = modalSizeBtn.dataset.modalSize;
        renderModalContent();
        renderProducts();
        return;
      }
      if (e.target.closest('#modalQtyMinus')) {
        state.modalQty = Math.max(1, state.modalQty - 1);
        renderModalContent();
        return;
      }
      if (e.target.closest('#modalQtyPlus')) {
        state.modalQty = Math.min(20, state.modalQty + 1);
        renderModalContent();
        return;
      }
      if (e.target.closest('#modalAddBtn') && state.modalProductId) {
        const pid = state.modalProductId;
        const qty = state.modalQty;
        closeModal();
        addToCart(pid, state.selectedVariants[pid], qty);
        return;
      }

      // Drawer actions
      if (e.target.closest('#shopNowFromCart') || e.target.closest('#continueShopBtn')) {
        closeCartDrawer();
        document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      const qtyBtn = e.target.closest('[data-qty-key]');
      if (qtyBtn) {
        const key = qtyBtn.dataset.qtyKey;
        const delta = parseInt(qtyBtn.dataset.qtyChange, 10);
        const item = state.cart.find((i) => i.key === key);
        if (item) {
          item.qty += delta;
          if (item.qty <= 0) state.cart = state.cart.filter((i) => i.key !== key);
          saveCart();
          updateCartBadge();
          renderDrawer();
        }
        return;
      }
      const removeBtn = e.target.closest('[data-remove-key]');
      if (removeBtn) {
        state.cart = state.cart.filter((i) => i.key !== removeBtn.dataset.removeKey);
        saveCart();
        updateCartBadge();
        renderDrawer();
        return;
      }
      if (e.target.closest('#addUpsellBtn')) {
        addUpsellDipper();
        return;
      }
      if (e.target.closest('#applyPromoBtn')) {
        const input = document.getElementById('promoInput');
        const msg = document.getElementById('promoMsg');
        const code = (input?.value || '').trim().toUpperCase();
        if (code === STORE_CONFIG.promoCode) {
          state.promoApplied = true;
          renderDrawer();
          showToast('تم تفعيل كود الخصم 10% بنجاح!');
        } else {
          state.promoApplied = false;
          if (msg) {
            msg.className = 'promo-msg is-err';
            msg.textContent = `الكود غير صحيح — جرّب ${STORE_CONFIG.promoCode}`;
          }
        }
        return;
      }
      if (e.target.closest('#goCheckoutBtn')) {
        state.drawerMode = 'checkout';
        renderDrawer();
        return;
      }
      if (e.target.closest('#backToCartBtn')) {
        state.drawerMode = 'cart';
        renderDrawer();
        return;
      }
      if (e.target.closest('#copyOrderBtn') && state.lastOrder) {
        const text = buildWhatsAppOrderText(state.lastOrder);
        navigator.clipboard?.writeText(text).then(() => {
          showToast('تم نسخ ملخص الطلب بنجاح');
        }).catch(() => {
          showToast('الطلب جاهز — يمكنك إرساله عبر زر واتساب');
        });
      }
    });

    // Governorate change updates shipping live in checkout
    document.addEventListener('change', (e) => {
      if (e.target.id === 'custGov') {
        state.governorate = e.target.value;
        const totals = getCartTotals();
        const foot = document.getElementById('drawerFoot');
        if (foot && state.drawerMode === 'checkout') {
          foot.innerHTML = `
            <div class="summary-row"><span>المجموع الفرعي</span><span>${formatPrice(totals.subtotal)} ج.م</span></div>
            ${totals.discount > 0 ? `<div class="summary-row summary-row--discount"><span>خصم (${STORE_CONFIG.promoCode})</span><span><span dir="ltr">-${formatPrice(totals.discount)}</span> ج.م</span></div>` : ''}
            <div class="summary-row"><span>الشحن (${state.governorate})</span><span>${totals.shipping === 0 ? 'مجاني' : `${formatPrice(totals.shipping)} ج.م`}</span></div>
            <div class="summary-row summary-row--total"><span>الإجمالي</span><span>${formatPrice(totals.total)} ج.م</span></div>
            <button type="submit" form="checkoutForm" class="btn btn--primary btn--block">تأكيد الطلب الآن</button>
          `;
        }
      }
    });

    // Checkout form submit
    document.addEventListener('submit', (e) => {
      if (e.target.id !== 'checkoutForm') return;
      e.preventDefault();

      const name = document.getElementById('custName').value.trim();
      const phone = document.getElementById('custPhone').value.trim().replace(/\s+/g, '');
      const address = document.getElementById('custAddress').value.trim();
      const notes = document.getElementById('custNotes').value.trim();
      const payment = document.querySelector('input[name="payment"]:checked')?.value || 'الدفع عند الاستلام';

      let valid = true;
      document.getElementById('errName').textContent = '';
      document.getElementById('errPhone').textContent = '';
      document.getElementById('errAddress').textContent = '';

      if (name.length < 3) {
        document.getElementById('errName').textContent = 'من فضلك اكتب الاسم بالكامل';
        valid = false;
      }
      if (!/^01[0125][0-9]{8}$/.test(phone)) {
        document.getElementById('errPhone').textContent = 'أدخل رقم موبايل مصري صحيح (11 رقم يبدأ بـ 01)';
        valid = false;
      }
      if (address.length < 8) {
        document.getElementById('errAddress').textContent = 'اكتب العنوان بالتفصيل لتسهيل التوصيل';
        valid = false;
      }
      if (!valid) return;

      const totals = getCartTotals();
      const orderNum = 'RHQ-' + Math.floor(1000 + Math.random() * 9000);
      state.lastOrder = {
        id: orderNum,
        customerName: name,
        phone,
        governorate: state.governorate,
        address,
        payment,
        notes,
        items: [...state.cart],
        ...totals
      };

      state.cart = [];
      state.promoApplied = false;
      saveCart();
      updateCartBadge();
      state.drawerMode = 'confirm';
      renderDrawer();
      showToast(`تم تأكيد طلبك رقم ${orderNum}`);
    });
  }

  // Boot
  renderProducts();
  renderFinder();
  updateCartBadge();
  initEvents();
})();
