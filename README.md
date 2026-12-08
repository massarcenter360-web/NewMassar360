# Massar360

Act as a Senior Full-Stack Web Developer and UI/UX Designer. Build a modern, institutional, single-page web application for **Massar Center for Research, Studies, and Policy Analysis (مركز مسار للأبحاث والدراسات وتحليل السياسات)**, inspired by the clean, authoritative, and academic aesthetic of the Policy Center for the New South (`policycenter.ma`).

### 1. Tech Stack & Architecture
- **Frontend:** Semantic HTML5, Tailwind CSS (or modern modular CSS), and Vanilla JavaScript (ES6+), structured cleanly for Firebase Hosting.
- **Backend / Form Handling:** Firebase Firestore + Firebase Trigger Email extension (or a secure serverless endpoint/Formspree-style integration) so form submissions route directly to the recipient email without ever exposing the email address in the client-side HTML/JS source code.
- **Deployment Target:** Ready to deploy via Firebase CLI (`firebase init` & `firebase deploy`) under the Google/Firebase account `massarcenter360@gmail.com`.

---

### 2. Multilingual Support & RTL/LTR Switching
- Include sleek language switcher buttons in the sticky top navigation header: **العربية (AR)** | **English (EN)** | **Français (FR)** *(Note: Structure the i18n JSON dictionary cleanly so a 4th language like Tamazight/Amazigh can be toggled on effortlessly if needed)*.
- **Default Language:** Arabic (`dir="rtl"`, `lang="ar"`).
- Switching to English or French must dynamically update all text content across the page and smoothly flip the document layout direction to `dir="ltr"`.
- **Typography:** Use *Cairo* or *IBM Plex Sans Arabic* for Arabic, paired with *Plus Jakarta Sans* or *Inter* and *Merriweather* (for editorial policy headings) in English and French.

---

### 3. Visual Identity & Design Inspiration (`policycenter.ma`)
- **Aesthetic:** Think-tank / public policy research institute style—high whitespace, crisp editorial grid layouts, subtle borders, authoritative typography, and refined micro-interactions.
- **Color Palette:** Deep Navy/Slate (`#0F2537`), Institutional Teal/Blue (`#1B6B93`), Warm Gold/Amber accent (`#D97706`), Crisp Off-White (`#F8FAFC`), and Pure White cards.
- **Logo Integration:** Place the logo at `./assets/logo.png` (I will copy my local file `C:\Users\nitro\Downloads\Telegram Desktop\MASSAR\New Massar center\logo.png` into `./assets/logo.png`). Ensure the logo renders crisply in both the header and the hero section.

---

### 4. Page Sections & Content

#### A. Header (Sticky Navigation)
- Logo on the start side (Right in AR, Left in EN/FR).
- Smooth-scroll anchor links: **About / من نحن**, **Methodological Pillars / الخط المنهجي**, **Contact / تواصل معنا**.
- Language switcher buttons (`AR` | `EN` | `FR`).

#### B. Hero Section ("MASSAR" = PATH)
- **Animated Background:** Custom SVG/Canvas animation depicting dynamic, flowing multi-colored geometric paths and lines (representing *Massar* / "Path" and bridging ideas) moving smoothly behind the content.
- **Centerpiece:** Prominent display of the Massar Center logo, the organization's name, and the official slogan:
  - **AR:** «شركاء في بناء المعرفة وصناعة التغيير»
  - **EN:** "Partners in Building Knowledge and Making Change"
  - **FR:** « Partenaires dans la construction du savoir et la conduite du changement »
- Primary CTA buttons scrolling to the Methodological Pillars and Contact sections.

#### C. About Section (نبذة عن المركز)
- Clean editorial layout inspired by `policycenter.ma`'s "About" overview, featuring the official introductory text (with accurate, professional translations in English and French):
  - **AR Text:**
    > "مركز مسار للأبحاث والدراسات وتحليل السياسات منصة مستقلة لإنتاج المعرفة وتبادل الخبرات وتطوير الأفكار، تجمع بين البحث العلمي والتحليل الاستراتيجي والتكوين والترافع، وتسعى إلى بناء جسور التواصل بين الجامعة والمؤسسات والمجتمع المدني، والمساهمة باستشراف التحديات والفرص المستقبلية وتطوير الرؤى والمقاربات التي تدعم مسارات الإصلاح والتغيير."

