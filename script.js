/* ============================================
   STREAMPASS - Main JavaScript
   ============================================ */

// ============ PLATFORM DATA ============
const platforms = [
  {
    id: 'netflix',
    name: 'Netflix',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/1920px-Netflix_2015_logo.svg.png',
    bg: 'linear-gradient(135deg, #141414, #1a0000)',
    category: 'Films & Séries',
    desc: "Le géant mondial du streaming. Des milliers de films, séries originales primées, et documentaires exclusifs disponibles 24h/24.",
    type: 'paid',
    price: '13,99€/mois',
    rating: 4.8,
    popularity: 98,
    url: 'https://netflix.com',
    genres: ['Action', 'Drame', 'Comédie', 'Documentaire', 'Anime']
  },
  {
    id: 'disney',
    name: 'Disney+',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Disney%2B_logo.svg/1920px-Disney%2B_logo.svg.png',
    bg: 'linear-gradient(135deg, #0b1120, #001f5e)',
    category: 'Famille & Animation',
    desc: "Disney, Pixar, Marvel, Star Wars et National Geographic. Un univers magique pour toute la famille avec du contenu exclusif.",
    type: 'paid',
    price: '8,99€/mois',
    rating: 4.7,
    popularity: 90,
    url: 'https://disneyplus.com',
    genres: ['Animation', 'Aventure', 'Super-héros', 'Science-fiction']
  },
  {
    id: 'prime',
    name: 'Prime Video',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/11/Amazon_Prime_Video_logo.svg/1920px-Amazon_Prime_Video_logo.svg.png',
    bg: 'linear-gradient(135deg, #0a0a14, #001a2e)',
    category: 'Films & Séries',
    desc: "La bibliothèque d'Amazon avec des productions originales acclamées, des sports en direct et des locations de films premium.",
    type: 'paid',
    price: '6,99€/mois',
    rating: 4.6,
    popularity: 85,
    url: 'https://primevideo.com',
    genres: ['Thriller', 'Science-fiction', 'Comédie', 'Sport']
  },
  {
    id: 'apple',
    name: 'Apple TV+',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Apple_TV_Plus_Logo.svg/1920px-Apple_TV_Plus_Logo.svg.png',
    bg: 'linear-gradient(135deg, #0a0a0a, #1a1a1a)',
    category: 'Originaux Premium',
    desc: "Des productions cinématographiques de haute qualité. Moins de contenu mais d'une excellence reconnue par les critiques mondiales.",
    type: 'paid',
    price: '9,99€/mois',
    rating: 4.5,
    popularity: 72,
    url: 'https://tv.apple.com',
    genres: ['Drame', 'Thriller', 'Comédie', 'Documentaire']
  },
  {
    id: 'hbo',
    name: 'Max (HBO)',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/HBO_Max_Logo.svg/1920px-HBO_Max_Logo.svg.png',
    bg: 'linear-gradient(135deg, #0a0014, #1a0050)',
    category: 'Premium & Prestige',
    desc: "Le meilleur de la télévision premium avec Game of Thrones, The Wire, Succession et des films DC. Qualité hollywoodienne garantie.",
    type: 'paid',
    price: '15,99€/mois',
    rating: 4.9,
    popularity: 88,
    url: 'https://www.max.com',
    genres: ['Prestige', 'Drama', 'Fantasy', 'Super-héros']
  },
  {
    id: 'canal',
    name: 'Canal+',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Canal_Plus_2019.svg/1920px-Canal_Plus_2019.svg.png',
    bg: 'linear-gradient(135deg, #0a0a0a, #001f14)',
    category: 'Sport & Cinéma',
    desc: "La chaîne historique française avec le sport premium, les films en avant-première et les meilleures séries européennes.",
    type: 'paid',
    price: '25,99€/mois',
    rating: 4.4,
    popularity: 80,
    url: 'https://canalplus.com',
    genres: ['Sport', 'Cinéma', 'Séries', 'Investigation']
  },
  {
    id: 'youtube',
    name: 'YouTube Premium',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/YouTube_full-color_icon_%282017%29.svg/1920px-YouTube_full-color_icon_%282017%29.svg.png',
    bg: 'linear-gradient(135deg, #1a0000, #200000)',
    category: 'Vidéos & Créateurs',
    desc: "Accès sans publicité à YouTube, YouTube Music inclus, téléchargements hors ligne et accès aux Originals YouTube exclusifs.",
    type: 'freemium',
    price: '13,99€/mois',
    rating: 4.3,
    popularity: 95,
    url: 'https://youtube.com/premium',
    genres: ['Créateurs', 'Musique', 'Gaming', 'Éducation']
  },
  {
    id: 'crunchyroll',
    name: 'Crunchyroll',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Crunchyroll_Logo.svg/1920px-Crunchyroll_Logo.svg.png',
    bg: 'linear-gradient(135deg, #1a0800, #2a0000)',
    category: 'Anime',
    desc: "La référence mondiale de l'anime et du manga avec plus de 1000 séries en simulcast direct depuis le Japon, en VOSTFR et VF.",
    type: 'freemium',
    price: '7,99€/mois',
    rating: 4.6,
    popularity: 82,
    url: 'https://crunchyroll.com',
    genres: ['Anime', 'Manga', 'Shonen', 'Seinen']
  },
  {
    id: 'paramount',
    name: 'Paramount+',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a5/Paramount_Plus.svg/1920px-Paramount_Plus.svg.png',
    bg: 'linear-gradient(135deg, #000514, #001050)',
    category: 'Films & Sport',
    desc: "Paramount, CBS, MTV et BET réunis. Des franchises cultes comme Star Trek, Mission Impossible et la NFL en exclusivité.",
    type: 'paid',
    price: '7,99€/mois',
    rating: 4.2,
    popularity: 68,
    url: 'https://paramountplus.com',
    genres: ['Action', 'Aventure', 'Sport', 'Sci-fi']
  },
  {
    id: 'mubi',
    name: 'MUBI',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cb/Mubi_logo.svg/1920px-Mubi_logo.svg.png',
    bg: 'linear-gradient(135deg, #0a0814, #140a28)',
    category: 'Cinéma d\'auteur',
    desc: "Une sélection curatée de 30 films de cinéma d'auteur internationaux. Renouvelée chaque jour pour les amoureux du 7ème art.",
    type: 'paid',
    price: '9,99€/mois',
    rating: 4.5,
    popularity: 60,
    url: 'https://mubi.com',
    genres: ['Art & Essai', 'International', 'Indépendant', 'Classiques']
  },
  {
    id: 'tubi',
    name: 'Tubi TV',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Tubi_logo_2022.svg/1920px-Tubi_logo_2022.svg.png',
    bg: 'linear-gradient(135deg, #0a1500, #001a00)',
    category: 'Gratuit & Légal',
    desc: "Des milliers de films et séries entièrement gratuits et légaux, financés par la publicité. Une alternative 100% sans abonnement.",
    type: 'free',
    price: 'Gratuit',
    rating: 4.0,
    popularity: 70,
    url: 'https://tubitv.com',
    genres: ['Action', 'Horreur', 'Comédie', 'Documentaire']
  },
  {
    id: 'arte',
    name: 'Arte.tv',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5a/Arte_Logo_2019.svg/1920px-Arte_Logo_2019.svg.png',
    bg: 'linear-gradient(135deg, #1a1000, #0a0a00)',
    category: 'Culture & Documentaires',
    desc: "La chaîne culturelle franco-allemande avec des documentaires d'exception, concerts, séries de prestige et archives en accès gratuit.",
    type: 'free',
    price: 'Gratuit',
    rating: 4.6,
    popularity: 65,
    url: 'https://arte.tv',
    genres: ['Documentaire', 'Culture', 'Musique', 'Histoire']
  },
  {
    id: 'rakuten',
    name: 'Rakuten TV',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Rakuten_TV.svg/1920px-Rakuten_TV.svg.png',
    bg: 'linear-gradient(135deg, #1a0000, #1a0a00)',
    category: 'Location & Achat',
    desc: "Location et achat de films en HD et 4K HDR. Dernières sorties cinéma disponibles avec un catalogue de plus de 70 000 titres.",
    type: 'freemium',
    price: 'Dès 3,99€',
    rating: 4.1,
    popularity: 58,
    url: 'https://rakuten.tv',
    genres: ['Action', 'Blockbusters', 'Comédie', 'Famille']
  },
  {
    id: 'mycanal',
    name: 'myCANAL',
    logo: 'https://upload.wikimedia.org/wikipedia/fr/thumb/7/7b/Mycanal_logo.svg/1920px-Mycanal_logo.svg.png',
    bg: 'linear-gradient(135deg, #000a14, #001428)',
    category: 'TV & Replay',
    desc: "Replay des chaînes Canal avec accès aux contenus en direct et différé. Interface intuitive sur tous vos écrans connectés.",
    type: 'paid',
    price: 'Inclus Canal+',
    rating: 4.2,
    popularity: 75,
    url: 'https://www.canalplus.com/mycanal',
    genres: ['Sport', 'Films', 'Séries', 'Replay']
  },
  {
    id: 'pluto',
    name: 'Pluto TV',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Pluto_TV_Logo.svg/1920px-Pluto_TV_Logo.svg.png',
    bg: 'linear-gradient(135deg, #001428, #001050)',
    category: 'TV Gratuite',
    desc: "Plus de 100 chaînes thématiques gratuites en direct et un catalogue VOD entièrement gratuit. Zapping à l'infini sans abonnement.",
    type: 'free',
    price: 'Gratuit',
    rating: 4.0,
    popularity: 62,
    url: 'https://pluto.tv',
    genres: ['Divers', 'Actualité', 'Sport', 'Humour']
  },
  {
    id: 'salto',
    name: 'France.tv',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/France_T%C3%A9l%C3%A9visions_-_2008.svg/1920px-France_T%C3%A9l%C3%A9visions_-_2008.svg.png',
    bg: 'linear-gradient(135deg, #00001a, #00051a)',
    category: 'TV Publique',
    desc: "L'offre de replay et VOD des chaînes France Télévisions. Documentaires, magazines culturels et fictions françaises en accès libre.",
    type: 'free',
    price: 'Gratuit',
    rating: 4.3,
    popularity: 71,
    url: 'https://france.tv',
    genres: ['Fiction', 'Documentaire', 'Magazine', 'Jeunesse']
  },
  {
    id: 'shudder',
    name: 'Shudder',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Shudder_logo.svg/1920px-Shudder_logo.svg.png',
    bg: 'linear-gradient(135deg, #0a0014, #140000)',
    category: 'Horreur & Thriller',
    desc: "La plateforme dédiée aux fans d'horreur, thriller et suspense. Originaux exclusifs, films cultes et classiques du genre en illimité.",
    type: 'paid',
    price: '5,99€/mois',
    rating: 4.4,
    popularity: 55,
    url: 'https://shudder.com',
    genres: ['Horreur', 'Thriller', 'Suspense', 'Paranormal']
  }
];

