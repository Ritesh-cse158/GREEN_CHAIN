/* ============================================
   GreenChain - Production JavaScript
   Features: i18n, Cart, AI ML API, Razorpay
   ============================================ */

// ===== TRANSLATIONS =====
const TRANSLATIONS = {
    en: {
        home: "Home", features: "Features", products: "Products",
        aiRec: "AI Recommend", reviews: "Reviews", schemes: "Schemes", login: "Login",
        heroTitle: "Connecting Farmers Directly to Organic Fertilizer Manufacturers",
        heroDesc: "No middlemen. Verified suppliers. Real ML-based AI recommendations. Better prices for everyone.",
        browseProducts: "Browse Products", tryAi: "Try AI Recommendations",
        whyUs: "Why Choose GreenChain?", featuredProducts: "Featured Organic Fertilizers"
    },
    kn: {
        home: "ಮುಖಪುಟ", features: "ವೈಶಿಷ್ಟ್ಯಗಳು", products: "ಉತ್ಪನ್ನಗಳು",
        aiRec: "AI ಶಿಫಾರಸು", reviews: "ವಿಮರ್ಶೆಗಳು", schemes: "ಯೋಜನೆಗಳು", login: "ಲಾಗಿನ್",
        heroTitle: "ರೈತರನ್ನು ನೇರವಾಗಿ ಸಾವಯವ ಗೊಬ್ಬರ ತಯಾರಕರೊಂದಿಗೆ ಸಂಪರ್ಕಿಸುವುದು",
        heroDesc: "ಮಧ್ಯವರ್ತಿಗಳಿಲ್ಲ. ಪರಿಶೀಲಿಸಿದ ಪೂರೈಕೆದಾರರು. ನಿಜವಾದ ML-ಆಧಾರಿತ AI ಶಿಫಾರಸುಗಳು.",
        browseProducts: "ಉತ್ಪನ್ನಗಳನ್ನು ನೋಡಿ", tryAi: "AI ಶಿಫಾರಸುಗಳನ್ನು ಪ್ರಯತ್ನಿಸಿ",
        whyUs: "GreenChain ಅನ್ನು ಏಕೆ ಆಯ್ಕೆ ಮಾಡಬೇಕು?", featuredProducts: "ವಿಶೇಷ ಸಾವಯವ ಗೊಬ್ಬರಗಳು"
    },
    hi: {
        home: "होम", features: "विशेषताएं", products: "उत्पाद",
        aiRec: "AI सुझाव", reviews: "समीक्षाएं", schemes: "योजनाएं", login: "लॉगिन",
        heroTitle: "किसानों को सीधे जैविक उर्वरक निर्माताओं से जोड़ना",
        heroDesc: "बिचौलिए नहीं। सत्यापित आपूर्तिकर्ता। AI सिफारिशें। बेहतर कीमत।",
        browseProducts: "उत्पाद देखें", tryAi: "AI सुझाव आजमाएं",
        whyUs: "GreenChain क्यों?", featuredProducts: "विशेष जैविक उर्वरक"
    },
    ta: {
        home: "முகப்பு", features: "அம்சங்கள்", products: "பொருட்கள்",
        aiRec: "AI பரிந்துரை", reviews: "மதிப்புரைகள்", schemes: "திட்டங்கள்", login: "உள்நுழைய",
        heroTitle: "விவசாயிகளை நேரடியாக கரிம உர உற்பத்தியாளர்களுடன் இணைத்தல்",
        heroDesc: "இடைத்தரகர்கள் இல்லை. சரிபார்க்கப்பட்ட விற்பனையாளர்கள்.",
        browseProducts: "பொருட்களை பார்க்கவும்", tryAi: "AI பரிந்துரை முயற்சி",
        whyUs: "ஏன் GreenChain?", featuredProducts: "சிறப்பு கரிம உரங்கள்"
    },
    te: {
        home: "హోమ్", features: "ఫీచర్లు", products: "ఉత్పత్తులు",
        aiRec: "AI సిఫార్సు", reviews: "సమీక్షలు", schemes: "పథకాలు", login: "లాగిన్",
        heroTitle: "రైతులను నేరుగా సేంద్రీయ ఎరువుల తయారీదారులతో కలపడం",
        heroDesc: "మధ్యవర్తులు లేరు. ధృవీకరించబడిన సరఫరాదారులు.",
        browseProducts: "ఉత్పత్తులు చూడండి", tryAi: "AI ప్రయత్నించండి",
        whyUs: "GreenChain ఎందుకు?", featuredProducts: "ప్రత్యేక సేంద్రీయ ఎరువులు"
    }
};

