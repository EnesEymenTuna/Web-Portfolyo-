export type Lang = 'tr' | 'en';
export type Theme = 'paper' | 'blueprint';

/**
 * Kişisel bilgiler ve bağlantılar.
 * Fotoğraf eklemek istediğinde photoUrl alanına görsel yolunu (ör. '/photo.jpg') yazman yeterli.
 */
export const profileConfig = {
  fullName: 'Enes Eymen Tuna',
  photoUrl: '',
  email: 'tunaeneseymen@gmail.com',
  githubUrl: 'https://github.com/EnesEymenTuna',
  linkedinUrl: 'https://www.linkedin.com/in/enes-eymen-tuna/',
};

export interface FocusItem {
  id: string;
  badge: string;
  title: string;
  summary: string;
  highlights: string[];
  featured?: boolean;
}

export interface PortfolioCopy {
  brand: string;
  nav: {
    focus: string;
    upcoming: string;
    contact: string;
  };
  modePaper: string;
  modeBlueprint: string;
  stamp: string;
  pageTag: string;
  hero: {
    prefix: string;
    highlight: string;
    suffix: string;
    subtitle: string;
    desc: string;
    ctaPrimary: string;
    ctaSecondary: string;
    marginNote: string;
  };
  photo: {
    caption: string;
    placeholderHint: string;
  };
  postit: {
    quote: string;
    footnote: string;
  };
  focusSection: {
    headingPrefix: string;
    crossedWord: string;
    replacementWord: string;
    sub: string;
    items: FocusItem[];
  };
  openCanvasSection: {
    title: string;
    subtitle: string;
  };
  contactSection: {
    heading: string;
    desc: string;
    copiedText: string;
    copyBtn: string;
    doodleGreeting: string;
  };
  footer: {
    copy: string;
    backToTop: string;
  };
}

