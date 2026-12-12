if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

const STORAGE_KEY = 'elitefade_pro_state_v2';

const I18N = {
  ar: {
    tabVisitor: '📱 واجهة الزبون',
    tabAdmin: '🛡️ لوحة الحلاق / الأدمن',
    rewardLabel: 'المكافأة:',
    cutDoneBanner: 'تمت الحلاقة بنجاح! تم تحديث رصيدك فوراً',
    cutReadyBanner: 'جاهز للزيارة القادمة • امسح QR أو Barcode عند الكرسي',
    visitsSuffix: 'قصات'
  },
  fr: {
    tabVisitor: '📱 Espace Client',
    tabAdmin: '🛡️ Dashboard Barbier',
    rewardLabel: 'Récompense :',
    cutDoneBanner: 'Coupe validée ! Votre carte a été mise à jour en direct',
    cutReadyBanner: 'Prêt pour votre visite • Scannez le QR ou Code-barres',
    visitsSuffix: 'coupes'
  },
  en: {
    tabVisitor: '📱 Client App',
    tabAdmin: '🛡️ Barber Admin',
    rewardLabel: 'Reward:',
    cutDoneBanner: 'Haircut Completed! Your pass updated live',
    cutReadyBanner: 'Ready for next cut • Scan QR or Barcode at the chair',
    visitsSuffix: 'cuts'
  }
};

const THIRTY_FEATURES = [
  { id: 'f01', title: '1. تسجيل الدخول وإنشاء حساب فوري', desc: 'Login & Sign Up للزبون عند الدخول الأول' },
  { id: 'f02', title: '2. باركود خطي (Linear Barcode) لكل زبون', desc: 'توليد باركود تلقائي مرتبط برقم الزبون' },
  { id: 'f03', title: '3. رمز QR ديناميكي محدث', desc: 'يتحدث رمز QR مع كل ختم وقصة جديدة' },
  { id: 'f04', title: '4. تأكيد "تمت الحلاقة" بالمسح', desc: 'يظهر فوراً للزبون بمجرد المسح من الأدمن' },
  { id: 'f05', title: '5. إدارة أنواع الحلاقة والأسعار', desc: 'إضافة وتعديل وحذف الخدمات والأسعار بمرونة' },
  { id: 'f06', title: '6. دعم 3 لغات (عربي / فرنسي / إنجليزي)', desc: 'تبديل فوري للغة واتجاه الواجهة' },
  { id: 'f07', title: '7. بطاقة ولاء ثلاثية الأبعاد (3D Tilt)', desc: 'تفاعل حركي واقعي مع المؤشر واللمس' },
  { id: 'f08', title: '8. تنبيه القرب الجغرافي (Geofencing)', desc: 'إشعار فوري عند الاقتراب من الصالون' },
  { id: 'f09', title: '9. نظام حجز المواعيد المباشر', desc: 'حجز الخدمة والتاريخ والساعة وإرسالها للأدمن' },
  { id: 'f10', title: '10. تأكيد أو إلغاء الحجوزات', desc: 'تحكم كامل للحلاق في حالة كل موعد' },
  { id: 'f11', title: '11. سجل مفصل باليوم والساعة', desc: 'تتبع دقيق لكل عملية مع التوقيت الكامل' },
  { id: 'f12', title: '12. حساب المداخيل التقديرية', desc: 'احتساب تلقائي لقيمة الخدمات والزيارات' },
  { id: 'f13', title: '13. نظام صرف المكافآت وتصفير العداد', desc: 'استبدال المكافأة المجانية وبدء دورة جديدة' },
  { id: 'f14', title: '14. مستويات العضوية (VIP / Gold)', desc: 'ترقية تلقائية حسب إجمالي الزيارات' },
  { id: 'f15', title: '15. بحث فوري عن الزبائن', desc: 'تصفية فورية بالاسم أو كود العضوية' },
  { id: 'f16', title: '16. مدة كل خدمة بالدقائق', desc: 'تنظيم الوقت وتقدير مدة الجلسة' },
  { id: 'f17', title: '17. تصدير ملخص بطاقة الزبون', desc: 'تحميل ملف نصي ببيانات البطاقة والرصيد' },
  { id: 'f18', title: '18. وضع التثبيت كتطبيق (PWA + APK)', desc: 'جاهز للرفع على GitHub Pages و PWABuilder' },
  { id: 'f19', title: '19. عمل دون اتصال بالإنترنت (Offline Cache)', desc: 'Service Worker لتخزين الملفات الأساسية' },
  { id: 'f20', title: '20. حفظ محلي فوري للبيانات', desc: 'استمرارية البيانات دون فقدان بعد التحديث' },
  { id: 'f21', title: '21. تنبيهات بصرية فورية (Live Toast)', desc: 'إشعارات علوية واضحة عند كل إجراء' },
  { id: 'f22', title: '22. سجل شخصي لكل زبون على حدة', desc: 'عرض حركات الزبون المحدد فقط في واجهته' },
  { id: 'f23', title: '23. تخصيص اسم الصالون والموقع', desc: 'تعديل هوية المحل من لوحة التحكم' },
  { id: 'f24', title: '24. تخصيص عدد الأختام المطلوبة', desc: 'تحديد عتبة المكافأة من 3 إلى 10 أختام' },
  { id: 'f25', title: '25. تخصيص نص المكافأة المجانية', desc: 'تغيير العرض الترويجي حسب رغبة الحلاق' },
  { id: 'f26', title: '26. استبدال مكافأة الولاء عند الحجز', desc: 'خيار استخدام المكافأة المجانية مباشرة' },
  { id: 'f27', title: '27. شارة "تمت الحلاقة" في الجدول', desc: 'تمييز الزبائن الذين أتموا حلاقتهم اليوم' },
  { id: 'f28', title: '28. زر إعادة الضبط التجريبية', desc: 'استعادة البيانات الافتراضية بنقرة واحدة' },
  { id: 'f29', title: '29. واجهة متجاوبة للموبايل والسطح المكتب', desc: 'تصميم مرن لجميع أحجام الشاشات' },
  { id: 'f30', title: '30. بنية قابلة للربط السحابي (Supabase/Firebase)', desc: 'مهيكلة لسهولة ربط قاعدة بيانات حية لاحقاً' }
];