// ============ STATE ============
let favorites = JSON.parse(localStorage.getItem('sp_favorites') || '[]');
let isSubscribed = JSON.parse(localStorage.getItem('sp_subscribed') || 'false');
let isDark = localStorage.getItem('sp_theme') !== 'light';
let currentFilter = 'all';
let searchQuery = '';
let filteredPlatforms = [...platforms];

// ============ INIT ============
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initLoader();
  initNavbar();
  initPage();
  initScrollEffects();
  initBackToTop();
  updateSubscriptionUI();
});

// ============ LOADER ============
function initLoader() {
  const loader = document.getElementById('pageLoader');
  if (!loader) return;
  setTimeout(() => loader.classList.add('hidden'), 1800);
}

// ============ THEME ============
function initTheme() {
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  const icon = document.querySelector('#themeToggle i');
  if (icon) icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
}

function toggleTheme() {
  isDark = !isDark;
  localStorage.setItem('sp_theme', isDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  const icon = document.querySelector('#themeToggle i');
  if (icon) icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
  showToast(isDark ? '🌙 Mode sombre activé' : '☀️ Mode clair activé', 'info');
}

// ============ NAVBAR ============
function initNavbar() {
  const navbar = document.getElementById('mainNavbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.style.background = 'rgba(5,5,8,0.98)';
    } else {
      navbar.style.background = 'rgba(5,5,8,0.85)';
    }
  });

  // Mark active nav link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link[data-page]').forEach(link => {
    if (link.dataset.page === currentPage) link.classList.add('active');
  });
}