export const portfolioCopy: Record<Lang, PortfolioCopy> = {
  tr: {
    brand: 'enes.defter',
    nav: {
      focus: 'Odak Alanları',
      upcoming: 'Yakında',
      contact: 'İletişim',
    },
    modePaper: 'Defter',
    modeBlueprint: 'Şema',
    stamp: 'GÜNCEL · 2026',
    pageTag: 'AI, Yazılım & Robotik · Kişisel Mühendislik Defteri',
    hero: {
      prefix: 'Fikirleri önce ',
      highlight: 'kâğıda',
      suffix: ' karalıyor, sonra çalışan yazılıma dönüştürüyorum.',
      subtitle: 'Merhaba, ben Enes Eymen Tuna.',
      desc: 'Yapay zekâ ve vibe coding ile fikirleri hızlıca çalışan prototiplere çevirmeyi seviyorum. Şu an aktif olarak Python öğreniyor, bir yandan da yazılım ve robotiğin Ar-Ge kesişimlerini keşfediyorum.',
      ctaPrimary: 'Odak Alanlarım',
      ctaSecondary: 'İletişime Geç',
      marginNote: 'defter yeni dolmaya başlıyor!',
    },
    photo: {
      caption: 'ben, Enes Eymen',
      placeholderHint: 'fotoğraf buraya\nzımbalanacak',
    },
    postit: {
      quote: '“Çalışıyorsa dokunma.”',
      footnote: '— acı tecrübeyle sabit :)',
    },
    focusSection: {
      headingPrefix: 'Nelerle ',
      crossedWord: 'uğraşıyorum?',
      replacementWord: 'ilgileniyorum?',
      sub: 'Ana Odak & Merak Alanları',
      items: [
        {
          id: 'ai-vibe',
          badge: 'En Güçlü Alanım',
          title: 'AI & Vibe Coding',
          summary:
            'Yapay zekâ araçlarını ve modern kodlama asistanlarını doğru yönlendirerek sıfırdan fikirleri çalışan arayüzlere ve araçlara dönüştürüyorum.',
          highlights: ['Hızlı prototipleme', 'Prompt & akış kurgulama', 'Fikirden ürüne'],
          featured: true,
        },
        {
          id: 'software',
          badge: 'Aktif Öğrenme',
          title: 'Yazılım & Python',
          summary:
            'Aktif olarak Python öğreniyor; kodun arka planda nasıl çalıştığını anlamaya, temiz mantık kurmaya ve sade web arayüzleri oluşturmaya odaklanıyorum.',
          highlights: ['Python temelleri', 'Problem çözme', 'Web arayüzleri'],
        },
        {
          id: 'robotics',
          badge: 'Merak & Kesişim',
          title: 'Robotik & Ar-Ge',
          summary:
            'Yazılım ile donanımın kesiştiği üretim ve Ar-Ge alanları beni çok çekiyor. Sensörler, temel devre mantığı ve yapay zekânın fiziksel dünyadaki karşılığını merak ediyorum.',
          highlights: ['Donanım–yazılım köprüsü', 'Sensör mantığı', 'Ar-Ge merakı'],
        },
      ],
    },
    openCanvasSection: {
      title: 'Zamanla burayı doldurmayı hedefliyorum.',
      subtitle: 'Yeni projeler, denemeler ve mühendislik notları ortaya çıktıkça bu alan yavaş yavaş dolacak.',
    },
    contactSection: {
      heading: 'Tanışalım & Birlikte Üretelim',
      desc: 'Yeni insanlarla tanışmaya, fikir alışverişine ve birbirimize katkı sunabileceğimiz her türlü sohbete açığım. LinkedIn üzerinden bağlantı kurabilir ya da e-posta ile ulaşabilirsiniz.',
      copiedText: 'Kopyalandı!',
      copyBtn: 'E-postayı kopyala',
      doodleGreeting: 'selam!',
    },
    footer: {
      copy: '© 2026 Enes Eymen Tuna · Kişisel Mühendislik Defteri',
      backToTop: 'Sayfa Başına Dön ↑',
    },
  },
  en: {
    brand: 'enes.notebook',
    nav: {
      focus: 'Focus Areas',
      upcoming: 'Coming Soon',
      contact: 'Contact',
    },
    modePaper: 'Notebook',
    modeBlueprint: 'Blueprint',
    stamp: 'ACTIVE · 2026',
    pageTag: 'AI, Software & Robotics · Personal Engineering Notebook',
    hero: {
      prefix: 'I scribble ideas on ',
      highlight: 'paper',
      suffix: ' first, then turn them into working software.',
      subtitle: "Hi, I'm Enes Eymen Tuna.",
      desc: 'I enjoy turning raw ideas into working prototypes fast through AI and vibe coding. Currently learning Python actively while exploring the R&D intersection of software and robotics.',
      ctaPrimary: 'My Focus Areas',
      ctaSecondary: 'Get in Touch',
      marginNote: 'notebook just starting to fill up!',
    },
    photo: {
      caption: 'me, Enes Eymen',
      placeholderHint: 'photo gets\nstapled here',
    },
    postit: {
      quote: '“If it works, don’t touch it.”',
      footnote: '— learned the hard way :)',
    },
    focusSection: {
      headingPrefix: 'What I ',
      crossedWord: 'tinker with',
      replacementWord: 'focus on',
      sub: 'Core Strengths & Curiosities',
      items: [
        {
          id: 'ai-vibe',
          badge: 'Strongest Area',
          title: 'AI & Vibe Coding',
          summary:
            'Guiding AI tools and coding assistants effectively to turn rough ideas into working interfaces and prototypes in record time.',
          highlights: ['Rapid prototyping', 'Prompt & flow design', 'Idea to app'],
          featured: true,
        },
        {
          id: 'software',
          badge: 'Active Learning',
          title: 'Software & Python',
          summary:
            'Actively learning Python while digging into how code works under the hood — building clean problem-solving habits and calm web interfaces.',
          highlights: ['Python fundamentals', 'Problem solving', 'Web interfaces'],
        },
        {
          id: 'robotics',
          badge: 'Curiosity & R&D',
          title: 'Robotics & Hardware',
          summary:
            'Drawn to R&D fields where software meets physical hardware. Curious about sensors, basic electronics, and AI in the physical world.',
          highlights: ['Hardware–software bridge', 'Sensor logic', 'R&D mindset'],
        },
      ],
    },
    openCanvasSection: {
      title: 'I aim to fill this space over time.',
      subtitle: 'As new projects, experiments, and engineering notes take shape, this open area will gradually fill up.',
    },
    contactSection: {
      heading: 'Say Hello & Connect',
      desc: 'Always glad to meet new people, swap ideas, or find ways we can help each other learn and build. Feel free to connect on LinkedIn or reach out via email.',
      copiedText: 'Copied!',
      copyBtn: 'Copy email address',
      doodleGreeting: 'hi!',
    },
    footer: {
      copy: '© 2026 Enes Eymen Tuna · Personal Engineering Notebook',
      backToTop: 'Back to Top ↑',
    },
  },
};
