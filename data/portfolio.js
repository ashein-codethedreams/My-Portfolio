// Bilingual portfolio content (English & Japanese)

export const navLinks = {
    en: [
        { href: '#home', label: 'Home' },
        { href: '#about', label: 'About' },
        { href: '#projects', label: 'Projects' },
        { href: '#skills', label: 'Skills' },
        { href: '#certificates', label: 'Certificates' },
        { href: '#experience', label: 'Experience' },
        { href: '#contact', label: 'Contact' },
    ],
    ja: [
        { href: '#home', label: 'ホーム' },
        { href: '#about', label: '自己紹介' },
        { href: '#projects', label: 'プロジェクト' },
        { href: '#skills', label: 'スキル' },
        { href: '#certificates', label: '資格・証明書' },
        { href: '#experience', label: '経験' },
        { href: '#contact', label: 'お問い合わせ' },
    ],
};

export const heroData = {
    name: {
        en: 'Aye Myat Mon',
        ja: 'エーミャッモン',
    },
    furigana: 'エー ミャッ モン',
    socials: [
        { href: 'https://github.com/ashein-codethedreams', icon: 'github', label: 'GitHub' },
        {
            href: 'https://www.linkedin.com/in/aye-myat-mon-7a9b65214/',
            icon: 'linkedin',
            label: 'LinkedIn',
        },
        { href: 'mailto:heroglasses155@gmail.com', icon: 'mail', label: 'Email' },
    ],
    en: {
        greeting: "Hello, I'm",
        title: 'Frontend Software Developer',
        description:
            'I craft fast, responsive, and user-friendly web applications with React, Next.js, and modern frontend technologies. Experienced in cross-cultural Japanese enterprise teams, and growing into backend (Java/Golang) and AI (Python).',
        cta: {
            contact: 'Get In Touch',
            cv: 'View Resume',
            cvFile: '/assets/Resume_AyeMyatMon_EN.html',
        },
    },
    ja: {
        greeting: 'はじめまして、',
        title: 'フロントエンドエンジニア',
        description:
            'React・Next.jsを中心に、使いやすく高パフォーマンスなWebアプリケーションを開発しています。日本企業向けオフショア開発や現地研修の経験があり、今後はバックエンド（Java/Golang）やAI（Python）分野にも挑戦しています。',
        cta: {
            contact: 'お問い合わせ',
            cv: '履歴書を表示',
            cvFile: '/assets/Resume_AyeMyatMon_JP.html',
        },
    },
};

export const aboutData = {
    sectionHeader: {
        en: { subtitle: 'Get To Know Me', title: 'About Me' },
        ja: { subtitle: '自己紹介', title: '私について' },
    },
    education: {
        en: {
            label: 'Education',
            school: 'University of Mandalay',
            major: 'Computer Science',
            period: 'Dec 2015 – Mar 2020',
            note: 'Completed 5th year',
        },
        ja: {
            label: '学歴',
            school: 'マンダレー大学',
            major: 'コンピュータサイエンス専攻',
            period: '2015年12月 ～ 2020年3月',
            note: '5年生修了',
        },
    },
    roadmap: {
        en: {
            label: 'Next 3 Years',
            title: 'Senior Software Developer',
            description:
                'Expanding from frontend into backend (Java / Golang) and AI (Python) to build end-to-end systems.',
        },
        ja: {
            label: '今後の目標（3年後）',
            title: 'シニアソフトウェア開発者',
            description:
                'フロントエンドに加え、バックエンド（Java / Golang）とAI（Python）を学び、幅広く開発できるエンジニアへ。',
        },
    },
    en: {
        paragraphs: [
            {
                before: "I'm a dedicated Frontend Developer with ",
                strong: '3 years 8 months of experience',
                after: ' (since Feb 2023) building production web and desktop applications across 11 projects. I studied Computer Science at the University of Mandalay and specialize in JavaScript, React, Next.js, and Tailwind CSS, with hands-on experience in Java and Japanese offshore development.',
            },
            'I enjoy learning new languages, communicating closely across teams, and turning complex requirements into clean, reliable interfaces. Over the next three years, I aim to deepen my backend (Java/Golang) and AI (Python) skills to grow into a well-rounded Senior Software Developer.',
        ],
        expertise: [
            {
                icon: 'rocket',
                title: 'Performance & Quality',
                description:
                    'Clean, maintainable UI code backed by thorough unit, integration, and system testing aligned with Japanese enterprise standards.',
            },
            {
                icon: 'users',
                title: 'Cross-Cultural Collaboration',
                description:
                    'JLPT N3 certified with onsite training in Miyazaki, Japan, experienced working smoothly with Myanmar and Japanese engineering teams.',
            },
        ],
    },
    ja: {
        paragraphs: [
            {
                before: '2023年2月より',
                strong: '3年8ヶ月の実務経験',
                after: '（計11プロジェクト）を持つフロントエンドエンジニアです。マンダレー大学でコンピュータサイエンスを専攻し、JavaScript・React・Next.js・Tailwind CSSを中心に、Javaや日本企業向けオフショア開発にも携わってきました。',
            },
            '新しい技術への挑戦と自主学習、チームメンバーとの円滑なコミュニケーションが強みです。今後はバックエンド（Java/Golang）やPythonを用いたAI分野の知見を深め、3年後にシニアソフトウェア開発者を目指しています。',
        ],
        expertise: [
            {
                icon: 'rocket',
                title: '品質とパフォーマンス',
                description:
                    '日本のエンタープライズ品質基準に沿った、単体・結合・総合テストまで意識したクリーンで保守性の高い実装を行います。',
            },
            {
                icon: 'users',
                title: '異文化チーム開発',
                description:
                    'JLPT N3を取得し、日本（宮崎県）での現地実務研修を経験。ミャンマー・日本の両チームと円滑に連携して開発を進めます。',
            },
        ],
    },
};

