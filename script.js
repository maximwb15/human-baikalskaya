const TRAINERS = [
  { name: 'Наталья Пушкина', tier: 'Премиум', photo: '', tags: ['Здоровая спина', 'После родов', 'ЛФК'], filters: ['back', 'postpartum', 'beginner'], bio: '7 лет стажа, 10+ профильных курсов. Восстановление после беременности и травм, избавление от болей в спине.' },
  { name: 'Нелли Л.', tier: 'Премиум', photo: '', tags: ['Похудение', 'Новичкам', 'Нутрициология'], filters: ['slim', 'beginner'], bio: 'УМЦ «Лайф», нутрициолог. Лидер по отзывам в Яндекс Картах за комфорт, технику и уверенный результат.' },
  { name: 'Роман В.', tier: 'Элит', photo: 'assets/trainers/trainer-roman.jpg', tags: ['Сила и масса', 'Сушка', 'Соревнования'], filters: ['strength', 'slim'], bio: '10 лет в тяжёлой атлетике, призёр турниров 2017–2025. Силовой тренинг, сушка, пауэрлифтинг и кроссфит.' },
  { name: 'Глеб', tier: 'Элит', photo: 'assets/trainers/trainer-gleb.jpg', tags: ['Набор массы', 'МФР', 'Реабилитация'], filters: ['strength', 'back'], bio: '5 лет опыта. Личный кейс: набор с 59 до 85 кг и сушка до 76 кг. Массажные техники и восстановление.' },
  { name: 'Егор', tier: 'Элит', photo: 'assets/trainers/trainer-egor.jpg', tags: ['Биомеханика', 'Рекомпозиция', 'Масса'], filters: ['strength', 'slim', 'beginner'], bio: 'Упор на анатомию и биомеханику. Принцип: «Эффективность и польза в каждом движении».' },
  { name: 'Маргарита', tier: 'Стандарт', photo: 'assets/trainers/trainer-margarita.jpg', tags: ['Похудение', 'Рацион', 'Выносливость'], filters: ['slim', 'beginner'], bio: 'Индивидуальные программы на снижение веса и тонус, составление сбалансированного рациона.' },
  { name: 'Элеонора', tier: 'Элит', photo: '', tags: ['После родов', 'Похудение −18 кг', 'Бокс'], filters: ['postpartum', 'slim'], bio: 'Мед. образование и психология. Личный кейс: −18+ кг и восстановление после родов за 8 месяцев.' },
  { name: 'Василий', tier: 'Элит', photo: '', tags: ['Похудение −30 кг', 'Без запретов', 'Масса'], filters: ['slim', 'strength', 'beginner'], bio: 'Личный кейс: похудел на 30 кг. Питание без жёстких запретов. Девиз: «Стимулируй — а не разрушай!».' },
  { name: 'Екатерина Т.', tier: 'Элит', photo: '', tags: ['Мастер спорта', 'Похудение', 'Сила'], filters: ['slim', 'strength'], bio: 'Опыт >11 лет, Мастер спорта по лёгкой атлетике. Чёткий контроль техники и физподготовка.' },
  { name: 'Регина Гетман', tier: 'Элит', photo: '', tags: ['После родов', 'МФР и стретчинг', 'Тейпы'], filters: ['postpartum', 'back'], bio: '8 лет опыта. Функциональный стретчинг, МФР, восстановление после родов, звезда отзывов Яндекса.' },
  { name: 'Денис К.', tier: 'Элит', photo: '', tags: ['Здоровая спина', 'Массаж', 'Единоборства'], filters: ['back', 'strength'], bio: 'Дипломы РУС ГЦОЛИФК и УОР, I разряд по дзюдо. Снятие мышечных зажимов, масса и снижение веса.' },
  { name: 'Станислав Т.', tier: 'Стандарт', photo: '', tags: ['Новичкам', 'Техника', 'ОФП'], filters: ['beginner', 'slim'], bio: 'Фаворит отзывов 2ГИС и Яндекса: бережная постановка техники новичкам и поддержка на каждой тренировке.' },
  { name: 'Евгений Л.', tier: 'Стандарт', photo: '', tags: ['КМС', 'Сила и масса', 'Питание'], filters: ['strength', 'slim'], bio: 'КМС по тяжёлой атлетике, >10 лет в спорте. Коррекция фигуры, силовые показатели и выносливость.' },
  { name: 'Дарья Антонова', tier: 'Стандарт', photo: '', tags: ['Осанка', 'Йога и пилатес', 'Гибкость'], filters: ['back', 'beginner', 'slim'], bio: 'Красный диплом ГЦОЛИФК, стаж 5 лет. Осанка, координация, гибкость и комфортное похудение.' },
  { name: 'Алексей', tier: 'Стандарт', photo: '', tags: ['Восстановление', 'Нормативы', 'Новичкам'], filters: ['back', 'beginner', 'strength'], bio: '2 высших образования (психология и ФКиС). Восстановление после перерывов и травм, подготовка к нормативам.' },
];