const initialState = {
  lang: 'ar',
  currentView: 'visitor',
  authCompleted: false,
  activeClientId: 'c1',
  salon: {
    name: 'EliteFade Pro',
    subtitle: 'Barber Loyalty • QR & Barcode • Live Booking',
    location: 'Constantine • VIP Lounge',
    maxStamps: 5,
    rewardText: 'حلاقة مجانية كاملة + عناية باللحية',
    geoText: 'أنت قريب من EliteFade Pro! تبقى لك أختام قليلة على حلاقتك المجانية ✂️'
  },
  services: [
    { id: 's1', name: 'Zero Skin Fade + Beard', price: 1500, duration: 40 },
    { id: 's2', name: 'Classic Haircut & Styling', price: 1000, duration: 25 },
    { id: 's3', name: 'Beard Trim & Hot Towel', price: 700, duration: 20 },
    { id: 's4', name: 'VIP Facial + Haircut', price: 2200, duration: 50 }
  ],
  clients: [
    {
      id: 'c1',
      code: 'EF-1001',
      name: 'أيوب بارور',
      phone: '0550 12 34 56',
      stylePref: 'Skin Fade + Beard',
      stamps: 4,
      totalCuts: 12,
      rewardsUsed: 2,
      lastCutDone: true,
      lastActionTime: '2026-12-12 • 14:10'
    },
    {
      id: 'c2',
      code: 'EF-1002',
      name: 'ياسين بن سالم',
      phone: '0661 45 78 90',
      stylePref: 'Mid Fade',
      stamps: 5,
      totalCuts: 9,
      rewardsUsed: 1,
      lastCutDone: false,
      lastActionTime: '2026-12-12 • 11:30'
    },
    {
      id: 'c3',
      code: 'EF-1003',
      name: 'مروان قاسمي',
      phone: '0772 19 84 30',
      stylePref: 'Crop + Beard',
      stamps: 2,
      totalCuts: 5,
      rewardsUsed: 0,
      lastCutDone: false,
      lastActionTime: '2026-12-11 • 17:15'
    }
  ],
  bookings: [
    {
      id: 'b1',
      clientId: 'c1',
      clientName: 'أيوب بارور',
      serviceName: 'Zero Skin Fade + Beard',
      price: 1500,
      date: '2026-12-12',
      time: '16:30',
      status: 'confirmed'
    }
  ],
  logs: [
    {
      id: 'l1',
      clientId: 'c1',
      clientName: 'أيوب بارور',
      text: '✂️ تمت الحلاقة (Zero Skin Fade + Beard) — ختم 4/5',
      type: 'cut',
      time: '2026-12-12 • 14:10'
    },
    {
      id: 'l2',
      clientId: 'c1',
      clientName: 'أيوب بارور',
      text: '📅 حجز موعد: Zero Skin Fade + Beard (16:30)',
      type: 'booking',
      time: '2026-12-12 • 12:05'
    }
  ],
  featureStates: Object.fromEntries(THIRTY_FEATURES.map((f) => [f.id, true]))
};