export const skillCategories = {
    sectionHeader: {
        en: { subtitle: 'What I Work With', title: 'Skills & Expertise' },
        ja: { subtitle: '使用技術', title: 'スキル・専門技術' },
    },
    tiers: {
        en: { core: 'Core Stack', production: 'Production', familiar: 'Familiar' },
        ja: { core: '主要スキル', production: '実務経験', familiar: '基礎・学習中' },
    },
    en: [
        {
            icon: 'code',
            title: 'Languages',
            skills: [
                { name: 'JavaScript', tier: 'core', years: '3 yrs' },
                { name: 'HTML5 / CSS3', tier: 'core', years: '3 yrs' },
                { name: 'Java', tier: 'production', years: '2 yrs' },
                { name: 'TypeScript', tier: 'production' },
                { name: 'Golang', tier: 'familiar', years: '2 mos' },
                { name: 'Python', tier: 'familiar' },
            ],
        },
        {
            icon: 'layers',
            title: 'Frameworks & UI',
            skills: [
                { name: 'React.js', tier: 'core', years: '2 yrs' },
                { name: 'Next.js', tier: 'core', years: '2 yrs' },
                { name: 'Tailwind CSS', tier: 'core', years: '2 yrs' },
                { name: 'Vue.js', tier: 'production', years: '1 yr' },
                { name: 'shadcn/ui', tier: 'production' },
                { name: 'Bootstrap', tier: 'production' },
                { name: 'Redux', tier: 'production' },
                { name: 'Flutter', tier: 'familiar' },
            ],
        },
        {
            icon: 'laptop-code',
            title: 'Databases & Platforms',
            skills: [
                { name: 'MySQL', tier: 'production', years: '1 yr' },
                { name: 'Electron.js', tier: 'production', years: '4 mos' },
                { name: 'MongoDB', tier: 'familiar', years: '4 mos' },
            ],
        },
        {
            icon: 'globe',
            title: 'Tools & Environments',
            skills: [
                { name: 'Figma', tier: 'core', years: '3 yrs' },
                { name: 'Windows', tier: 'core', years: '3 yrs' },
                { name: 'GitHub', tier: 'core', years: '2 yrs' },
                { name: 'macOS', tier: 'core', years: '2 yrs' },
                { name: 'Docker Desktop', tier: 'production', years: '1 yr' },
                { name: 'Ubuntu / Linux', tier: 'production', years: '1 yr' },
            ],
        },
    ],
    ja: [
        {
            icon: 'code',
            title: 'プログラミング言語',
            skills: [
                { name: 'JavaScript', tier: 'core', years: '3年' },
                { name: 'HTML5 / CSS3', tier: 'core', years: '3年' },
                { name: 'Java', tier: 'production', years: '2年' },
                { name: 'TypeScript', tier: 'production' },
                { name: 'Golang', tier: 'familiar', years: '2ヶ月' },
                { name: 'Python', tier: 'familiar' },
            ],
        },
        {
            icon: 'layers',
            title: 'フレームワーク・UI',
            skills: [
                { name: 'React.js', tier: 'core', years: '2年' },
                { name: 'Next.js', tier: 'core', years: '2年' },
                { name: 'Tailwind CSS', tier: 'core', years: '2年' },
                { name: 'Vue.js', tier: 'production', years: '1年' },
                { name: 'shadcn/ui', tier: 'production' },
                { name: 'Bootstrap', tier: 'production' },
                { name: 'Redux', tier: 'production' },
                { name: 'Flutter', tier: 'familiar' },
            ],
        },
        {
            icon: 'laptop-code',
            title: 'データベース・基盤',
            skills: [
                { name: 'MySQL', tier: 'production', years: '1年' },
                { name: 'Electron.js', tier: 'production', years: '4ヶ月' },
                { name: 'MongoDB', tier: 'familiar', years: '4ヶ月' },
            ],
        },
        {
            icon: 'globe',
            title: 'ツール・開発環境',
            skills: [
                { name: 'Figma', tier: 'core', years: '3年' },
                { name: 'Windows', tier: 'core', years: '3年' },
                { name: 'GitHub', tier: 'core', years: '2年' },
                { name: 'macOS', tier: 'core', years: '2年' },
                { name: 'Docker Desktop', tier: 'production', years: '1年' },
                { name: 'Ubuntu / Linux', tier: 'production', years: '1年' },
            ],
        },
    ],
};