const trainersGrid = document.getElementById('trainersGrid');
const trainerFilters = document.getElementById('trainerFilters');
const trainerSelect = document.getElementById('trainerSelect');
const trainerSpotlight = document.getElementById('trainerSpotlight');
const toggleTrainersList = document.getElementById('toggleTrainersList');

function buildTrainerCard(t, isSpotlight = false) {
  const initials = t.name.split(' ').map((w) => w[0]).join('').slice(0, 2);
  const avatar = t.photo
    ? `<img class="trainer-avatar" src="${t.photo}" alt="Тренер ${t.name}" loading="lazy" />`
    : `<div class="trainer-avatar trainer-avatar--initials" aria-hidden="true">${initials}</div>`;
  const msg = encodeURIComponent(`Привет! Хочу на персоналки к тренеру ${t.name}!`);
  const btnClass = isSpotlight ? 'btn btn--primary btn--sm' : 'btn btn--outline btn--sm';
  return `
    <article class="${isSpotlight ? '' : 'trainer-card'}">
      <div>
        <div class="trainer-card__head">
          ${avatar}
          <div>
            <div class="trainer-card__name">${t.name}</div>
            <div class="trainer-card__tier">Категория «${t.tier}»</div>
          </div>
        </div>
        <p class="trainer-card__bio">${t.bio}</p>
        <div class="trainer-tags">${t.tags.map((tag) => `<span class="trainer-tag">${tag}</span>`).join('')}</div>
      </div>
      <a href="https://t.me/HUMAN_baikalskaya?text=${msg}" target="_blank" rel="noopener" class="${btnClass}" style="${isSpotlight ? '' : 'width: 100%'}">Записаться к тренеру</a>
    </article>
  `;
}

function renderTrainers(filter = 'all') {
  const list = filter === 'all' ? TRAINERS : TRAINERS.filter((t) => t.filters.includes(filter));
  if (trainerSelect) {
    trainerSelect.innerHTML = list.map((t) => `<option value="${t.name}">${t.name} — ${t.tier}</option>`).join('');
  }
  if (trainerSpotlight && list.length) {
    trainerSpotlight.innerHTML = buildTrainerCard(list[0], true);
  }
  trainersGrid.innerHTML = list.map((t) => buildTrainerCard(t, false)).join('');
}

if (trainersGrid && trainerFilters) {
  renderTrainers('all');
  trainerFilters.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-filter]');
    if (!btn) return;
    trainerFilters.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    renderTrainers(btn.dataset.filter);
  });
}

trainerSelect?.addEventListener('change', (e) => {
  const chosen = TRAINERS.find((t) => t.name === e.target.value);
  if (chosen && trainerSpotlight) trainerSpotlight.innerHTML = buildTrainerCard(chosen, true);
});

toggleTrainersList?.addEventListener('click', () => {
  const collapsed = trainersGrid.classList.toggle('is-collapsed');
  toggleTrainersList.setAttribute('aria-expanded', String(!collapsed));
  toggleTrainersList.textContent = collapsed ? 'Раскрыть весь список (15) ▾' : 'Свернуть список ▴';
});

// Вкладки экскурсии по клубу
document.querySelectorAll('.tour-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    const key = tab.dataset.tour;
    document.querySelectorAll('.tour-tab').forEach((t) => t.classList.remove('is-active'));
    document.querySelectorAll('.tour-panel').forEach((p) => p.classList.remove('is-active'));
    tab.classList.add('is-active');
    document.querySelector(`[data-tour-panel="${key}"]`)?.classList.add('is-active');
  });
});