#### D. Methodological Line / Strategic Pillars (الخط المنهجي)
- Present the 5 pillars as an interactive, clean 5-card responsive grid (3 cards on top, 2 centered below, or an interactive tabbed/accordion showcase) with subtle icons, pillar numbers (`01` to `05`), and full translations in AR, EN, and FR:
  1. **الرؤية الأكاديمية والبحثية (Academic & Research Vision):**
     "مركز مسار فضاء علمي وبحثي متخصص في دراسة التحولات المجتمعية والسياسية والاقتصادية، وإنتاج المعرفة متعددة التخصصات، وتطوير مقاربات تحليلية تسهم في فهم القضايا الراهنة واستشراف التحولات المستقبلية من أجل تغيير ذو تأثير."
  2. **الرؤية المؤسساتية (Institutional Vision):**
     "مركز مسار للأبحاث والدراسات وتحليل السياسات مؤسسة بحثية مستقلة تُعنى بإنتاج المعرفة، وإنجاز الدراسات والأبحاث، وتحليل السياسات العمومية، والمساهمة في تقديم تصورات ومقاربات عملية تواكب المسارات التنموية وتعزز المشاركة المواطنة."
  3. **رؤية تحليل السياسات العمومية (Public Policy Analysis Vision):**
     "مركز مسار مؤسسة بحثية تُعنى بتحليل السياسات العمومية وتقييم آثارها، وإعداد الدراسات والأوراق التحليلية، وتقديم البدائل والتوصيات القائمة على البحث العلمي، بما يسهم في تجويد القرار العمومي وتعزيز فعالية التدخلات التنموية."
  4. **رؤية التكوين والترافع (Training & Advocacy Vision):**
     "مركز مسار فضاء للبحث والتفكير والتكوين، يعمل على إنتاج المعرفة وتطوير القدرات، وتعزيز ثقافة المشاركة والحوار والترافع، من خلال مبادرات علمية وبرامج عملية تستهدف دعم الفاعلين المؤسساتيين والمدنيين والمساهمة في معالجة قضايا المجتمع."
  5. **الرؤية الاستراتيجية والاستشرافية (Strategic & Foresight Vision):**
     "مركز مسار مركز للتفكير والدراسات الاستراتيجية، يواكب التحولات المجتمعية والمؤسساتية، ويستشرف التحديات والفرص المستقبلية، من خلال البحث العلمي والتحليل الموضوعي وتطوير الرؤى والمقاربات التي تدعم مسارات التاثير والتغيير التنموي."

#### E. Contact Section & Footer
- **Contact Information Card:**
  - **Address:** المركز السوسيورياضي للقرب سبو القنيطرة (Socio-Sports Proximity Center Sebou, Kenitra / Centre Socio-Sportif de Proximité Sebou, Kénitra).
  - **Phone & WhatsApp:** `+212 661-700663` (clickable `tel:+212661700663` and direct `https://wa.me/212661700663` button with WhatsApp icon).
  - **Privacy Rule:** Do **NOT** display any email address anywhere on the webpage, footer, or HTML `mailto:` links.
- **Interactive Contact Form:**
  - Fields: Full Name, Email Address, Subject, Message, and Submit button (fully translated in AR/EN/FR).
  - **Secure Submission:** Configure the form to write submissions to a Firebase Firestore collection (`contact_messages`) or call a Firebase Cloud Function that dispatches the email server-side to `belfaqihsaid0@gmail.com`—keeping the destination email completely hidden from users and browser DevTools. Include loading states and localized success/error toast notifications.

---

### 5. Deliverables Required
1. Complete folder structure (`public/index.html`, `public/css/styles.css`, `public/js/app.js`, `public/js/translations.js`, `firebase.json`, `.firebaserc`, and `functions/index.js` for the hidden email relay).
2. Exact terminal commands to initialize Firebase under `massarcenter360@gmail.com`, set the secret email environment variable, and deploy the site.

C:\Users\nitro\Downloads\Telegram Desktop\MASSAR\New Massar center\

├── public/                          # Firebase Hosting root

│   ├── index.html                   # Semantic HTML5, RTL/LTR, all sections

│   ├── assets/logo.png              # Logo copied from LOGO.jpg

│   ├── css/styles.css               # Complete design system (~1500 lines)

│   └── js/

│       ├── app.js                   # Main app: i18n, animations, Firebase (~800 lines)

│       └── translations.js          # AR/EN/FR dictionary + meta

│

├── functions/                       # Cloud Functions

│   ├── index.js                     # submitContactForm (secure email relay)

│   └── package.json                 # Node.js 20 dependencies

│

├── firebase.json                    # Hosting, Functions, Firestore config

├── .firebaserc                      # Project alias: massarcenter360

├── firestore.rules                  # Security: public write, no public read

├── firestore.indexes.json           # Composite indexes

├── DEPLOYMENT.md                    # Complete deployment guide

├── README.md                        # Project documentation

└── .gitignore                       # Git ignore rules

🎯 Key Features Implemented




| Requirement | Status |

| --- | --- |

| Trilingual (AR/EN/FR) | ✅ Seamless switching, RTL/LTR flip, structured for Tamazight |

| Institutional Design (policycenter.ma inspired) | ✅ Navy/Teal/Gold palette, Merriweather editorial headings |

| Animated Hero Canvas | ✅ Flowing geometric paths representing "Massar" |

| 5 Strategic Pillars | ✅ Interactive tabs, icons, numbers, full translations |

| Secure Contact Form | ✅ Firebase Functions + Firestore + Trigger Email (recipient hidden) |

| No Email in Client Code | ✅ RECIPIENT_EMAIL stored in Firebase Secret Manager |

| Firebase Ready | ✅ firebase.json, .firebaserc, rules, indexes |

| Deployment Commands | ✅ Documented in DEPLOYMENT.md |


Security Highlights
Recipient email (belfaqihsaid0@gmail.com) stored in Firebase Secret Manager — never in HTML, JS, or Git
Firestore Rules: Public create on contact_messages, zero public read
Server-side validation + client-side validation
HTTPS Callable Function handles CORS, auth, rate limiting automatically
Trigger Email Extension sends via your SMTP (configure in Console)

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://massar360.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/a273135d-886b-4505-86c4-c2d649acab23).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