export const certificates = {
    sectionHeader: {
        en: { subtitle: 'Professional Credentials', title: 'Certificates & Achievements' },
        ja: { subtitle: '専門資格', title: '資格・受賞歴' },
    },
    en: [
        {
            icon: 'laptop-code',
            title: 'Fundamental Information Technology Engineer (FE)',
            issuer: 'Myanmar Computer Federation (MCF) / ITPEC',
            year: 'Apr 2026',
            badge: 'National IT Credential',
            featured: true,
            description:
                'National IT engineer standard exam in Asian regions (ITPEC) verifying fundamental knowledge of software engineering, algorithms, and system design.',
        },
        {
            icon: 'globe',
            title: 'Certificate of Specialized Technical Training',
            issuer: 'The Association for Overseas Technical Cooperation (AOTS) Japan',
            year: 'Sep 2025',
            description:
                'Completed onsite technical training in Miyazaki, Japan, focusing on agile development and system modernization.',
        },
        {
            icon: 'languages',
            title: 'Japanese Language Proficiency Test (JLPT) N3',
            issuer: 'Japan Educational Exchanges and Services / Japan Foundation',
            year: 'Jul 2024',
            description:
                'Certified capability to understand Japanese used in everyday and workplace contexts.',
        },
        {
            icon: 'award',
            title: 'React Developer Internship Completion',
            issuer: 'Digital Base IT Company',
            year: 'May 2023',
            description:
                'Awarded upon successful completion of the intensive React development internship program, leading to conversion to a full-time React Developer role.',
        },
        {
            icon: 'certificate',
            title: 'React - The Complete Guide',
            issuer: 'Udemy',
            year: 'Apr 2023',
            description:
                'Comprehensive React course including Hooks, Redux, Next.js, and React Router.',
        },
        {
            icon: 'medal',
            title: 'An Introduction to Programming',
            issuer: 'University of Edinburgh / Coursera',
            year: 'Jun 2021',
            description:
                'Introduction to programming course authorized by the University of Edinburgh.',
        },
        {
            icon: 'graduation-cap',
            title: 'Certificates in Business Studies (CBS) & Advanced Business Studies (CABS)',
            issuer: 'University of Mandalay',
            year: 'Jan 2019',
            description:
                'Completed business studies credentials alongside undergraduate Computer Science coursework.',
        },
    ],
    ja: [
        {
            icon: 'laptop-code',
            title: '基本情報技術者試験 (FE)',
            issuer: 'ミャンマーコンピュータフェデレーション (MCF) / ITPEC',
            year: '2026年4月',
            badge: '国家試験資格・ITPEC',
            featured: true,
            description:
                'アジア共通統一試験（ITPEC）における、ソフトウェアエンジニアリング、アルゴリズム、システム設計の基礎能力を証明する国家試験。',
        },
        {
            icon: 'globe',
            title: 'AOTS実務技術研修修了証',
            issuer: '一般社団法人海外技術者研修協会 (AOTS)',
            year: '2025年9月',
            description:
                '日本現地（宮崎県）にてシステムモダナイゼーション・アジャイル開発の実務者研修プログラム修了。',
        },
        {
            icon: 'languages',
            title: '日本語能力試験 (JLPT) N3',
            issuer: '国際交流基金 / 日本国際教育支援協会',
            year: '2024年7月',
            description:
                '日常的な場面およびビジネスの現場で使われる基本的な日本語を理解できることを認定。',
        },
        {
            icon: 'award',
            title: 'インターンシップ修了証（React開発）',
            issuer: 'Digital Base IT Company',
            year: '2023年5月',
            description:
                '実践的React開発インターンシッププログラム修了時に授与。実績評価により正社員（React開発エンジニア）として登用されました。',
        },
        {
            icon: 'certificate',
            title: 'React - 完全ガイド',
            issuer: 'Udemy',
            year: '2023年4月',
            description: 'Hooks・Redux・Next.js・React Routerを含む包括的なReactコース修了証。',
        },
        {
            icon: 'medal',
            title: 'An Introduction to Programming',
            issuer: 'エジンバラ大学 / Coursera',
            year: '2021年6月',
            description: 'エジンバラ大学公認のプログラミング入門コース修了証。',
        },
        {
            icon: 'graduation-cap',
            title: 'ビジネス学修了証 (CBS / CABS)',
            issuer: 'マンダレー大学',
            year: '2019年1月',
            description:
                'コンピュータサイエンスの学士課程と並行して、ビジネス学・応用ビジネス学の資格を取得。',
        },
    ],
};