// ============ PAGE ROUTER ============
function initPage() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  
  if (page === '' || page === 'index.html') {
    renderPlatforms();
    initSearch();
    initFilters();
    renderFavorites();
    initCarousel();
    initSubscriptionSection();
  } else if (page === 'contact.html') {
    initContactForm();
    initFAQ();
  }
}

// ============ RENDER PLATFORMS ============
function renderPlatforms() {
  const grid = document.getElementById('platformsGrid');
  if (!grid) return;

  filterAndSort();
  displayPlatforms();
}

function filterAndSort() {
  filteredPlatforms = platforms.filter(p => {
    const matchesFilter = currentFilter === 'all' || p.type === currentFilter;
    const matchesSearch = searchQuery === '' || 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.genres.some(g => g.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });
}

function displayPlatforms() {
  const grid = document.getElementById('platformsGrid');
  const noResults = document.getElementById('noResults');
  const countEl = document.getElementById('platformCount');

  if (!grid) return;

  if (countEl) countEl.textContent = filteredPlatforms.length;

  if (filteredPlatforms.length === 0) {
    grid.innerHTML = '';
    if (noResults) noResults.style.display = 'block';
    return;
  }

  if (noResults) noResults.style.display = 'none';

  grid.innerHTML = filteredPlatforms.map((p, i) => createPlatformCard(p, i)).join('');

  // Animate popularity bars
  setTimeout(() => {
    document.querySelectorAll('.popularity-fill').forEach(bar => {
      bar.style.width = bar.dataset.width + '%';
    });
  }, 100);

  // Update fav buttons
  updateFavButtons();
}

function createPlatformCard(p, index) {
  const isFav = favorites.includes(p.id);
  const stars = '★'.repeat(Math.floor(p.rating)) + (p.rating % 1 >= 0.5 ? '½' : '');
  const typeLabel = { paid: 'Payant', free: 'Gratuit', freemium: 'Freemium' }[p.type];
  const badgeClass = { paid: 'badge-paid', free: 'badge-free', freemium: 'badge-freemium' }[p.type];

  return `
    <div class="col-12 col-sm-6 col-lg-4 col-xl-3 mb-4 reveal reveal-delay-${(index % 4) + 1}" data-platform-id="${p.id}">
      <div class="platform-card ${isFav ? 'favorited' : ''}" id="card-${p.id}">
        <div class="card-header-img" style="background: ${p.bg}">
          <img src="${p.logo}" alt="${p.name}" class="platform-logo" 
               onerror="this.style.display='none'; this.parentElement.querySelector('.logo-fallback').style.display='flex'">
          <div class="logo-fallback" style="display:none; font-family: var(--font-display); font-size: 1.8rem; color: white; letter-spacing: 2px; z-index: 2; position: relative;">
            ${p.name.toUpperCase()}
          </div>
          <span class="card-badge ${badgeClass}">${typeLabel}</span>
        </div>
        <div class="card-body-custom">
          <div class="platform-category">${p.category}</div>
          <div class="platform-name">${p.name}</div>
          <p class="platform-desc">${p.desc}</p>
          <div class="card-meta">
            <div class="platform-rating">
              <span>★ ${p.rating}</span>
            </div>
            <div class="platform-price ${p.type === 'free' ? 'free' : ''}">${p.price}</div>
          </div>
          <div class="popularity-bar" title="Popularité: ${p.popularity}%">
            <div class="popularity-fill" data-width="${p.popularity}" style="width:0"></div>
          </div>
          <div class="card-actions">
            <button class="btn-fav ${isFav ? 'active' : ''}" id="fav-${p.id}" onclick="toggleFavorite('${p.id}')">
              <i class="${isFav ? 'fas' : 'far'} fa-heart"></i>
              ${isFav ? 'Favori' : 'Favoris'}
            </button>
            <a href="${p.url}" target="_blank" class="btn-visit" title="Visiter ${p.name}">
              <i class="fas fa-external-link-alt"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  `;
}

// ============ FAVORITES ============
function toggleFavorite(id) {
  const idx = favorites.indexOf(id);
  const p = platforms.find(pl => pl.id === id);
  
  if (idx === -1) {
    favorites.push(id);
    showToast(`❤️ ${p.name} ajouté aux favoris !`, 'success');
  } else {
    favorites.splice(idx, 1);
    showToast(`💔 ${p.name} retiré des favoris`, 'info');
  }
  
  localStorage.setItem('sp_favorites', JSON.stringify(favorites));
  updateFavButtons();
  renderFavorites();
}

function updateFavButtons() {
  platforms.forEach(p => {
    const btn = document.getElementById(`fav-${p.id}`);
    const card = document.getElementById(`card-${p.id}`);
    if (!btn) return;
    
    const isFav = favorites.includes(p.id);
    btn.className = `btn-fav ${isFav ? 'active' : ''}`;
    btn.innerHTML = `<i class="${isFav ? 'fas' : 'far'} fa-heart"></i> ${isFav ? 'Favori' : 'Favoris'}`;
    if (card) card.classList.toggle('favorited', isFav);
  });
}

function renderFavorites() {
  const container = document.getElementById('favoritesGrid');
  const section = document.getElementById('favoritesSection');
  const empty = document.getElementById('emptyFavorites');
  const count = document.getElementById('favCount');
  
  if (!container) return;
  
  if (count) count.textContent = favorites.length;
  
  if (favorites.length === 0) {
    container.innerHTML = '';
    if (empty) empty.style.display = 'block';
    return;
  }
  
  if (empty) empty.style.display = 'none';
  
  const favPlatforms = platforms.filter(p => favorites.includes(p.id));
  container.innerHTML = favPlatforms.map((p, i) => createPlatformCard(p, i)).join('');
  
  setTimeout(() => {
    document.querySelectorAll('#favoritesGrid .popularity-fill').forEach(bar => {
      bar.style.width = bar.dataset.width + '%';
    });
  }, 100);
}

// ============ SEARCH ============
function initSearch() {
  const input = document.getElementById('searchInput');
  const clear = document.getElementById('searchClear');
  const suggestions = document.getElementById('searchSuggestions');
  
  if (!input) return;

  input.addEventListener('input', (e) => {
    searchQuery = e.target.value.trim();
    clear.style.display = searchQuery ? 'block' : 'none';
    
    filterAndSort();
    displayPlatforms();
    showSuggestions(searchQuery, suggestions);
  });

  input.addEventListener('focus', () => {
    if (searchQuery) showSuggestions(searchQuery, suggestions);
  });

  document.addEventListener('click', (e) => {
    if (!input.contains(e.target) && !suggestions.contains(e.target)) {
      suggestions.style.display = 'none';
    }
  });

  if (clear) {
    clear.addEventListener('click', () => {
      input.value = '';
      searchQuery = '';
      clear.style.display = 'none';
      suggestions.style.display = 'none';
      filterAndSort();
      displayPlatforms();
    });
  }
}

function showSuggestions(query, container) {
  if (!container || !query) { container.style.display = 'none'; return; }
  
  const matches = platforms.filter(p => 
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.category.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 5);

  if (matches.length === 0) { container.style.display = 'none'; return; }

  container.innerHTML = matches.map(p => `
    <div class="suggestion-item" onclick="selectSuggestion('${p.name}')">
      <i class="fas fa-play-circle" style="color: var(--accent-primary)"></i>
      <div>
        <div style="font-weight: 600; font-size: 0.9rem;">${p.name}</div>
        <div style="color: var(--text-muted); font-size: 0.75rem;">${p.category}</div>
      </div>
      <div style="margin-left: auto; font-size: 0.75rem; color: var(--text-muted);">${p.price}</div>
    </div>
  `).join('');

  container.style.display = 'block';
}

function selectSuggestion(name) {
  const input = document.getElementById('searchInput');
  const suggestions = document.getElementById('searchSuggestions');
  if (input) {
    input.value = name;
    searchQuery = name;
  }
  if (suggestions) suggestions.style.display = 'none';
  filterAndSort();
  displayPlatforms();
}

// ============ FILTERS ============
function initFilters() {
  document.querySelectorAll('.filter-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentFilter = tab.dataset.filter;
      filterAndSort();
      displayPlatforms();
    });
  });
}