// Шкала калорий DexBee
const kcalSlider = document.getElementById('kcalSlider');
const kcalOutput = document.getElementById('kcalOutput');
if (kcalSlider && kcalOutput) {
  const updateKcal = () => {
    const val = Number(kcalSlider.value);
    kcalOutput.textContent = `${val.toLocaleString('ru-RU')} ккал`;
    document.querySelectorAll('.kcal-tier').forEach((tier) => {
      tier.classList.toggle('is-unlocked', val >= Number(tier.dataset.threshold));
    });
  };
  kcalSlider.addEventListener('input', updateKcal);
  updateKcal();
}

// Модалка расчёта стоимости карты
const cardModal = document.getElementById('cardModal');
const modalTitle = document.getElementById('modalTitle');
const modalTgLink = document.getElementById('modalTgLink');
const closeModal = () => {
  cardModal?.classList.remove('is-open');
  cardModal?.setAttribute('aria-hidden', 'true');
};

document.querySelectorAll('[data-card-modal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const term = btn.dataset.cardModal;
    modalTitle.textContent = `Карта: ${term}`;
    const text = encodeURIComponent(`Привет! Подскажите стоимость клубной карты HUMAN на Байкальской на срок: ${term}`);
    modalTgLink.href = `https://t.me/HUMAN_baikalskaya?text=${text}`;
    cardModal.classList.add('is-open');
    cardModal.setAttribute('aria-hidden', 'false');
  });
});

document.getElementById('modalClose')?.addEventListener('click', closeModal);
cardModal?.addEventListener('click', (e) => { if (e.target === cardModal) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

// Форма бесплатной пробной тренировки (Telegram / MAX)
let selectedChannel = 'telegram';
document.querySelectorAll('.channel-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.channel-btn').forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    selectedChannel = btn.dataset.channel;
  });
});

document.getElementById('trialForm')?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('trialName').value.trim();
  const phone = document.getElementById('trialPhone').value.trim();
  const status = document.getElementById('trialStatus');
  if (!name || !phone) return;
  const msg = encodeURIComponent(`Привет! Хочу на бесплатную пробную тренировку на Байкальскую, 108. Имя: ${name}, телефон: ${phone}`);
  const url = selectedChannel === 'max'
    ? 'https://max.ru/id380116112520_bot'
    : `https://t.me/HUMAN_baikalskaya?text=${msg}`;
  status.textContent = `Заявка сформирована! Открываем ${selectedChannel === 'max' ? 'MAX' : 'Telegram'}...`;
  window.open(url, '_blank', 'noopener');
});

// FAQ аккордеон, мобильное меню и переключатель филиалов
document.querySelectorAll('.faq-q').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.parentElement;
    const isOpen = item.classList.toggle('is-open');
    const icon = btn.querySelector('span');
    if (icon) icon.textContent = isOpen ? '−' : '+';
  });
});

const burgerBtn = document.getElementById('burgerBtn');
const mainNav = document.getElementById('mainNav');
burgerBtn?.addEventListener('click', () => {
  const open = mainNav.classList.toggle('is-open');
  burgerBtn.setAttribute('aria-expanded', String(open));
});

document.getElementById('branchSwitcher')?.addEventListener('change', (e) => {
  if (e.target.value.startsWith('http')) window.open(e.target.value, '_blank', 'noopener');
});

// Фильтрация галереи зала и лайтбокс
const galleryFilters = document.getElementById('galleryFilters');
galleryFilters?.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-gallery]');
  if (!btn) return;
  const cat = btn.dataset.gallery;
  galleryFilters.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('is-active'));
  btn.classList.add('is-active');
  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.classList.toggle('is-hidden', cat !== 'all' && item.dataset.gcat !== cat);
  });
});

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const closeLightbox = () => {
  lightbox?.classList.remove('is-open');
  lightbox?.setAttribute('aria-hidden', 'true');
};

document.querySelectorAll('.gallery-item img').forEach((img) => {
  img.addEventListener('click', () => {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});

document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLightbox(); });

// Scroll Reveal анимации появления секций
const revealTargets = document.querySelectorAll('.section, .gallery-section, .fact-card, .plan-card');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revealTargets.forEach((el) => {
    el.classList.add('reveal');
    io.observe(el);
  });
}

// Короткий прелоадер страницы
const preloader = document.getElementById('preloader');
if (preloader) {
  const hidePreloader = () => preloader.classList.add('is-done');
  setTimeout(hidePreloader, 520);
  window.addEventListener('load', () => setTimeout(hidePreloader, 250));
}
