export const DATA = {
    "developer_profile": {
        "first_name": "Abdulaziz",
        "last_name": "Kedir",
        "title": "Full Stack Developer",
        "sub_title": "MERN & Laravel Specialist",
        "bio": "I'm a passionate Full-Stack Developer specializing in Laravel and React, dedicated to building modern, responsive, and user-centered web applications. I enjoy turning complex ideas into clean, efficient, and scalable digital solutions that create real value for users.\n\nWith a strong foundation in web development and a continuous drive to learn, I am always exploring new technologies and best practices to improve my craft. My experience includes developing complete web applications from concept to deployment, focusing on performance, usability, and maintainable code.\n\nBeyond technical skills, I am known for being disciplined, detail-oriented, and committed to delivering high-quality results. I approach every project with curiosity, creativity, and a problem-solving mindset. Whether working independently or as part of a team, I strive to build meaningful products that make a lasting impact.\n\nMy goal is to grow into a world-class software engineer while helping businesses and individuals bring their ideas to life through technology.",
        "metrics": [
            { "value": "BSc", "label": "Computer Science Degree(2022-2026) -St.Mary Univesity" },
            { "value": "Full Stack", "label": "Stack Mastery" },
            { "value": "5+", "label": "Production-Ready Applications" }
        ],
        "contact": {
            "email": "abdu732a@gmail.com",
            "phone": "+251936806987",
            "github": "https://github.com/Abdu732a",
            "linkedin": "https://www.linkedin.com/in/abdulaziz-kedir-aa730629b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
        }
    },
    "skills": {
        "Frontend": ["React.js", "JavaScript (ES6+)", "Tailwind CSS", "HTML5/CSS3"],
        "Backend": ["PHP", "Laravel", "Node.js", "Express.js"],
        "Databases": ["MongoDB", "MySQL"],
        "Tools": ["Git", "GitHub", "REST APIs"]
    },
    "featured_projects": [
        {
            "id": "melegna-pos",
            "title": "Melegna POS — Offline-First Restaurant & Café Point-of-Sale System",
            "stack_type": "Mobile App / Full-Stack POS",
            "categories": ["Mobile App", "Full-Stack"],
            "images": [
                "/images/melegna1.png",
                "/images/melegna2.png",
                "/images/melegna3.png",
                "/images/melegna4.png"
            ],
            "summary": "A zero-downtime, offline-first POS and waiter ordering system engineered for cafés and restaurants. Built with React Native (Expo), local SQLite, Node.js, and MongoDB to keep orders, kitchen tickets, and thermal receipt printing running smoothly even during internet or power outages.",
            "features": [
                "Offline-first local SQLite engine with automatic cloud sync",
                "Waiter tablet/mobile ordering & bill splitting",
                "Direct thermal receipt printing & role-based access control"
            ],
            "highlights": [
                {
                    "title": "Problem & Business Impact",
                    "description": "Eliminates order bottlenecks, lost paper tickets, and internet downtime losses for busy cafés and restaurants by empowering waiters and cashiers to take orders, split bills, and print receipts instantaneously without waiting on cloud connectivity."
                },
                {
                    "title": "Offline-First Local SQLite + Cloud Sync",
                    "description": "Persists active tables, menu items, and daily transactions locally via SQLite for zero-latency performance, automatically syncing sales analytics and inventory data to a Node.js/Express and MongoDB backend whenever connectivity is available."
                },
                {
                    "title": "Waiter Ordering & Thermal Receipt Printing",
                    "description": "Streamlines floor-to-kitchen communication with fast tablet/mobile order entry, role-based access control, daily sales summaries, and direct thermal receipt printer integration."
                }
            ],
            "tech_stack": ["React Native", "Expo", "TypeScript", "SQLite", "Node.js", "Express", "MongoDB"],
            "download_link": "https://t.me/abdu_apps/8",
            "cta_label": "Download App (APK)",
            "github_link": "https://github.com/Abdu732a/melegna"
        },
        {
            "id": "subtrack",
            "title": "subtrack — Offline-First Subscription & Bill Renewal Tracker",
            "stack_type": "Mobile App / FinTech",
            "categories": ["Mobile App", "FinTech"],
            "images": [
                "/images/sub1.jpg",
                "/images/sub2.jpg",
                "/images/sub3.jpg",
                "/images/sub4.jpg"
            ],
            "summary": "A fast, 100% privacy-focused mobile finance app built with React Native (Expo SDK 54) and TypeScript. Tracks recurring bills, local telecom packages, and global subscriptions with zero cloud dependency, instant English/Amharic/Arabic (RTL) switching, biometric lock, and encrypted backups.",
            "features": [
                "100% offline-first privacy with AsyncStorage persistence",
                "Instant English, Amharic (አማርኛ) & Arabic (RTL) switching",
                "Biometric lock, smart renewal alerts & encrypted backups"
            ],
            "highlights": [
                {
                    "title": "100% Offline-First Privacy Architecture",
                    "description": "Eliminates mandatory sign-ups, cloud tracking, and internet reliance by persisting all financial records directly on-device via AsyncStorage with zero-latency startup."
                },
                {
                    "title": "Multilingual Localization & Dynamic RTL Engine",
                    "description": "Full on-the-fly interface translation across English, Amharic (አማርኛ), and Arabic (العربية), automatically adapting I18nManager layout direction and alignment for native Right-to-Left (RTL) rendering."
                },
                {
                    "title": "Biometric Security & Smart Renewal Alerts",
                    "description": "Protects personal expense totals behind native Fingerprint / Face ID authentication (expo-local-authentication) and schedules offline local push alerts (expo-notifications) before due dates to prevent unwanted renewals."
                },
                {
                    "title": "Normalized Monthly Cost Engine & 1-Tap Encrypted Backups",
                    "description": "Automatically converts monthly and yearly cycles into a clear Estimated Monthly Total, includes quick-add templates (e.g., local broadband, AI tools, rent, utilities), and supports portable encrypted JSON/CSV export and restore."
                }
            ],
            "tech_stack": ["React Native", "Expo SDK 54", "TypeScript", "Expo Router", "AsyncStorage", "i18n / RTL", "EAS Build"],
            "download_link": "https://t.me/abdu_apps/5",
            "cta_label": "Download App (APK)",
            "github_link": "https://github.com/Abdu732a/subtrack"
        },
        {
            "id": "hudhud-printing-platform",
            "title": "Hudhud Printer House  App",
            "stack_type": "MERN Stack",
            "categories": ["Full-Stack"],
            "images": [
                "/images/hudhud3.png",
                "/images/hudhud4.png",
                "/images/hudhud1.png",
                "/images/hudhud2.png"
            ],
            "summary": "An automated web order management and customer service platform built for a commercial printing business, featuring real-time order tracking,  and an intelligent customer support chatbot.",
            "features": [
                "Interactive order placement & real-time status tracking",
                "Automated customer service AI chatbot for print inquiries",
                "Administrative dashboard for service & order management"
            ],
            "highlights": [
                {
                    "title": "Interactive Order Management",
                    "description": "Streamlines commercial print orders from submission to completion with real-time status tracking for customers and staff."
                },
                {
                    "title": "AI Customer Support Chatbot",
                    "description": "Handles common print inquiries, pricing questions, and order updates automatically to reduce support overhead."
                },
                {
                    "title": "Administrative Dashboard",
                    "description": "Centralized control panel for managing print services, updating order statuses, and monitoring customer activity."
                }
            ],
            "tech_stack": ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
            "live_link": "https://hudhud-printing.netlify.app/",
            "cta_label": "Live App",
            "github_link": "https://github.com/Abdu732a/hudhud"
        },

        {
            "id": "attendance-management-system",
            "title": "School Attendance Management App",
            "stack_type": "MERN Stack",
            "categories": ["Full-Stack"],
            "images": [
                "/images/attendance.png",
                "/images/attendance2.png",
                "/images/attendance3.png",
                "/images/attendance4.png"
            ],
            "summary": "A role-based school management platform featuring multi-language support (English & Amharic), class member assignment logic, and auto-generated student credentials.",
            "features": [
                "Role-based dashboards for Admins, Ustazs, and Students",
                "Bilingual interface supporting English and Amharic",
                "Class and member assignment with conflict-free tracking"
            ],
            "highlights": [
                {
                    "title": "Role-Based Access Dashboards",
                    "description": "Dedicated workflows and permissions for Admins, Ustazs, and Students to manage attendance and class rosters."
                },
                {
                    "title": "Bilingual Interface (English & Amharic)",
                    "description": "Seamless language switching so administrators, teachers, and students can navigate the platform comfortably."
                },
                {
                    "title": "Conflict-Free Class Assignment",
                    "description": "Automated student credential generation and structured class member assignment logic."
                }
            ],
            "tech_stack": ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs"],
            "live_link": "https://teqwamesjidmedresa.vercel.app/admin/dashboard",
            "cta_label": "Live App",
            "github_link": "https://github.com/Abdu732a/attendance"
        },
        {
            "id": "quran-mp3-streamer",
            "title": "Quran MP3 Mobile App",
            "stack_type": "React Native",
            "categories": ["Mobile App"],
            "images": [
                "/images/quran1.jpg",
                "/images/quran2.jpg",
                "/images/quran3.jpg"
            ],
            "summary": "A beautiful cross-platform mobile audio experience engineered to stream dynamic content smoothly without hardware lag or layout clipping.",
            "features": ["Edge-to-edge audio player modal", "Safe-area layout padding logic", "Hardware baseline event listeners"],
            "highlights": [
                {
                    "title": "Edge-to-Edge Audio Player",
                    "description": "Smooth, responsive audio playback modal engineered for uninterrupted streaming across Android and iOS."
                },
                {
                    "title": "Safe-Area & Hardware Event Handling",
                    "description": "Proper safe-area layout padding and hardware back-button/media event listeners to prevent UI clipping or lag."
                }
            ],
            "tech_stack": ["React Native", "Expo", "JavaScript", "Audio Streaming"],
            "live_link": "https://quran-audio.example.com",
            "cta_label": "Live App",
            "github_link": "https://github.com/Abdu732a/quran-mp3app"
        }
    ]
};