export const experienceData = {
    sectionHeader: {
        en: { subtitle: 'My Journey', title: 'Work Experience' },
        ja: { subtitle: '私の歩み', title: '実務経歴' },
    },
    stats: {
        en: [
            { number: '3.5+', label: 'Years Exp.' },
            { number: '11', label: 'Real Projects' },
            { number: '2', label: 'Countries Worked' },
            { number: 'JLPT N3', label: 'Language Level' },
        ],
        ja: [
            { number: '3年8ヶ月', label: '実務経験' },
            { number: '11件', label: '開発実績' },
            { number: '2ヶ国', label: '勤務経験国' },
            { number: 'JLPT N3', label: '日本語レベル' },
        ],
    },
    en: [
        {
            company: 'Freelance',
            role: 'Frontend Developer',
            location: 'Yangon, Myanmar / Remote',
            period: 'May 2026 – Present',
            description:
                'Delivering client web applications with Next.js, Tailwind CSS, and shadcn/ui, covering basic design documentation, implementation, and unit testing.',
            highlights: [
                'Building a Clinic SaaS platform (Jun 2026 – Present, team of 10) using Next.js, React, Java, Flutter, Tailwind CSS, and shadcn/ui.',
                'Developing a Project Management Web Application (Oct 2026 – Present, team of 3) with Next.js, Golang, Tailwind CSS, and shadcn/ui.',
                'Produced basic design specifications and executed unit testing across client delivery cycles.',
            ],
        },
        {
            company: 'Global Innovation Consulting (GIC) Myanmar',
            role: 'Software Developer',
            location: 'Yangon, Myanmar',
            period: 'Jan 2025 – Feb 2026',
            description:
                'Developed and tested 4 offshore Japanese insurance systems in cross-cultural teams of 7–14 engineers using Java, HTML, CSS, Bootstrap, and JavaScript.',
            highlights: [
                'Delivered features, basic design, and unit/integration/system testing across Diabetes, Life, and Smartphone insurance systems.',
                'Maintained strict Japanese enterprise QA standards including test specification authoring and defect verification.',
                'Collaborated closely with Japanese teams, adapting smoothly to Japanese development workflows and documentation.',
            ],
        },
        {
            company: 'GIC Japan / AOTS Training Program',
            role: 'Trainee Programmer',
            location: 'Miyazaki, Japan',
            period: '2025 (4 months intensive)',
            description:
                'Selected for a specialized technical training program in Japan focusing on modern enterprise architectures and legacy system modernization.',
            highlights: [
                'Studied migration pipelines from legacy codebases (COBOL, RPG, LANSA) to modern web systems.',
                'Learned cloud deployment basics on AWS and rapid application building using GeneXus.',
                'Experienced authentic Japanese workplace workflows and team dynamics onsite.',
            ],
        },
        {
            company: 'Digital Base IT Company',
            role: 'React Developer',
            location: 'Mandalay / Yangon, Myanmar',
            period: 'Feb 2023 – Dec 2024',
            description:
                'Built 5 production web and desktop applications across HR, education, e-commerce, hospitality, and retail domains.',
            highlights: [
                'Engineered a Learning Management System (1y 5m, team of 10) with video streaming, quizzes, automated grading, and PDF certificates.',
                'Developed a Hotel Management & POS desktop/web system (Electron.js, React, Tailwind) and a Store EOD system with Excel export and penalty calculation.',
                'Built an Online Bookstore (Next.js, PDF preview, wishlist/cart) and an HR Assist & Attendance system (geofenced check-in, payroll, calendar).',
            ],
        },
    ],
    ja: [
        {
            company: 'フリーランス',
            role: 'フロントエンドエンジニア',
            location: 'ヤンゴン、ミャンマー / リモート',
            period: '2026年5月 ～ 現在',
            description:
                'Next.js・Tailwind CSS・shadcn/uiを用い、基本設計書作成から製造・単体テストまで顧客向けWebアプリケーションを担当。',
            highlights: [
                'クリニック向けSaaSシステム（2026年6月～現在、10名体制）をNext.js・React・Java・Flutter・Tailwind CSS・shadcn/uiで開発中。',
                'プロジェクト管理Webアプリケーション（2026年10月～現在、3名体制）をNext.js・Golang・Tailwind CSS・shadcn/uiで開発中。',
                '基本設計書の作成および単体テスト実施を通じ、要件に沿った品質の高い納品を推進。',
            ],
        },
        {
            company: 'Global Innovation Consulting (GIC) Myanmar',
            role: 'ソフトウェア開発者',
            location: 'ヤンゴン、ミャンマー',
            period: '2025年1月 ～ 2026年2月',
            description:
                '7～14名体制の日本向けオフショア開発で、Java・HTML・CSS・Bootstrap・JavaScriptを用いた保険系システム4案件に従事。',
            highlights: [
                '糖尿病保険・死亡保険・スマホ保険（2案件）の製造、基本設計、単体・結合・総合テストを担当。',
                '日本の厳しい品質基準に基づき、テスト仕様書作成から実行・不具合検証まで徹底。',
                '日本チームとの連携を通じ、日本の開発プロセス・ドキュメント文化に適応して業務を遂行。',
            ],
        },
        {
            company: 'GIC日本／AOTS実務研修プログラム',
            role: '実務研修生プログラマー',
            location: '日本・宮崎県',
            period: '2025年 (4ヶ月間)',
            description:
                'システムモダナイゼーションに焦点を当てた、日本現地での集中実務研修生に選抜。',
            highlights: [
                'COBOLやRPGなどのレガシープログラムから、モダンなWebシステムへの移行プロセスを習得。',
                'AWSによるクラウド基盤設計の基礎、およびGeneXusを用いた高速開発手法を学習。',
                '日本の現場におけるプロジェクト管理、チームコラボレーション、開発プロセスを実践。',
            ],
        },
        {
            company: 'Digital Base IT Company',
            role: 'React開発エンジニア',
            location: 'マンダレー / ヤンゴン、ミャンマー',
            period: '2023年2月 ～ 2024年12月',
            description:
                'HR・教育・EC・ホテル・小売の5分野にわたり、Webおよびデスクトップアプリケーションのフロントエンド開発を担当。',
            highlights: [
                '学習管理プラットフォーム（1年5ヶ月、10名体制）で動画再生・クイズ・証明書発行機能を実装。',
                'ホテル管理＆POSシステム（Electron.js・React・Tailwind）や、Excel出力・損害計算機能付きの店舗EODシステムを開発。',
                'オンライン書店（PDFプレビュー・カート・ウィッシュリスト）およびHRアシスト・勤怠システム（位置情報打刻・給与計算）を構築。',
            ],
        },
    ],
};