// ============ SUBSCRIPTION ============
function initSubscriptionSection() {
  updateSubscriptionUI();
}

function subscribe(planId) {
  if (isSubscribed) {
    if (confirm('Voulez-vous annuler votre abonnement StreamPass ?')) {
      isSubscribed = false;
      localStorage.setItem('sp_subscribed', 'false');
      showToast('😢 Abonnement annulé. À bientôt !', 'info');
      updateSubscriptionUI();
    }
    return;
  }
  
  // Simulate payment flow
  const btn = document.getElementById(`subscribeBtn-${planId}`);
  if (btn) {
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Traitement...';
    btn.disabled = true;
  }

  setTimeout(() => {
    isSubscribed = true;
    localStorage.setItem('sp_subscribed', 'true');
    localStorage.setItem('sp_plan', planId);
    localStorage.setItem('sp_subscribed_date', new Date().toISOString());
    
    showToast('🎉 Bienvenue sur StreamPass ! Abonnement activé.', 'success');
    updateSubscriptionUI();
    
    // Scroll to confirmation
    setTimeout(() => {
      const status = document.querySelector('.subscription-status.subscribed');
      if (status) status.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 500);
  }, 2000);
}

function updateSubscriptionUI() {
  // Navbar subscribe button
  const navBtn = document.getElementById('navSubscribeBtn');
  if (navBtn) {
    navBtn.innerHTML = isSubscribed ? 
      '<i class="fas fa-check-circle"></i> Abonné' : 
      '<i class="fas fa-bolt"></i> StreamPass';
    navBtn.style.background = isSubscribed ? '#10b981' : '';
  }

  // Plan buttons
  ['basic', 'premium', 'ultimate'].forEach(planId => {
    const btn = document.getElementById(`subscribeBtn-${planId}`);
    const status = document.getElementById(`status-${planId}`);
    
    if (btn) {
      if (isSubscribed && localStorage.getItem('sp_plan') === planId) {
        btn.innerHTML = '<i class="fas fa-times-circle"></i> Annuler';
        btn.className = 'btn-outline-stream w-100';
        btn.disabled = false;
      } else if (isSubscribed) {
        btn.innerHTML = '<i class="fas fa-lock"></i> Plan actif sur autre offre';
        btn.disabled = true;
        btn.className = 'btn-outline-stream w-100';
      } else {
        const labels = { basic: 'Commencer', premium: 'Choisir StreamPass+', ultimate: 'Choisir Ultimate' };
        btn.innerHTML = `<i class="fas fa-bolt"></i> ${labels[planId] || 'S\'abonner'}`;
        btn.disabled = false;
        btn.className = 'btn-stream w-100';
      }
    }
    
    if (status) {
      if (isSubscribed && localStorage.getItem('sp_plan') === planId) {
        const date = new Date(localStorage.getItem('sp_subscribed_date'));
        status.innerHTML = `<i class="fas fa-check-circle"></i> Abonné depuis le ${date.toLocaleDateString('fr-FR')} · Prochain renouvellement dans 30 jours`;
        status.className = 'subscription-status subscribed';
      } else {
        status.className = 'subscription-status';
      }
    }
  });
}

// ============ CAROUSEL ============
function initCarousel() {
  // Bootstrap handles it, but we can add custom logic
  const carouselEl = document.getElementById('announcementsCarousel');
  if (!carouselEl) return;

  // Countdown timer
  updateCountdowns();
  setInterval(updateCountdowns, 1000);
}

function updateCountdowns() {
  document.querySelectorAll('.countdown').forEach(el => {
    let seconds = parseInt(el.dataset.seconds || 0);
    if (seconds > 0) {
      el.dataset.seconds = seconds - 1;
      const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
      const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
      const s = (seconds % 60).toString().padStart(2, '0');
      el.textContent = `${h}:${m}:${s}`;
    }
  });
}

// ============ SCROLL ANIMATIONS ============
function initScrollEffects() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ============ BACK TO TOP ============
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ============ CONTACT FORM ============
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (validateContactForm()) {
      simulateSend();
    }
  });

  // Real-time validation
  form.querySelectorAll('input, textarea, select').forEach(field => {
    field.addEventListener('blur', () => validateField(field));
    field.addEventListener('input', () => {
      if (field.parentElement.querySelector('.form-error.visible')) {
        validateField(field);
      }
    });
  });
}

