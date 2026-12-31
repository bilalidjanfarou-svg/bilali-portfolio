import Image from "next/image";

import Link from "next/link";

import {
  ArrowRight,
  Download,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa6";

import ThemeToggle from "@/components/ui/theme-toggle";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  const isEnglish = locale === "en";

  const t = {
    home: isEnglish ? "Home" : "Accueil",
    about: isEnglish ? "About" : "À propos",
    skills: isEnglish ? "Skills" : "Compétences",
    projects: isEnglish ? "Projects" : "Projets",
    blog: isEnglish ? "Blog" : "Blog",
    contact: isEnglish ? "Contact" : "Contact",
    greeting: isEnglish ? "Hello, I'm" : "Bonjour, je suis",
    role: isEnglish
      ? "Mathematics Student & Web Developer"
      : "Étudiant en mathématiques & Développeur Web",
    description: isEnglish
      ? "I build modern digital solutions to learn, innovate and make a positive impact."
      : "Je crée des solutions numériques modernes pour apprendre, innover et avoir un impact positif.",
    discover: isEnglish ? "Explore my projects" : "Découvrir mes projets",
    download: isEnglish ? "Download my CV" : "Télécharger mon CV",
  };

  const links = [
    { label: t.home, href: `/${locale}` },
    { label: t.about, href: `/${locale}/about` },
    { label: t.skills, href: `/${locale}/skills` },
    { label: t.projects, href: `/${locale}/projects` },
    { label: t.blog, href: `/${locale}/blog` },
    { label: t.contact, href: `/${locale}/contact` },
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950
      transition-colors dark:bg-[#07152B] dark:text-white">

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b
        border-slate-200 bg-white/80 backdrop-blur-xl
        dark:border-white/10 dark:bg-[#07152B]/85">

        <nav className="mx-auto flex max-w-7xl items-center
          justify-between px-6 py-4">

          <Link href={`/${locale}`}
            className="text-2xl font-bold tracking-tight">
            BD<span className="text-blue-500">.</span>
          </Link>

          <div className="hidden items-center gap-7 md:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-slate-600 transition
                hover:text-blue-500 dark:text-slate-300"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href={locale === "fr" ? "/en" : "/fr"}
              className="text-sm font-semibold"
            >
              {locale === "fr" ? "EN" : "FR"}
            </Link>

            <ThemeToggle />
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section className="mx-auto grid max-w-7xl
        items-center gap-12 px-6 py-24 md:grid-cols-2
        md:py-36">

        <div>
          <p className="mb-5 font-medium text-blue-500">
            {t.greeting}
          </p>

          <h1 className="text-5xl font-bold tracking-tight
            md:text-7xl">
            Bilali
            <br />
            <span className="text-blue-500">
              Djanfarou.
            </span>
          </h1>

          <h2 className="mt-6 text-xl font-semibold
            text-slate-600 dark:text-slate-300">
            {t.role}
          </h2>

          <p className="mt-5 max-w-lg leading-8
            text-slate-600 dark:text-slate-400">
            {t.description}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href={`/${locale}/projects`}
              className="flex items-center gap-2 rounded-xl
              bg-blue-600 px-6 py-3 font-semibold text-white
              transition hover:bg-blue-700"
            >
              {t.discover}
              <ArrowRight size={18} />
            </Link>

            <a
              href="/documents/cv-bilali.pdf"
              download
              className="flex items-center gap-2 rounded-xl
              border border-slate-300 px-6 py-3 font-semibold
              transition hover:border-blue-500
              dark:border-white/20"
            >
              {t.download}
              <Download size={18} />
            </a>
          </div>

          {/* SOCIAL LINKS */}
          <div className="mt-10 flex items-center gap-6">
            <a
              href="https://github.com/bilalidjanfarou-svg"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-slate-700 transition-all duration-300
              hover:-translate-y-1 hover:text-blue-500
              dark:text-white"
            >
              <FaGithub size={26} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="text-slate-700 transition-all duration-300
              hover:-translate-y-1 hover:text-blue-500
              dark:text-white"
            >
              <FaLinkedin size={26} />
            </a>
          </div>
        </div>

        {/* PHOTO DE PROFIL */}
<div className="flex justify-center">
  <div className="relative flex h-72 w-72 items-center
    justify-center rounded-full border-4 border-blue-500
    shadow-2xl shadow-blue-500/20
    md:h-96 md:w-96">

    <Image
      src="/image/profile/bilali.jpeg"
      alt="Photo de profil de Bilali Djanfarou"
      fill
      priority
      sizes="(max-width: 768px) 288px, 384px"
      className="rounded-full object-cover object-top"
    />

    {/* BADGE PROFESSIONNEL */}
    <span className="absolute -bottom-3 z-10 rounded-full
      border border-blue-500/30 bg-white px-5 py-2
      text-sm font-semibold text-blue-600 shadow-lg
      dark:bg-[#102B50] dark:text-blue-300">
      Web Developer
    </span>

  </div>
</div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200
        px-6 py-8 text-center text-sm text-slate-500
        dark:border-white/10 dark:text-slate-400">
        © 2026 Bilali Djanfarou.
        {isEnglish ? " All rights reserved." : " Tous droits réservés."}
      </footer>

    </main>
  );
}
