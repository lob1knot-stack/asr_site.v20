// ASR Admin Store — centralised localStorage data management

const KEYS = {
    news: 'asr_admin_news',
    team: 'asr_admin_team',
    vacancies: 'asr_admin_vacancies',
    reports: 'asr_admin_reports',
    contacts: 'asr_admin_contacts',
    stats: 'asr_admin_stats',
    hero: 'asr_admin_hero',
    partners: 'asr_admin_partners',
    blocks: 'asr_admin_blocks',
    faq: 'asr_admin_faq',
    steps: 'asr_admin_steps',
    whyUsItems: 'asr_admin_why_us_items',
    requiredDocsItems: 'asr_admin_required_docs_items',
    termsGeneralItems: 'asr_admin_terms_general_items',
    aboutFeatures: 'asr_admin_about_features',
    builtSteps: 'asr_admin_built_steps',
    builtBenefits: 'asr_admin_built_benefits',
    heroBullets: 'asr_admin_hero_bullets',
    // Лизинговые страницы
    autoPage: 'asr_admin_auto_page',
    solarPage: 'asr_admin_solar_page',
    specialPage: 'asr_admin_special_page',
    constructionPage: 'asr_admin_construction_page',
    agriculturePage: 'asr_admin_agriculture_page',
    productionPage: 'asr_admin_production_page',
    businessTradePage: 'asr_admin_business_trade_page',
    navbar: 'asr_admin_navbar',
    footer: 'asr_admin_footer',
    siteSettings: 'asr_admin_site_settings',
};

// Config keys that are NOT translated — one shared value across all languages.
// Everything else is per-language (RU = unsuffixed key for backward compat).
const LANG_AGNOSTIC = new Set(['siteSettings']);

// ─── Default data ────────────────────────────────────────────────────────────