function validateField(field) {
  const error = field.parentElement.querySelector('.form-error');
  let valid = true;
  let message = '';

  if (field.required && !field.value.trim()) {
    valid = false;
    message = 'Ce champ est obligatoire';
  } else if (field.type === 'email' && field.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
    valid = false;
    message = 'Email invalide (ex: nom@exemple.com)';
  } else if (field.id === 'phone' && field.value && !/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(field.value.replace(/\s/g, ''))) {
    valid = false;
    message = 'Numéro de téléphone invalide';
  } else if (field.id === 'message' && field.value && field.value.length < 20) {
    valid = false;
    message = 'Message trop court (minimum 20 caractères)';
  }

  field.style.borderColor = !valid ? 'var(--accent-primary)' : (field.value ? '#10b981' : '');
  if (error) {
    error.textContent = message;
    error.classList.toggle('visible', !valid);
  }

  return valid;
}

function validateContactForm() {
  const form = document.getElementById('contactForm');
  let valid = true;
  form.querySelectorAll('[required]').forEach(field => {
    if (!validateField(field)) valid = false;
  });
  return valid;
}

function simulateSend() {
  const btn = document.getElementById('submitBtn');
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Envoi en cours...';
  btn.disabled = true;

  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-check"></i> Message envoyé !';
    btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
    showToast('✅ Message envoyé avec succès ! Nous vous répondrons sous 24h.', 'success');
    
    document.getElementById('contactForm').reset();
    document.querySelectorAll('.form-control-custom').forEach(f => f.style.borderColor = '');
    
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-paper-plane"></i> Envoyer';
      btn.style.background = '';
      btn.disabled = false;
    }, 3000);
  }, 2000);
}