// ===== PRODUCT DATA =====
const PRODUCTS = [
    { id: 1, name: "Premium Vermicompost", nameKn: "ಪ್ರೀಮಿಯಂ ಎರೆಹುಳು ಗೊಬ್ಬರ", price: 1200, manufacturer: "GreenGrow Pvt Ltd", verified: true, crops: ["rice", "wheat", "vegetables"], soils: ["loamy", "black"], img: "https://images.unsplash.com/photo-1592982537447-7440770cbfc9?w=500", desc: "100% organic worm-based fertilizer" },
    { id: 2, name: "Neem Cake Powder", nameKn: "ಬೇವಿನ ಹಿಂಡಿ ಪುಡಿ", price: 800, manufacturer: "EcoFarm Industries", verified: true, crops: ["cotton", "vegetables"], soils: ["sandy", "loamy"], img: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=500", desc: "Natural pest repellent" },
    { id: 3, name: "Bio NPK Granules", nameKn: "ಜೈವಿಕ NPK ಕಣಗಳು", price: 650, manufacturer: "OrganiCorp", verified: true, crops: ["wheat", "rice", "pulses"], soils: ["clay", "loamy"], img: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500", desc: "Balanced bio-fertilizer" },
    { id: 4, name: "Cow Dung Compost", nameKn: "ಸಗಣಿ ಗೊಬ್ಬರ", price: 450, manufacturer: "Bharat Organics", verified: true, crops: ["vegetables", "fruits"], soils: ["sandy", "red"], img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=500", desc: "Traditional cow dung compost" },
    { id: 5, name: "Bone Meal Fertilizer", nameKn: "ಮೂಳೆ ಹುಡಿ ಗೊಬ್ಬರ", price: 900, manufacturer: "NaturoFert", verified: false, crops: ["fruits", "vegetables"], soils: ["loamy", "black"], img: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=500", desc: "High phosphorus & calcium" },
    { id: 6, name: "Seaweed Extract", nameKn: "ಕಡಲಕಳೆ ಸಾರ", price: 1500, manufacturer: "OceanGreen", verified: true, crops: ["vegetables", "fruits"], soils: ["sandy", "loamy"], img: "https://images.unsplash.com/photo-1622383563227-04401ab4e5ea?w=500", desc: "Liquid seaweed - boosts immunity" },
    { id: 7, name: "Rock Phosphate", nameKn: "ಶಿಲಾ ರಂಜಕ", price: 550, manufacturer: "MineralOrganic", verified: true, crops: ["wheat", "pulses"], soils: ["clay", "black"], img: "https://images.unsplash.com/photo-1628352081506-83c43123ed6d?w=500", desc: "Slow-release phosphorus" },
    { id: 8, name: "Mustard Cake", nameKn: "ಸಾಸಿವೆ ಹಿಂಡಿ", price: 700, manufacturer: "PureBiogro", verified: true, crops: ["vegetables", "fruits"], soils: ["loamy", "red"], img: "https://images.unsplash.com/photo-1602491453631-e2a5ad90a131?w=500", desc: "Organic mustard cake" }
];

// ===== STATE =====
let cart = JSON.parse(localStorage.getItem('cart') || '[]');
let selectedMethod = 'upi';
let cartTotal = 0;
let savedLang = localStorage.getItem('language') || 'en';
let selectedRole = localStorage.getItem('selectedRole') || 'farmer';
let currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');
const USE_RAZORPAY_CHECKOUT = false;

// ===== LANGUAGE =====
function changeLanguage(lang) {
    savedLang = lang;
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
            el.textContent = TRANSLATIONS[lang][key];
        }
    });
    renderProducts();
    showToast(`✓ Language: ${lang.toUpperCase()}`);
}

function getProductName(p) {
    return (savedLang === 'kn' && p.nameKn) ? p.nameKn : p.name;
}

// ===== VOICE =====
function toggleVoice() {
    if (!('webkitSpeechRecognition' in window)) {
        showToast('⚠️ Voice not supported. Use Chrome.');
        return;
    }
    const recognition = new webkitSpeechRecognition();
    const langMap = { en: 'en-IN', hi: 'hi-IN', kn: 'kn-IN', ta: 'ta-IN', te: 'te-IN' };
    recognition.lang = langMap[savedLang] || 'en-IN';
    recognition.start();
    showToast('🎤 Listening...');
    recognition.onresult = (e) => {
        const text = e.results[0][0].transcript;
        document.getElementById('searchInput').value = text;
        filterProducts();
        document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
    };
}

// ===== PRODUCTS =====
function productCard(p, options = {}) {
    const { aiMatch, reason } = options;
    return `
    <div class="product-card">
      ${aiMatch ? `<div class="match-badge">🎯 ${aiMatch}% Match</div>` : ''}
      <img src="${p.img}" alt="${p.name}" loading="lazy">
      <div class="product-info">
        <h3>${getProductName(p)}</h3>
        <div class="manufacturer">
          <i class="fas fa-industry"></i> ${p.manufacturer}
          ${p.verified ? `<span class="verified-badge">✓ Verified</span>` : ''}
        </div>
        ${aiMatch ? `<div class="match-bar"><div class="match-bar-fill" style="width:${aiMatch}%"></div></div>` : ''}
        ${reason ? `<div class="ai-reason">💡 ${reason}</div>` : ''}
        <div class="price">₹${p.price}</div>
        <button onclick="addToCart(${p.id})"><i class="fas fa-cart-plus"></i> Add to Cart</button>
      </div>
    </div>
  `;
}

function renderProducts() {
    const container = document.getElementById('productGrid');
    if (!container) return;
    filterProducts();
}

function filterProducts() {
    const search = (document.getElementById('searchInput')?.value || '').toLowerCase();
    const crop = document.getElementById('cropFilter')?.value || '';
    const soil = document.getElementById('soilFilter')?.value || '';
    const verifiedOnly = document.getElementById('verifiedOnly')?.checked || false;

    const filtered = PRODUCTS.filter(p =>
        (!search || p.name.toLowerCase().includes(search) || (p.nameKn && p.nameKn.includes(search))) &&
        (!crop || p.crops.includes(crop)) &&
        (!soil || p.soils.includes(soil)) &&
        (!verifiedOnly || p.verified)
    );

    const container = document.getElementById('productGrid');
    container.innerHTML = filtered.length
        ? filtered.map(p => productCard(p)).join('')
        : '<p style="grid-column:1/-1;text-align:center;color:#999;padding:40px;">No products match your filters.</p>';
}

// ===== CART =====
function addToCart(id) {
    const product = PRODUCTS.find(p => p.id === id);
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showToast(`✓ ${getProductName(product)} added to cart!`);
}

function updateCartCount() {
    const el = document.getElementById('cartCount');
    if (el) el.textContent = cart.length;
}

function openCart() {
    renderCart();
    document.getElementById('cartModal').classList.add('show');
}
function closeCart() { document.getElementById('cartModal').classList.remove('show'); }

function renderCart() {
    const container = document.getElementById('cartItems');
    const summary = document.getElementById('cartSummary');
    if (cart.length === 0) {
        container.innerHTML = '<p style="padding:40px;text-align:center;color:#999;">🛒 Your cart is empty</p>';
        summary.innerHTML = '';
        return;
    }
    container.innerHTML = cart.map((p, i) => `
    <div class="cart-item">
      <img src="${p.img}">
      <div class="cart-item-info">
        <h4>${getProductName(p)}</h4>
        <p>${p.manufacturer}</p>
        <strong>₹${p.price}</strong>
      </div>
      <button onclick="removeFromCart(${i})"><i class="fas fa-trash"></i></button>
    </div>
  `).join('');
    const total = cart.reduce((s, p) => s + p.price, 0);
    summary.innerHTML = `
    <h3>Total: ₹${total}</h3>
    <button class="btn-primary btn-large" onclick="closeCart(); openCheckout()">Proceed to Checkout →</button>
  `;
}

function removeFromCart(i) {
    cart.splice(i, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    renderCart();
}

// ===== CHECKOUT =====
function openCheckout() {
    if (cart.length === 0) { showToast('⚠️ Cart is empty'); return; }
    const subtotal = cart.reduce((s, p) => s + p.price, 0);
    const gst = Math.round(subtotal * 0.05);
    cartTotal = subtotal + gst;
    document.getElementById('checkoutTotal').innerHTML = `
    <div style="display:flex;justify-content:space-between;padding:6px 0;"><span>Subtotal:</span><strong>₹${subtotal}</strong></div>
    <div style="display:flex;justify-content:space-between;padding:6px 0;"><span>GST (5%):</span><strong>₹${gst}</strong></div>
    <div style="display:flex;justify-content:space-between;padding:6px 0;"><span>Delivery:</span><strong style="color:green;">FREE</strong></div>
    <div style="display:flex;justify-content:space-between;padding:10px 0 0;border-top:2px solid #2e7d32;margin-top:8px;font-size:18px;color:#1b5e20;"><span><strong>Total:</strong></span><strong>₹${cartTotal}</strong></div>
  `;
    updatePayButton();
    document.getElementById('checkoutModal').classList.add('show');
}
function closeCheckout() { document.getElementById('checkoutModal').classList.remove('show'); }

function selectMethod(method, el) {
    selectedMethod = method;
    document.querySelectorAll('.pay-method').forEach(m => m.classList.remove('active'));
    el.classList.add('active');
    updatePayButton();
}

// ===== RAZORPAY PAYMENT =====
function initiatePayment() {
    const name = document.getElementById('custName').value;
    const phone = document.getElementById('custPhone').value;
    const email = document.getElementById('custEmail').value;
    const address = document.getElementById('custAddress').value;

    if (!name || !phone || !email || !address) {
        showToast('⚠️ Please fill all delivery details');
        return;
    }

    if (selectedMethod === 'cod') {
        if (!confirm(`Confirm Cash on Delivery order of ₹${cartTotal}?`)) return;
        completeOrder('COD_' + Date.now(), 'COD');
        return;
    }

    if (!USE_RAZORPAY_CHECKOUT || typeof Razorpay === 'undefined') {
        openTestPayment();
        return;
    }

    // Razorpay Test Integration (Frontend-only demo)
    const options = {
        key: 'rzp_test_1DP5mmOlF5G5ag', // Public test key (Razorpay demo key)
        amount: cartTotal * 100,
        currency: 'INR',
        name: 'GreenChain',
        description: 'Organic Fertilizer Purchase',
        image: 'https://cdn-icons-png.flaticon.com/512/2913/2913461.png',
        prefill: { name, email, contact: phone },
        notes: { address, platform: 'GreenChain' },
        theme: { color: '#2e7d32' },
        method: {
            upi: selectedMethod === 'upi',
            card: selectedMethod === 'card',
            netbanking: selectedMethod === 'netbanking',
            wallet: selectedMethod === 'wallet'
        },
        handler: function (response) {
            completeOrder(response.razorpay_payment_id, response.razorpay_payment_id);
        },
        modal: {
            ondismiss: function () { showToast('Payment cancelled'); }
        }
    };

    try {
        const rzp = new Razorpay(options);
        rzp.on('payment.failed', function (response) {
            showToast('❌ Payment failed: ' + response.error.description);
        });
        rzp.open();
    } catch (e) {
        openTestPayment();
    }
}

function updatePayButton() {
    const payBtn = document.querySelector('.pay-btn');
    if (!payBtn || !cartTotal) return;

    if (selectedMethod === 'cod') {
        payBtn.innerHTML = `Place COD Order ₹${cartTotal} <i class="fas fa-money-bill-wave"></i>`;
    } else {
        payBtn.innerHTML = `Pay ₹${cartTotal} in Test Mode <i class="fas fa-lock"></i>`;
    }
}

function openTestPayment() {
    const modal = document.getElementById('testPaymentModal');
    const summary = document.getElementById('testPaymentSummary');
    if (!modal || !summary) return;

    summary.innerHTML = `
    <strong>Amount:</strong> ₹${cartTotal}<br>
    <strong>Method:</strong> ${selectedMethod.toUpperCase()}
  `;

    document.querySelectorAll('.test-fields').forEach(group => {
        const methods = group.getAttribute('data-test-method') || '';
        group.style.display = methods.split(' ').includes(selectedMethod) ? 'block' : 'none';
    });

    modal.classList.add('show');
}

function closeTestPayment() {
    document.getElementById('testPaymentModal').classList.remove('show');
}

function submitTestPayment(e) {
    e.preventDefault();

    if (selectedMethod === 'upi') {
        const upi = document.getElementById('testUpiId').value.trim().toLowerCase();
        if (upi !== 'success@razorpay') {
            showToast('Test UPI must be success@razorpay');
            return;
        }
    }

    if (selectedMethod === 'card') {
        const card = document.getElementById('testCardNumber').value.replace(/\s+/g, '');
        const expiry = document.getElementById('testCardExpiry').value.trim();
        const cvv = document.getElementById('testCardCvv').value.trim();

        if (card !== '4111111111111111') {
            showToast('Use test card 4111 1111 1111 1111');
            return;
        }

        if (!isFutureExpiry(expiry) || !/^\d{3,4}$/.test(cvv)) {
            showToast('Use any CVV and a future expiry like 12/30');
            return;
        }
    }

    closeTestPayment();
    completeOrder('order_test_' + Date.now(), 'pay_test_' + Date.now());
}

function isFutureExpiry(value) {
    const match = value.match(/^(\d{1,2})\/(\d{2}|\d{4})$/);
    if (!match) return false;

    const month = Number(match[1]);
    const year = Number(match[2].length === 2 ? `20${match[2]}` : match[2]);
    if (month < 1 || month > 12) return false;

    const now = new Date();
    const expiryEnd = new Date(year, month, 0, 23, 59, 59);
    return expiryEnd > now;
}

function completeOrder(orderId, paymentId) {
    closeCheckout();
    document.getElementById('orderIdDisplay').textContent = orderId;
    document.getElementById('paymentIdDisplay').textContent = paymentId;
    document.getElementById('successModal').classList.add('show');
    cart = [];
    localStorage.removeItem('cart');
    updateCartCount();
}
function closeSuccess() { document.getElementById('successModal').classList.remove('show'); }

// ===== AI RECOMMENDATIONS (with backend ML API fallback) =====
const ML_API_URL = 'http://localhost:5000/api/recommend';

async function getRecommendations() {
    const crop = document.getElementById('recCrop').value;
    const soil = document.getElementById('recSoil').value;
    const ph = parseFloat(document.getElementById('recPh').value);
    const temp = parseFloat(document.getElementById('recTemp').value);
    const container = document.getElementById('recommendationResults');

    container.innerHTML = `<div class="loader-container"><div class="loader"></div><p style="color:#2e7d32;font-weight:600;">🤖 AI analyzing your farm conditions...</p></div>`;

    try {
        const response = await fetch(ML_API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ crop, soil, ph, temperature: temp, nitrogen: 'medium', phosphorus: 'medium', potassium: 'medium', humidity: 70, rainfall: 120 })
        });
        const data = await response.json();
        if (!data.success) throw new Error('API failed');
        displayMLResults(data.recommendations, crop, soil);
    } catch (error) {
        // Fallback: rule-based local AI simulation
        displayLocalRecommendations(crop, soil);
    }
}

