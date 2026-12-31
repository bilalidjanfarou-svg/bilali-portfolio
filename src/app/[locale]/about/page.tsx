
import Link from "next/link";
import {
  ArrowRight,
  GraduationCap,
  Code2,
  Database,
  BrainCircuit,
  Trophy,
  Lightbulb,
  MapPin,
} from "lucide-react";

type Props = {
  params: Promise<{ locale: string }>;
};

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  const isEnglish = locale === "en";

  const content = {
    label: isEnglish ? "ABOUT ME" : "À PROPOS DE MOI",
    title: isEnglish
      ? "Building technology, analyzing data, shaping the future."
      : "Développer la technologie, analyser les données et construire l'avenir.",
    intro: isEnglish
      ? "I'm Bilali Djanfarou, a Full Stack Developer and Data Analyst passionate about Artificial Intelligence."
      : "Je suis Bilali Djanfarou, développeur Full Stack et analyste de données, passionné par l'intelligence artificielle.",
    description: isEnglish
      ? "With approximately two years of development experience and an academic background in fundamental mathematics, I build digital solutions that address real-world challenges. My interests include education, agriculture, digital inclusion and innovation in West Africa."
      : "Avec environ deux ans d'expérience en développement et une formation universitaire en mathématiques fondamentales, je conçois des solutions numériques répondant à des problématiques concrètes. Je m'intéresse particulièrement à l'éducation, l'agriculture, l'inclusion numérique et l'innovation en Afrique de l'Ouest.",
    journey: isEnglish ? "My journey" : "Mon parcours",
    education: isEnglish
      ? "Academic background"
      : "Formation académique",
    educationText: isEnglish
      ? "Bac+2 level in fundamental mathematics, with studies open to physics and computer science."
      : "Niveau Bac+2 en mathématiques fondamentales, avec une formation ouverte sur la physique et l'informatique.",
    experience: isEnglish
      ? "Development experience"
      : "Expérience en développement",
    experienceText: isEnglish
      ? "Approximately two years building web applications, management tools and digital platforms."
      : "Environ deux années consacrées à la création d'applications web, d'outils de gestion et de plateformes numériques.",
    distinction: isEnglish
      ? "Togo AI Lab challenges"
      : "Défis Togo AI Lab",
    distinctionText: isEnglish
      ? "Second place in three data challenges covering education and access to water."
      : "Deuxième place dans trois défis de données portant sur l'éducation et l'accès à l'eau.",
    future: isEnglish
      ? "My AI journey"
      : "Mon évolution vers l'IA",
    futureText: isEnglish
      ? "I am currently deepening my knowledge of Machine Learning, Deep Learning and Neural Networks, with the ambition of becoming an AI Engineer."
      : "J'approfondis actuellement mes connaissances en Machine Learning, Deep Learning et réseaux de neurones, avec l'ambition de devenir ingénieur en intelligence artificielle.",
    vision: isEnglish ? "My vision" : "Ma vision",
    visionText: isEnglish
      ? "I want to combine software engineering, data and artificial intelligence to create useful, accessible and innovative solutions for Africa."
      : "Je souhaite associer le développement logiciel, la science des données et l'intelligence artificielle pour créer des solutions utiles, accessibles et innovantes pour l'Afrique.",
    contact: isEnglish ? "Let's work together" : "Travaillons ensemble",
    contactButton: isEnglish ? "Contact me" : "Me contacter",
    location: isEnglish ? "Kara, Togo" : "Kara, Togo",
  };

  const experiences = [
    {
      icon: GraduationCap,
      title: content.education,
      description: content.educationText,
    },
    {
      icon: Code2,
      title: content.experience,
      description: content.experienceText,
    },
    {
      icon: Trophy,
      title: content.distinction,
      description: content.distinctionText,
    },
    {
      icon: BrainCircuit,
      title: content.future,
      description: content.futureText,
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950 transition-colors dark:bg-[#07152B] dark:text-white">

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-20 md:pt-28">

        <div className="mb-6 flex items-center gap-2 text-sm font-semibold text-blue-500">
          <span className="h-2 w-2 rounded-full bg-blue-500" />
          {content.label}
        </div>

        <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight md:text-6xl">
          {content.title}
        </h1>

        <p className="mt-8 max-w-3xl text-xl font-medium leading-relaxed text-slate-700 dark:text-slate-300">
          {content.intro}
        </p>

        <p className="mt-5 max-w-3xl leading-8 text-slate-600 dark:text-slate-400">
          {content.description}
        </p>

        <div className="mt-8 flex items-center gap-2 text-sm text-slate-500">
          <MapPin size={18} className="text-blue-500" />
          {content.location}
        </div>
      </section>

      {/* JOURNEY */}
      <section className="border-y border-slate-200 bg-white/60 dark:border-white/10 dark:bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 py-20">

          <h2 className="mb-12 text-3xl font-bold md:text-4xl">
            {content.journey}
            <span className="text-blue-500">.</span>
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {experiences.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:shadow-xl hover:shadow-blue-500/5 dark:border-white/10 dark:bg-[#0B1D38]"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
                    <Icon size={25} />
                  </div>

                  <h3 className="mb-3 text-xl font-bold">
                    {item.title}
                  </h3>

                  <p className="leading-7 text-slate-600 dark:text-slate-400">
                    {item.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* VISION */}
      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="rounded-3xl border border-blue-500/20 bg-blue-500/[0.05] p-8 md:p-12">

          <div className="mb-5 flex items-center gap-3 text-blue-500">
            <Lightbulb size={28} />
            <span className="font-semibold">
              {content.vision}
            </span>
          </div>

          <p className="max-w-4xl text-2xl font-semibold leading-relaxed md:text-3xl">
            {content.visionText}
          </p>

          <Link
            href={`/${locale}/contact`}
            className="mt-9 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            {content.contactButton}
            <ArrowRight size={18} />
          </Link>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 px-6 py-8 text-center text-sm text-slate-500 dark:border-white/10 dark:text-slate-400">
        © 2026 Bilali Djanfarou.{" "}
        {isEnglish ? "All rights reserved." : "Tous droits réservés."}
      </footer>

    </main>
  );
}