// ============ FAQ ============
function initFAQ() {
  document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-item');
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });
}

// ============ TOAST NOTIFICATIONS ============
function showToast(message, type = 'info', duration = 4000) {
  let container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container-custom';
    document.body.appendChild(container);
  }

  const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', info: 'fa-info-circle', warning: 'fa-exclamation-triangle' };
  
  const toast = document.createElement('div');
  toast.className = `toast-item ${type}`;
  toast.innerHTML = `
    <i class="fas ${icons[type] || icons.info} toast-icon"></i>
    <span class="toast-text">${message}</span>
    <button class="toast-close" onclick="removeToast(this.closest('.toast-item'))">
      <i class="fas fa-times"></i>
    </button>
  `;

  container.appendChild(toast);

  setTimeout(() => removeToast(toast), duration);
}

function removeToast(toast) {
  if (!toast) return;
  toast.style.animation = 'slideOutRight 0.4s ease forwards';
  setTimeout(() => toast.remove(), 400);
}

// ============ HERO COUNTER ANIMATION ============
function animateCounters() {
  document.querySelectorAll('.counter-animate').forEach(el => {
    const target = parseInt(el.dataset.target);
    let current = 0;
    const step = target / 50;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = Math.floor(current).toLocaleString('fr-FR');
    }, 30);
  });
}

// Trigger when hero is visible
const heroObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting) {
    animateCounters();
    heroObserver.disconnect();
  }
});
const heroSection = document.querySelector('.hero-section');
if (heroSection) heroObserver.observe(heroSection);

// ============ GLOBAL SCROLL REVEAL RE-INIT ============
// Re-init after dynamic render
const mutationObserver = new MutationObserver(() => {
  document.querySelectorAll('.reveal:not([data-observed])').forEach(el => {
    el.dataset.observed = 'true';
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.1 });
    obs.observe(el);
  });
});

mutationObserver.observe(document.body, { childList: true, subtree: true });