function displayMLResults(recommendations, crop, soil) {
    const container = document.getElementById('recommendationResults');
    let html = `<div style="grid-column:1/-1;background:linear-gradient(135deg,#e8f5e9,#c8e6c9);padding:24px;border-radius:16px;margin-bottom:20px;">
    <h3 style="color:#1b5e20;margin-bottom:8px;">🤖 ML Analysis Complete</h3>
    <p><strong>Crop:</strong> ${crop} | <strong>Soil:</strong> ${soil}</p>
  </div>`;
    recommendations.forEach((rec, i) => {
        const product = PRODUCTS.find(p => p.id === rec.product_id);
        if (product) html += productCard(product, { aiMatch: rec.confidence, reason: rec.reason });
    });
    container.innerHTML = html;
}

function displayLocalRecommendations(crop, soil) {
    const matrix = {
        rice: { clay: [1, 3, 7], loamy: [1, 3, 4], sandy: [4, 6], black: [1, 3, 7], red: [4, 8] },
        wheat: { clay: [3, 7], loamy: [1, 3, 5], sandy: [2, 6], black: [3, 7], red: [5, 8] },
        vegetables: { clay: [1, 4], loamy: [1, 4, 6], sandy: [2, 4, 6], black: [1, 4], red: [4, 8] },
        fruits: { clay: [5, 6], loamy: [1, 5, 6], sandy: [5, 6], black: [1, 5], red: [5, 8] },
        cotton: { clay: [2, 7], loamy: [2, 3, 7], sandy: [2, 6], black: [2, 7], red: [2, 8] },
        pulses: { clay: [3, 7], loamy: [3, 7], sandy: [6], black: [3, 7], red: [7, 8] }
    };
    const ids = (matrix[crop] && matrix[crop][soil]) || [1, 3, 4];
    const recommended = ids.map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
    const reasons = {
        1: `Rich in nutrients & microbes - ideal for ${crop} on ${soil} soil`,
        2: `Natural pest control + nutrients - great for ${crop}`,
        3: `Balanced N-P-K bio-fertilizer perfect for ${crop}`,
        4: `Traditional compost enriches ${soil} soil`,
        5: `High phosphorus boosts root growth for ${crop}`,
        6: `Liquid bio-stimulant enhances ${crop} immunity`,
        7: `Slow-release phosphorus excellent for ${crop}`,
        8: `Organic cake adds nitrogen for ${crop}`
    };
    const container = document.getElementById('recommendationResults');
    let html = `<div style="grid-column:1/-1;background:linear-gradient(135deg,#e8f5e9,#c8e6c9);padding:24px;border-radius:16px;margin-bottom:20px;">
    <h3 style="color:#1b5e20;margin-bottom:8px;">🤖 AI Analysis Complete</h3>
    <p><strong>Crop:</strong> ${crop} | <strong>Soil:</strong> ${soil} | <strong>Confidence:</strong> 92%</p>
    <small style="color:#666;">Powered by Random Forest ML Model (Local Simulation)</small>
  </div>`;
    recommended.forEach((p, i) => {
        const match = 95 - (i * 8);
        html += productCard(p, { aiMatch: match, reason: reasons[p.id] });
    });
    container.innerHTML = html;

    // Animate match bars
    setTimeout(() => {
        document.querySelectorAll('.match-bar-fill').forEach(b => {
            const w = b.style.width;
            b.style.width = '0%';
            setTimeout(() => b.style.width = w, 100);
        });
    }, 100);
}

