/* Duru Grup Kurumsal Web - Ortak Etkileşim & Navigasyon Altyapısı */
(function () {
  'use strict';

  const SITE_PAGES = [
    { title: 'Ana Sayfa', url: 'index.html', category: 'Genel', keywords: 'duru grup ana sayfa kurumsal tedarik dagitim 1973' },
    { title: 'Hakkımızda', url: 'hakkimizda.html', category: 'Kurumsal', keywords: 'hakkimizda gida icecek temizlik kozmetik horeca perakende upron cash carry sanal depo 32000' },
    { title: 'Tarihçemiz (1973–2024)', url: 'hakkimizda.html#tarihce', category: 'Kurumsal', keywords: 'tarihce yasar duru sakip inceel antalya 1973 izmir ecza pazarlama philip morris p&g hunca durug2m upron coca cola sanal depo 50 yil denizli anadolu efes' },
    { title: 'Şirket Kültürümüz (Hakkımızda)', url: 'hakkimizda.html#sirket-kulturu', category: 'Kurumsal', keywords: 'sirket kulturu 50 yil galasi birlikte kesfediyoruz vietnam kuba tayland bali misir gezi ekip' },
    { title: 'Sosyal Sorumluluk & Duru Akademi', url: 'sosyal-sorumluluk.html', category: 'Kurumsal', keywords: 'sosyal sorumluluk duru akademi spor kulubu staj surdurulebilirlik egitim toplumsal' },
    { title: 'Faaliyet Alanlarımız & Kategoriler', url: 'faaliyet-alanlari.html', category: 'Operasyon', keywords: 'faaliyet alanlari itriyat kozmetik deterjan temizlik mesrubat icecek deniz malzemesi gida horeca' },
    { title: 'Lojistik Ağımız & Akıllı Depolar', url: 'lojistik-agi.html', category: 'Operasyon', keywords: 'lojistik agi manavgat akilli depo gebze marmara ankara izmir denizli harita wms panorama erp' },
    { title: 'İş Ortakları & Markalar', url: 'is-ortaklari.html', category: 'İş Birliği', keywords: 'is ortaklari markalar distributorluk p&g coca cola anadolu efes philip morris hunca unilever henkel nivea evyap eczacibasi' },
    { title: 'Sanal Depo B2B Portalı', url: 'sanal-depo-b2b.html', category: 'B2B Portal', keywords: 'sanal depo b2b giris bayi siparis online 7/24 panorama erp cari fatura' },
    { title: 'İnsan Kaynakları & Kariyer', url: 'insan-kaynaklari.html', category: 'Kariyer', keywords: 'insan kaynaklari kariyer ise alim oryantasyon egitim staj acik pozisyonlar basvuru' },
    { title: 'İletişim & Kurumsal Teklif', url: 'iletisim.html', category: 'İletişim', keywords: 'iletisim teklif adres telefon genel merkez istanbul maslak manavgat gebze izmir denizli ankara' },
    { title: 'KVKK Aydınlatma Metni', url: 'kvkk.html', category: 'Yasal', keywords: 'kvkk kisisel verilerin korunmasi aydinlatma metni gizlilik' },
    { title: 'Çerez Politikası', url: 'cerez-politikasi.html', category: 'Yasal', keywords: 'cerez politikasi cookie tercihleri gizlilik' },
    { title: 'Bilgi Toplumu Hizmetleri', url: 'bilgi-toplumu-hizmetleri.html', category: 'Yasal', keywords: 'bilgi toplumu hizmetleri mersis ticaret sicil vergi dairesi kunye' },
    { title: 'Etik Bildirim Hattı', url: 'etik-bildirim-hatti.html', category: 'Yasal', keywords: 'etik bildirim hatti ilkeler uyum gizli ihbar' }
  ];

  function normalizeTr(str) {
    return (str || '')
      .toLocaleLowerCase('tr-TR')
      .replace(/ç/g, 'c')
      .replace(/ğ/g, 'g')
      .replace(/ı/g, 'i')
      .replace(/ö/g, 'o')
      .replace(/ş/g, 's')
      .replace(/ü/g, 'u');
  }

  function initMobileMenu() {
    const toggleBtn = document.getElementById('mobile-menu-toggle');
    const closeBtn = document.getElementById('mobile-menu-close');
    const drawer = document.getElementById('mobile-menu-drawer');
    const backdrop = document.getElementById('mobile-menu-backdrop');
    if (!toggleBtn || !drawer) return;

    function openDrawer() {
      drawer.classList.remove('hidden');
      document.body.classList.add('overflow-hidden');
      toggleBtn.setAttribute('aria-expanded', 'true');
    }
    function closeDrawer() {
      drawer.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
      toggleBtn.setAttribute('aria-expanded', 'false');
    }

    toggleBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !drawer.classList.contains('hidden')) {
        closeDrawer();
      }
    });
  }

  function initSearchModal() {
    const openBtns = document.querySelectorAll('[data-open-search]');
    const modal = document.getElementById('site-search-modal');
    const closeBtn = document.getElementById('site-search-close');
    const backdrop = document.getElementById('site-search-backdrop');
    const input = document.getElementById('site-search-input');
    const resultsBox = document.getElementById('site-search-results');
    if (!modal || !input || !resultsBox) return;

    function renderResults(query) {
      const q = normalizeTr(query.trim());
      const matches = q
        ? SITE_PAGES.filter(function (p) {
            return (
              normalizeTr(p.title).includes(q) ||
              normalizeTr(p.category).includes(q) ||
              normalizeTr(p.keywords).includes(q)
            );
          })
        : SITE_PAGES.slice(0, 8);

      if (!matches.length) {
        resultsBox.innerHTML =
          '<div class="p-6 text-center text-xs text-slate-500">Aramanızla eşleşen sayfa bulunamadı. Farklı bir anahtar kelime deneyebilirsiniz.</div>';
        return;
      }

      resultsBox.innerHTML = matches
        .map(function (item) {
          return (
            '<a href="' +
            item.url +
            '" class="flex items-center justify-between px-4 py-3 hover:bg-slate-50 border-b border-gray-100 last:border-b-0 corporate-transition group">' +
            '<div>' +
            '<div class="text-sm font-semibold text-slate-900 group-hover:text-duru-red corporate-transition">' +
            item.title +
            '</div>' +
            '<div class="text-[11px] text-slate-400 mt-0.5">' +
            item.category +
            '</div>' +
            '</div>' +
            '<span class="material-symbols-outlined text-slate-400 group-hover:text-duru-red text-lg">arrow_forward</span>' +
            '</a>'
          );
        })
        .join('');
    }

    function openSearch() {
      modal.classList.remove('hidden');
      document.body.classList.add('overflow-hidden');
      renderResults(input.value);
      setTimeout(function () {
        input.focus();
      }, 40);
    }

    function closeSearch() {
      modal.classList.add('hidden');
      document.body.classList.remove('overflow-hidden');
    }

    openBtns.forEach(function (btn) {
      btn.addEventListener('click', openSearch);
    });
    if (closeBtn) closeBtn.addEventListener('click', closeSearch);
    if (backdrop) backdrop.addEventListener('click', closeSearch);
    input.addEventListener('input', function () {
      renderResults(input.value);
    });
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearch();
      } else if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
        closeSearch();
      }
    });
  }

  function initCorporateForms() {
    document.querySelectorAll('form[data-corporate-form]').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const statusId = form.getAttribute('data-status-target');
        const statusEl = statusId ? document.getElementById(statusId) : form.querySelector('.form-status-msg');
        const requiredFields = form.querySelectorAll('[required]');
        let valid = true;

        requiredFields.forEach(function (field) {
          if (field.type === 'checkbox') {
            if (!field.checked) valid = false;
          } else if (!field.value.trim()) {
            valid = false;
          }
        });

        if (!valid) {
          if (statusEl) {
            statusEl.className =
              'form-status-msg mt-4 p-3.5 rounded-lg border border-red-200 bg-red-50 text-duru-darkred text-xs font-medium';
            statusEl.textContent = 'Lütfen zorunlu (*) alanları eksiksiz doldurun ve onay kutusunu işaretleyin.';
            statusEl.classList.remove('hidden');
          }
          return;
        }

        const customMsg =
          form.getAttribute('data-success-msg') ||
          'Talebiniz başarıyla alındı. Duru Grup kurumsal ekibimiz en kısa sürede sizinle iletişime geçecektir.';
        if (statusEl) {
          statusEl.className =
            'form-status-msg mt-4 p-3.5 rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-800 text-xs font-medium';
          statusEl.textContent = customMsg;
          statusEl.classList.remove('hidden');
        }
        form.reset();
      });
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    initMobileMenu();
    initSearchModal();
    initCorporateForms();
  });
})();
