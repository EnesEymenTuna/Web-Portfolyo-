export type Lang = 'tr' | 'en';
export type Theme = 'paper' | 'blueprint';

/**
 * Kişisel bilgiler ve bağlantılar.
 * Fotoğraf eklemek istediğinde photoUrl alanına görsel yolunu (ör. '/photo.jpg') yazman yeterli.
 */
export const profileConfig = {
  fullName: 'Enes Eymen Tuna',
  photoUrl: '/enes-photo.jpg',
  email: 'tunaeneseymen@gmail.com',
  githubUrl: 'https://github.com/EnesEymenTuna',
  linkedinUrl: 'https://www.linkedin.com/in/enes-eymen-tuna/',
};

export interface FocusItem {
  id: string;
  title: string;
  summary: string;
  highlights: string[];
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
    greetingPrefix: string;
    highlightedName: string;
    greetingSuffix: string;
    desc: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  photo: {
    caption: string;
    placeholderHint: string;
  };
  postit: {
    quote: string;
    footnote: string;
  };
  doodleLabel: string;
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
    modePaper: 'Açık / Defter',
    modeBlueprint: 'Koyu / Şema',
    stamp: 'GÜNCEL · 2026',
    pageTag: 'ODTÜ KKK · Bilgisayar Mühendisliği (Hazırlık)',
    hero: {
      greetingPrefix: 'Merhaba, ben ',
      highlightedName: 'Enes Eymen Tuna',
      greetingSuffix: '.',
      desc: "ODTÜ KKK'da Bilgisayar Mühendisliği hazırlık okuyorum. Yapay zekâ araçlarını kurcalamayı, vibe coding ile aklımdaki fikirleri denemeyi seviyorum; bir yandan Python öğreniyor, bir yandan da robotik tarafına merak sarıyorum.",
      ctaPrimary: 'Odak Alanlarım',
      ctaSecondary: 'İletişime Geç',
    },
    photo: {
      caption: 'Ben',
      placeholderHint: 'fotoğraf buraya\niğnelenecek',
    },
    postit: {
      quote: '“Çalışıyorsa dokunma.”',
      footnote: '— tecrübeyle sabit :)',
    },
    doodleLabel: 'AI + Robotik',
    focusSection: {
      headingPrefix: 'Nelerle ',
      crossedWord: 'uğraşıyorum?',
      replacementWord: 'ilgileniyorum?',
      sub: 'Ana Odak & Merak Alanları',
      items: [
        {
          id: 'ai',
          title: 'Yapay Zekâ (AI)',
          summary:
            'Yapay zekâyı sadece tarayıcıdan hazır kullanmak yerine, yerel dil modellerini (LLM) kendi bilgisayarımda çalıştırıp kurcalamayı seviyorum. Ollama gibi araçlarla farklı modelleri indirip denemek, dışarıya bağlı kalmadan kendi makinemde neler yapabildiklerini görmek çok keyifli oluyor. Tabii bu alan çok hızlı ilerliyor, neredeyse her hafta yeni bir model çıkıyor ve hepsine yetişmek pek kolay değil. Yine de fırsat buldukça yenilerini test ederek bu işlerin nereye gittiğini yakından takip etmeye çalışıyorum.',
          highlights: ['Açık Kaynak Modeller', 'MCP, Tools & Skills', 'AI Ajanları'],
        },
        {
          id: 'software-vibe',
          title: 'Yazılım & Vibe Coding',
          summary:
            "Vibe coding'i çok seviyorum, gelecek yıllarda nasıl gelişeceğini görmek için can atıyorum. Benim için film izlemek ya da müzik dinlemek gibi keyifli bir hobiye dönüştü. Sadece kod hata verdiğinde arka planı bilmeden çözmeye uğraşmak geceleri uzatabiliyor; kodlama mantığını ve temelini bilirsem bu dertten kurtulacağımı bildiğim için Python'a başladım.",
          highlights: ['Python', 'Vibe Coding', 'Algoritma Temelleri'],
        },
        {
          id: 'robotics',
          title: 'Robotik & Donanım',
          summary:
            'Yazdığım kodun sadece ekranda kalmayıp gerçek dünyadaki bir şeye can vermesi çok hoşuma gidiyor. Başta masada öylece duran bir parçanın kodla birlikte hareket edip tepki vermesi benim için çok ayrı bir his. Gerçi işin içine devreler ve sensörler girince sadece yazılım bilmek yetmiyor, donanım tarafının mantığını da çözmek gerekiyor. Bu yüzden ikisini bir araya getiren sistemleri kurcalayıp bu alanı zamanla daha iyi öğrenmek istiyorum.',
          highlights: ['Donanım & Yazılım', 'Sensörler', 'Devreler'],
        },
      ],
    },
    openCanvasSection: {
      title: 'Burası şimdilik biraz boş ama zamanla dolacak.',
      subtitle: 'Yeni projeler, küçük denemeler ve aldığım notlar biriktikçe buraya ekleyeceğim.',
    },
    contactSection: {
      heading: 'Tanışalım',
      desc: "Yeni insanlarla tanışmak, farklı fikirler duymak ve projeler üzerine konuşmak her zaman hoşuma gider. Bana LinkedIn'den ya da e-posta üzerinden ulaşabilirsiniz.",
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
    modePaper: 'Light / Notebook',
    modeBlueprint: 'Dark / Blueprint',
    stamp: 'NOW · 2026',
    pageTag: 'METU NCC · Computer Engineering (Prep Year)',
    hero: {
      greetingPrefix: "Hi, I'm ",
      highlightedName: 'Enes Eymen Tuna',
      greetingSuffix: '.',
      desc: 'Computer Engineering prep student at METU NCC. I enjoy exploring AI tools and trying out ideas through vibe coding, while learning Python and getting more curious about robotics every day.',
      ctaPrimary: 'My Focus Areas',
      ctaSecondary: 'Get in Touch',
    },
    photo: {
      caption: 'Me',
      placeholderHint: 'photo gets\npinned here',
    },
    postit: {
      quote: '“If it works, don’t touch it.”',
      footnote: '— proven by experience :)',
    },
    doodleLabel: 'AI + Robotics',
    focusSection: {
      headingPrefix: 'What I ',
      crossedWord: 'tinker with',
      replacementWord: 'focus on',
      sub: 'Focus & Curiosities',
      items: [
        {
          id: 'ai',
          title: 'Artificial Intelligence (AI)',
          summary:
            "Instead of just using AI in the browser, I love running local LLMs on my own computer and seeing what they can do. Downloading different models with tools like Ollama and testing them offline is genuinely fun. Sure, this space moves fast and a new model drops almost every week, so keeping up isn't easy. Still, I try to test new ones whenever I can and follow where it's all heading.",
          highlights: ['Open-Source Models', 'MCP, Tools & Skills', 'AI Agents'],
        },
        {
          id: 'software-vibe',
          title: 'Software & Vibe Coding',
          summary:
            "I love vibe coding and can't wait to see how it evolves in the coming years. For me, it has turned into a fun hobby, just like watching a movie or listening to music. That said, debugging without knowing what's happening under the hood can lead to some late nights. I started learning Python to build solid coding fundamentals and save myself from that headache.",
          highlights: ['Python', 'Vibe Coding', 'Algorithm Basics'],
        },
        {
          id: 'robotics',
          title: 'Robotics & Hardware',
          summary:
            "I love the idea of my code stepping off the screen and bringing something in the real world to life. Watching a piece that was just sitting on a desk start moving and reacting to code is a really cool feeling. Once circuits and sensors enter the picture, software alone isn't enough, and you need to understand the hardware side too. That's why I want to experiment with systems that bring both together and learn this field well over time.",
          highlights: ['Hardware & Software', 'Sensors', 'Circuits'],
        },
      ],
    },
    openCanvasSection: {
      title: "A bit empty for now, but it'll fill up over time.",
      subtitle: "As I work on new projects, small experiments, and notes, I'll add them here.",
    },
    contactSection: {
      heading: "Let's Chat",
      desc: 'I always enjoy meeting new people, hearing different ideas, and talking about projects. You can reach me on LinkedIn or via email.',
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
