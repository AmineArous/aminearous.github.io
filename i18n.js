const translations = {
    en: {
        // Brand & nav
        'brand': 'Amine Arous',
        'nav-story': 'Story',
        'nav-work': 'Work',
        'nav-contact': 'Contact',
        'nav-intro': 'Intro',
        'nav-featured': 'Featured',

        // Hero
        'hero-badge': 'Available for freelance · {month} {year}',
        'hero-l1': 'Quiet code.',
        'hero-l2': 'Loud impact.',
        'hero-sub': "I'm Amine Arous — a Paris-based iOS engineer with 15 years of shipping. From Accor to my own indie apps, I build products that feel right.",
        'scroll': 'SCROLL TO EXPLORE',

        // Stats
        'stat-1': 'Years shipping',
        'stat-2': 'Apps on the Store',
        'stat-3': 'Companies trusted',
        'stat-4': 'Lines of Swift',

        // Story
        'story-eyebrow': 'The story so far',
        'story-title': 'Fifteen years of',
        'story-title-em': 'shaping for mobile.',

        // Chapters (CH.01 = 2010 Smartfingers; corrected age 28)
        'ch1-title': 'First app on the Store.',
        'ch1-body': 'Smartfingers Media · Insign Group. Objective-C, an iPhone 4, and the magic of seeing your code travel in someone\'s pocket. Four years of shipping mobile apps for clients across France.',
        'ch1-details': "• Custom iPhone and iPad apps: Le Journal du Dimanche, Renault Trucks, Volvo, Pathé, Krys\n• Web services development\n• Operational ownership of several projects",

        'ch2-title': 'Retail at scale — STIME.',
        'ch2-body': "A year inside Les Mousquetaires (Intermarché) on the Drive Intermarché app for iPhone and iPad. Objective-C, CoreData, and learning what production-grade really means.",
        'ch2-details': "• Drive Intermarché app for iPhone and iPad\n• Objective-C and CoreData",

        'ch3-title': 'Solocal Group — PagesJaunes.',
        'ch3-body': "From Objective-C to Swift. From UIKit to Widgets, App Clip and Siri. As Tech Lead, I designed the new PagesJaunes app and rewrote its legacy parts — and learned to ship at scale, week after week.",
        'ch3-details': "• Tech Lead across 4 feature teams and 9 iOS developers\n• Design and development of the new PagesJaunes app, rewrite of legacy parts\n• Architecture (MVVM, TCA) and dependencies (Swift Package Manager, CocoaPods)\n• iOS 14 widget, App Clip and Siri extension to search and book appointments with professionals\n• Maintenance of the Bitrise CI/CD pipeline and custom steps\n• Unit and functional tests, A/B testing (Optimizely)\n• Led the iOS community of practice",

        'ch4-title': 'Match Group — Meetic.',
        'ch4-body': "Ten months inside the dating giant. VIPER architecture, StoreKit in-app purchases, Fastlane and Jenkins pipelines, and release manager for 8 apps.",
        'ch4-details': "• New in-app purchase features (StoreKit) to grow sales in the Meetic apps\n• New dynamic interface for the Meetic Live area\n• Release manager: submission of the 8 Meetic apps to their stores\n• Rebuilt the Meetic configuration app in SwiftUI\n• Onboarding and mentoring of new developers",

        'ch5-year': 'Since 2023',
        'ch5-title': 'Today · Senior iOS @ Accor.',
        'ch5-body': "Building the All.com app for travelers worldwide, with 6 feature teams and 16 iOS developers. SwiftUI, Swift Concurrency, Combine, GraphQL, VIP architecture. Polishing every step so booking a hotel feels effortless.",
        'ch5-details': "• Booking funnel, from the search results to the offer selection: the app's critical path\n• Adaptation to iPhone Duo, the first foldable iPhone, and its two displays\n• Liquid Glass design and accessibility across screens\n• Architecture optimisation (VIP, SOLID principles) for the 6 feature teams\n• Fixed random production crashes and memory leaks, unit tests\n• Reduced the app's size\n• New features: Deals Accor, Year in Review",

        'ch6-year': 'Since 2010',
        'ch6-title': 'Indie · {count} apps and counting.',
        'ch6-body': "After hours, I build my own apps. Games, productivity, AI experiments. It's where I stay sharp, take risks, and have fun. Every app on the App Store under my own name.",
        'ch6-details': '• {count} apps shipped solo on the App Store, from idea to release\n• On-device AI with Apple Foundation Models (YouClip, MealWise)\n• Home Screen and Lock Screen widgets with WidgetKit and App Intents (Glyphwork)\n• Football game built with SpriteKit and SceneKit (Golazo)\n• Monetisation with StoreKit 2 and AdMob',

        // Featured
        'feat-eyebrow': '★ Latest release',
        'feat-cta': 'View on App Store',
        'feat-more': 'See details',

        // Apps grid
        'work-eyebrow': 'My indie playground',
        'work-title': '{count} apps,',
        'work-title-em': 'shipped solo.',

        // Outro / footer
        'outro-l1': 'Got an iOS',
        'outro-l2': 'project in mind?',
        'outro-or': 'or find me on',
        'foot-craft': 'Crafted with care & coffee',

        // Chapter related apps labels
        'ch-related-label': 'Apps shipped during this chapter',
        'ch-download-label': 'Download',

        // Modal labels
        'modal-screenshots': 'Screenshots',
        'modal-about': 'About this app',
        'modal-features': "What's inside",
        'modal-built': 'Built with',
        'modal-stat-year': 'Year',
        'modal-stat-cat': 'Category',
        'modal-stat-by': 'Made by',
        'modal-stat-by-value': 'Solo',
        'modal-cta-store': 'View on App Store',
        'modal-close': 'Close',

        // Months (for hero badge)
        'month-1': 'January', 'month-2': 'February', 'month-3': 'March', 'month-4': 'April',
        'month-5': 'May', 'month-6': 'June', 'month-7': 'July', 'month-8': 'August',
        'month-9': 'September', 'month-10': 'October', 'month-11': 'November', 'month-12': 'December'
    },
    fr: {
        'brand': 'Amine Arous',
        'nav-story': 'Parcours',
        'nav-work': 'Apps',
        'nav-contact': 'Contact',
        'nav-intro': 'Intro',
        'nav-featured': 'À la une',

        'hero-badge': 'Disponible en freelance · {month} {year}',
        'hero-l1': 'Code discret.',
        'hero-l2': 'Impact fort.',
        'hero-sub': "Je m'appelle Amine Arous — ingénieur iOS à Paris, 15 ans à publier des apps. D'Accor à mes propres apps indé, je conçois des produits qui font juste.",
        'scroll': 'FAITES DÉFILER',

        'stat-1': 'Ans à publier',
        'stat-2': "Apps sur l'App Store",
        'stat-3': 'Entreprises de confiance',
        'stat-4': 'Lignes de Swift',

        'story-eyebrow': "L'histoire jusqu'ici",
        'story-title': 'Quinze ans à',
        'story-title-em': 'façonner pour le mobile.',

        'ch1-title': 'Première app sur le Store.',
        'ch1-body': "Smartfingers Media · Insign Group. Objective-C, un iPhone 4, et la magie de voir son code voyager dans la poche des gens. Quatre ans à publier des apps mobiles pour des clients partout en France.",
        'ch1-details': "• Applications iPhone et iPad sur mesure : Le Journal du Dimanche, Renault Trucks, Volvo, Pathé, Krys\n• Développement de web services\n• Responsabilité opérationnelle de plusieurs projets",

        'ch2-title': "Le retail à l'échelle — STIME.",
        'ch2-body': "Un an chez Les Mousquetaires (Intermarché) sur l'app Drive Intermarché pour iPhone et iPad. Objective-C, CoreData, et la découverte du vrai niveau production.",
        'ch2-details': "• Application iPhone et iPad Drive Intermarché\n• Objective-C et CoreData",

        'ch3-title': 'Groupe Solocal — PagesJaunes.',
        'ch3-body': "D'Objective-C à Swift. D'UIKit aux Widgets, à l'App Clip et à Siri. Tech lead, j'ai conçu la nouvelle app PagesJaunes et refondu ses parties legacy — et appris à livrer à grande échelle, semaine après semaine.",
        'ch3-details': "• Tech lead sur 4 feature teams et 9 développeurs iOS\n• Conception et développement de la nouvelle application PagesJaunes, refonte des parties legacy\n• Architecture (MVVM, TCA) et dépendances (Swift Package Manager, CocoaPods)\n• Widget iOS 14, App Clip et extension Siri pour la recherche et la prise de rendez-vous chez un professionnel\n• Maintenance de la chaîne CI/CD Bitrise et steps personnalisées\n• Tests unitaires et fonctionnels, tests A/B (Optimizely)\n• Animation de la communauté de pratique iOS",

        'ch4-title': 'Match Group — Meetic.',
        'ch4-body': "Dix mois chez le géant de la rencontre. Architecture VIPER, achats in-app StoreKit, pipelines Fastlane et Jenkins, et release manager de 8 applications.",
        'ch4-details': "• Nouvelles fonctionnalités d'achats in-app (StoreKit) pour augmenter les ventes dans les apps Meetic\n• Nouvelle interface dynamique de l'espace Live de Meetic\n• Release manager : soumission des 8 applications Meetic sur leurs stores\n• Refonte de l'application de configuration Meetic en SwiftUI\n• Onboarding et accompagnement des nouveaux développeurs",

        'ch5-year': 'Depuis 2023',
        'ch5-title': "Aujourd'hui · iOS Senior chez Accor.",
        'ch5-body': "Construire l'app All.com pour les voyageurs du monde entier, avec 6 feature teams et 16 développeurs iOS. SwiftUI, Swift Concurrency, Combine, GraphQL, architecture VIP. Soigner chaque étape pour que réserver un hôtel semble évident.",
        'ch5-details': "• Couloir de réservation, de la liste des résultats au choix des offres : le parcours critique de l'application\n• Adaptation à l'iPhone Duo, le premier iPhone pliable, et à ses deux écrans\n• Design Liquid Glass et accessibilité dans les écrans\n• Optimisation de l'architecture (VIP, principes SOLID) pour les 6 feature teams\n• Correction de crashs aléatoires en production et de fuites mémoire, tests unitaires\n• Réduction du poids de l'application\n• Nouvelles fonctionnalités : Deals Accor, La revue de l'année",

        'ch6-year': 'Depuis 2010',
        'ch6-title': "Indé · {count} apps, et ça continue.",
        'ch6-body': "Après le boulot, je construis mes propres apps. Jeux, productivité, expériences IA. C'est là que je teste, je prends des risques, et je m'amuse. Chaque app publiée sur l'App Store sous mon propre nom.",
        'ch6-details': "• {count} apps publiées en solo sur l'App Store, de l'idée à la mise en ligne\n• IA embarquée sur l'iPhone avec Apple Foundation Models (YouClip, MealWise)\n• Widgets d'écran d'accueil et d'écran verrouillé avec WidgetKit et App Intents (Glyphwork)\n• Jeu de foot en SpriteKit et SceneKit (Golazo)\n• Monétisation avec StoreKit 2 et AdMob",

        'feat-eyebrow': '★ Dernière sortie',
        'feat-cta': "Voir sur l'App Store",
        'feat-more': 'Voir la fiche',

        'work-eyebrow': 'Mon terrain de jeu indé',
        'work-title': '{count} apps,',
        'work-title-em': 'publiées en solo.',

        'outro-l1': 'Un projet iOS',
        'outro-l2': 'en tête ?',
        'outro-or': 'ou trouvez-moi sur',
        'foot-craft': 'Conçu avec soin et café',

        'ch-related-label': 'Apps publiées pendant ce chapitre',
        'ch-download-label': 'Télécharger',

        'modal-screenshots': "Captures d'écran",
        'modal-about': 'À propos',
        'modal-features': 'Ce qui se cache dedans',
        'modal-built': 'Construit avec',
        'modal-stat-year': 'Année',
        'modal-stat-cat': 'Catégorie',
        'modal-stat-by': 'Par',
        'modal-stat-by-value': 'Solo',
        'modal-cta-store': "Voir sur l'App Store",
        'modal-close': 'Fermer',

        'month-1': 'Janvier', 'month-2': 'Février', 'month-3': 'Mars', 'month-4': 'Avril',
        'month-5': 'Mai', 'month-6': 'Juin', 'month-7': 'Juillet', 'month-8': 'Août',
        'month-9': 'Septembre', 'month-10': 'Octobre', 'month-11': 'Novembre', 'month-12': 'Décembre'
    }
};
