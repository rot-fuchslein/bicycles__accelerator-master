const header = document.querySelector('.header');
const openBtn = document.querySelector('.header__button');
const headerNavLinks = document.querySelectorAll('.nav__item a');

const gap = 100;

const translations = {
  ru: {
    'nav.about': 'О нас',
    'nav.bikes': 'Виды велосипедов',
    'nav.video': 'Видео про велосипеды',
    'nav.contacts': 'Контакты',
    'theme.toggle': 'Тёмная тема',
    'hero.title': 'Мы продаем велосипеды',
    'hero.subtitle': 'Наш магазин отбирает только самые лучшие велосипеды для продажи',
    'form.title': 'Заполните поля ниже и мы подберем велосипед Вашей мечты',
    'form.nameLabel': 'Ваше имя',
    'form.namePlaceholder': 'Введите Ваше Имя',
    'form.telLabel': 'Ваш телефон',
    'form.telPlaceholder': 'Введите Ваш номер телефона',
    'form.submit': 'Подобрать велосипед мечты',
    'about.title': 'Несколько фактов о нас',
    'about.fact1': 'Самый широкий выбор велосипедов!',
    'about.fact2': 'Доставка велосипедов по всей России!',
    'about.fact3': 'Большой выбор крутых аксессуаров!',
    'about.fact4': 'Профессиональные консультации!',
    'quiz.title': 'Квиз: подберём велосипед за 30 секунд',
    'quiz.q1': 'Где планируете кататься?',
    'quiz.q2': 'Какой бюджет?',
    'quiz.q3': 'Кто будет кататься?',
    'quiz.city': 'В городе',
    'quiz.mixed': 'Город + парк',
    'quiz.mountain': 'Трассы и пересечёнка',
    'quiz.low': 'До 40 000 ₽',
    'quiz.mid': '40 000–90 000 ₽',
    'quiz.high': '90 000+ ₽',
    'quiz.adult': 'Взрослый',
    'quiz.kid': 'Ребёнок',
    'quiz.prev': 'Назад',
    'quiz.next': 'Далее',
    'quiz.submit': 'Получить рекомендацию',
    'bikes.title': 'Виды велосипедов',
    'bikes.urban': 'Дорожный велосипед',
    'bikes.mountain': 'Горный велосипед',
    'bikes.kids': 'Детский велосипед',
    'video.title': 'Видео про велосипеды',
    'video.text': 'В этом видео мы подробно расскажем про особенности выбора велосипеда для себя.',
    'footer.title': 'Как нас найти?',
    'footer.text': 'Мы находимся по адресу: Санкт-Петербург, ул. Большая Конюшенная, д. 19',
    'result.urban': 'Рекомендуем дорожный велосипед — отличный вариант для города.',
    'result.mountain': 'Рекомендуем горный велосипед — идеален для пересечённой местности.',
    'result.kids': 'Рекомендуем детский велосипед — безопасный выбор для ребёнка.',
  },
  en: {
    'nav.about': 'About', 'nav.bikes': 'Bike types', 'nav.video': 'Bike video', 'nav.contacts': 'Contacts',
    'theme.toggle': 'Dark theme', 'hero.title': 'We sell bicycles', 'hero.subtitle': 'Our shop carefully selects the best bikes for sale.',
    'form.title': 'Fill out the form and we will pick your dream bicycle', 'form.nameLabel': 'Your name', 'form.namePlaceholder': 'Enter your name',
    'form.telLabel': 'Phone number', 'form.telPlaceholder': 'Enter your phone number', 'form.submit': 'Find my dream bicycle',
    'about.title': 'A few facts about us', 'about.fact1': 'The widest bicycle range!', 'about.fact2': 'Delivery across the country!',
    'about.fact3': 'A lot of cool accessories!', 'about.fact4': 'Expert consultations!', 'quiz.title': 'Quiz: get a bike recommendation in 30 seconds',
    'quiz.q1': 'Where do you plan to ride?', 'quiz.q2': 'What is your budget?', 'quiz.q3': 'Who will ride?', 'quiz.city': 'In the city',
    'quiz.mixed': 'City + park', 'quiz.mountain': 'Trails and rough terrain', 'quiz.low': 'Up to ₽40,000', 'quiz.mid': '₽40,000–90,000',
    'quiz.high': '₽90,000+', 'quiz.adult': 'Adult', 'quiz.kid': 'Child', 'quiz.prev': 'Back', 'quiz.next': 'Next', 'quiz.submit': 'Get recommendation',
    'bikes.title': 'Bike types', 'bikes.urban': 'City bike', 'bikes.mountain': 'Mountain bike', 'bikes.kids': 'Kids bike',
    'video.title': 'Video about bicycles', 'video.text': 'In this video we explain how to choose the right bicycle for you.',
    'footer.title': 'How to find us?', 'footer.text': 'Saint Petersburg, Bolshaya Konyushennaya st., 19',
    'result.urban': 'We recommend a city bike — perfect for everyday rides.',
    'result.mountain': 'We recommend a mountain bike — best for off-road tracks.',
    'result.kids': 'We recommend a kids bike — a safe and comfortable option.'
  },
  es: {
    'nav.about': 'Sobre nosotros', 'nav.bikes': 'Tipos de bicicletas', 'nav.video': 'Vídeo', 'nav.contacts': 'Contactos',
    'theme.toggle': 'Tema oscuro', 'hero.title': 'Vendemos bicicletas', 'hero.subtitle': 'Seleccionamos solo las mejores bicicletas para la venta.',
    'form.title': 'Completa el formulario y elegiremos tu bicicleta ideal', 'form.nameLabel': 'Tu nombre', 'form.namePlaceholder': 'Introduce tu nombre',
    'form.telLabel': 'Tu teléfono', 'form.telPlaceholder': 'Introduce tu teléfono', 'form.submit': 'Elegir bicicleta ideal',
    'about.title': 'Algunos datos sobre nosotros', 'about.fact1': '¡La selección más amplia!', 'about.fact2': '¡Entrega en todo el país!',
    'about.fact3': '¡Muchos accesorios geniales!', 'about.fact4': '¡Asesoramiento profesional!', 'quiz.title': 'Quiz: recomendación en 30 segundos',
    'quiz.q1': '¿Dónde vas a montar?', 'quiz.q2': '¿Cuál es tu presupuesto?', 'quiz.q3': '¿Quién va a montar?', 'quiz.city': 'En ciudad',
    'quiz.mixed': 'Ciudad + parque', 'quiz.mountain': 'Senderos y montaña', 'quiz.low': 'Hasta ₽40.000', 'quiz.mid': '₽40.000–90.000',
    'quiz.high': '₽90.000+', 'quiz.adult': 'Adulto', 'quiz.kid': 'Niño', 'quiz.prev': 'Atrás', 'quiz.next': 'Siguiente', 'quiz.submit': 'Obtener recomendación',
    'bikes.title': 'Tipos de bicicletas', 'bikes.urban': 'Bicicleta urbana', 'bikes.mountain': 'Bicicleta de montaña', 'bikes.kids': 'Bicicleta infantil',
    'video.title': 'Vídeo sobre bicicletas', 'video.text': 'En este vídeo explicamos cómo elegir la bicicleta adecuada para ti.',
    'footer.title': '¿Dónde estamos?', 'footer.text': 'San Petersburgo, calle Bolshaya Konyushennaya, 19',
    'result.urban': 'Recomendamos bicicleta urbana: ideal para la ciudad.',
    'result.mountain': 'Recomendamos bicicleta de montaña: ideal para senderos.',
    'result.kids': 'Recomendamos bicicleta infantil: opción segura para niños.'
  },
  de: {
    'nav.about': 'Über uns', 'nav.bikes': 'Fahrradtypen', 'nav.video': 'Video', 'nav.contacts': 'Kontakte', 'theme.toggle': 'Dunkles Thema',
    'hero.title': 'Wir verkaufen Fahrräder', 'hero.subtitle': 'Unser Shop wählt nur die besten Fahrräder aus.',
    'form.title': 'Füllen Sie das Formular aus und wir finden Ihr Traumfahrrad', 'form.nameLabel': 'Ihr Name', 'form.namePlaceholder': 'Namen eingeben',
    'form.telLabel': 'Telefon', 'form.telPlaceholder': 'Telefonnummer eingeben', 'form.submit': 'Traumfahrrad finden',
    'about.title': 'Einige Fakten über uns', 'about.fact1': 'Die größte Auswahl an Fahrrädern!', 'about.fact2': 'Lieferung im ganzen Land!',
    'about.fact3': 'Viele tolle Zubehörteile!', 'about.fact4': 'Professionelle Beratung!', 'quiz.title': 'Quiz: Empfehlung in 30 Sekunden',
    'quiz.q1': 'Wo fahren Sie hauptsächlich?', 'quiz.q2': 'Wie hoch ist Ihr Budget?', 'quiz.q3': 'Wer fährt?', 'quiz.city': 'In der Stadt',
    'quiz.mixed': 'Stadt + Park', 'quiz.mountain': 'Trails und Gelände', 'quiz.low': 'Bis ₽40.000', 'quiz.mid': '₽40.000–90.000',
    'quiz.high': '₽90.000+', 'quiz.adult': 'Erwachsener', 'quiz.kid': 'Kind', 'quiz.prev': 'Zurück', 'quiz.next': 'Weiter', 'quiz.submit': 'Empfehlung erhalten',
    'bikes.title': 'Fahrradtypen', 'bikes.urban': 'Citybike', 'bikes.mountain': 'Mountainbike', 'bikes.kids': 'Kinderfahrrad',
    'video.title': 'Video über Fahrräder', 'video.text': 'In diesem Video erklären wir, wie man das richtige Fahrrad auswählt.',
    'footer.title': 'Wo finden Sie uns?', 'footer.text': 'Sankt Petersburg, Bolshaya Konyushennaya Str. 19',
    'result.urban': 'Wir empfehlen ein Citybike – perfekt für den Alltag.',
    'result.mountain': 'Wir empfehlen ein Mountainbike – ideal für Offroad.',
    'result.kids': 'Wir empfehlen ein Kinderfahrrad – sicher und komfortabel.'
  },
  ko: {
    'nav.about': '소개', 'nav.bikes': '자전거 종류', 'nav.video': '비디오', 'nav.contacts': '연락처', 'theme.toggle': '다크 테마',
    'hero.title': '우리는 자전거를 판매합니다', 'hero.subtitle': '저희 매장은 최고의 자전거만 엄선합니다.',
    'form.title': '양식을 작성하면 맞춤 자전거를 추천해 드립니다', 'form.nameLabel': '이름', 'form.namePlaceholder': '이름을 입력하세요',
    'form.telLabel': '전화번호', 'form.telPlaceholder': '전화번호를 입력하세요', 'form.submit': '자전거 추천 받기',
    'about.title': '우리의 장점', 'about.fact1': '가장 다양한 자전거 선택!', 'about.fact2': '전국 배송!',
    'about.fact3': '다양한 액세서리!', 'about.fact4': '전문 상담!', 'quiz.title': '퀴즈: 30초 추천',
    'quiz.q1': '어디서 주로 타시나요?', 'quiz.q2': '예산은 어느 정도인가요?', 'quiz.q3': '누가 탈 예정인가요?', 'quiz.city': '도심',
    'quiz.mixed': '도심 + 공원', 'quiz.mountain': '산악/오프로드', 'quiz.low': '₽40,000 이하', 'quiz.mid': '₽40,000–90,000',
    'quiz.high': '₽90,000 이상', 'quiz.adult': '성인', 'quiz.kid': '어린이', 'quiz.prev': '이전', 'quiz.next': '다음', 'quiz.submit': '추천 보기',
    'bikes.title': '자전거 종류', 'bikes.urban': '도심형 자전거', 'bikes.mountain': '산악 자전거', 'bikes.kids': '어린이 자전거',
    'video.title': '자전거 소개 영상', 'video.text': '이 영상에서는 자신에게 맞는 자전거를 고르는 방법을 설명합니다.',
    'footer.title': '찾아오는 길', 'footer.text': '상트페테르부르크, 볼샤야 코뉴셴나야 19',
    'result.urban': '도심형 자전거를 추천합니다. 일상 주행에 적합합니다.',
    'result.mountain': '산악 자전거를 추천합니다. 오프로드에 최적입니다.',
    'result.kids': '어린이 자전거를 추천합니다. 안전하고 편안합니다.'
  },
};