export const contactData = {
    sectionHeader: {
        en: { subtitle: "Let's Talk", title: 'Get In Touch' },
        ja: { subtitle: 'ご連絡ください', title: 'お問い合わせ' },
    },
    en: {
        intro: "I'm always open to discussing new opportunities, creative ideas, or just having a friendly chat.",
        availableBadge: 'Available for Work',
        copyEmail: 'Copy',
        copiedEmail: 'Copied',
        details: [
            {
                icon: 'mail',
                label: 'Email',
                value: 'heroglasses155@gmail.com',
                href: 'mailto:heroglasses155@gmail.com',
            },
            {
                icon: 'phone',
                label: 'Phone',
                value: '+95 9454041324',
                href: 'tel:+959454041324',
            },
            {
                icon: 'map-pin',
                label: 'Location',
                value: 'Yangon, Myanmar',
                href: null,
            },
        ],
    },
    ja: {
        intro: '新しい機会やクリエイティブなアイデアについて、お気軽にご連絡ください。',
        availableBadge: 'お仕事募集中',
        copyEmail: 'コピー',
        copiedEmail: 'コピー済',
        details: [
            {
                icon: 'mail',
                label: 'メール',
                value: 'heroglasses155@gmail.com',
                href: 'mailto:heroglasses155@gmail.com',
            },
            {
                icon: 'phone',
                label: '電話',
                value: '+95 9454041324',
                href: 'tel:+959454041324',
            },
            {
                icon: 'map-pin',
                label: '所在地',
                value: 'ヤンゴン、ミャンマー（日本国内勤務希望）',
                href: null,
            },
        ],
    },
};

export const footerData = {
    brand: 'Portfolio',
    socials: [
        { href: 'https://github.com/ashein-codethedreams', icon: 'github', label: 'GitHub' },
        {
            href: 'https://www.linkedin.com/in/aye-myat-mon-7a9b65214/',
            icon: 'linkedin',
            label: 'LinkedIn',
        },
        { href: 'mailto:heroglasses155@gmail.com', icon: 'mail', label: 'Email' },
    ],
    en: {
        tagline: 'Building reliable web experiences, one pixel at a time.',
        quickLinks: [
            { href: '#home', label: 'Home' },
            { href: '#about', label: 'About' },
            { href: '#projects', label: 'Projects' },
            { href: '#contact', label: 'Contact' },
        ],
        connect: 'Connect',
        quickLinksLabel: 'Quick Links',
        copyright: (year, name) => `© ${year} ${name}. All rights reserved.`,
    },
    ja: {
        tagline: '一ピクセルずつ、信頼できるWeb体験を築いています。',
        quickLinks: [
            { href: '#home', label: 'ホーム' },
            { href: '#about', label: '自己紹介' },
            { href: '#projects', label: 'プロジェクト' },
            { href: '#contact', label: 'お問い合わせ' },
        ],
        connect: 'SNS',
        quickLinksLabel: 'クイックリンク',
        copyright: (year, name) => `© ${year} ${name}. All rights reserved.`,
    },
};

