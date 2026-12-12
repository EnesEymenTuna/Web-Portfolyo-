import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowDown,
  ArrowUpRight,
  Bot,
  Check,
  Code2,
  Compass,
  Copy,
  Feather,
  Github,
  Linkedin,
  Mail,
  Menu,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import {
  Lang,
  Theme,
  portfolioCopy,
  profileConfig,
} from './data/portfolioData';
import { PaperclipPhoto } from './components/PaperclipPhoto';
import { PostItNote } from './components/PostItNote';
import { StickFigureDoodle } from './components/StickFigureDoodle';

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'paper';
  try {
    const saved = window.sessionStorage.getItem('enes-theme');
    if (saved === 'paper' || saved === 'blueprint') return saved;
  } catch {
    // Ignore storage errors
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'blueprint' : 'paper';
}

export default function App() {
  const [lang, setLang] = useState<Lang>('tr');
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [hasManualTheme, setHasManualTheme] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      const saved = window.sessionStorage.getItem('enes-theme');
      return saved === 'paper' || saved === 'blueprint';
    } catch {
      return false;
    }
  });
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const t = portfolioCopy[lang];

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.classList.toggle('dark', theme === 'blueprint');
  }, [lang, theme]);

  useEffect(() => {
    if (hasManualTheme) return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      setTheme(e.matches ? 'blueprint' : 'paper');
    };
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, [hasManualTheme]);

  const handleToggleTheme = () => {
    const next: Theme = theme === 'paper' ? 'blueprint' : 'paper';
    const systemTheme: Theme = window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'blueprint'
      : 'paper';
    setTheme(next);
    try {
      if (next === systemTheme) {
        window.sessionStorage.removeItem('enes-theme');
        setHasManualTheme(false);
      } else {
        window.sessionStorage.setItem('enes-theme', next);
        setHasManualTheme(true);
      }
    } catch {
      setHasManualTheme(next !== systemTheme);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopyEmail = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(profileConfig.email).catch(() => {});
    }
    setCopiedEmail(true);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  const getFocusIcon = (id: string) => {
    if (id === 'ai') return <Sparkles className="h-5 w-5" />;
    if (id === 'robotics') return <Bot className="h-5 w-5" />;
    return <Code2 className="h-5 w-5" />;
  };

  return (
    <div className="notebook-paper relative min-h-screen overflow-x-clip text-paper-ink dark:text-blueprint-ink">
      {/* Subtle paper fiber grain */}
      <div className="paper-grain pointer-events-none fixed inset-0 z-0" aria-hidden="true" />

      {/* Classic double vertical margin line (desktop) */}
      <div
        className="pointer-events-none fixed inset-y-0 left-7 z-0 hidden w-px bg-paper-rust/25 dark:bg-blueprint-accent/25 xl:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed inset-y-0 left-[31px] z-0 hidden w-px bg-paper-rust/12 dark:bg-blueprint-accent/12 xl:block"
        aria-hidden="true"
      />

      {/* Top Ink Scroll Progress Bar */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-1" aria-hidden="true">
        <div
          className="h-full origin-left bg-paper-accent transition-transform duration-75 dark:bg-blueprint-accent"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Sticky Notebook Header */}
      <header className="sticky top-0 z-40 border-b border-paper-line/85 bg-paper-bg/92 backdrop-blur-sm dark:border-blueprint-line/85 dark:bg-blueprint-bg/92">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-4 py-3.5 sm:gap-4 sm:px-8">
          {/* Brand */}
          <a
            href="#top"
            className="inline-flex shrink-0 items-center gap-1.5 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper-accent sm:gap-2 dark:focus-visible:ring-blueprint-accent"
          >
            <Feather className="h-4 w-4 text-paper-accent sm:h-5 sm:w-5 dark:text-blueprint-accent" />
            <span className="font-hand text-2xl font-bold tracking-tight sm:text-3xl">{t.brand}</span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
            <a
              href="#focus"
              className="font-pen text-[15px] text-paper-muted transition hover:text-paper-accent dark:text-blueprint-muted dark:hover:text-blueprint-accent"
            >
              {t.nav.focus}
            </a>
            <a
              href="#upcoming"
              className="font-pen text-[15px] text-paper-muted transition hover:text-paper-accent dark:text-blueprint-muted dark:hover:text-blueprint-accent"
            >
              {t.nav.upcoming}
            </a>
            <a
              href="#contact"
              className="font-pen text-[15px] text-paper-muted transition hover:text-paper-accent dark:text-blueprint-muted dark:hover:text-blueprint-accent"
            >
              {t.nav.contact}
            </a>
          </nav>

          {/* Right Controls: Theme + Language + Mobile Menu */}
          <div className="flex items-center gap-2 sm:gap-3.5">
            <button
              type="button"
              onClick={handleToggleTheme}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-paper-ink/40 bg-paper-card px-2.5 py-1 font-mono text-[11px] font-medium text-paper-ink transition hover:-translate-y-0.5 sm:px-3 sm:text-xs dark:border-blueprint-accent/60 dark:bg-blueprint-card dark:text-blueprint-accent"
              aria-label="Toggle notebook or blueprint mode"
            >
              {theme === 'paper' ? (
                <>
                  <Compass className="h-3.5 w-3.5 shrink-0 text-paper-accent" />
                  <span>{t.modeBlueprint}</span>
                </>
              ) : (
                <>
                  <Sun className="h-3.5 w-3.5 shrink-0 text-blueprint-amber" />
                  <span>{t.modePaper}</span>
                </>
              )}
            </button>

            <div
              className="inline-flex items-center gap-1.5 font-mono text-xs"
              role="group"
              aria-label="Language switcher"
            >
              <button
                type="button"
                onClick={() => setLang('tr')}
                aria-pressed={lang === 'tr'}
                className={
                  lang === 'tr'
                    ? 'font-semibold text-paper-accent underline decoration-wavy underline-offset-4 dark:text-blueprint-accent'
                    : 'text-paper-muted hover:text-paper-ink dark:text-blueprint-muted dark:hover:text-blueprint-ink'
                }
              >
                TR
              </button>
              <span className="text-paper-muted/45 dark:text-blueprint-muted/45">/</span>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={
                  lang === 'en'
                    ? 'font-semibold text-paper-accent underline decoration-wavy underline-offset-4 dark:text-blueprint-accent'
                    : 'text-paper-muted hover:text-paper-ink dark:text-blueprint-muted dark:hover:text-blueprint-ink'
                }
              >
                EN
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-paper-ink/25 bg-paper-card text-paper-ink md:hidden dark:border-blueprint-accent/40 dark:bg-blueprint-card dark:text-blueprint-ink"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile Navigation"
            className="border-t border-dashed border-paper-line bg-paper-card/95 px-5 py-4 md:hidden dark:border-blueprint-line dark:bg-blueprint-card/95"
          >
            <div className="flex flex-col gap-3">
              {[
                { href: '#focus', label: t.nav.focus },
                { href: '#upcoming', label: t.nav.upcoming },
                { href: '#contact', label: t.nav.contact },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-pen text-base text-paper-ink hover:text-paper-accent dark:text-blueprint-ink dark:hover:text-blueprint-accent"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main id="top" className="relative z-10 mx-auto flex max-w-5xl flex-col gap-20 px-5 py-10 sm:px-8 sm:py-14">
        {/* Top Notebook Page Strip */}
        <div className="-mb-12 flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-paper-line pb-2.5 dark:border-blueprint-line">
          <span className="font-mono text-xs text-paper-muted dark:text-blueprint-muted">
            {t.pageTag}
          </span>
          <span className="rubber-stamp font-mono text-[11px] font-bold tracking-wider text-paper-rust dark:text-blueprint-amber">
            {t.stamp}
          </span>
        </div>

        {/* HERO SECTION */}
        <section className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="flex flex-col items-start gap-5 lg:col-span-7">
            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="font-hand text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl"
            >
              {t.hero.greetingPrefix}
              <span className="marker-highlight relative inline-block text-paper-blueink dark:text-blueprint-ink">
                {t.hero.highlightedName}
                <motion.svg
                  viewBox="0 0 260 16"
                  fill="none"
                  className="absolute -bottom-1.5 left-0 h-3.5 w-full origin-left text-paper-rust dark:text-blueprint-amber"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  initial={{ scaleX: 0, opacity: 0 }}
                  animate={{ scaleX: 1, opacity: 1 }}
                  transition={{ duration: 0.55, delay: 0.18, ease: 'easeOut' }}
                >
                  <path
                    d="M3 11C65 4 165 13 257 5"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                </motion.svg>
              </span>
              {t.hero.greetingSuffix}
            </motion.h1>

            <p className="max-w-xl text-base leading-relaxed text-paper-muted dark:text-blueprint-muted sm:text-[17px]">
              {t.hero.desc}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#focus"
                className="ink-card inline-flex items-center gap-2 bg-paper-accent px-5 py-2.5 font-pen text-sm font-medium text-white dark:bg-blueprint-accent dark:text-blueprint-bg"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowDown className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center rounded-full border border-dashed border-paper-ink/40 px-4 py-2 font-pen text-sm text-paper-ink transition hover:border-paper-accent hover:text-paper-accent dark:border-blueprint-accent/50 dark:text-blueprint-ink dark:hover:text-blueprint-accent"
              >
                {t.hero.ctaSecondary}
              </a>
            </div>
          </div>

          {/* Right Column: Side-Clipped Polaroid Photo + Taped Yellow Post-it + Tiny Robot Doodle */}
          <div className="flex flex-col items-center gap-9 lg:col-span-5 lg:items-end">
            <PaperclipPhoto
              caption={t.photo.caption}
              placeholderHint={t.photo.placeholderHint}
            />

            <PostItNote quote={t.postit.quote} footnote={t.postit.footnote} />

            {/* Subtle hand-drawn robot margin doodle */}
            <div className="flex items-center gap-2 self-center pr-2 text-paper-muted/75 dark:text-blueprint-muted/85 lg:self-end">
              <span className="font-hand text-lg">{t.doodleLabel}</span>
              <svg
                width="30"
                height="30"
                viewBox="0 0 40 40"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20 6V11" />
                <circle cx="20" cy="5" r="2" />
                <path d="M10 13C15 12 25 12 30 13C31 18 31 24 30 29C25 30 15 30 10 29C9 24 9 18 10 13Z" />
                <circle cx="16" cy="20" r="1.8" fill="currentColor" />
                <circle cx="24" cy="20" r="1.8" fill="currentColor" />
                <path d="M15 25C18 26.5 22 26.5 25 25" />
              </svg>
            </div>
          </div>
        </section>

        {/* Hand-drawn Dashed Divider */}
        <svg
          viewBox="0 0 900 12"
          fill="none"
          className="-my-6 h-3 w-full text-paper-ink/20 dark:text-blueprint-accent/30"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M2 7C180 2 350 11 520 5C690 0 790 10 898 5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray="7 6"
          />
        </svg>

        {/* SECTION 1: FOCUS AREAS */}
        <section id="focus" className="flex flex-col gap-7 scroll-mt-24">
          <div className="flex flex-col justify-between gap-2 pt-4 sm:flex-row sm:items-baseline">
            <h2 className="font-hand text-4xl font-bold leading-tight sm:text-5xl">
              {t.focusSection.headingPrefix}
              <span className="relative inline-block">
                {/* Handwritten replacement word written neatly above the pencil scribble */}
                <span className="absolute -top-6 left-1 -rotate-2 whitespace-nowrap font-hand text-3xl font-bold text-paper-accent dark:text-blueprint-accent sm:-top-7 sm:text-4xl">
                  {t.focusSection.replacementWord}
                </span>
                {/* Full-ink word crossed out through its vertical center with clean horizontal pencil strokes */}
                <span
                  aria-hidden="true"
                  className="relative inline-block text-paper-ink dark:text-blueprint-ink"
                >
                  {t.focusSection.crossedWord}
                  <motion.svg
                    viewBox="0 0 240 24"
                    fill="none"
                    className="pointer-events-none absolute -inset-x-1 top-[42%] h-5 w-[calc(100%+8px)] -translate-y-1/2 origin-left text-[#464D56] dark:text-[#CBD5E1]"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    initial={{ scaleX: 0, opacity: 0 }}
                    whileInView={{ scaleX: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 0.45, ease: 'easeOut' }}
                  >
                    {/* Natural left-right horizontal pencil stroke right across the middle of the word */}
                    <path
                      d="M3 12.5C72 9.5 162 11 237 9.5L14 15.5C88 14 170 16 233 14"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      opacity="0.92"
                    />
                    <path
                      d="M9 10.5C84 12.5 156 10.5 229 12"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      opacity="0.7"
                    />
                  </motion.svg>
                </span>
              </span>
            </h2>
            <span className="font-mono text-xs text-paper-muted dark:text-blueprint-muted">
              {t.focusSection.sub}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.focusSection.items.map((item) => (
              <article
                key={item.id}
                className="ink-card relative flex flex-col justify-between gap-5 bg-paper-card p-6 dark:bg-blueprint-card"
              >
                <div className="flex flex-col gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-paper-ink/20 bg-paper-soft text-paper-accent dark:border-blueprint-accent/40 dark:bg-blueprint-soft dark:text-blueprint-accent">
                    {getFocusIcon(item.id)}
                  </span>

                  <h3 className="font-hand text-3xl font-bold leading-tight">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-paper-muted dark:text-blueprint-muted">
                    {item.summary}
                  </p>
                </div>

                <ul className="flex flex-wrap gap-1.5 border-t border-dashed border-paper-line pt-3 dark:border-blueprint-line">
                  {item.highlights.map((tag) => (
                    <li
                      key={tag}
                      className="rounded border border-paper-line bg-paper-bg/80 px-2 py-0.5 font-mono text-[11px] text-paper-ink dark:border-blueprint-line dark:bg-blueprint-bg/80 dark:text-blueprint-ink"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* SECTION 2: DASHED MEDIUM OPEN-CANVAS AREA */}
        <section
          id="upcoming"
          className="notebook-pad flex min-h-[190px] scroll-mt-24 flex-col items-center justify-center gap-3 bg-paper-soft/35 px-6 py-10 text-center dark:bg-blueprint-card/45 sm:min-h-[210px] sm:px-10"
        >
          <Feather className="h-6 w-6 text-paper-accent/70 dark:text-blueprint-accent/80" />
          <h2 className="font-hand text-3xl font-bold text-paper-ink dark:text-blueprint-ink sm:text-4xl">
            {t.openCanvasSection.title}
          </h2>
          <p className="max-w-lg font-pen text-sm leading-relaxed text-paper-muted dark:text-blueprint-muted sm:text-[15px]">
            {t.openCanvasSection.subtitle}
          </p>
        </section>

        {/* SECTION 3: CLEAN UNIFIED CONTACT BLOCK + ANIMATED STICK FIGURE ON BOTTOM RIGHT */}
        <section
          id="contact"
          className="flex flex-col justify-between gap-8 scroll-mt-24 pt-2 md:flex-row md:items-end"
        >
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2.5">
              <h2 className="font-hand text-4xl font-bold sm:text-5xl">
                {t.contactSection.heading}
              </h2>
              <p className="max-w-2xl text-[15px] leading-relaxed text-paper-muted dark:text-blueprint-muted sm:text-base">
                {t.contactSection.desc}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {/* LinkedIn (highlighted) */}
              <a
                href={profileConfig.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="ink-card inline-flex items-center gap-2 bg-paper-accent px-4 py-2 font-mono text-xs font-medium text-white dark:bg-blueprint-accent dark:text-blueprint-bg"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
              </a>

              {/* GitHub (Black background in both light & dark blueprint modes) */}
              <a
                href={profileConfig.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="ink-card inline-flex items-center gap-1.5 bg-[#161B22] px-4 py-2 font-mono text-xs font-medium text-white dark:border-blueprint-accent/70 dark:bg-[#0B0F17] dark:text-white"
              >
                <Github className="h-4 w-4 text-white" />
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-75" />
              </a>

              {/* Copyable Gmail pill with Google 4-color hover corner glow */}
              <span className="google-glow-wrap">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="ink-card relative z-10 inline-flex items-center gap-2 bg-paper-card px-4 py-2 font-mono text-xs text-paper-ink dark:bg-blueprint-card dark:text-blueprint-ink"
                  aria-label={t.contactSection.copyBtn}
                >
                  <Mail className="h-4 w-4 text-paper-accent dark:text-blueprint-accent" />
                  <span>{copiedEmail ? t.contactSection.copiedText : profileConfig.email}</span>
                  {copiedEmail ? (
                    <Check className="h-3.5 w-3.5 text-emerald-700 dark:text-blueprint-amber" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 opacity-60" />
                  )}
                </button>
              </span>
            </div>
          </div>

          {/* Animated hand-drawn stick figure waving at the bottom-right */}
          <div className="self-end pt-2 md:shrink-0">
            <StickFigureDoodle greeting={t.contactSection.doodleGreeting} />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 border-t border-paper-line px-5 py-7 dark:border-blueprint-line sm:px-8">
        <p className="font-pen text-sm text-paper-muted dark:text-blueprint-muted">
          {t.footer.copy}
        </p>
        <a
          href="#top"
          className="font-mono text-xs text-paper-accent hover:underline dark:text-blueprint-accent"
        >
          {t.footer.backToTop}
        </a>
      </footer>
    </div>
  );
}