const applyLanguage = (lang) => {
  const dict = translations[lang] || translations.ru;
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.dataset.i18n;
    if (dict[key]) {
      node.textContent = dict[key];
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
    const key = node.dataset.i18nPlaceholder;
    if (dict[key]) {
      node.placeholder = dict[key];
    }
  });

  localStorage.setItem('lang', lang);
};

const initLocalization = () => {
  const select = document.querySelector('.header__lang-select');
  if (!select) {
    return;
  }

  const savedLang = localStorage.getItem('lang') || 'ru';
  select.value = savedLang;
  applyLanguage(savedLang);

  select.addEventListener('change', (event) => applyLanguage(event.target.value));
};

const initThemeToggle = () => {
  const btn = document.querySelector('.header__theme-toggle');
  if (!btn) {
    return;
  }

  const savedTheme = localStorage.getItem('theme') || 'light';
  if (savedTheme === 'dark') {
    document.body.setAttribute('data-theme', 'dark');
  }

  btn.addEventListener('click', () => {
    const isDark = document.body.getAttribute('data-theme') === 'dark';
    if (isDark) {
      document.body.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
    } else {
      document.body.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    }
  });
};

const initPhoneMask = () => {
  const eventCallback = (event) => {
    const el = event.target;
    const clearVal = el.dataset.phoneClear;
    const pattern = el.dataset.phonePattern;
    const matrixDef = '+7(___) ___-__-__';
    const matrix = pattern || matrixDef;
    let index = 0;
    const def = matrix.replace(/\D/g, '');
    let val = event.target.value.replace(/\D/g, '');

    if (clearVal !== 'false' && event.type === 'blur' && val.length < matrix.match(/([_\d])/g).length) {
      event.target.value = '';
      return;
    }

    if (def.length >= val.length) {
      val = def;
    }

    event.target.value = matrix.replace(/./g, (input) => {
      const check = index >= val.length ? '' : input;
      return /[_\d]/.test(input) && index < val.length ? val.charAt(index++) : check;
    });
  };

  const phoneInputs = document.querySelectorAll('[data-phone-pattern]');
  phoneInputs.forEach((elem) => ['input', 'blur', 'focus'].forEach((ev) => elem.addEventListener(ev, eventCallback)));
};