const defaults = {
    news: [
        { id: 1, title: 'ASR Лизинг признан лучшей лизинговой компанией года', excerpt: 'Мы рады сообщить, что наша компания получила престижную отраслевую награду за прозрачность и строгое соблюдение этических стандартов.', date: '05 Апреля 2026', image: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=800&h=500&fit=crop', featured: true, category: 'Награды', published: true },
        { id: 2, title: 'Запуск новой программы автолизинга для предпринимателей', excerpt: 'Теперь оформить коммерческий транспорт можно еще быстрее. Узнайте об обновленных условиях с минимальной наценкой.', date: '28 Марта 2026', image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=600&h=400&fit=crop', featured: false, category: 'Продукты', published: true },
        { id: 3, title: 'Расширение сети партнеров-дилеров', excerpt: 'Подписаны меморандумы с тремя новыми автосалонами, что увеличит выбор доступных авто для наших клиентов.', date: '14 Марта 2026', image: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=600&h=400&fit=crop', featured: false, category: 'Новости компании', published: true },
        { id: 4, title: 'Открываем филиал в Худжанде', excerpt: 'Халяльное финансирование становится ближе к бизнесу в регионах. Новое отделение начнет работу в следующем месяце.', date: '02 Марта 2026', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=400&fit=crop', featured: false, category: 'Филиалы', published: true },
    ],

    team: [
        { id: 1, name: 'Ахмед Рахмон', position: 'Генеральный директор (CEO)', bio: 'Более 15 лет опыта в исламском банковском деле и лизинге.', linkedin: '#', email: 'ceo@asrfinance.com', order: 1 },
        { id: 2, name: 'Фарида Саидова', position: 'Глава Шариатского контроля', bio: 'Сертифицированный эксперт по исламскому праву (AAOIFI).', linkedin: '#', email: 'sharia@asrfinance.com', order: 2 },
        { id: 3, name: 'Омар Хасанов', position: 'Финансовый директор (CFO)', bio: 'Степень MBA в области финансов, 12 лет в корпоративном секторе.', linkedin: '#', email: 'omar@asrfinance.com', order: 3 },
        { id: 4, name: 'Аиша Каримова', position: 'Руководитель клиентского сервиса', bio: 'Лично отвечает за успех и удовлетворенность каждого нашего клиента.', linkedin: '#', email: 'aisha@asrfinance.com', order: 4 },
    ],

    vacancies: [
        { id: 1, title: 'Senior Financial Analyst', department: 'Finance', location: 'Душанбе, Таджикистан', type: 'Full-time', experience: '3+ years', description: 'We are looking for an experienced financial analyst to join our growing team.', skills: ['Financial Analysis', 'Excel', 'SAP', 'Risk Management'], active: true },
        { id: 2, title: 'Business Development Manager', department: 'Sales', location: 'Душанбе, Таджикистан', type: 'Full-time', experience: '2+ years', description: 'Join our dynamic sales team and help us expand our leasing services.', skills: ['Sales', 'Negotiation', 'CRM', 'Client Relations'], active: true },
        { id: 3, title: 'Software Developer (React)', department: 'IT', location: 'Remote', type: 'Full-time', experience: '2+ years', description: 'We are seeking a talented React developer to build and maintain our web applications.', skills: ['React', 'JavaScript', 'REST API', 'Git'], active: true },
        { id: 4, title: 'Customer Service Representative', department: 'Customer Support', location: 'Душанбе, Таджикистан', type: 'Full-time', experience: '1+ year', description: 'Provide excellent customer support to our clients.', skills: ['Communication', 'Problem Solving', 'CRM', 'Multilingual'], active: true },
    ],

    reports: [
        { id: 1, year: '2024', title: 'Аудированный финансовый отчет (МСФО) за 2024 год', date: '05 Апреля 2025', size: '3.2 MB', url: '#' },
        { id: 2, year: '2024', title: 'Заключение Шариатского совета за 2024 год', date: '12 Марта 2025', size: '1.5 MB', url: '#' },
        { id: 3, year: '2024', title: 'Отчет о корпоративной социальной ответственности', date: '20 Февраля 2025', size: '4.1 MB', url: '#' },
        { id: 4, year: '2023', title: 'Аудированный финансовый отчет (МСФО) за 2023 год', date: '10 Апреля 2024', size: '2.8 MB', url: '#' },
        { id: 5, year: '2023', title: 'Заключение Шариатского совета за 2023 год', date: '15 Марта 2024', size: '1.4 MB', url: '#' },
    ],

    contacts: {
        address: 'Республика Таджикистан, г. Душанбе, проспект Рудаки, 123',
        phone: '+992 (44) 123-45-67',
        email: 'info@asrfinance.com',
        workingHours: 'Пн–Пт: 9:00–18:00',
        mapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3119.673856526132!2d68.7833333!3d38.5666667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzjCsDM0JzAwLjAiTiA2OMKwNDcnMDAuMCJF!5e0!3m2!1sen!2s!4v1635789000000!5m2!1sen!2s',
    },

    stats: [
        { id: 1, label: 'Сумма лизинга', value: '600', suffix: ' тыс', icon: 'Banknote' },
        { id: 2, label: 'Надбавка', value: 'от 8', suffix: '%', icon: 'Percent' },
        { id: 3, label: 'Срок лизинга', value: '3-4', suffix: ' года', icon: 'Clock' },
        { id: 4, label: 'Предоплата', value: '15', suffix: '%', icon: 'Coins' },
    ],

    hero: {
        badge: 'Сертифицировано по нормам Шариата (AAOIFI)',
        title: 'Исламское бизнес-финансирование без компромиссов',
        titleLine1: 'Исламское бизнес-',
        titleLine2: 'финансирование',
        subtitle: 'Прозрачные партнерские условия для роста вашего бизнеса. Развивайте своё дело с уверенностью.',
        ctaPrimary: 'Оставить заявку',
        ctaPrimaryUrl: '/#application-form',
        ctaSecondary: 'Наши продукты',
        ctaSecondaryUrl: '/leasing/auto',
        trustText: 'Отличные отзывы! Одобрено более 500+ бизнесами.',
        backgroundImage: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=1600&h=900&fit=crop',
        bullets: [
            "Без скрытых процентов (Без Риба)",
            "100% Соответствие Шариату",
            "Прозрачные условия"
        ]
    },

    partners: [
        { id: 1, name: 'BYD', type: 'dealers', active: true },
        { id: 2, name: 'Chery', type: 'dealers', active: true },
        { id: 3, name: 'JAC', type: 'dealers', active: true },
        { id: 4, name: 'Toyota', type: 'dealers', active: true },
        { id: 5, name: 'Hyundai', type: 'dealers', active: true },
        { id: 6, name: 'Avatr', type: 'dealers', active: true },
        { id: 7, name: 'BAIC', type: 'dealers', active: true },
        { id: 8, name: 'Changan', type: 'dealers', active: true },
        { id: 9, name: 'Haval', type: 'dealers', active: true },
        { id: 10, name: 'Jetour', type: 'dealers', active: true },
        { id: 11, name: 'Liauto', type: 'dealers', active: true },
        { id: 12, name: 'TANK', type: 'dealers', active: true },
        { id: 13, name: 'CFMOTO', type: 'dealers', active: true },
        { id: 14, name: 'XCMG', type: 'dealers', active: true },
        { id: 15, name: 'NEVO', type: 'dealers', active: true },
        { id: 16, name: 'SOUEAST', type: 'dealers', active: true },
    ],

    blocks: {
        // Here we store all generic sections that haven't been modeled specifically yet.
        // We will save them as JSON payloads.
        whyUs: {
            title: "Почему выбирают нас",
            subtitle: "Получите автомобиль быстро и без лишних формальностей"
        },
        leaseSteps: {
            title: "Ваш автомобиль — за 4 шага",
            subtitle: "Понятный путь к вашему автомобилю"
        },
        builtAroundYou: {
            title: "Как работает",
            titleHighlight: "исламский лизинг?",
            content: "Вы выбираете автомобиль, мы приобретаем его и передаём вам в пользование. После завершения выплат автомобиль переходит в вашу собственность."
        },
        goodHands: {
            titleText1: "Выбирайте авто у",
            titleHighlight: "наших партнёров",
        },
        partnersPage: {
            title: "Все партнеры",
            subtitle: "Наши проверенные автосалоны и надежные поставщики спецтехники"
        },
        requiredDocs: {
            title: "Необходимые документы",
            subtitle: "Минимальный пакет документов для быстрого одобрения вашей заявки"
        },
        termsPage: {
            title: "Условия финансирования",
            subtitle: "Ознакомьтесь с необходимыми документами и общими правилами предоставления исламского лизинга",
            generalTermsTitle: "Общие условия"
        },
        aboutUs: {
            tag: "О КОМПАНИИ",
            title: "Создаем",
            titleHighlight: "надежный мост",
            titleAfter: "для вашего бизнеса",
            text1: "Компания <b>ASR Лизинг</b> была основана в 2013 году с целью предоставления бизнесу прозрачного, современного и на 100% соответствующего нормам Шариата финансирования. Мы помогаем корпорациям и частным предпринимателям безопасно обновлять автопарк и закупать спецтехнику.",
            text2: "Наша миссия — стать топливом для роста вашего дела без скрытых комиссий, штрафов и непредсказуемых переплат. Все наши продукты сертифицированы независимыми шариатскими экспертами.",
            hero: {
                titleLine1: 'История и миссия',
                titleLine2: 'ASR Лизинг',
                subtitle: 'Мы помогаем вашему бизнесу расти, соблюдая принципы честности и справедливости.',
                backgroundImage: '',
                ctaPrimary: '',
                ctaPrimaryUrl: '/#application-form'
            }
        }
    },

    faq: [
        { id: 1, question: 'Как работает исламское финансирование авто?', answer: 'Наше финансирование построено по модели Мурабаха. Мы покупаем автомобиль и продаем его вам с фиксированной наценкой, которую вы выплачиваете частями. Никаких процентов (риба) на деньги.' },
        { id: 2, question: 'Какие документы нужны для рассмотрения заявки?', answer: 'Паспорт, выписка с банковского счета за последние 6 месяцев и справка о доходах или налоговые декларации для бизнеса.' },
        { id: 3, question: 'Как долго принимается решение о выдаче?', answer: 'Обычно мы принимаем предварительное решение за 24 часа. После предоставления всех документов финансирование открывается в течение 3 дней.' },
    ],

    steps: [
        { id: 1, title: 'Выбор авто', text: 'В автосалоне партнёра' },
        { id: 2, title: 'Подача заявки', text: 'Быстрое оформление' },
        { id: 3, title: 'Решение', text: 'За 40 минут' },
        { id: 4, title: 'Получение авто', text: 'Уезжаете на своём авто' },
    ],

    whyUsItems: [
        { id: 1, title: 'Быстрое одобрение', text: 'Решение за 40 минут', icon: 'Zap', isLink: false, link: '', pdfUrl: '' },
        { id: 2, title: 'Халяль', text: 'Финансирование по Шариату', icon: 'ShieldCheck', isLink: true, link: '#', pdfUrl: '' },
        { id: 3, title: 'Без комиссий', text: 'Без скрытых условий', icon: 'ThumbsUp', isLink: false, link: '', pdfUrl: '' }
    ],

    requiredDocsItems: [
        { id: 1, title: "Удостоверение личности", text: "Паспорт или ID карта гражданина" },
        { id: 2, title: "Справка о доходах", text: "Выписка с банковского счета или справка с места работы с указанием заработной платы" },
        { id: 3, title: "Согласие", text: "Согласие на обработку персональных данных и проверку кредитной истории" }
    ],

    termsGeneralItems: [
        { id: 1, text: "Возраст заявителя: от 21 до 65 лет на момент подачи заявки" },
        { id: 2, text: "Гражданство: Резидент страны или вид на жительство" },
        { id: 3, text: "Стабильный подтвержденный доход (справка или выписка со счета за последние 6 месяцев)" },
        { id: 4, text: "Отсутствие негативной кредитной истории (просрочек в других банках)" },
        { id: 5, text: "Первоначальный взнос от 30% до 50% в зависимости от типа техники" },
        { id: 6, text: "Срок финансирования: от 12 до 60 месяцев" },
        { id: 7, text: "Обязательное оформление страховки КАСКО на весь срок лизинга" }
    ],

    aboutFeatures: [
        { id: 1, title: "100% Шариат", text: "Все сделки проверены сертификационным советом." },
        { id: 2, title: "Точность", text: "Индивидуальный расчет под каждый бизнес." },
        { id: 3, title: "Рост", text: "Реально помогаем наращивать капитал." }
    ],

    builtSteps: [
        { id: 1, title: 'Вы выбираете', subtitle: '', number: '1' },
        { id: 2, title: 'Мы покупаем', subtitle: '', number: '2' },
        { id: 3, title: 'Вносите все платежи', subtitle: '', number: '3' },
        { id: 4, title: 'Автомобиль ваш', subtitle: '', number: '4' },
        { id: 5, title: 'Полная собственность', subtitle: '', number: '5' }
    ],

    builtBenefits: [
        { id: 1, text: "Без скрытых процентов (Без Риба)" },
        { id: 2, text: "100% Соответствие Шариату" },
        { id: 3, text: "Прозрачные условия" },
        { id: 4, text: "Быстрое оформление" }
    ],

    heroBullets: [
        "Без скрытых процентов (Без Риба)",
        "100% Соответствие Шариату",
        "Прозрачные условия"
    ],

    // ─── Лизинговые страницы (отдельные данные для каждой) ──────────────────
    autoPage: {
        hero: {
            titleLine1: 'Исламское бизнес-',
            titleLine2: 'Автолизинг',
            subtitle: 'Получите автомобиль мечты без процентов. Прозрачные условия, быстрое одобрение.',
            ctaPrimary: 'Оставить заявку',
            ctaPrimaryUrl: '/#application-form',
            badge: 'Сертифицировано по нормам Шариата (AAOIFI)',
            backgroundImage: '',
            bullets: ['Без процентов (Риба)', 'Первый взнос от 30%', 'Срок до 5 лет'],
        },
        statsTitle: 'Условия автолизинга',
        statsSubtitle: 'Конкурентные условия для вашего роста',
        stats: [
            { id: 1, label: 'Сумма лизинга', value: '600', suffix: ' тыс', icon: 'Banknote' },
            { id: 2, label: 'Надбавка', value: 'от 8', suffix: '%', icon: 'Percent' },
            { id: 3, label: 'Срок лизинга', value: '3-4', suffix: ' года', icon: 'Clock' },
            { id: 4, label: 'Предоплата', value: '15', suffix: '%', icon: 'Coins' },
        ],
        stepsTitle: 'Ваш автомобиль — за 4 шага',
        stepsSubtitle: 'Понятный путь к вашему автомобилю',
        steps: [
            { id: 1, title: 'Выбор авто', text: 'В автосалоне партнёра' },
            { id: 2, title: 'Подача заявки', text: 'Быстрое оформление' },
            { id: 3, title: 'Решение', text: 'За 40 минут' },
            { id: 4, title: 'Получение авто', text: 'Уезжаете на своём авто' },
        ],
        customSections: [],
    },

    solarPage: {
        hero: {
            titleLine1: 'Инновационные',
            titleLine2: 'Солнечные панели',
            subtitle: 'Переходите на чистую энергию с исламским финансированием без процентов.',
            ctaPrimary: 'Оставить заявку',
            ctaPrimaryUrl: '/#application-form',
            badge: 'Зелёная энергия · Шариатское финансирование',
            backgroundImage: '',
            bullets: [],
        },
        statsTitle: 'Условия финансирования',
        statsSubtitle: 'Выгодные условия для перехода на солнечную энергию',
        stats: [
            { id: 1, label: 'Мощность системы', value: 'от 5', suffix: ' кВт', icon: 'Sun' },
            { id: 2, label: 'Надбавка', value: 'от 10', suffix: '%', icon: 'Percent' },
            { id: 3, label: 'Срок лизинга', value: '2-5', suffix: ' лет', icon: 'Clock' },
            { id: 4, label: 'Предоплата', value: '20', suffix: '%', icon: 'Coins' },
        ],
        stepsTitle: 'Солнечные панели за 4 шага',
        stepsSubtitle: 'Простой процесс перехода на чистую энергию',
        steps: [
            { id: 1, title: 'Выбор системы', text: 'Подбираем мощность под ваши нужды' },
            { id: 2, title: 'Расчёт экономии', text: 'Считаем ROI и срок окупаемости' },
            { id: 3, title: 'Оформление', text: 'Договор за 1 день' },
            { id: 4, title: 'Монтаж', text: 'Наши специалисты устанавливают' },
        ],
        customSections: [],
    },

    specialPage: {
        hero: {
            titleLine1: 'Надёжная',
            titleLine2: 'Спецтехника',
            subtitle: 'Строительная и специальная техника в лизинг по нормам Шариата.',
            ctaPrimary: 'Оставить заявку',
            ctaPrimaryUrl: '/#application-form',
            badge: 'Сертифицировано по нормам Шариата (AAOIFI)',
            backgroundImage: '',
            bullets: [],
        },
        statsTitle: 'Условия лизинга спецтехники',
        statsSubtitle: 'Гибкие условия для вашего бизнеса',
        stats: [
            { id: 1, label: 'Сумма лизинга', value: 'до 2 млн', suffix: '', icon: 'Banknote' },
            { id: 2, label: 'Надбавка', value: 'от 9', suffix: '%', icon: 'Percent' },
            { id: 3, label: 'Срок лизинга', value: '2-5', suffix: ' лет', icon: 'Clock' },
            { id: 4, label: 'Предоплата', value: '20', suffix: '%', icon: 'Coins' },
        ],
        stepsTitle: 'Спецтехника в лизинг за 4 шага',
        stepsSubtitle: 'Быстрое и прозрачное оформление',
        steps: [
            { id: 1, title: 'Выбор техники', text: 'У наших партнёров-дилеров' },
            { id: 2, title: 'Подача заявки', text: 'Заполняем документы вместе' },
            { id: 3, title: 'Решение', text: 'За 1 рабочий день' },
            { id: 4, title: 'Получение техники', text: 'Начинайте работу сразу' },
        ],
        customSections: [],
    },
    constructionPage: {
        hero: {
            titleLine1: 'Лизинг',
            titleLine2: 'Строительной техники',
            subtitle: 'Обновите ваш парк спецтехники на выгодных условиях по нормам Шариата.',
            ctaPrimary: 'Оставить заявку',
            ctaPrimaryUrl: '/#application-form',
            badge: 'Для строительных компаний · Шариат',
            backgroundImage: '',
            bullets: [],
        },
        statsTitle: 'Условия для застройщиков',
        statsSubtitle: 'Индивидуальные решения для крупного бизнеса',
        stats: [
            { id: 1, label: 'Сумма лизинга', value: 'от 500', suffix: ' тыс', icon: 'Construction' },
            { id: 2, label: 'Надбавка', value: 'от 8.5', suffix: '%', icon: 'Percent' },
            { id: 3, label: 'Срок лизинга', value: '3-5', suffix: ' лет', icon: 'Clock' },
            { id: 4, label: 'Предоплата', value: '25', suffix: '%', icon: 'Coins' },
        ],
        stepsTitle: 'Строительная техника за 4 шага',
        stepsSubtitle: 'Прозрачный процесс от заявки до объекта',
        steps: [
            { id: 1, title: 'Выбор техники', text: 'У авторизованных дилеров' },
            { id: 2, title: 'Скоринг', text: 'Анализ бизнеса за 24 часа' },
            { id: 3, title: 'Договор', text: 'Без скрытых комиссий' },
            { id: 4, title: 'Отгрузка', text: 'Техника на вашем объекте' },
        ],
    },
    agriculturePage: {
        hero: {
            titleLine1: 'Лизинг',
            titleLine2: 'Сельхозтехники',
            subtitle: 'Современные тракторы и комбайны для вашего хозяйства без процентов.',
            ctaPrimary: 'Оставить заявку',
            ctaPrimaryUrl: '/#application-form',
            badge: 'Поддержка агробизнеса · 100% Халяль',
            backgroundImage: '',
            bullets: [],
        },
        statsTitle: 'Условия для аграриев',
        statsSubtitle: 'Сезонные выплаты и гибкий график',
        stats: [
            { id: 1, label: 'Сумма лизинга', value: 'от 200', suffix: ' тыс', icon: 'Sprout' },
            { id: 2, label: 'Надбавка', value: 'от 7', suffix: '%', icon: 'Percent' },
            { id: 3, label: 'Срок лизинга', value: '2-4', suffix: ' года', icon: 'Clock' },
            { id: 4, label: 'Предоплата', value: '20', suffix: '%', icon: 'Coins' },
        ],
        stepsTitle: 'Сельхозтехника за 4 шага',
        stepsSubtitle: 'Помогаем растить ваш урожай',
        steps: [
            { id: 1, title: 'Выбор агрегата', text: 'У наших партнёров' },
            { id: 2, title: 'Заявка', text: 'Минимум документов' },
            { id: 3, title: 'Одобрение', text: 'За 2 рабочих дня' },
            { id: 4, title: 'В поле', text: 'Техника готова к работе' },
        ],
    },
    productionPage: {
        hero: {
            titleLine1: 'Лизинг',
            titleLine2: 'Оборудования',
            subtitle: 'Модернизируйте производство с помощью исламского финансирования.',
            ctaPrimary: 'Оставить заявку',
            ctaPrimaryUrl: '/#application-form',
            badge: 'Промышленное оборудование · Шариат',
            backgroundImage: '',
            bullets: [],
        },
        statsTitle: 'Условия финансирования производства',
        statsSubtitle: 'Масштабируйте ваш завод на прозрачных условиях',
        stats: [
            { id: 1, label: 'Сумма лизинга', value: 'от 1 млн', suffix: '', icon: 'Factory' },
            { id: 2, label: 'Надбавка', value: 'от 9.5', suffix: '%', icon: 'Percent' },
            { id: 3, label: 'Срок лизинга', value: '3-6', suffix: ' лет', icon: 'Clock' },
            { id: 4, label: 'Предоплата', value: '30', suffix: '%', icon: 'Coins' },
        ],
        stepsTitle: 'Оборудование за 4 шага',
        stepsSubtitle: 'От идеи до запуска линии',
        steps: [
            { id: 1, title: 'Спецификация', text: 'Выбираете оборудование' },
            { id: 2, title: 'Бизнес-план', text: 'Оцениваем потенциал' },
            { id: 3, title: 'Финансирование', text: 'Заключаем договор Мурабаха' },
            { id: 4, title: 'Монтаж', text: 'Оборудование у вас в цеху' },
        ],
    },
    businessTradePage: {
        hero: {
            titleLine1: 'Лизинг для',
            titleLine2: 'Бизнеса и Торговли',
            subtitle: 'Финансирование коммерческой недвижимости и оборудования для ритейла.',
            ctaPrimary: 'Оставить заявку',
            ctaPrimaryUrl: '/#application-form',
            badge: 'Для МСБ и корпораций · Халяль',
            backgroundImage: '',
            bullets: [],
        },
        statsTitle: 'Условия для торговли',
        statsSubtitle: 'Развивайте вашу сеть без долгов',
        stats: [
            { id: 1, label: 'Сумма лизинга', value: 'от 100', suffix: ' тыс', icon: 'ShoppingBag' },
            { id: 2, label: 'Надбавка', value: 'от 10', suffix: '%', icon: 'Percent' },
            { id: 3, label: 'Срок лизинга', value: '1-3', suffix: ' года', icon: 'Clock' },
            { id: 4, label: 'Предоплата', value: '15', suffix: '%', icon: 'Coins' },
        ],
        stepsTitle: 'Бизнес-лизинг за 4 шага',
        stepsSubtitle: 'Быстрый старт вашего дела',
        steps: [
            { id: 1, title: 'Заявка', text: 'Онлайн за 5 минут' },
            { id: 2, title: 'Консультация', text: 'Подбираем лучшие условия' },
            { id: 3, title: 'Подписание', text: 'Всё по нормам Шариата' },
            { id: 4, title: 'Результат', text: 'Ваш бизнес растёт' },
        ],
    },
    navbar: {
        showApplyBtn: true,
        applyBtnText: 'Оставить заявку',
        applyBtnUrl: '/#application-form'
    },

    footer: {
        tagline: 'Исламское бизнес-финансирование без компромиссов',
        copyright: `© ${new Date().getFullYear()} ASR Leasing. Все права защищены.`,
        col1Title: 'Продукты',
        col1Links: [
            { label: 'Автолизинг', url: '/leasing/auto' },
            { label: 'Бизнес-лизинг', url: '/leasing/business' },
            { label: 'Солнечные панели', url: '/leasing/solar' },
        ],
        col2Title: 'Компания',
        col2Links: [
            { label: 'О нас', url: '/about' },
            { label: 'Команда', url: '/team' },
            { label: 'Контакты', url: '/contact' },
        ],
        socialFacebook: '#',
        socialInstagram: '#',
        socialLinkedin: '#',
        socialTelegram: '#',
    },

    // Language-agnostic global config (not translated).
    siteSettings: {
        siteName: 'ASR Leasing',
        siteTagline: 'Исламское бизнес-финансирование без компромиссов',
        siteUrl: 'https://asrfinance.com',
        adminEmail: 'admin@asrfinance.com',
        maintenanceMode: false,
        language: 'ru',
        primaryColor: '#00A651',
        accentColor: '#007a3d',
        showCalculator: true,
        showVacancies: true,
        robotsTxt: 'User-agent: *\nAllow: /',
        // Which languages the public site exposes to visitors. RU is always on.
        enabledLangs: ['ru', 'en'],
    },
};

// ─── DB & Backend Helpers ──────────────────────────────────────────────────

let memoryCache = null;
let backendOnline = false;

const SUPPORTED_LANGS = ['ru', 'en', 'tj'];

// i18next may store region codes ("en-US") or "tg" for Tajik — normalise so
// the store and the public site always agree on the key suffix.
function normalizeLang(l) {
    l = String(l || '').toLowerCase();
    if (l.startsWith('ru')) return 'ru';
    if (l.startsWith('tj') || l.startsWith('tg')) return 'tj';
    if (l.startsWith('en')) return 'en';
    return 'ru';
}

let currentLang = normalizeLang(
    localStorage.getItem('asr_admin_lang') || localStorage.getItem('i18nextLng') || 'ru'
);

export function setAdminLang(lang) {
    const next = normalizeLang(lang);
    if (next === currentLang) return;
    currentLang = next;
    localStorage.setItem('asr_admin_lang', currentLang);
    // Tell every subscribed component to reload from the new-language key.
    window.dispatchEvent(new CustomEvent('adminDataChanged', { detail: { key: '*' } }));
    window.dispatchEvent(new Event('adminLangChanged'));
}

export function getAdminLang() {
    return currentLang;
}

function getDbKey(baseKey) {
    const rawKey = KEYS[baseKey];
    if (LANG_AGNOSTIC.has(baseKey)) return rawKey; // one shared value
    if (currentLang === 'ru') return rawKey; // RU = unsuffixed key (backward compat)
    return `${rawKey}_${currentLang}`;
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/store';

// Upload endpoint sits next to the store endpoint; reuse the same origin so
// dev (http://localhost:5000/...) and prod (relative /api/...) both work.
const UPLOAD_URL = API_URL.replace(/\/store$/, '/upload');
// API root without the trailing "/store" — submissions/auth live next to it.
const API_BASE = API_URL.replace(/\/store$/, '');

function getAdminToken() {
    try { return sessionStorage.getItem('asr_admin_token') || ''; } catch { return ''; }
}

// Public: persist a website form submission. Returns true on success.
export async function submitApplication(data) {
    const res = await fetch(API_BASE + '/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!res.ok) {
        let msg = 'Не удалось отправить заявку';
        if (res.status === 429) msg = 'Слишком много заявок с вашего адреса. Попробуйте позже.';
        const err = new Error(msg);
        err.status = res.status;
        throw err;
    }
    return true;
}
const apiIsAbsolute = /^https?:\/\//i.test(API_URL);
const FILE_ORIGIN = apiIsAbsolute ? new URL(API_URL).origin : '';

// Uploads an image file and returns its served URL (e.g. /uploads/ab12.png).
// The URL — not the image bytes — is what gets stored, keeping the DB small.
export async function uploadImage(file) {
    const res = await fetch(UPLOAD_URL, {
        method: 'POST',
        headers: {
            'Content-Type': file.type || 'application/octet-stream',
            'X-Filename': encodeURIComponent(file.name || 'upload'),
        },
        body: file,
    });
    if (!res.ok) throw new Error('Не удалось загрузить изображение');
    const { url } = await res.json();
    return FILE_ORIGIN + url;
}

// One-time recovery: footer/settings (and any other edits) that the old code
// only ever wrote to this browser's localStorage never reached the server.
// Push them up — but ONLY when the server has no value for that key, so we
// never clobber good DB content or another admin's work.
async function migrateLocalToServer() {
    if (!backendOnline || !memoryCache) return;
    try {
        const pending = [];
        const seen = new Set();

        const queue = (dbKey, raw) => {
            if (!raw || seen.has(dbKey)) return;
            if (memoryCache[dbKey] !== undefined) return; // server already has it
            try { pending.push([dbKey, JSON.parse(raw)]); seen.add(dbKey); } catch { /* skip non-JSON */ }
        };

        // Legacy single-key stores written by the old localStorage-only code.
        queue('asr_admin_footer', localStorage.getItem('asr_admin_footer'));
        queue('asr_admin_site_settings', localStorage.getItem('asr_admin_site_settings'));

        // Generic adminStore backups (asr_db_<key>) for anything else lost.
        for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (!k || !k.startsWith('asr_db_')) continue;
            queue(k.slice('asr_db_'.length), localStorage.getItem(k));
        }

        for (const [dbKey, data] of pending) {
            try {
                const res = await fetch(API_URL, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ key: dbKey, data }),
                });
                if (res.ok) {
                    memoryCache[dbKey] = data;
                    console.log('↗️ Восстановлено в БД из localStorage:', dbKey);
                }
            } catch { /* best-effort */ }
        }
    } catch (e) {
        console.warn('Миграция localStorage пропущена:', e.message);
    }
}

const initDb = async () => {
    try {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 30000); // 30s — store payload includes base64 images and can be several MB
        // Всегда грузим свежие данные: отключаем HTTP-кэш и добавляем cache-buster.
        const freshUrl = API_URL + (API_URL.includes('?') ? '&' : '?') + '_=' + Date.now();
        const res = await fetch(freshUrl, { signal: controller.signal, cache: 'no-store' });
        clearTimeout(timeout);
        if (res.ok) {
            memoryCache = await res.json();
            backendOnline = true;
            console.log('✅ База данных подключена успешно');
            await migrateLocalToServer();
        } else {
            memoryCache = {};
            backendOnline = false;
        }
    } catch {
        // Бэкенд недоступен — тихо переключаемся на localStorage
        memoryCache = {};
        backendOnline = false;
        console.info('ℹ️ Бэкенд недоступен — данные сохраняются в localStorage');
    }
};

