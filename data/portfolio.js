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
            'I craft beautiful, responsive and user-friendly web applications with modern technologies. Passionate about clean code, performance optimization, and creating delightful user experiences.',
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
            'モダンな技術を用いて、美しくレスポンシブなWebアプリケーションを開発しています。クリーンなコード・パフォーマンス最適化・優れたユーザー体験の創出に情熱を注いでいます。',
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
    en: {
        paragraphs: [
            {
                before: "I'm a dedicated Frontend Developer with ",
                strong: '3+ years of experience',
                after: ' building modern web applications. I specialize in React, Next.js, and TypeScript, creating seamless user interfaces that combine visual appeal and high performance.',
            },
            'My approach combines clean code practices with creative problem-solving to deliver solutions that exceed expectations. I believe in continuous learning and staying at the forefront of web technologies.',
        ],
        expertise: [
            {
                icon: 'rocket',
                title: 'Performance',
                description:
                    'Optimized, fast-loading applications with excellent Core Web Vitals scores.',
            },
            {
                icon: 'users',
                title: 'Collaboration',
                description:
                    'Strong communicator who thrives in agile teams and cross-functional projects.',
            },
        ],
    },
    ja: {
        paragraphs: [
            {
                before: 'React・Next.js・TypeScriptを専門とする、',
                strong: '3年以上の実務経験',
                after: 'を持つフロントエンドエンジニアです。視覚的に優れ、高パフォーマンスなUIの設計・構築を得意としています。',
            },
            'クリーンなコードとクリエイティブな問題解決を組み合わせ、期待を超えるソリューションを提供します。継続的な学習とWeb技術の最前線を追い続けることを大切にしています。',
        ],
        expertise: [
            {
                icon: 'rocket',
                title: 'パフォーマンス',
                description:
                    'Core Web Vitalsに優れた、高速で最適化されたアプリケーションを構築します。',
            },
            {
                icon: 'users',
                title: 'チームワーク',
                description:
                    'アジャイル開発チームや多部署横断プロジェクトで力を発揮するコミュニケーターです。',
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
                { name: 'JavaScript', tier: 'core' },
                { name: 'HTML5 / CSS3', tier: 'core' },
                { name: 'TypeScript', tier: 'production' },
                { name: 'Java', tier: 'production' },
                { name: 'Python', tier: 'familiar' },
            ],
        },
        {
            icon: 'layers',
            title: 'Frameworks & Libraries',
            skills: [
                { name: 'React', tier: 'core' },
                { name: 'Next.js', tier: 'core' },
                { name: 'Tailwind CSS', tier: 'production' },
                { name: 'Redux', tier: 'production' },
                { name: 'Vue.js', tier: 'familiar' },
            ],
        },
    ],
    ja: [
        {
            icon: 'code',
            title: '言語',
            skills: [
                { name: 'JavaScript', tier: 'core' },
                { name: 'HTML5 / CSS3', tier: 'core' },
                { name: 'TypeScript', tier: 'production' },
                { name: 'Java', tier: 'production' },
                { name: 'Python', tier: 'familiar' },
            ],
        },
        {
            icon: 'layers',
            title: 'フレームワーク・ライブラリ',
            skills: [
                { name: 'React', tier: 'core' },
                { name: 'Next.js', tier: 'core' },
                { name: 'Tailwind CSS', tier: 'production' },
                { name: 'Redux', tier: 'production' },
                { name: 'Vue.js', tier: 'familiar' },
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
            year: '2026',
            description:
                'National IT engineer standard exam in Asian regions (ITPEC) verifying fundamental knowledge of software engineering, algorithms, and system design.',
        },
        {
            icon: 'languages',
            title: 'Japanese Language Proficiency Test (JLPT) N3',
            issuer: 'Japan Educational Exchanges and Services / Japan Foundation',
            year: '2024',
            description:
                'Certified capability to understand Japanese used in everyday and workplace contexts.',
        },
        {
            icon: 'globe',
            title: 'AOTS Technology Training Certification',
            issuer: 'The Association for Overseas Technical Cooperation (AOTS) Japan',
            year: '2025',
            description:
                'Completed onsite technical training in Miyazaki, Japan, focusing on agile development and system modernization.',
        },
        {
            icon: 'award',
            title: 'React Developer Certification',
            issuer: 'Digital Base',
            year: '2023',
            description:
                'Awarded upon successful completion of the intensive React development internship program, leading to conversion and promotion to a full-time React Developer role.',
        },
        {
            icon: 'certificate',
            title: 'React - The Complete Guide',
            issuer: 'Udemy',
            year: '2023',
            description:
                'Comprehensive React course including Hooks, Redux, Next.js, and React Router.',
        },
        {
            icon: 'medal',
            title: 'Code Yourself! An Introduction to Programming',
            issuer: 'Coursera',
            year: '2020',
            description:
                'Introduction to programming course authorized by the University of Edinburgh.',
        },
    ],
    ja: [
        {
            icon: 'laptop-code',
            title: '基本情報技術者試験 (FE)',
            issuer: 'ミャンマーコンピュータフェデレーション (MCF) / ITPEC',
            year: '2026年',
            description:
                'アジア共通統一試験（ITPEC）における、ソフトウェアエンジニアリング、アルゴリズム、システム設計の基礎能力を証明する国家試験。',
        },
        {
            icon: 'languages',
            title: '日本語能力試験 (JLPT) N3',
            issuer: '国際交流基金 / 日本国際教育支援協会',
            year: '2024年',
            description:
                '日常的な場面およびビジネスの現場で使われる基本的な日本語を理解できることを認定。',
        },
        {
            icon: 'globe',
            title: 'AOTS実務技術研修修了証',
            issuer: '一般社団法人海外技術者研修協会 (AOTS)',
            year: '2025年',
            description:
                '日本現地（宮崎県）にてシステムモダナイゼーション・アジャイル開発の実務者研修プログラム修了。',
        },
        {
            icon: 'award',
            title: 'Reactデベロッパー認定',
            issuer: 'Digital Base',
            year: '2023年',
            description:
                '実践的React開発インターンシッププログラム修了時に授与。この実績評価により、正社員（React開発エンジニア）として登用されました。',
        },
        {
            icon: 'certificate',
            title: 'React - 完全ガイド',
            issuer: 'Udemy',
            year: '2023年',
            description: 'Hooks・Redux・Next.js・React Routerを含む包括的なReactコース修了証。',
        },
        {
            icon: 'medal',
            title: 'Code Yourself! プログラミング入門',
            issuer: 'Coursera',
            year: '2020年',
            description: 'エジンバラ大学公認のプログラミング入門コース修了証。',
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
            { number: '3+', label: 'Years Exp.' },
            { number: '6+', label: 'Real Projects' },
            { number: '2', label: 'Countries Worked' },
            { number: 'JLPT N3', label: 'Language Level' },
        ],
        ja: [
            { number: '3年以上', label: '実務経験' },
            { number: '6件以上', label: '開発実績' },
            { number: '2ヶ国', label: '勤務経験国' },
            { number: 'JLPT N3', label: '日本語レベル' },
        ],
    },
    en: [
        {
            company: 'Global Innovation Consulting (GIC) Inc.',
            role: 'IT Programmer',
            location: 'Yangon, Myanmar',
            period: 'Jan 2025 – Feb 2026',
            description:
                'Developed and modernized client-facing web portals, ensuring top-tier code quality and integration.',
            highlights: [
                'Successfully modernized and implemented features for 4+ client-facing insurance websites using Java and Bootstrap.',
                'Planned and performed unit and integration testing pipelines aligning with strict Japanese enterprise standards.',
                'Collaborated in a cross-cultural environment, adapting to Japanese business workflows and methodologies.',
            ],
        },
        {
            company: 'GIC Japan / AOTS Training Program',
            role: 'Trainee Programmer',
            location: 'Miyazaki, Japan',
            period: '2025 (4 months intensive)',
            description:
                'Selected for a specialized tech training program in Japan, focusing on modern enterprise architectures.',
            highlights: [
                'Studied transition pipelines for legacy codebases (COBOL, RPG, LANSA) to modern web systems.',
                'Studied cloud deployment basics on AWS and rapid application building using GeneXus.',
                'Experienced authentic Japanese workplace workflows and team dynamics directly.',
            ],
        },
        {
            company: 'Digital Base IT Company',
            role: 'React Developer',
            location: 'Mandalay, Myanmar / Yangon, Myanmar',
            period: 'Feb 2023 – Dec 2024',
            description:
                'Owned client-side modular architectures and frontend system integrations for high-performance applications.',
            highlights: [
                'Engineered key LMS elements, including an automated exam evaluation engine and dynamic PDF certificate generation.',
                'Built fully responsive layouts and order workflows for an online bookstore.',
                'Packaged an e-commerce dashboard as a cross-platform desktop tool using Electron.js with Excel reporting.',
            ],
        },
    ],
    ja: [
        {
            company: 'Global Innovation Consulting (GIC) 株式会社',
            role: 'ITプログラマー',
            location: 'ヤンゴン、ミャンマー',
            period: '2025年1月 ～ 2026年2月',
            description:
                'クライアント企業向けシステム開発ポータルサイトの構築・移行、およびテスト設計とコーディングを担当。',
            highlights: [
                'Java、Bootstrapを用い、日本企業向けの保険関連ポータルサイト（4サイト以上）のモダン化を担当。',
                '詳細な単体・結合テストプロセスを設計・実施し、日本の厳しいエンタープライズ品質基準を満たしました。',
                '日本チームとの直接的な連携を通じ、日本のビジネスマナーや開発フローに適応して業務を進めました。',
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
                'COBOLやRPGといったレガシープログラムから、モダンなWebシステムへの移行プロセスを習得。',
                'AWSによるクラウド基盤設計の基礎、およびGeneXusを用いたローコードでの高速開発手法を学習。',
                '日本の現場におけるプロジェクト管理、チームコラボレーション、専門的なプロセスを実践しました。',
            ],
        },
        {
            company: 'Digital Base IT Company',
            role: 'React開発エンジニア',
            location: 'マンダレー / ヤンゴン、ミャンマー',
            period: '2023年2月 ～ 2024年12月',
            description:
                '専任フロントエンドデベロッパーとして、システム基本設計・API連携・ステート管理等を担当。',
            highlights: [
                '学習管理システム(LMS)において、テスト自動評価エンジンと動的なPDF修了証書生成機能を開発。',
                'オンライン書店のカート設計、チェックアウトフローおよびレスポンシブデザインの実装。',
                'Electron、Chart.js、Excel出力モジュールを用い、店舗オーナー向け店舗管理ダッシュボードアプリをパッケージ開発。',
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
                value: 'Hlaing, Yangon',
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
                value: 'ヤンゴン、ミャンマー',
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
        tagline: 'Building beautiful web experiences, one pixel at a time.',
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
        tagline: '一ピクセルずつ、美しいWeb体験を築いています。',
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
        },
        ja: {
            project: '制作実績',
            highlights: '主な開発内容',
            sourceCode: 'ソースコードを見る',
            liveDemo: 'プロジェクトを見る',
            privateBadge: '非公開 / 業務案件',
            inProgress: '開発中',
        },
    },
    en: [
        {
            title: 'Dental Clinic Booking & Admin Platform',
            description:
                'A dual-app dental clinic platform combining a patient-facing appointment booking web app (Next.js + TypeScript) and a staff administration portal (React + Vite + Ant Design), backed by a live REST API.',
            highlights: [
                'Patient booking flow with TanStack Query, Zustand, and FCM push alerts',
                'Staff admin portal with role-based auth and appointment management',
                'Integrated with a live Dental Management REST API',
            ],
            tags: [
                'Next.js',
                'TypeScript',
                'React Query',
                'Zustand',
                'Ant Design',
                'Tailwind CSS',
                'Firebase FCM',
            ],
            github: '#',
            live: '#',
            status: 'in-progress',
            icon: 'calendar-check',
        },
        {
            title: 'Learning Management System (LMS)',
            description:
                'A comprehensive platform for course, user, and content management, featuring a dedicated admin portal, automated exam evaluation, and dynamic certification issuance.',
            highlights: [
                'Course, user, and content management',
                'Automated exam evaluation',
                'Dynamic PDF certificate generation',
            ],
            tags: ['React', 'Next.js', 'Redux', 'REST API'],
            github: '#',
            live: '#',
            icon: 'graduation-cap',
        },
        {
            title: 'Online Book Shop',
            description:
                'A fully responsive online bookstore with an interactive catalog, search system, shopping cart manager, and integrated order handling.',
            highlights: [
                'Interactive book catalog and search',
                'Shopping cart and checkout flow',
                'Responsive layouts across devices',
            ],
            tags: ['React', 'CSS Modules', 'Responsive Layout'],
            github: '#',
            live: '#',
            icon: 'book',
        },
        {
            title: 'HR Administration System',
            description:
                'Internal enterprise portal for employee and department organization, automated payroll calculation, and interactive event calendar module.',
            highlights: [
                'Employee and department management',
                'Automated payroll calculations',
                'Interactive events calendar',
            ],
            tags: ['React', 'Next.js', 'State Management'],
            github: '#',
            live: '#',
            icon: 'users-cog',
        },
        {
            title: 'E-commerce Admin Portal',
            description:
                'A packaged cross-platform desktop management application featuring bulk processing tools, analytical charts, and automated Excel reporting systems.',
            highlights: [
                'Cross-platform desktop app with Electron',
                'Interactive sales charts',
                'Excel-based reporting',
            ],
            tags: ['Electron.js', 'React', 'Chart.js', 'Excel Export'],
            github: '#',
            live: '#',
            icon: 'store',
        },
    ],
    ja: [
        {
            title: '歯科クリニック予約・管理プラットフォーム',
            description:
                '患者向けの予約Webアプリ（Next.js・TypeScript）とスタッフ向け管理ポータル（React・Vite・Ant Design）で構成される歯科クリニック向けシステム。本番REST APIと連携して開発中。',
            highlights: [
                'TanStack Query・Zustand・FCMプッシュ通知による患者向け予約・通知機能',
                'スタッフ認証および予約・診療管理を行う管理ポータル',
                '歯科管理REST APIとのフロントエンド統合',
            ],
            tags: [
                'Next.js',
                'TypeScript',
                'React Query',
                'Zustand',
                'Ant Design',
                'Tailwind CSS',
                'Firebase FCM',
            ],
            github: '#',
            live: '#',
            status: 'in-progress',
            icon: 'calendar-check',
        },
        {
            title: '学習管理システム (LMS)',
            description:
                'コース・ユーザー・教材コンテンツ管理を統合した学習プラットフォーム。専用管理者ポータル、テストの自動評価システム、証明書の動的PDF生成機能を実装。',
            highlights: [
                'コース・ユーザー・教材コンテンツ管理',
                'テストの自動評価',
                'PDF修了証書の動的生成',
            ],
            tags: ['React', 'Next.js', 'Redux', 'REST API'],
            github: '#',
            live: '#',
            icon: 'graduation-cap',
        },
        {
            title: 'オンライン書店',
            description:
                'インタラクティブな書籍検索、カート管理、注文処理フローを実装した、完全モバイルレスポンシブ対応のオンライン書店ECサイト。',
            highlights: [
                'インタラクティブな書籍カタログと検索',
                'ショッピングカートと購入フロー',
                '各デバイスに対応したレスポンシブデザイン',
            ],
            tags: ['React', 'CSS Modules', 'モバイルレスポンシブ'],
            github: '#',
            live: '#',
            icon: 'book',
        },
        {
            title: '人事労務管理システム',
            description:
                '社員・部署等の組織データ管理、月次給与計算の自動化、社内アナウンス・カレンダー表示を統合した社内向け管理ポータルサイト。',
            highlights: [
                '社員・部署の管理',
                '給与計算の自動化',
                'インタラクティブな社内カレンダー',
            ],
            tags: ['React', 'Next.js', 'ステート管理'],
            github: '#',
            live: '#',
            icon: 'users-cog',
        },
        {
            title: 'Eコマースデスクトップ管理ツール',
            description:
                'Electronを用いてデスクトップアプリ化された店舗用管理ポータル。大量データの一括バッチ処理、売上チャート、Excel出力によるレポート機能を搭載。',
            highlights: [
                'Electronによるクロスプラットフォームアプリ',
                'インタラクティブな売上チャート',
                'Excelレポートの出力',
            ],
            tags: ['Electron.js', 'React', 'Chart.js', 'Excel出力'],
            github: '#',
            live: '#',
            icon: 'store',
        },
    ],
};