const initHeaderMenu = () => {
  if (!header) {
    return;
  }

  header.classList.remove('header--no-js');
  openBtn.addEventListener('click', () => {
    header.classList.toggle('header--open');
    document.body.classList.toggle('overflow-hidden');
  });

  headerNavLinks.forEach((link) => {
    link.addEventListener('click', () => {
      header.classList.remove('header--open');
      document.body.classList.remove('overflow-hidden');
    });

    link.addEventListener('click', (scrollEvent) => {
      scrollEvent.preventDefault();
      const id = scrollEvent.currentTarget.getAttribute('href').slice(1);
      const element = document.getElementById(id);
      const position = element.offsetTop - gap;
      window.scrollTo({ left: 0, top: position, behavior: 'smooth' });
    });
  });
};

const initVideo = () => {
  const video = document.querySelector('.video__content');
  const playBtn = document.querySelector('.video__play');

  if (!video || !playBtn) {
    return;
  }

  playBtn.addEventListener('click', () => {
    if (video.paused) {
      video.play();
      playBtn.classList.add('video__button--active');
    } else {
      video.pause();
      playBtn.classList.remove('video__button--active');
    }
  });
};

const launchConfetti = () => {
  const colors = ['#3b82f6', '#22c55e', '#f59e0b', '#ef4444', '#a855f7'];
  for (let i = 0; i < 45; i++) {
    const item = document.createElement('span');
    item.className = 'confetti';
    item.style.left = `${Math.random() * 100}vw`;
    item.style.background = colors[Math.floor(Math.random() * colors.length)];
    item.style.animationDelay = `${Math.random() * 300}ms`;
    document.body.appendChild(item);
    setTimeout(() => item.remove(), 1500);
  }
};