let state = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(initialState);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(initialState),
      ...parsed,
      salon: { ...initialState.salon, ...(parsed.salon || {}) },
      featureStates: { ...initialState.featureStates, ...(parsed.featureStates || {}) }
    };
  } catch {
    return structuredClone(initialState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function resetSystemState() {
  state = structuredClone(initialState);
  saveState();
  renderAll();
  notify('🔄 System Reset', 'تمت إعادة ضبط النظام إلى البيانات الافتراضية', '🔄');
}

function setLanguage(lang) {
  state.lang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  ['ar', 'fr', 'en'].forEach((code) => {
    document.getElementById('lang-' + code)?.classList.toggle('active', code === lang);
  });
  saveState();
  renderAll();
}

function switchView(view) {
  state.currentView = view;
  const isVisitor = view === 'visitor';
  document.getElementById('visitorSection').classList.toggle('hidden', !isVisitor);
  document.getElementById('adminSection').classList.toggle('hidden', isVisitor);
  document.getElementById('tabVisitor').classList.toggle('active', isVisitor);
  document.getElementById('tabAdmin').classList.toggle('active', !isVisitor);
  saveState();
  renderAll();
}

// Auth Modal (Login / Sign Up)
function openAuthModal(mode = 'login') {
  const select = document.getElementById('loginClientSelect');
  select.innerHTML = state.clients
    .map((c) => `<option value="${c.id}" ${c.id === state.activeClientId ? 'selected' : ''}>${c.name} (${c.code} • ${c.phone})</option>`)
    .join('');
  setAuthMode(mode);
  document.getElementById('authModal').classList.remove('hidden');
}

function closeAuthModal() {
  state.authCompleted = true;
  saveState();
  document.getElementById('authModal').classList.add('hidden');
}

function setAuthMode(mode) {
  const isLogin = mode === 'login';
  document.getElementById('authTabLogin').classList.toggle('active', isLogin);
  document.getElementById('authTabSignup').classList.toggle('active', !isLogin);
  document.getElementById('loginForm').classList.toggle('hidden', !isLogin);
  document.getElementById('signupForm').classList.toggle('hidden', isLogin);
}

function handleLogin(e) {
  e.preventDefault();
  const chosenId = document.getElementById('loginClientSelect').value;
  state.activeClientId = chosenId;
  state.authCompleted = true;
  saveState();
  document.getElementById('authModal').classList.add('hidden');
  const client = getActiveClient();
  notify('🔐 Login Success', `مرحباً بعودتك ${client.name} (${client.code})`, '✅');
  renderAll();
}

function handleSignup(e) {
  e.preventDefault();
  const name = document.getElementById('signupName').value.trim();
  const phone = document.getElementById('signupPhone').value.trim();
  const stylePref = document.getElementById('signupStyle').value.trim() || 'Classic Fade';
  if (!name || !phone) return;

  const num = 1001 + state.clients.length;
  const newClient = {
    id: 'c' + Date.now(),
    code: 'EF-' + num,
    name,
    phone,
    stylePref,
    stamps: 1,
    totalCuts: 1,
    rewardsUsed: 0,
    lastCutDone: true,
    lastActionTime: nowStamp()
  };

  state.clients.unshift(newClient);
  state.activeClientId = newClient.id;
  state.authCompleted = true;
  state.logs.unshift({
    id: 'l' + Date.now(),
    clientId: newClient.id,
    clientName: newClient.name,
    text: `✨ حساب جديد + إصدار QR & Barcode (${newClient.code})`,
    type: 'cut',
    time: nowStamp()
  });

  saveState();
  document.getElementById('authModal').classList.add('hidden');
  document.getElementById('signupName').value = '';
  document.getElementById('signupPhone').value = '';
  document.getElementById('signupStyle').value = '';
  notify('🎉 Account Created', `تم إنشاء حساب ${name} وإصدار الباركود و QR`, '🎫');
  renderAll();
}

function getActiveClient() {
  return state.clients.find((c) => c.id === state.activeClientId) || state.clients[0];
}

// Barber / Admin Scan Action ("تمت الحلاقة") -> Immediately updates Visitor Card
function scanClientCutDone() {
  const clientId = document.getElementById('scanClientSelect').value;
  const client = state.clients.find((c) => c.id === clientId);
  if (!client) return;

  const maxStamps = Number(state.salon.maxStamps) || 5;
  if (client.stamps < maxStamps) {
    client.stamps += 1;
  }
  client.totalCuts += 1;
  client.lastCutDone = true;
  client.lastActionTime = nowStamp();

  state.logs.unshift({
    id: 'l' + Date.now(),
    clientId: client.id,
    clientName: client.name,
    text: `✂️ تمت الحلاقة بنجاح — الرصيد: ${client.stamps}/${maxStamps}`,
    type: 'cut',
    time: nowStamp()
  });

  saveState();
  renderAll();
  notify('✂️ تمت الحلاقة', `تم تأكيد حلاقة ${client.name} وتحديث بطاقته فوراً (${client.stamps}/${maxStamps})`, '✂️');
}

function redeemClientRewardFromAdmin() {
  const clientId = document.getElementById('scanClientSelect').value;
  const client = state.clients.find((c) => c.id === clientId);
  if (!client) return;

  client.stamps = 0;
  client.rewardsUsed += 1;
  client.lastCutDone = true;
  client.lastActionTime = nowStamp();

  state.logs.unshift({
    id: 'l' + Date.now(),
    clientId: client.id,
    clientName: client.name,
    text: `🎁 تم صرف المكافأة: ${state.salon.rewardText}`,
    type: 'cut',
    time: nowStamp()
  });

  saveState();
  renderAll();
  notify('🎁 Reward Redeemed', `تم صرف المكافأة لـ ${client.name} وتصفير العداد`, '🎁');
}

// Barber / Admin Services & Prices CRUD
function saveServiceItem(e) {
  e.preventDefault();
  const editId = document.getElementById('editServiceId').value;
  const name = document.getElementById('serviceNameInput').value.trim();
  const price = Number(document.getElementById('servicePriceInput').value);
  const duration = Number(document.getElementById('serviceDurationInput').value);
  if (!name || Number.isNaN(price)) return;

  if (editId) {
    const idx = state.services.findIndex((s) => s.id === editId);
    if (idx !== -1) {
      state.services[idx] = { id: editId, name, price, duration };
    }
    notify('✏️ Service Updated', `تم تحديث "${name}" إلى ${price} DA`, '💈');
  } else {
    state.services.push({
      id: 's' + Date.now(),
      name,
      price,
      duration
    });
    notify('➕ Service Added', `تمت إضافة خدمة "${name}" (${price} DA)`, '💈');
  }

  document.getElementById('editServiceId').value = '';
  document.getElementById('serviceSubmitBtn').textContent = '+ حفظ';
  e.target.reset();
  document.getElementById('serviceDurationInput').value = '30';
  saveState();
  renderAll();
}

function editServiceItem(id) {
  const item = state.services.find((s) => s.id === id);
  if (!item) return;
  document.getElementById('editServiceId').value = item.id;
  document.getElementById('serviceNameInput').value = item.name;
  document.getElementById('servicePriceInput').value = item.price;
  document.getElementById('serviceDurationInput').value = item.duration;
  document.getElementById('serviceSubmitBtn').textContent = 'تحديث';
}

function deleteServiceItem(id) {
  if (state.services.length <= 1) {
    notify('⚠️ Notice', 'يجب الإبقاء على خدمة واحدة على الأقل', '⚠️');
    return;
  }
  state.services = state.services.filter((s) => s.id !== id);
  saveState();
  renderAll();
}

// Booking
function handleVisitorBooking(e) {
  e.preventDefault();
  const client = getActiveClient();
  if (!client) return;

  const serviceId = document.getElementById('bookingServiceSelect').value;
  const service = state.services.find((s) => s.id === serviceId) || state.services[0];
  const date = document.getElementById('bookingDateInput').value;
  const time = document.getElementById('bookingTimeInput').value;

  state.bookings.unshift({
    id: 'b' + Date.now(),
    clientId: client.id,
    clientName: client.name,
    serviceName: service.name,
    price: service.price,
    date,
    time,
    status: 'pending'
  });

  state.logs.unshift({
    id: 'l' + Date.now(),
    clientId: client.id,
    clientName: client.name,
    text: `📅 حجز موعد: ${service.name} (${date} • ${time})`,
    type: 'booking',
    time: nowStamp()
  });

  saveState();
  renderAll();
  notify('📅 Booking Sent', `تم إرسال حجزك لخدمة ${service.name}`, '📅');
}

function confirmBookingItem(bookingId) {
  const b = state.bookings.find((item) => item.id === bookingId);
  if (!b) return;
  b.status = 'confirmed';
  saveState();
  renderAll();
  notify('✅ Confirmed', `تم تأكيد موعد ${b.clientName}`, '✅');
}

function removeBookingItem(bookingId) {
  state.bookings = state.bookings.filter((item) => item.id !== bookingId);
  saveState();
  renderAll();
}

function saveSalonSettings(e) {
  e.preventDefault();
  state.salon.name = document.getElementById('cfgShopName').value.trim();
  state.salon.maxStamps = Number(document.getElementById('cfgMaxStamps').value) || 5;
  state.salon.rewardText = document.getElementById('cfgRewardText').value.trim();
  state.salon.geoText = document.getElementById('cfgGeoText').value.trim();
  saveState();
  renderAll();
  notify('⚙️ Saved', 'تم حفظ إعدادات الصالون وتحديث البطاقات', '⚙️');
}

function simulateGeoProximity() {
  notify('📍 Geofence Alert', state.salon.geoText, '📍');
}

function downloadClientPassSummary() {
  const client = getActiveClient();
  const content = [
    `Salon: ${state.salon.name}`,
    `Client: ${client.name}`,
    `ID / Barcode: ${client.code}`,
    `Phone: ${client.phone}`,
    `Stamps: ${client.stamps}/${state.salon.maxStamps}`,
    `Total Cuts: ${client.totalCuts}`,
    `Reward: ${state.salon.rewardText}`
  ].join('
');

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${client.code}-Pass.txt`;
  a.click();
  URL.revokeObjectURL(url);
  notify('📄 Pass Exported', `تم تحميل بطاقة ${client.name}`, '📄');
}

function toggleFeature(id) {
  state.featureStates[id] = !state.featureStates[id];
  saveState();
  renderThirtyFeatures();
}

// Renderers
function renderVisitorView() {
  const t = I18N[state.lang] || I18N.ar;
  const client = getActiveClient();
  const maxStamps = Number(state.salon.maxStamps) || 5;

  document.getElementById('tabVisitor').textContent = t.tabVisitor;
  document.getElementById('tabAdmin').textContent = t.tabAdmin;
  document.getElementById('shopDisplayName').textContent = state.salon.name;
  document.getElementById('shopDisplaySubtitle').textContent = state.salon.subtitle;
  document.getElementById('passShopTitle').textContent = state.salon.name;
  document.getElementById('passShopLocation').textContent = state.salon.location;
  document.getElementById('rewardLabelText').textContent = t.rewardLabel;
  document.getElementById('passRewardValue').textContent = state.salon.rewardText;

  if (!client) return;
  document.getElementById('activeUserLabel').textContent = `${client.name} (${client.code})`;
  document.getElementById('passClientName').textContent = client.name;
  document.getElementById('passClientIdText').textContent = `ID: ${client.code} • ${client.phone}`;
  document.getElementById('barcodeNumberText').textContent = client.code.replace('-', '');
  document.getElementById('passRankBadge').textContent = client.totalCuts >= 10 ? 'VIP PLATINUM' : 'GOLD MEMBER';

  // Cut status banner ("تمت الحلاقة")
  const banner = document.getElementById('cutStatusBanner');
  const statusText = document.getElementById('cutStatusText');
  const countBadge = document.getElementById('cutCountBadge');
  countBadge.textContent = `${client.totalCuts} ${t.visitsSuffix}`;

  if (client.lastCutDone) {
    banner.className = 'cut-status-banner done';
    statusText.textContent = `✓ ${t.cutDoneBanner} (${client.stamps}/${maxStamps})`;
  } else {
    banner.className = 'cut-status-banner normal';
    statusText.textContent = `${t.cutReadyBanner} (${client.stamps}/${maxStamps})`;
  }

  // Stamps slots
  const stampsGrid = document.getElementById('visitorStampsGrid');
  stampsGrid.style.gridTemplateColumns = `repeat(${Math.min(maxStamps, 5)}, 1fr)`;
  let html = '';
  for (let i = 1; i <= maxStamps; i++) {
    const filled = i <= client.stamps;
    const isLast = i === maxStamps;
    html += `<div class="stamp-node ${filled ? 'active' : ''} ${isLast ? 'bonus' : ''}">${isLast ? '🎁' : (filled ? '✓' : i)}</div>`;
  }
  stampsGrid.innerHTML = html;

  // Draw QR + Linear Barcode
  drawQrCode('visitorQrCanvas', `${client.code}|${client.name}|${client.stamps}/${maxStamps}`);
  drawLinearBarcode('barcodeCanvas', client.code);

  // Booking Service Options & Default Date
  const bookingSelect = document.getElementById('bookingServiceSelect');
  bookingSelect.innerHTML = state.services
    .map((s) => `<option value="${s.id}">${s.name} — ${s.price} DA (${s.duration}m)</option>`)
    .join('');

  const dateInput = document.getElementById('bookingDateInput');
  if (!dateInput.value) {
    dateInput.value = new Date().toISOString().split('T')[0];
  }

  // Services Menu Cards
  document.getElementById('visitorServicesMenu').innerHTML = state.services
    .map(
      (s) => `
      <div class="service-tile">
        <div>
          <strong style="font-size:0.9rem;display:block">${s.name}</strong>
          <span class="service-meta">⏱ ${s.duration} دقيقة</span>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span class="service-price">${s.price} DA</span>
          <button class="btn btn-ghost" style="padding:6px 10px;font-size:0.75rem" onclick="selectServiceForBooking('${s.id}')">حجز</button>
        </div>
      </div>
    `
    )
    .join('');

  // Visitor Log
  const myLogs = state.logs.filter((l) => l.clientId === client.id);
  document.getElementById('visitorActivityLog').innerHTML = myLogs.length
    ? myLogs
        .map(
          (l) => `
        <div class="log-row ${l.type === 'cut' ? 'cut-done' : 'booking-row'}">
          <span>${l.text}</span>
          <small style="color:var(--text-secondary);white-space:nowrap">${l.time}</small>
        </div>
      `
        )
        .join('')
    : '<p style="color:var(--text-secondary);font-size:0.84rem">لا يوجد سجل بعد.</p>';
}

function selectServiceForBooking(serviceId) {
  document.getElementById('bookingServiceSelect').value = serviceId;
  document.getElementById('visitorBookingForm').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function renderAdminView() {
  const maxStamps = Number(state.salon.maxStamps) || 5;
  const avgServicePrice =
    state.services.length > 0
      ? Math.round(state.services.reduce((acc, s) => acc + Number(s.price || 0), 0) / state.services.length)
      : 1000;
  const totalCutsAll = state.clients.reduce((acc, c) => acc + Number(c.totalCuts || 0), 0);

  document.getElementById('adminKpiClients').textContent = state.clients.length;
  document.getElementById('adminKpiTodayCuts').textContent = state.logs.filter((l) => l.type === 'cut').length;
  document.getElementById('adminKpiRevenue').textContent = `${(totalCutsAll * avgServicePrice).toLocaleString()} DA`;
  document.getElementById('adminKpiBookings').textContent = state.bookings.length;

  // Scan dropdown
  document.getElementById('scanClientSelect').innerHTML = state.clients
    .map((c) => `<option value="${c.id}">${c.code} — ${c.name} (${c.stamps}/${maxStamps})</option>`)
    .join('');

  // Services table
  document.getElementById('adminServicesTableBody').innerHTML = state.services
    .map(
      (s) => `
      <tr>
        <td><strong>${s.name}</strong></td>
        <td style="color:#fbbf24;font-weight:800">${s.price} DA</td>
        <td>${s.duration} min</td>
        <td>
          <div style="display:flex;gap:6px">
            <button class="btn btn-ghost" style="padding:5px 9px;font-size:0.74rem" onclick="editServiceItem('${s.id}')">تعديل</button>
            <button class="btn btn-rose" style="padding:5px 9px;font-size:0.74rem" onclick="deleteServiceItem('${s.id}')">حذف</button>
          </div>
        </td>
      </tr>
    `
    )
    .join('');

  // Clients table
  const q = (document.getElementById('clientSearchInput').value || '').trim().toLowerCase();
  const filtered = state.clients.filter(
    (c) => c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q) || c.phone.includes(q)
  );

  document.getElementById('adminClientsTableBody').innerHTML = filtered
    .map((c) => {
      const pct = Math.min(100, Math.round((c.stamps / maxStamps) * 100));
      return `
        <tr>
          <td>
            <strong>${c.name}</strong>
            <small style="display:block;color:#67e8f9;font-size:0.74rem">${c.code} • ${c.phone}</small>
          </td>
          <td>
            <span class="pill ${c.lastCutDone ? 'pill-ok' : 'pill-wait'}">
              ${c.lastCutDone ? '✓ تمت الحلاقة' : 'في الانتظار'}
            </span>
          </td>
          <td style="min-width:120px">
            <span style="font-size:0.78rem">${c.stamps}/${maxStamps} • ${c.totalCuts} زيارة</span>
            <div class="mini-progress"><div style="width:${pct}%"></div></div>
          </td>
          <td>
            <button class="btn btn-emerald" style="padding:6px 10px;font-size:0.74rem" onclick="quickMarkCut('${c.id}')">
              ✂️ تمت الحلاقة
            </button>
          </td>
        </tr>
      `;
    })
    .join('');

  // Bookings table
  document.getElementById('adminBookingsTableBody').innerHTML = state.bookings
    .map(
      (b) => `
      <tr>
        <td><strong>${b.clientName}</strong></td>
        <td>${b.serviceName} <small style="color:#fbbf24">(${b.price} DA)</small></td>
        <td style="font-size:0.78rem">${b.date} • ${b.time}</td>
        <td><span class="pill ${b.status === 'confirmed' ? 'pill-ok' : 'pill-wait'}">${b.status === 'confirmed' ? 'مؤكد' : 'معلق'}</span></td>
        <td>
          <div style="display:flex;gap:5px">
            ${b.status !== 'confirmed' ? `<button class="btn btn-emerald" style="padding:4px 8px;font-size:0.72rem" onclick="confirmBookingItem('${b.id}')">تأكيد</button>` : ''}
            <button class="btn btn-rose" style="padding:4px 8px;font-size:0.72rem" onclick="removeBookingItem('${b.id}')">حذف</button>
          </div>
        </td>
      </tr>
    `
    )
    .join('');

  // Detailed log
  document.getElementById('adminActivityLog').innerHTML = state.logs
    .map(
      (l) => `
      <div class="log-row ${l.type === 'cut' ? 'cut-done' : 'booking-row'}">
        <div>
          <strong>${l.clientName}:</strong> <span>${l.text}</span>
        </div>
        <small style="color:var(--text-secondary);white-space:nowrap">${l.time}</small>
      </div>
    `
    )
    .join('');

  // Settings form values
  document.getElementById('cfgShopName').value = state.salon.name;
  document.getElementById('cfgMaxStamps').value = state.salon.maxStamps;
  document.getElementById('cfgRewardText').value = state.salon.rewardText;
  document.getElementById('cfgGeoText').value = state.salon.geoText;

  renderThirtyFeatures();
}

function quickMarkCut(clientId) {
  document.getElementById('scanClientSelect').value = clientId;
  scanClientCutDone();
}

function renderThirtyFeatures() {
  document.getElementById('thirtyFeaturesGrid').innerHTML = THIRTY_FEATURES.map((f) => {
    const checked = Boolean(state.featureStates[f.id]);
    return `
      <div class="extra-item">
        <div>
          <strong>${f.title}</strong>
          <span>${f.desc}</span>
        </div>
        <label class="switch">
          <input type="checkbox" ${checked ? 'checked' : ''} onchange="toggleFeature('${f.id}')" />
          <span class="slider"></span>
        </label>
      </div>
    `;
  }).join('');
}

// 3D Card Tilt
const card3D = document.getElementById('loyaltyCard3D');
if (card3D) {
  card3D.addEventListener('mousemove', (e) => {
    const r = card3D.getBoundingClientRect();
    const dx = (e.clientX - r.left) / r.width - 0.5;
    const dy = (e.clientY - r.top) / r.height - 0.5;
    card3D.style.transform = `rotateY(${dx * 12}deg) rotateX(${-dy * 12}deg)`;
  });
  card3D.addEventListener('mouseleave', () => {
    card3D.style.transform = 'rotateY(0deg) rotateX(0deg)';
  });
}

// QR & Linear Barcode Rendering
function drawQrCode(canvasId, payload) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#06080f';

  let hash = 2166136261;
  for (let i = 0; i < payload.length; i++) {
    hash ^= payload.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const cells = 11;
  const cellPx = 5;
  const pad = 6;
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      const corner = (r < 3 && c < 3) || (r < 3 && c >= cells - 3) || (r >= cells - 3 && c < 3);
      const val = ((Math.abs(hash + r * 37 + c * 19)) % 2) === 0;
      if (corner || val) {
        ctx.fillRect(pad + c * cellPx, pad + r * cellPx, cellPx - 1, cellPx - 1);
      }
    }
  }
}

function drawLinearBarcode(canvasId, codeStr) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#06080f';

  let x = 6;
  for (let i = 0; i < codeStr.length; i++) {
    const ch = codeStr.charCodeAt(i);
    for (let b = 0; b < 4; b++) {
      const barW = ((ch + b) % 2 === 0) ? 2 : 1;
      if (((ch >> b) & 1) === 1 || b === 0) {
        ctx.fillRect(x, 4, barW, 34);
      }
      x += barW + 1;
    }
  }
}

function notify(title, message, icon = '✂️') {
  document.getElementById('toastTitle').textContent = title;
  document.getElementById('toastMessage').textContent = message;
  document.getElementById('toastIcon').textContent = icon;
  const toast = document.getElementById('liveToast');
  toast.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toast.classList.remove('show'), 4200);
}

function nowStamp() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} • ${p(d.getHours())}:${p(d.getMinutes())}`;
}

function renderAll() {
  renderVisitorView();
  renderAdminView();
}

setLanguage(state.lang || 'ar');
if (!state.authCompleted) {
  openAuthModal('login');
}