export const projects = {
    sectionHeader: {
        en: { subtitle: 'My Works', title: 'Featured Projects' },
        ja: { subtitle: '制作実績', title: '主要開発実績' },
    },
    labels: {
        en: {
            project: 'Selected work',
            highlights: 'What I built',
            sourceCode: 'View source code',
            liveDemo: 'View live project',
            privateBadge: 'Client / Private',
            inProgress: 'In Development',
            allFilter: 'All',
            cardView: 'Cards',
            tableView: 'Career Sheet',
            team: 'Team',
            members: 'members',
            tableHeaders: {
                period: 'Period',
                project: 'Project',
                team: 'Team',
                phases: 'Phases',
                stack: 'Stack',
            },
        },
        ja: {
            project: '制作実績',
            highlights: '主な開発内容',
            sourceCode: 'ソースコードを見る',
            liveDemo: 'プロジェクトを見る',
            privateBadge: '非公開 / 業務案件',
            inProgress: '開発中',
            allFilter: 'すべて',
            cardView: 'カード',
            tableView: '職務経歴表',
            team: '体制',
            members: '名',
            tableHeaders: {
                period: '期間',
                project: 'プロジェクト名',
                team: '規模',
                phases: '担当工程',
                stack: '使用技術',
            },
        },
    },
    en: [
        {
            title: 'Project Management Web Application',
            description:
                'A project management platform for solo developers and small teams featuring task tracking, progress monitoring, scheduling, and document management.',
            highlights: [
                'Created basic design documentation and implemented core frontend workflows',
                'Built task, schedule, progress, and document management views',
                'Client project delivered in a 3-member team (Oct 2026 – Present)',
            ],
            tags: ['Next.js', 'Golang', 'Tailwind CSS', 'shadcn/ui'],
            period: 'Oct 2026 – Present',
            duration: 'Ongoing',
            teamSize: '3',
            role: 'Programmer / Member',
            phases: ['Basic Design', 'Development'],
            category: 'SaaS',
            github: '#',
            live: '#',
            status: 'in-progress',
            icon: 'layers',
        },
        {
            title: 'Clinic SaaS System (Booking & Admin)',
            description:
                'A dual-app dental clinic SaaS platform combining a patient-facing appointment booking web app and a staff administration portal backed by a live REST API.',
            highlights: [
                'Authored basic design specs, implemented features, and executed unit tests',
                'Built patient booking flow with TanStack Query, Zustand, and FCM notifications',
                'Client project delivered in a 10-member team (Jun 2026 – Present)',
            ],
            tags: ['Next.js', 'React.js', 'Java', 'Flutter', 'Tailwind CSS', 'shadcn/ui'],
            image: '/assets/clinic-saas.jpg',
            period: 'Jun 2026 – Present',
            duration: 'Ongoing',
            teamSize: '10',
            role: 'Programmer / Member',
            phases: ['Basic Design', 'Development', 'Unit Test', 'Maintenance'],
            category: 'SaaS',
            github: '#',
            live: '#',
            status: 'in-progress',
            icon: 'calendar-check',
        },
        {
            title: 'Smartphone Insurance System (QA & Integration)',
            description:
                'Offshore Japanese smartphone insurance web system focused on comprehensive integration and system testing.',
            highlights: [
                'Executed integration and system test suites to Japanese QA standards',
                'Verified basic design alignment across end-to-end insurance workflows',
                'Japan offshore project in a 7-member team (Aug 2025 – Jan 2026)',
            ],
            tags: ['Java', 'JavaScript', 'HTML', 'CSS', 'Bootstrap'],
            period: 'Aug 2025 – Jan 2026',
            duration: '5 mos',
            teamSize: '7',
            role: 'Programmer / Member',
            phases: ['Basic Design', 'Development', 'Unit Test', 'Integration/System Test'],
            category: 'Japan Offshore',
            github: '#',
            live: '#',
            icon: 'globe',
        },
        {
            title: 'Smartphone Insurance System (Core Dev)',
            description:
                'Offshore Japanese smartphone insurance platform covering feature development, unit test specification authoring, and integration testing.',
            highlights: [
                'Implemented frontend/backend features using Java, JS, and Bootstrap',
                'Authored and executed unit test specifications and integration tests',
                'Japan offshore project in a 14-member team (Apr – Dec 2025)',
            ],
            tags: ['Java', 'JavaScript', 'HTML', 'CSS', 'Bootstrap'],
            period: 'Apr 2025 – Dec 2025',
            duration: '8 mos',
            teamSize: '14',
            role: 'Programmer / Member',
            phases: ['Development', 'Unit Test', 'Integration Test'],
            category: 'Japan Offshore',
            github: '#',
            live: '#',
            icon: 'laptop-code',
        },
        {
            title: 'Life Insurance System',
            description:
                'Offshore Japanese life insurance web application covering implementation and unit test specification creation.',
            highlights: [
                'Implemented core screens and validation logic with Java and Bootstrap',
                'Authored unit test specifications aligned with enterprise standards',
                'Japan offshore project in a 9-member team (Mar – Apr 2025)',
            ],
            tags: ['Java', 'JavaScript', 'HTML', 'CSS', 'Bootstrap'],
            period: 'Mar 2025 – Apr 2025',
            duration: '2 mos',
            teamSize: '9',
            role: 'Programmer / Member',
            phases: ['Development', 'Unit Test'],
            category: 'Japan Offshore',
            github: '#',
            live: '#',
            icon: 'globe',
        },
        {
            title: 'Diabetes Insurance System',
            description:
                'Offshore Japanese diabetes insurance system involving technical onboarding, basic design alignment, and full system testing.',
            highlights: [
                'Completed enterprise domain onboarding and system test execution',
                'Collaborated with Japanese stakeholders across design and testing cycles',
                'Japan offshore project in a 7-member team (Jan 2025 – Feb 2026)',
            ],
            tags: ['Java', 'JavaScript', 'HTML', 'CSS', 'Bootstrap'],
            period: 'Jan 2025 – Feb 2026',
            duration: '1 yr 1 mo',
            teamSize: '7',
            role: 'Programmer / Member',
            phases: ['Basic Design', 'Development', 'Unit Test', 'System Test'],
            category: 'Japan Offshore',
            github: '#',
            live: '#',
            icon: 'laptop-code',
        },
        {
            title: 'Store EOD Aggregation System',
            description:
                'End-of-day aggregation system for convenience stores featuring Excel reporting exports and damage/loss penalty calculation.',
            highlights: [
                'Built daily closing data aggregation screens and workflows',
                'Added automated Excel export and loss/damage penalty calculation',
                'Client project in a 3-member team (Oct – Dec 2024)',
            ],
            tags: ['React.js', 'Tailwind CSS', 'Java', 'Excel Export'],
            period: 'Oct 2024 – Dec 2024',
            duration: '3 mos',
            teamSize: '3',
            role: 'Programmer / Member',
            phases: ['Development'],
            category: 'Frontend',
            github: '#',
            live: '#',
            icon: 'store',
        },
        {
            title: 'Hotel Management & POS System',
            description:
                'Hotel booking site with stay plans and room types, paired with an Electron.js staff app and POS station for room allocation and billing.',
            highlights: [
                'Built room allocation, pricing calculation, and booking workflows',
                'Packaged staff POS station as a desktop app using Electron.js',
                'Client project in a 4-member team (Apr – Aug 2024)',
            ],
            tags: ['React.js', 'Electron.js', 'Tailwind CSS', 'Java'],
            period: 'Apr 2024 – Aug 2024',
            duration: '4 mos',
            teamSize: '4',
            role: 'Programmer / Member',
            phases: ['Development'],
            category: 'Frontend',
            github: '#',
            live: '#',
            icon: 'store',
        },
        {
            title: 'Online Bookstore System (Panora Myanmar)',
            description:
                'Responsive online bookstore with categorized browsing, wishlist, PDF preview, and shopping cart checkout.',
            highlights: [
                'Implemented category browsing, wishlist, and cart management',
                'Added interactive PDF preview and full testing coverage',
                'Live bookstore built in a 4-member team (Sep – Dec 2023)',
            ],
            tags: ['Next.js', 'Tailwind CSS', 'Flutter', 'Java'],
            image: '/assets/panora-bookstore.jpg',
            period: 'Sep 2023 – Dec 2023',
            duration: '3 mos',
            teamSize: '4',
            role: 'Programmer / Member',
            phases: ['Development', 'Maintenance'],
            category: 'Frontend',
            github: '#',
            live: 'https://www.panoramyanmar.com/',
            icon: 'book',
        },
        {
            title: 'Learning Management System (LMS)',
            description:
                'Learning platform supporting individual and corporate enrollments with news feed, video streaming, quizzes, assignments, and PDF certificate issuance.',
            highlights: [
                'Built course enrollment, video streaming, quizzes, and submissions',
                'Engineered automated exam evaluation and PDF certificate generation',
                'Client project in a 10-member team (May 2023 – Oct 2024)',
            ],
            tags: ['Next.js', 'Tailwind CSS', 'Flutter', 'Java'],
            image: '/assets/lms-platform.jpg',
            period: 'May 2023 – Oct 2024',
            duration: '1 yr 5 mos',
            teamSize: '10',
            role: 'Programmer / Member',
            phases: ['Development', 'Testing', 'Maintenance'],
            category: 'Frontend',
            github: '#',
            live: '#',
            icon: 'graduation-cap',
        },
        {
            title: 'HR Assist & Attendance System',
            description:
                'Internal HR and attendance portal with location-based check-in/out, payroll calculation, and announcement calendar.',
            highlights: [
                'Developed employee management, attendance check-in/out, and payroll UI',
                'Implemented interactive announcement calendar views',
                'Internal project in a 4-member team (Mar – Apr 2023)',
            ],
            tags: ['React.js', 'Tailwind CSS', 'Flutter', 'Java'],
            period: 'Mar 2023 – Apr 2023',
            duration: '2 mos',
            teamSize: '4',
            role: 'Programmer / Member',
            phases: ['Development'],
            category: 'Frontend',
            github: '#',
            live: '#',
            icon: 'users-cog',
        },
    ],
    ja: [
        {
            title: 'プロジェクト管理Webアプリケーション',
            description:
                '個人開発者や小規模チーム向けのプロジェクト管理システム。タスク管理・進捗確認・スケジュール管理・ドキュメント管理機能を搭載。',
            highlights: [
                '基本設計書の作成およびフロントエンド製造を担当',
                'タスク・進捗・スケジュール・ドキュメント管理画面を実装',
                '顧客向けプロジェクト・3名体制（2026年10月～現在）',
            ],
            tags: ['Next.js', 'Golang', 'Tailwind CSS', 'shadcn/ui'],
            period: '2026年10月 ～ 現在',
            duration: '継続中',
            teamSize: '3名',
            role: 'プログラマー / メンバー',
            phases: ['基本設計', '製造・開発'],
            category: 'SaaS',
            github: '#',
            live: '#',
            status: 'in-progress',
            icon: 'layers',
        },
        {
            title: 'クリニック向けSaaSシステム（予約・管理）',
            description:
                '患者向け予約Webアプリとスタッフ向け管理ポータルで構成されるクリニック向けSaaSシステム。本番REST APIと連携。',
            highlights: [
                '基本設計書の作成、製造、単体テスト実施を担当',
                'TanStack Query・Zustand・FCM通知による予約・通知機能を実装',
                '顧客向けプロジェクト・10名体制（2026年6月～現在）',
            ],
            tags: ['Next.js', 'React.js', 'Java', 'Flutter', 'Tailwind CSS', 'shadcn/ui'],
            image: '/assets/clinic-saas.jpg',
            period: '2026年6月 ～ 現在',
            duration: '継続中',
            teamSize: '10名',
            role: 'プログラマー / メンバー',
            phases: ['基本設計', '製造・開発', '単体テスト', '保守・サポート'],
            category: 'SaaS',
            github: '#',
            live: '#',
            status: 'in-progress',
            icon: 'calendar-check',
        },
        {
            title: 'スマホ保険システム（総合・結合テスト）',
            description:
                '日本向けオフショア開発によるスマホ保険システム。結合テストおよび総合テストの実施を中心に担当。',
            highlights: [
                '日本の品質基準に沿った結合・総合テストを実施',
                '基本設計書に基づいた業務フロー全体の検証を実施',
                '日本プロジェクト（オフショア）・7名体制（2025年8月～2026年1月）',
            ],
            tags: ['Java', 'JavaScript', 'HTML', 'CSS', 'Bootstrap'],
            period: '2025年8月 ～ 2026年1月',
            duration: '5ヶ月',
            teamSize: '7名',
            role: 'プログラマー / メンバー',
            phases: ['基本設計', '製造・開発', '単体テスト', '結合／総合テスト'],
            category: '日本オフショア',
            github: '#',
            live: '#',
            icon: 'globe',
        },
        {
            title: 'スマホ保険システム（製造・テスト）',
            description:
                '日本向けオフショア開発のスマホ保険システム。製造・単体テスト仕様書作成・単体／結合テスト実施を担当。',
            highlights: [
                'Java・JavaScript・Bootstrapによる画面・機能実装',
                '単体テスト仕様書の作成および単体・結合テストの実施',
                '日本プロジェクト（オフショア）・14名体制（2025年4月～12月）',
            ],
            tags: ['Java', 'JavaScript', 'HTML', 'CSS', 'Bootstrap'],
            period: '2025年4月 ～ 2025年12月',
            duration: '8ヶ月',
            teamSize: '14名',
            role: 'プログラマー / メンバー',
            phases: ['製造・開発', '単体テスト', '結合テスト'],
            category: '日本オフショア',
            github: '#',
            live: '#',
            icon: 'laptop-code',
        },
        {
            title: '死亡保険システム',
            description:
                '日本向けオフショア開発による死亡保険システム。製造および単体テスト仕様書作成を担当。',
            highlights: [
                'Java・Bootstrapを用いた機能実装を担当',
                '企業品質基準に沿った単体テスト仕様書を作成',
                '日本プロジェクト（オフショア）・9名体制（2025年3月～4月）',
            ],
            tags: ['Java', 'JavaScript', 'HTML', 'CSS', 'Bootstrap'],
            period: '2025年3月 ～ 2025年4月',
            duration: '2ヶ月',
            teamSize: '9名',
            role: 'プログラマー / メンバー',
            phases: ['製造・開発', '単体テスト'],
            category: '日本オフショア',
            github: '#',
            live: '#',
            icon: 'globe',
        },
        {
            title: '糖尿病保険システム',
            description:
                '日本向けオフショア開発による糖尿病保険システム。業務研修および総合テスト実施を中心に担当。',
            highlights: [
                '保険ドメインの研修および総合テスト実施を担当',
                '設計からテストまで日本チームと連携して進行',
                '日本プロジェクト（オフショア）・7名体制（2025年1月～2026年2月）',
            ],
            tags: ['Java', 'JavaScript', 'HTML', 'CSS', 'Bootstrap'],
            period: '2025年1月 ～ 2026年2月',
            duration: '1年1ヶ月',
            teamSize: '7名',
            role: 'プログラマー / メンバー',
            phases: ['基本設計', '製造・開発', '単体テスト', '総合テスト'],
            category: '日本オフショア',
            github: '#',
            live: '#',
            icon: 'laptop-code',
        },
        {
            title: '店舗EODシステム',
            description:
                'コンビニエンスストアの終業時データ集計システム。Excelエクスポート機能および損害・紛失品に対する罰金計算機能を搭載。',
            highlights: [
                '終業時データ集計画面および業務フローを実装',
                'Excelエクスポート・損害／紛失品の罰金計算機能を開発',
                '顧客向けプロジェクト・3名体制（2024年10月～12月）',
            ],
            tags: ['React.js', 'Tailwind CSS', 'Java', 'Excel出力'],
            period: '2024年10月 ～ 2024年12月',
            duration: '3ヶ月',
            teamSize: '3名',
            role: 'プログラマー / メンバー',
            phases: ['製造・開発'],
            category: 'フロントエンド',
            github: '#',
            live: '#',
            icon: 'store',
        },
        {
            title: 'ホテル管理＆POSシステム',
            description:
                '滞在プランや部屋タイプを備えたホテル予約サイトおよび、部屋割り当て・料金計算・店頭予約POSに対応するスタッフ用デスクトップアプリ。',
            highlights: [
                '部屋割り当て・料金計算・予約管理機能を実装',
                'Electron.jsを用い店舗用POSステーションをアプリ化',
                '顧客向けプロジェクト・4名体制（2024年4月～8月）',
            ],
            tags: ['React.js', 'Electron.js', 'Tailwind CSS', 'Java'],
            period: '2024年4月 ～ 2024年8月',
            duration: '4ヶ月',
            teamSize: '4名',
            role: 'プログラマー / メンバー',
            phases: ['製造・開発'],
            category: 'フロントエンド',
            github: '#',
            live: '#',
            icon: 'store',
        },
        {
            title: 'オンライン書店システム（Panora Myanmar）',
            description:
                'カテゴリ別表示、ウィッシュリスト、PDFプレビュー、ショッピングカートを備えたオンライン書店システム。',
            highlights: [
                '書籍カテゴリ表示・ウィッシュリスト・カート機能を実装',
                'PDFプレビュー機能の開発およびテストを実施',
                '公開中のオンライン書店・4名体制（2023年9月～12月）',
            ],
            tags: ['Next.js', 'Tailwind CSS', 'Flutter', 'Java'],
            image: '/assets/panora-bookstore.jpg',
            period: '2023年9月 ～ 2023年12月',
            duration: '3ヶ月',
            teamSize: '4名',
            role: 'プログラマー / メンバー',
            phases: ['製造・開発', '保守・サポート'],
            category: 'フロントエンド',
            github: '#',
            live: 'https://www.panoramyanmar.com/',
            icon: 'book',
        },
        {
            title: '学習管理プラットフォーム (LMS)',
            description:
                '個人・企業登録に対応する学習プラットフォーム。ニュースフィード、動画ストリーミング、クイズ・課題提出、証明書発行機能を搭載。',
            highlights: [
                'コース管理・動画再生・クイズ・課題提出機能を実装',
                'テスト自動評価およびPDF修了証書生成機能を開発',
                '顧客向けプロジェクト・10名体制（2023年5月～2024年10月）',
            ],
            tags: ['Next.js', 'Tailwind CSS', 'Flutter', 'Java'],
            image: '/assets/lms-platform.jpg',
            period: '2023年5月 ～ 2024年10月',
            duration: '1年5ヶ月',
            teamSize: '10名',
            role: 'プログラマー / メンバー',
            phases: ['製造・開発', 'テスト', '保守・サポート'],
            category: 'フロントエンド',
            github: '#',
            live: '#',
            icon: 'graduation-cap',
        },
        {
            title: 'HRアシストシステム',
            description:
                'HRおよび従業員データ管理、位置情報チェックイン／アウト、給与計算、アナウンスカレンダーを備えた勤怠記録システム。',
            highlights: [
                '従業員データ・勤怠打刻・給与計算画面を実装',
                '社内アナウンスカレンダー機能を構築',
                '社内プロジェクト・4名体制（2023年3月～4月）',
            ],
            tags: ['React.js', 'Tailwind CSS', 'Flutter', 'Java'],
            period: '2023年3月 ～ 2023年4月',
            duration: '2ヶ月',
            teamSize: '4名',
            role: 'プログラマー / メンバー',
            phases: ['製造・開発'],
            category: 'フロントエンド',
            github: '#',
            live: '#',
            icon: 'users-cog',
        },
    ],
};