const initQuiz = () => {
  const quizForm = document.querySelector('.quiz__form');
  if (!quizForm) {
    return;
  }

  const steps = [...quizForm.querySelectorAll('.quiz__step')];
  const progressBar = quizForm.querySelector('.quiz__progress-bar');
  const prevBtn = quizForm.querySelector('.quiz__prev');
  const nextBtn = quizForm.querySelector('.quiz__next');
  const submitBtn = quizForm.querySelector('.quiz__submit');
  const resultNode = quizForm.querySelector('.quiz__result');
  let currentStep = 0;

  const updateStep = () => {
    steps.forEach((step, index) => step.classList.toggle('is-active', index === currentStep));
    progressBar.style.width = `${((currentStep + 1) / steps.length) * 100}%`;
    prevBtn.style.display = currentStep === 0 ? 'none' : 'inline-block';
    nextBtn.style.display = currentStep === steps.length - 1 ? 'none' : 'inline-block';
    submitBtn.style.display = currentStep === steps.length - 1 ? 'inline-block' : 'none';
  };

  const getRecommendation = () => {
    const data = new FormData(quizForm);
    const terrain = data.get('terrain');
    const rider = data.get('rider');

    if (rider === 'kid') {
      return 'kids';
    }

    if (terrain === 'mountain') {
      return 'mountain';
    }

    return 'urban';
  };

  const highlightCard = (type) => {
    const cards = document.querySelectorAll('.bikes__card');
    cards.forEach((card) => card.classList.remove('bikes__card--recommended'));

    const card = document.querySelector(`.bikes__card[data-type="${type}"]`);
    if (card) {
      card.classList.add('bikes__card--recommended');
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  prevBtn.addEventListener('click', () => {
    currentStep = Math.max(currentStep - 1, 0);
    updateStep();
  });

  nextBtn.addEventListener('click', () => {
    currentStep = Math.min(currentStep + 1, steps.length - 1);
    updateStep();
  });

  quizForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const type = getRecommendation();
    const lang = localStorage.getItem('lang') || 'ru';
    const dict = translations[lang] || translations.ru;
    resultNode.textContent = dict[`result.${type}`];
    localStorage.setItem('quizRecommendation', type);
    highlightCard(type);
    launchConfetti();
  });

  const savedType = localStorage.getItem('quizRecommendation');
  if (savedType) {
    highlightCard(savedType);
  }

  updateStep();
};