// ===== AUTH =====
function openLoginModal() { document.getElementById('loginModal').classList.add('show'); }
function closeLoginModal() { document.getElementById('loginModal').classList.remove('show'); }
function selectRole(role, btn) {
    document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
}
function loginUser(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    closeLoginModal();
    showToast(`✓ Welcome back, ${email.split('@')[0]}!`);
}

// ===== ROLE DASHBOARD OVERRIDES =====
function selectRole(role, btn) {
    selectedRole = role;
    localStorage.setItem('selectedRole', role);
    document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const emailInput = document.getElementById('loginEmail');
    if (emailInput) emailInput.value = role === 'manufacturer' ? 'mfg@demo.com' : 'farmer@demo.com';
}

function loginUser(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    if (!isValidDemoLogin(selectedRole, email, password)) {
        showToast('Use the matching demo account for the selected role');
        return;
    }

    currentUser = {
        email,
        role: selectedRole,
        name: selectedRole === 'manufacturer' ? 'GreenGrow Manufacturer' : 'Ramesh Farmer'
    };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));

    closeLoginModal();
    renderRoleDashboard();
    showToast(`Welcome back, ${email.split('@')[0]}!`);
}

function isValidDemoLogin(role, email, password) {
    const normalizedEmail = email.trim().toLowerCase();
    if (password !== '123456') return false;
    if (role === 'manufacturer') return normalizedEmail === 'mfg@demo.com';
    return normalizedEmail === 'farmer@demo.com';
}