function load(key) {
    try {
        const agnostic = LANG_AGNOSTIC.has(key);
        const dbKey = getDbKey(key);
        const ruKey = KEYS[key]; // unsuffixed = the RU / source-of-truth key
        const ruFallback = !agnostic && currentLang !== 'ru';

        // 1. Exact match for the current language (from server cache).
        if (memoryCache && memoryCache[dbKey] !== undefined) {
            return memoryCache[dbKey];
        }
        // 2. No translation yet → fall back to the SAVED Russian content
        //    (never to factory defaults) so untranslated blocks stay coherent.
        if (ruFallback && memoryCache && memoryCache[ruKey] !== undefined) {
            return memoryCache[ruKey];
        }
        // 3. localStorage backup for the current language.
        const localBackup = localStorage.getItem('asr_db_' + dbKey);
        if (localBackup) {
            return JSON.parse(localBackup);
        }
        // 4. localStorage backup of the saved Russian content.
        if (ruFallback) {
            const ruBackup = localStorage.getItem('asr_db_' + ruKey);
            if (ruBackup) return JSON.parse(ruBackup);
        }
        // 5. Last resort: factory defaults so the site never breaks.
        return defaults[key];
    } catch {
        return defaults[key];
    }
}

function save(key, data) {
    const dbKey = getDbKey(key);

    if (memoryCache) {
        memoryCache[dbKey] = data;
    }

    try {
        localStorage.setItem('asr_db_' + dbKey, JSON.stringify(data));
    } catch { }

    // Dispatch event so all site components reactively update
    window.dispatchEvent(new CustomEvent('adminDataChanged', { detail: { key: dbKey } }));

    // Always attempt the server — never silently downgrade to localStorage for
    // the rest of the session. A failed init must not poison later saves.
    fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key: dbKey, data }),
    }).then(res => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        backendOnline = true;
        window.dispatchEvent(new CustomEvent('adminSaveOk', { detail: { key: dbKey } }));
    }).catch(err => {
        backendOnline = false;
        const message = String((err && err.message) || err);
        console.error('❌ Не удалось сохранить на сервер:', dbKey, message);
        // Loud failure: the admin UI listens for this and shows an error so the
        // change is never silently lost in this browser only.
        window.dispatchEvent(new CustomEvent('adminSaveError', { detail: { key: dbKey, message } }));
    });
}

