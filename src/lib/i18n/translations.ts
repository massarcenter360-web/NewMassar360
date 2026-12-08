// Site copy for every language. To add a language (e.g. Tamazight): add its code to
// LANGUAGE_CODES, an entry in `languages`, and a dictionary below. The switcher,
// direction flip and form all read from these three places.

export const LANGUAGE_CODES = ["ar", "en", "fr"] as const;
export type LanguageCode = (typeof LANGUAGE_CODES)[number];
export const DEFAULT_LANGUAGE: LanguageCode = "ar";

export const languages: Record<
  LanguageCode,
  { label: string; short: string; dir: "rtl" | "ltr" }
> = {
  ar: { label: "العربية", short: "AR", dir: "rtl" },
  en: { label: "English", short: "EN", dir: "ltr" },
  fr: { label: "Français", short: "FR", dir: "ltr" },
};

export function isLanguageCode(value: unknown): value is LanguageCode {
  return typeof value === "string" && (LANGUAGE_CODES as readonly string[]).includes(value);
}

const ar = {
  meta: {
    title: "مركز مسار للأبحاث والدراسات وتحليل السياسات",
  },
  brand: {
    name: "مركز مسار",
    fullName: "مركز مسار للأبحاث والدراسات وتحليل السياسات",
    tagline: "للأبحاث والدراسات وتحليل السياسات",
    slogan: "«شركاء في بناء المعرفة وصناعة التغيير»",
  },
  nav: {
    about: "من نحن",
    pillars: "الخط المنهجي",
    contact: "تواصل معنا",
    menu: "القائمة",
    language: "اللغة",
  },
  hero: {
    eyebrow: "مركز بحثي مستقل",
    ctaPillars: "اكتشف خطنا المنهجي",
    ctaContact: "تواصل معنا",
  },
  about: {
    eyebrow: "نبذة عن المركز",
    title: "منصة مستقلة لإنتاج المعرفة وتطوير الأفكار",
    body: "مركز مسار للأبحاث والدراسات وتحليل السياسات منصة مستقلة لإنتاج المعرفة وتبادل الخبرات وتطوير الأفكار، تجمع بين البحث العلمي والتحليل الاستراتيجي والتكوين والترافع، وتسعى إلى بناء جسور التواصل بين الجامعة والمؤسسات والمجتمع المدني، والمساهمة باستشراف التحديات والفرص المستقبلية وتطوير الرؤى والمقاربات التي تدعم مسارات الإصلاح والتغيير.",
    fields: ["البحث العلمي", "التحليل الاستراتيجي", "التكوين", "الترافع"],
  },
  pillars: {
    eyebrow: "الخط المنهجي",
    title: "خمس رؤى ترسم مسارنا",
    items: [
      {
        title: "الرؤية الأكاديمية والبحثية",
        body: "مركز مسار فضاء علمي وبحثي متخصص في دراسة التحولات المجتمعية والسياسية والاقتصادية، وإنتاج المعرفة متعددة التخصصات، وتطوير مقاربات تحليلية تسهم في فهم القضايا الراهنة واستشراف التحولات المستقبلية من أجل تغيير ذو تأثير.",
      },
      {
        title: "الرؤية المؤسساتية",
        body: "مركز مسار للأبحاث والدراسات وتحليل السياسات مؤسسة بحثية مستقلة تُعنى بإنتاج المعرفة، وإنجاز الدراسات والأبحاث، وتحليل السياسات العمومية، والمساهمة في تقديم تصورات ومقاربات عملية تواكب المسارات التنموية وتعزز المشاركة المواطنة.",
      },
      {
        title: "رؤية تحليل السياسات العمومية",
        body: "مركز مسار مؤسسة بحثية تُعنى بتحليل السياسات العمومية وتقييم آثارها، وإعداد الدراسات والأوراق التحليلية، وتقديم البدائل والتوصيات القائمة على البحث العلمي، بما يسهم في تجويد القرار العمومي وتعزيز فعالية التدخلات التنموية.",
      },
      {
        title: "رؤية التكوين والترافع",
        body: "مركز مسار فضاء للبحث والتفكير والتكوين، يعمل على إنتاج المعرفة وتطوير القدرات، وتعزيز ثقافة المشاركة والحوار والترافع، من خلال مبادرات علمية وبرامج عملية تستهدف دعم الفاعلين المؤسساتيين والمدنيين والمساهمة في معالجة قضايا المجتمع.",
      },
      {
        title: "الرؤية الاستراتيجية والاستشرافية",
        body: "مركز مسار مركز للتفكير والدراسات الاستراتيجية، يواكب التحولات المجتمعية والمؤسساتية، ويستشرف التحديات والفرص المستقبلية، من خلال البحث العلمي والتحليل الموضوعي وتطوير الرؤى والمقاربات التي تدعم مسارات التاثير والتغيير التنموي.",
      },
    ],
  },
  contact: {
    eyebrow: "تواصل معنا",
    title: "نرحب بتواصلكم",
    intro: "للاستفسار أو اقتراح شراكة، راسلونا عبر النموذج أو اتصلوا بنا مباشرة.",
    addressLabel: "العنوان",
    address: "المركز السوسيورياضي للقرب سبو، القنيطرة",
    phoneLabel: "الهاتف وواتساب",
    whatsapp: "راسلنا على واتساب",
    form: {
      name: "الاسم الكامل",
      email: "البريد الإلكتروني",
      subject: "الموضوع",
      message: "الرسالة",
      submit: "إرسال الرسالة",
      sending: "جارٍ الإرسال…",
    },
    errors: {
      fullName: "المرجو إدخال اسمكم الكامل.",
      email: "المرجو إدخال بريد إلكتروني صحيح.",
      subject: "المرجو إدخال موضوع الرسالة.",
      message: "المرجو كتابة رسالة من 10 أحرف على الأقل.",
    },
    success: "تم إرسال رسالتكم بنجاح. شكرًا لتواصلكم.",
    failure: "تعذّر إرسال الرسالة. المرجو المحاولة مرة أخرى.",
  },
  footer: {
    rights: "جميع الحقوق محفوظة.",
  },
};