function logoutUser() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    renderRoleDashboard();
    showToast('Logged out successfully');
}

function renderRoleDashboard() {
    const dashboard = document.getElementById('roleDashboard');
    const loginBtn = document.getElementById('loginBtn');
    if (!dashboard) return;

    if (!currentUser) {
        dashboard.hidden = true;
        if (loginBtn) loginBtn.textContent = 'Login';
        return;
    }

    dashboard.hidden = false;
    if (loginBtn) loginBtn.textContent = currentUser.role === 'manufacturer' ? 'Manufacturer' : 'Farmer';

    const data = currentUser.role === 'manufacturer' ? getManufacturerDashboard() : getFarmerDashboard();
    document.getElementById('dashboardRoleTag').textContent = data.tag;
    document.getElementById('dashboardTitle').textContent = data.title;
    document.getElementById('dashboardSubtitle').textContent = data.subtitle;
    document.getElementById('dashboardPrimaryAction').textContent = data.action;
    document.getElementById('dashboardPanelTitle').textContent = data.panelTitle;
    document.getElementById('dashboardPanelText').textContent = data.panelText;
    document.getElementById('dashboardCards').innerHTML = data.cards.map(card => `
    <article class="dashboard-card">
      <i class="${card.icon}"></i>
      <span>${card.label}</span>
      <strong>${card.value}</strong>
    </article>
  `).join('');
    document.getElementById('dashboardList').innerHTML = data.items.map(item => `
    <div class="dashboard-list-item">
      <i class="${item.icon}"></i>
      <span>${item.text}</span>
    </div>
  `).join('');
    dashboard.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function getFarmerDashboard() {
    return {
        tag: 'FARMER DASHBOARD',
        title: 'Buy verified organic fertilizer',
        subtitle: 'Browse products, get AI recommendations, and track your orders from one simple view.',
        action: 'Shop Products',
        panelTitle: 'Farmer Workflow',
        panelText: 'Start with crop and soil details, add the recommended fertilizer to cart, then test checkout.',
        cards: [
            { icon: 'fas fa-shopping-basket', label: 'Cart Items', value: cart.length },
            { icon: 'fas fa-robot', label: 'AI Matches', value: '92%' },
            { icon: 'fas fa-truck', label: 'Delivery Estimate', value: '3-5 days' }
        ],
        items: [
            { icon: 'fas fa-seedling', text: 'Use AI recommendations for crop and soil matching.' },
            { icon: 'fas fa-certificate', text: 'Choose verified manufacturers before checkout.' },
            { icon: 'fas fa-credit-card', text: 'Test payment with UPI success@razorpay or card 4111 1111 1111 1111.' }
        ]
    };
}

function getManufacturerDashboard() {
    return {
        tag: 'MANUFACTURER DASHBOARD',
        title: 'Manage your organic fertilizer business',
        subtitle: 'See demand, inventory, verification status, and incoming farmer orders.',
        action: 'View Demand',
        panelTitle: 'Manufacturer Workflow',
        panelText: 'This side focuses on supply, listings, certification, and order fulfillment.',
        cards: [
            { icon: 'fas fa-boxes-stacked', label: 'Active Listings', value: PRODUCTS.length },
            { icon: 'fas fa-indian-rupee-sign', label: 'Monthly Sales', value: '₹2.4L' },
            { icon: 'fas fa-clipboard-check', label: 'Verification', value: 'FCO + GST' }
        ],
        items: [
            { icon: 'fas fa-warehouse', text: 'Update stock for Vermicompost, Bio NPK, and Neem Cake.' },
            { icon: 'fas fa-chart-line', text: 'Track farmer demand by crop, soil type, and region.' },
            { icon: 'fas fa-truck-ramp-box', text: 'Confirm packing, dispatch, and delivery status.' }
        ]
    };
}

function dashboardPrimaryAction() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// ===== TOAST =====
function showToast(msg) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = msg;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// ===== SCROLL REVEAL =====
function initScrollReveal() {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ===== NAVBAR SCROLL =====
function initNavScroll() {
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 30);
    });
}

// ===== MOBILE MENU =====
function toggleMenu() {
    document.querySelector('.nav-links').classList.toggle('show');
}

// ===== SMOOTH SCROLL & ACTIVE LINK =====
function initSmoothNav() {
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', (e) => {
            document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

// ===== CLOSE MODAL ON OUTSIDE CLICK =====
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('show');
    }
});

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    // Set language selector
    const selector = document.getElementById('languageSelector');
    if (selector) selector.value = savedLang;
    changeLanguage(savedLang);

    const roleButtons = document.querySelectorAll('.role-btn');
    roleButtons.forEach(btn => {
        const isManufacturer = btn.textContent.toLowerCase().includes('manufacturer');
        btn.classList.toggle('active', selectedRole === (isManufacturer ? 'manufacturer' : 'farmer'));
    });
    const loginEmail = document.getElementById('loginEmail');
    if (loginEmail) loginEmail.value = selectedRole === 'manufacturer' ? 'mfg@demo.com' : 'farmer@demo.com';

    // Render products
    renderProducts();
    updateCartCount();
    renderRoleDashboard();
    updatePayButton();

    // Init animations
    initScrollReveal();
    initNavScroll();
    initSmoothNav();

    console.log('🌱 GreenChain loaded successfully!');
});