const initForm = () => {
  const form = document.querySelector('.hero__form');
  if (!form) {
    return;
  }

  const inputName = document.getElementById('name');
  const inputTel = document.getElementById('tel');

  const savedName = localStorage.getItem('name');
  const savedTel = localStorage.getItem('tel');
  if (savedName) {
    inputName.value = savedName;
  }
  if (savedTel) {
    inputTel.value = savedTel;
  }

  form.addEventListener('submit', (event) => {
    if (!inputName.value.trim()) {
      inputName.setCustomValidity('Введите имя');
      inputName.reportValidity();
      event.preventDefault();
      return;
    }

    inputName.setCustomValidity('');
    localStorage.setItem('name', inputName.value);
    localStorage.setItem('tel', inputTel.value);
  });
};

const initMicroAnimations = () => {
  const targets = document.querySelectorAll('[data-animate]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  targets.forEach((target) => observer.observe(target));
};

window.addEventListener('resize', () => {
  if (window.innerWidth >= 1024) {
    document.body.classList.remove('overflow-hidden');
  }
});

document.addEventListener('DOMContentLoaded', () => {
  initLocalization();
  initThemeToggle();
  initHeaderMenu();
  initPhoneMask();
  initVideo();
  initQuiz();
  initForm();
  initMicroAnimations();
});