/**
 * Helper: Subscribe a component to admin data changes.
 * Returns an unsubscribe function to be called in useEffect cleanup.
 * Usage:
 *   useEffect(() => {
 *     const unsub = subscribeToAdminChanges(() => { setData(adminStore.getData()); });
 *     return unsub;
 *   }, []);
 */
export function subscribeToAdminChanges(callback) {
    window.addEventListener('adminDataChanged', callback);
    return () => window.removeEventListener('adminDataChanged', callback);
}

function nextId(items) {
    return items.length > 0 ? Math.max(...items.map(i => i.id)) + 1 : 1;
}

// ─── Public API ───────────────────────────────────────────────────────────────

const adminStore = {
    init: initDb,
    getLang: getAdminLang,
    setLang: setAdminLang,

    // ── NEWS ──────────────────────────────────────────────────────────────────
    getNews: () => load('news'),
    saveNews: (items) => save('news', items),
    addNews: (item) => {
        const items = load('news');
        const newItem = { ...item, id: nextId(items) };
        save('news', [...items, newItem]);
        return newItem;
    },
    updateNews: (id, data) => {
        const items = load('news').map(i => i.id === id ? { ...i, ...data } : i);
        save('news', items);
    },
    deleteNews: (id) => save('news', load('news').filter(i => i.id !== id)),

    // ── TEAM ──────────────────────────────────────────────────────────────────
    getTeam: () => load('team'),
    saveTeam: (items) => save('team', items),
    addTeamMember: (item) => {
        const items = load('team');
        const newItem = { ...item, id: nextId(items) };
        save('team', [...items, newItem]);
        return newItem;
    },
    updateTeamMember: (id, data) => {
        const items = load('team').map(i => i.id === id ? { ...i, ...data } : i);
        save('team', items);
    },
    deleteTeamMember: (id) => save('team', load('team').filter(i => i.id !== id)),

    // ── VACANCIES ─────────────────────────────────────────────────────────────
    getVacancies: () => load('vacancies'),
    addVacancy: (item) => {
        const items = load('vacancies');
        const newItem = { ...item, id: nextId(items) };
        save('vacancies', [...items, newItem]);
        return newItem;
    },
    updateVacancy: (id, data) => {
        const items = load('vacancies').map(i => i.id === id ? { ...i, ...data } : i);
        save('vacancies', items);
    },
    deleteVacancy: (id) => save('vacancies', load('vacancies').filter(i => i.id !== id)),

    // ── REPORTS ───────────────────────────────────────────────────────────────
    getReports: () => load('reports'),
    addReport: (item) => {
        const items = load('reports');
        const newItem = { ...item, id: nextId(items) };
        save('reports', [...items, newItem]);
        return newItem;
    },
    updateReport: (id, data) => {
        const items = load('reports').map(i => i.id === id ? { ...i, ...data } : i);
        save('reports', items);
    },
    deleteReport: (id) => save('reports', load('reports').filter(i => i.id !== id)),

    // ── CONTACTS ──────────────────────────────────────────────────────────────
    getContacts: () => load('contacts'),
    saveContacts: (data) => save('contacts', data),

    // ── STATS ─────────────────────────────────────────────────────────────────
    getStats: () => load('stats'),
    saveStats: (items) => save('stats', items),
    updateStat: (id, data) => {
        const items = load('stats').map(i => i.id === id ? { ...i, ...data } : i);
        save('stats', items);
    },

    // ── HERO ──────────────────────────────────────────────────────────────────
    // Merge with defaults so new fields (titleLine1, titleLine2) always appear
    // even if old cached data was saved before those fields existed
    getHero: () => ({ ...defaults.hero, ...load('hero') }),
    saveHero: (data) => save('hero', data),
    getHeroBullets: () => load('heroBullets'),
    saveHeroBullets: (data) => save('heroBullets', data),

    // ── PARTNERS ──────────────────────────────────────────────────────────────
    getPartners: () => load('partners'),
    addPartner: (item) => {
        const items = load('partners');
        const newItem = { ...item, id: nextId(items) };
        save('partners', [...items, newItem]);
        return newItem;
    },
    updatePartner: (id, data) => {
        const items = load('partners').map(i => i.id === id ? { ...i, ...data } : i);
        save('partners', items);
    },
    deletePartner: (id) => save('partners', load('partners').filter(i => i.id !== id)),

    // ── BLOCKS (GENERIC) ──────────────────────────────────────────────────────
    // Deep-merge defaults so new fields always appear even when stale localStorage data exists
    getBlocks: () => {
        const saved = load('blocks');
        const merged = { ...defaults.blocks };
        Object.keys(merged).forEach(blockKey => {
            if (saved && saved[blockKey]) {
                // For nested objects (like 'hero'), also merge deeply
                if (typeof merged[blockKey] === 'object' && !Array.isArray(merged[blockKey])) {
                    merged[blockKey] = { ...merged[blockKey], ...saved[blockKey] };
                    // One more level deep for hero inside aboutUs etc.
                    Object.keys(merged[blockKey]).forEach(subKey => {
                        if (typeof merged[blockKey][subKey] === 'object' && !Array.isArray(merged[blockKey][subKey])
                            && saved[blockKey][subKey]) {
                            merged[blockKey][subKey] = { ...merged[blockKey][subKey], ...saved[blockKey][subKey] };
                        }
                    });
                }
            }
        });
        // Include any extra block keys that only exist in saved data (e.g. partnersPage if saved before)
        if (saved) {
            Object.keys(saved).forEach(k => {
                if (!merged[k]) merged[k] = saved[k];
            });
        }
        return merged;
    },
    saveBlocks: (data) => save('blocks', data),
    updateBlock: (key, data) => {
        const current = load('blocks');
        save('blocks', { ...current, [key]: { ...current[key], ...data } });
    },

    // ── FAQ ───────────────────────────────────────────────────────────────────
    getFAQ: () => load('faq'),
    saveFAQ: (items) => save('faq', items),
    addFAQ: (item) => {
        const items = load('faq');
        const newItem = { ...item, id: nextId(items) };
        save('faq', [...items, newItem]);
        return newItem;
    },
    updateFAQ: (id, data) => {
        const items = load('faq').map(i => i.id === id ? { ...i, ...data } : i);
        save('faq', items);
    },
    deleteFAQ: (id) => save('faq', load('faq').filter(i => i.id !== id)),

    // ── STEPS ─────────────────────────────────────────────────────────────────
    getSteps: () => load('steps'),
    saveSteps: (items) => save('steps', items),

    // ── WHY US ITEMS ──────────────────────────────────────────────────────────
    getWhyUsItems: () => { const saved = load("whyUsItems"); const def = { isLink: false, link: "", pdfUrl: "" }; return (saved || defaults.whyUsItems).map(item => ({ ...def, ...item })); },
    saveWhyUsItems: (items) => save('whyUsItems', items),

    // ── EXTRA LISTS ────────────────────────────────────────────────────────
    getRequiredDocsItems: () => load('requiredDocsItems'),
    saveRequiredDocsItems: (items) => save('requiredDocsItems', items),

    getTermsGeneralItems: () => load('termsGeneralItems'),
    saveTermsGeneralItems: (items) => save('termsGeneralItems', items),

    getAboutFeatures: () => load('aboutFeatures'),
    saveAboutFeatures: (items) => save('aboutFeatures', items),

    getBuiltSteps: () => load('builtSteps'),
    saveBuiltSteps: (items) => save('builtSteps', items),

    getBuiltBenefits: () => load('builtBenefits'),
    saveBuiltBenefits: (items) => save('builtBenefits', items),

    // ── LEASING PAGES ──────────────────────────────────────────────────────────────────
    getAutoPage: () => load('autoPage'),
    saveAutoPage: (data) => save('autoPage', data),

    getSolarPage: () => load('solarPage'),
    saveSolarPage: (data) => save('solarPage', data),

    getSpecialPage: () => load('specialPage'),
    saveSpecialPage: (data) => save('specialPage', data),

    getConstructionPage: () => load('constructionPage'),
    saveConstructionPage: (data) => save('constructionPage', data),

    getAgriculturePage: () => load('agriculturePage'),
    saveAgriculturePage: (data) => save('agriculturePage', data),

    getProductionPage: () => load('productionPage'),
    saveProductionPage: (data) => save('productionPage', data),

    getBusinessTradePage: () => load('businessTradePage'),
    saveBusinessTradePage: (data) => save('businessTradePage', data),

    // ── NAVBAR ────────────────────────────────────────────────────────────────
    getNavbar: () => load('navbar'),
    saveNavbar: (data) => save('navbar', data),

    // ── FOOTER (per-language) ─────────────────────────────────────────────────
    getFooter: () => ({ ...defaults.footer, ...load('footer') }),
    saveFooter: (data) => save('footer', data),

    // ── SITE SETTINGS (global, language-agnostic) ─────────────────────────────
    getSiteSettings: () => ({ ...defaults.siteSettings, ...load('siteSettings') }),
    saveSiteSettings: (data) => save('siteSettings', data),

    // ── SUBMISSIONS (admin-only, token-gated on the server) ───────────────────
    submitApplication,
    getSubmissions: async () => {
        const res = await fetch(API_BASE + '/submissions', {
            headers: { 'X-Admin-Token': getAdminToken() },
            cache: 'no-store',
        });
        if (!res.ok) throw new Error(res.status === 401 ? 'Нет доступа' : 'Ошибка загрузки заявок');
        return res.json();
    },
    updateSubmissionStatus: async (id, status) => {
        const res = await fetch(API_BASE + '/submissions/' + id, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json', 'X-Admin-Token': getAdminToken() },
            body: JSON.stringify({ status }),
        });
        if (!res.ok) throw new Error('Не удалось обновить статус');
        return true;
    },
    deleteSubmission: async (id) => {
        const res = await fetch(API_BASE + '/submissions/' + id, {
            method: 'DELETE',
            headers: { 'X-Admin-Token': getAdminToken() },
        });
        if (!res.ok) throw new Error('Не удалось удалить заявку');
        return true;
    },

    // ── AUTH ──────────────────────────────────────────────────────────────────
    isLoggedIn: () => sessionStorage.getItem('asr_admin_auth') === 'true',
    // The typed password IS the admin token: verified server-side and kept in
    // sessionStorage so it can authorise submission requests. If the backend is
    // unreachable, fall back to the legacy local credential so content editing
    // still works offline (submission endpoints will simply 401 until online).
    login: async (username, password) => {
        try {
            const res = await fetch(API_BASE + '/admin/verify', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token: password }),
            });
            if (res.ok) {
                const { ok } = await res.json();
                if (ok) {
                    sessionStorage.setItem('asr_admin_auth', 'true');
                    sessionStorage.setItem('asr_admin_token', password);
                    return true;
                }
                return false;
            }
        } catch {
            // Backend down — fall through to legacy local check.
            if (username === 'admin' && password === 'asr2024') {
                sessionStorage.setItem('asr_admin_auth', 'true');
                return true;
            }
        }
        return false;
    },
    logout: () => {
        sessionStorage.removeItem('asr_admin_auth');
        sessionStorage.removeItem('asr_admin_token');
    },
};

export default adminStore;
export { defaults, KEYS };