export type Dictionary = typeof ar;

const en: Dictionary = {
  meta: {
    title: "Massar Center for Research, Studies, and Policy Analysis",
  },
  brand: {
    name: "Massar Center",
    fullName: "Massar Center for Research, Studies, and Policy Analysis",
    tagline: "Research, Studies & Policy Analysis",
    slogan: "“Partners in Building Knowledge and Making Change”",
  },
  nav: {
    about: "About",
    pillars: "Methodological Pillars",
    contact: "Contact",
    menu: "Menu",
    language: "Language",
  },
  hero: {
    eyebrow: "Independent research center",
    ctaPillars: "Explore our pillars",
    ctaContact: "Contact us",
  },
  about: {
    eyebrow: "About the Center",
    title: "An independent platform for producing knowledge and developing ideas",
    body: "Massar Center for Research, Studies, and Policy Analysis is an independent platform for producing knowledge, exchanging expertise, and developing ideas. It brings together scientific research, strategic analysis, training, and advocacy, and seeks to build bridges between universities, institutions, and civil society, to help anticipate future challenges and opportunities, and to develop the visions and approaches that support paths of reform and change.",
    fields: ["Scientific research", "Strategic analysis", "Training", "Advocacy"],
  },
  pillars: {
    eyebrow: "Methodological Pillars",
    title: "Five visions that chart our path",
    items: [
      {
        title: "Academic & Research Vision",
        body: "Massar Center is a scientific and research space specialized in studying societal, political, and economic transformations, producing multidisciplinary knowledge, and developing analytical approaches that help understand current issues and anticipate future transformations, for change that has real impact.",
      },
      {
        title: "Institutional Vision",
        body: "Massar Center for Research, Studies, and Policy Analysis is an independent research institution dedicated to producing knowledge, carrying out studies and research, analyzing public policies, and contributing practical visions and approaches that accompany development paths and strengthen citizen participation.",
      },
      {
        title: "Public Policy Analysis Vision",
        body: "Massar Center is a research institution dedicated to analyzing public policies and evaluating their impact, preparing studies and analytical papers, and offering alternatives and recommendations grounded in scientific research, helping to improve public decision-making and strengthen the effectiveness of development interventions.",
      },
      {
        title: "Training & Advocacy Vision",
        body: "Massar Center is a space for research, reflection, and training. It works to produce knowledge and build capacities, and to foster a culture of participation, dialogue, and advocacy, through scientific initiatives and practical programs that support institutional and civil actors and help address society's issues.",
      },
      {
        title: "Strategic & Foresight Vision",
        body: "Massar Center is a center for strategic thinking and studies. It follows societal and institutional transformations and anticipates future challenges and opportunities, through scientific research, objective analysis, and the development of visions and approaches that support paths of impact and developmental change.",
      },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "We welcome your message",
    intro: "For an inquiry or a partnership proposal, write to us through the form or reach us directly.",
    addressLabel: "Address",
    address: "Socio-Sports Proximity Center Sebou, Kenitra",
    phoneLabel: "Phone & WhatsApp",
    whatsapp: "Message us on WhatsApp",
    form: {
      name: "Full name",
      email: "Email address",
      subject: "Subject",
      message: "Message",
      submit: "Send message",
      sending: "Sending…",
    },
    errors: {
      fullName: "Please enter your full name.",
      email: "Please enter a valid email address.",
      subject: "Please enter a subject.",
      message: "Please write a message of at least 10 characters.",
    },
    success: "Your message has been sent. Thank you for reaching out.",
    failure: "The message could not be sent. Please try again.",
  },
  footer: {
    rights: "All rights reserved.",
  },
};

const fr: Dictionary = {
  meta: {
    title: "Centre Massar de Recherches, d'Études et d'Analyse des Politiques",
  },
  brand: {
    name: "Centre Massar",
    fullName: "Centre Massar de Recherches, d'Études et d'Analyse des Politiques",
    tagline: "Recherches, Études & Analyse des Politiques",
    slogan: "« Partenaires dans la construction du savoir et la conduite du changement »",
  },
  nav: {
    about: "À propos",
    pillars: "Ligne méthodologique",
    contact: "Contact",
    menu: "Menu",
    language: "Langue",
  },
  hero: {
    eyebrow: "Centre de recherche indépendant",
    ctaPillars: "Découvrir notre ligne méthodologique",
    ctaContact: "Nous contacter",
  },
  about: {
    eyebrow: "À propos du Centre",
    title: "Une plateforme indépendante de production du savoir et de développement des idées",
    body: "Le Centre Massar de Recherches, d'Études et d'Analyse des Politiques est une plateforme indépendante de production du savoir, d'échange d'expertises et de développement des idées. Il conjugue recherche scientifique, analyse stratégique, formation et plaidoyer, et œuvre à bâtir des passerelles entre l'université, les institutions et la société civile, à contribuer à l'anticipation des défis et des opportunités à venir, et à développer les visions et les approches qui soutiennent les trajectoires de réforme et de changement.",
    fields: ["Recherche scientifique", "Analyse stratégique", "Formation", "Plaidoyer"],
  },
  pillars: {
    eyebrow: "Ligne méthodologique",
    title: "Cinq visions qui tracent notre parcours",
    items: [
      {
        title: "Vision académique et de recherche",
        body: "Le Centre Massar est un espace scientifique et de recherche spécialisé dans l'étude des transformations sociétales, politiques et économiques, la production d'un savoir pluridisciplinaire et le développement d'approches analytiques qui contribuent à comprendre les enjeux actuels et à anticiper les transformations futures, pour un changement à fort impact.",
      },
      {
        title: "Vision institutionnelle",
        body: "Le Centre Massar de Recherches, d'Études et d'Analyse des Politiques est une institution de recherche indépendante qui se consacre à la production du savoir, à la réalisation d'études et de recherches, à l'analyse des politiques publiques, et à la proposition de visions et d'approches pratiques qui accompagnent les trajectoires de développement et renforcent la participation citoyenne.",
      },
      {
        title: "Vision d'analyse des politiques publiques",
        body: "Le Centre Massar est une institution de recherche qui se consacre à l'analyse des politiques publiques et à l'évaluation de leurs effets, à l'élaboration d'études et de notes d'analyse, et à la proposition d'alternatives et de recommandations fondées sur la recherche scientifique, afin d'améliorer la décision publique et de renforcer l'efficacité des interventions de développement.",
      },
      {
        title: "Vision de formation et de plaidoyer",
        body: "Le Centre Massar est un espace de recherche, de réflexion et de formation. Il œuvre à produire du savoir et à renforcer les capacités, et à promouvoir une culture de la participation, du dialogue et du plaidoyer, à travers des initiatives scientifiques et des programmes pratiques visant à soutenir les acteurs institutionnels et civils et à contribuer au traitement des questions de société.",
      },
      {
        title: "Vision stratégique et prospective",
        body: "Le Centre Massar est un centre de réflexion et d'études stratégiques. Il accompagne les transformations sociétales et institutionnelles et anticipe les défis et les opportunités à venir, par la recherche scientifique, l'analyse objective et le développement de visions et d'approches qui soutiennent les trajectoires d'impact et de changement en matière de développement.",
      },
    ],
  },
  contact: {
    eyebrow: "Contact",
    title: "Votre message est le bienvenu",
    intro: "Pour une question ou une proposition de partenariat, écrivez-nous via le formulaire ou contactez-nous directement.",
    addressLabel: "Adresse",
    address: "Centre Socio-Sportif de Proximité Sebou, Kénitra",
    phoneLabel: "Téléphone et WhatsApp",
    whatsapp: "Écrivez-nous sur WhatsApp",
    form: {
      name: "Nom complet",
      email: "Adresse e-mail",
      subject: "Objet",
      message: "Message",
      submit: "Envoyer le message",
      sending: "Envoi en cours…",
    },
    errors: {
      fullName: "Veuillez saisir votre nom complet.",
      email: "Veuillez saisir une adresse e-mail valide.",
      subject: "Veuillez saisir un objet.",
      message: "Veuillez écrire un message d'au moins 10 caractères.",
    },
    success: "Votre message a bien été envoyé. Merci de nous avoir contactés.",
    failure: "Le message n'a pas pu être envoyé. Veuillez réessayer.",
  },
  footer: {
    rights: "Tous droits réservés.",
  },
};

export const dictionaries: Record<LanguageCode, Dictionary> = { ar, en, fr };

export const PHONE_DISPLAY = "+212 661-700663";
export const PHONE_TEL = "tel:+212661700663";
export const WHATSAPP_URL = "https://wa.me/212661700663";
