export const DATA = {
    "developer_profile": {
        "first_name": "Abdulaziz",
        "last_name": "Kedir",
        "title": "Full-Stack Web & Mobile Software Developer",
        "sub_title": "React • Next.js • TypeScript • React Native (Expo) • Node.js",
        "headline": "Building reliable, offline-first, and scalable web & mobile applications.",
        "subheadline": "Full-Stack Web & Mobile Software Developer crafting fast, resilient products with React, Next.js, TypeScript, React Native (Expo), and Node.js.",
        "proof_pills": [
            "Web + Mobile",
            "Offline-First Architecture",
            "BSc Computer Science (2022–2026)"
        ],
        "experience": [
            {
                "role": "Full-Stack & Mobile Engineer",
                "period": "2023 — Present",
                "org": "Independent & Client Production Builds",
                "points": [
                    "Shipped offline-first React Native (Expo) apps with local SQLite, AsyncStorage, biometric auth, and thermal printing.",
                    "Architected MERN & Laravel full-stack platforms with role-based dashboards, bilingual/RTL UX, and real-time tracking."
                ]
            },
            {
                "role": "BSc in Computer Science",
                "period": "2022 — 2026",
                "org": "St. Mary's University",
                "points": [
                    "Core focus on software engineering, database systems, distributed sync patterns, and human-centered UI architecture."
                ]
            }
        ],
        "metrics": [
            { "value": "5+", "label": "Production Apps" },
            { "value": "Web + Mobile", "label": "Cross-Platform" },
            { "value": "Offline-First", "label": "Resilient Sync" }
        ],
        "contact": {
            "email": "abdu732a@gmail.com",
            "phone": "+251936806987",
            "github": "https://github.com/Abdu732a",
            "linkedin": "https://www.linkedin.com/in/abdulaziz-kedir-aa730629b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
            "telegram": "https://t.me/abduz2"
        }
    },
    "capabilities": [
        {
            "title": "Frontend & Mobile UI",
            "tag": "01 // UI ENGINEERING",
            "description": "Responsive web interfaces and native-feel cross-platform mobile apps with accessible, smooth motion.",
            "items": ["React", "Next.js", "React Native", "TypeScript", "Tailwind CSS", "Framer Motion"]
        },
        {
            "title": "Backend & APIs",
            "tag": "02 // SERVER & DATA",
            "description": "Structured REST APIs, role-based access control, and reliable relational & document databases.",
            "items": ["Node.js", "Express.js", "Laravel", "PHP", "MongoDB", "MySQL", "REST APIs"]
        },
        {
            "title": "Offline-First & Integrations",
            "tag": "03 // RESILIENT SYSTEMS",
            "description": "Zero-downtime local persistence, background sync, localization, and hardware/device integrations.",
            "items": ["SQLite", "AsyncStorage", "Background Sync", "Biometric Auth", "Thermal Printing", "EAS Build"]
        }
    ],
    "featured_projects": [
        {
            "id": "melegna-pos",
            "title": "Melegna POS",
            "subtitle": "Offline-First Restaurant & Café Point-of-Sale System",
            "category": "Mobile Apps",
            "device": "tablet",
            "featured": true,
            "outcome_tag": "Zero-Downtime POS",
            "images": [
                "/images/melegna1.png",
                "/images/melegna2.png",
                "/images/melegna3.png",
                "/images/melegna4.png"
            ],
            "summary": "Offline-first café & restaurant POS and waiter ordering app with local SQLite, cloud sync, and thermal receipt printing.",
            "what_it_solves": "Eliminates order bottlenecks, lost paper tickets, and internet downtime losses during peak café and restaurant service.",
            "architecture_ux": [
                "Zero-downtime offline-first workflow using local SQLite so orders and receipts keep moving during network drops.",
                "Automatic background sync to Node.js/Express & MongoDB when connectivity returns.",
                "Fast waiter ordering UX, bill splitting, daily sales visibility, and direct thermal receipt printer support."
            ],
            "tech_stack": ["React Native", "Expo", "TypeScript", "SQLite", "Node.js", "Express", "MongoDB"],
            "ad_callouts": [
                { "icon": "sync", "color": "emerald", "title": "Offline ↔ Online", "micro": "SQLite + Cloud Sync", "motionType": "offlineSync" },
                { "icon": "globe", "color": "blue", "title": "2 Languages", "micro": "EN / አማ Ready" },
                { "icon": "printer", "color": "coral", "title": "Thermal Receipts", "micro": "Instant Kitchen Tickets" },
                { "icon": "receipt", "color": "violet", "title": "Waiter Ordering", "micro": "Fast Table & Bill Split" }
            ],
            "download_link": "https://t.me/abdu_apps/8",
            "github_link": "https://github.com/Abdu732a/melegna"
        },
        {
            "id": "subtrack",
            "title": "subtrack",
            "subtitle": "Offline-First Subscription & Bill Renewal Tracker",
            "category": "Mobile Apps",
            "device": "iphone",
            "featured": true,
            "outcome_tag": "100% On-Device Privacy",
            "images": [
                "/images/sub1.jpg",
                "/images/sub2.jpg",
                "/images/sub3.jpg",
                "/images/sub4.jpg"
            ],
            "summary": "100% offline-first subscription & bill tracker with English, Amharic & Arabic (RTL), biometric lock, and encrypted backups.",
            "what_it_solves": "Removes cloud tracking and mandatory sign-ups while preventing surprise recurring bill and telecom renewals.",
            "architecture_ux": [
                "Zero-cloud on-device storage via AsyncStorage for instant startup and complete financial privacy.",
                "Dynamic localization across English, Amharic (አማርኛ), and Arabic (العربية) with automatic RTL (I18nManager) layout adaptation.",
                "Native biometric lock (expo-local-authentication), local renewal alerts (expo-notifications), monthly cost normalization, and 1-tap encrypted JSON/CSV backup & restore."
            ],
            "tech_stack": ["React Native", "Expo SDK 54", "TypeScript", "Expo Router", "AsyncStorage", "i18n / RTL", "EAS Build"],
            "ad_callouts": [
                { "icon": "bell", "color": "amber", "title": "Smart Renewal Alerts", "micro": "Local Due Reminders", "motionType": "bellRing" },
                { "icon": "globe", "color": "sky", "title": "EN / አማ / العربية", "micro": "Dynamic RTL Layout" },
                { "icon": "shield", "color": "emerald", "title": "100% Offline Privacy", "micro": "Zero Cloud Tracking" },
                { "icon": "fingerprint", "color": "violet", "title": "Biometric Lock", "micro": "Fingerprint & Face ID" },
                { "icon": "key", "color": "teal", "title": "1-Tap Encrypted Backup", "micro": "JSON / CSV Export" }
            ],
            "download_link": "https://t.me/abdu_apps/5",
            "github_link": "https://github.com/Abdu732a/subtrack"
        },
        {
            "id": "hudhud-printing-platform",
            "title": "Hudhud Printing House",
            "subtitle": "Commercial Print Order & AI Support Platform",
            "category": "Web & Full-Stack",
            "device": "pc",
            "featured": false,
            "outcome_tag": "Automated Order Flow",
            "images": [
                "/images/hudhud3.png",
                "/images/hudhud4.png",
                "/images/hudhud1.png",
                "/images/hudhud2.png"
            ],
            "summary": "Automated web order management and customer service platform with real-time tracking and an AI support chatbot.",
            "what_it_solves": "Replaces manual phone/walk-in print quoting and status follow-ups with self-serve order tracking and instant answers.",
            "architecture_ux": [
                "Interactive print order placement with real-time production status tracking.",
                "Automated AI customer support chatbot for instant pricing and service inquiries.",
                "Administrative dashboard for managing print services, queues, and order updates."
            ],
            "tech_stack": ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
            "ad_callouts": [
                { "icon": "bot", "color": "violet", "title": "AI Print Assistant", "micro": "Instant Print Quoting" },
                { "icon": "radar", "color": "emerald", "title": "Live Tracking", "micro": "Real-Time Order Status" },
                { "icon": "layers", "color": "blue", "title": "Admin Queue", "micro": "Service & Job Control" },
                { "icon": "zap", "color": "amber", "title": "Self-Serve Flow", "micro": "Zero Manual Follow-Up" }
            ],
            "live_link": "https://hudhud-printing.netlify.app/",
            "github_link": "https://github.com/Abdu732a/hudhud"
        },
        {
            "id": "attendance-management-system",
            "title": "School Attendance Platform",
            "subtitle": "Role-Based Bilingual Academic Management System",
            "category": "Web & Full-Stack",
            "device": "pc",
            "featured": false,
            "outcome_tag": "Bilingual RBAC",
            "images": [
                "/images/attendance.png",
                "/images/attendance2.png",
                "/images/attendance3.png",
                "/images/attendance4.png"
            ],
            "summary": "Role-based school management platform with English & Amharic support, class assignment logic, and auto-generated credentials.",
            "what_it_solves": "Streamlines attendance tracking and roster management across admins, instructors, and students without scheduling conflicts.",
            "architecture_ux": [
                "Dedicated role-based dashboards for Admins, Ustazs, and Students.",
                "Bilingual English & Amharic interface for accessible school-wide adoption.",
                "Conflict-free class member assignment and automated student credential generation."
            ],
            "tech_stack": ["React", "Node.js", "Express", "MongoDB", "REST APIs"],
            "ad_callouts": [
                { "icon": "users", "color": "blue", "title": "3 Role Portals", "micro": "Admin • Ustaz • Student" },
                { "icon": "globe", "color": "emerald", "title": "Bilingual UI", "micro": "English & Amharic" },
                { "icon": "check", "color": "teal", "title": "Smart Rosters", "micro": "Conflict-Free Classes" },
                { "icon": "key", "color": "amber", "title": "Auto Credentials", "micro": "1-Click Student Setup" }
            ],
            "live_link": "https://teqwamesjidmedresa.vercel.app/admin/dashboard",
            "github_link": "https://github.com/Abdu732a/attendance"
        },
        {
            "id": "quran-mp3-streamer",
            "title": "Quran MP3 Mobile App",
            "subtitle": "Cross-Platform Streaming Audio Player",
            "category": "Mobile Apps",
            "device": "iphone",
            "featured": false,
            "outcome_tag": "Lag-Free Audio UX",
            "images": [
                "/images/quran1.jpg",
                "/images/quran2.jpg",
                "/images/quran3.jpg"
            ],
            "summary": "Cross-platform mobile audio experience engineered for smooth streaming without hardware lag or layout clipping.",
            "what_it_solves": "Delivers uninterrupted mobile audio playback with responsive edge-to-edge controls across varied Android/iOS screen sizes.",
            "architecture_ux": [
                "Edge-to-edge audio player modal with smooth playback state transitions.",
                "Safe-area layout padding logic and hardware baseline event listeners."
            ],
            "tech_stack": ["React Native", "Expo", "JavaScript", "Audio Streaming"],
            "ad_callouts": [
                { "icon": "headphones", "color": "emerald", "title": "Lag-Free Audio", "micro": "Smooth MP3 Streaming" },
                { "icon": "play", "color": "sky", "title": "Edge-to-Edge", "micro": "Full-Screen Player UX" },
                { "icon": "smartphone", "color": "violet", "title": "Safe-Area UI", "micro": "Zero Layout Clipping" },
                { "icon": "sliders", "color": "amber", "title": "Hardware Keys", "micro": "Media Control Listeners" }
            ],
            "live_link": "https://quran-audio.example.com",
            "github_link": "https://github.com/Abdu732a/quran-mp3app"
        }
    ]
};