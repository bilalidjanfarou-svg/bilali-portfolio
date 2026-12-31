
import Link from "next/link";

import {
  Server,
  Monitor,
  Database,
  BrainCircuit,
  BarChart3,
  Wrench,
  ArrowRight,
  Code2,
} from "lucide-react";

// Définition du type d'une compétence.
// Chaque compétence possède un nom et éventuellement une précision.
type Skill = {
  name: string;
  description?: string;
};

// Définition du type d'une catégorie de compétences.
// Cela permet de conserver une structure cohérente dans nos données.
type SkillCategory = {
  title: string;
  description: string;
  skills: Skill[];
  icon: React.ElementType;
};

// Page principale des compétences.
// Next.js 16 transmet les paramètres de route sous forme de Promise.
export default async function SkillsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  // On récupère la langue présente dans l'URL : fr ou en.
  const { locale } = await params;

  // On vérifie si la langue sélectionnée est l'anglais.
  const isEnglish = locale === "en";

  // Contenu des différentes catégories de compétences.
  // Les données sont séparées de l'affichage pour faciliter les modifications.
  const categories: SkillCategory[] = [
    {
      title: isEnglish ? "Backend Development" : "Développement Backend",
      description: isEnglish
        ? "Building APIs, server-side applications and business logic."
        : "Création d'API, d'applications côté serveur et de logiques métier.",
      icon: Server,
      skills: [
        { name: "Python" },
        { name: "Django" },
        { name: "Django REST Framework" },
        { name: "FastAPI" },
        { name: "JWT Authentication" },
      ],
    },
    {
      title: isEnglish ? "Frontend Development" : "Développement Frontend",
      description: isEnglish
        ? "Creating modern, responsive and interactive interfaces."
        : "Création d'interfaces modernes, responsives et interactives.",
      icon: Monitor,
      skills: [
        { name: "React" },
        { name: "Next.js" },
        { name: "Angular" },
        { name: "TypeScript" },
        { name: "Tailwind CSS" },
      ],
    },
    {
      title: isEnglish ? "Data Analysis" : "Analyse de données",
      description: isEnglish
        ? "Exploring, cleaning and extracting insights from data."
        : "Exploration, nettoyage et extraction d'informations utiles à partir des données.",
      icon: Database,
      skills: [
        { name: "Python" },
        { name: "Pandas" },
        { name: "Exploratory Data Analysis" },
        { name: "Data Cleaning" },
        { name: "Statistical Analysis" },
      ],
    },
    {
      title: isEnglish ? "Artificial Intelligence" : "Intelligence artificielle",
      description: isEnglish
        ? "Currently developing knowledge in machine learning and deep learning."
        : "Développement progressif de connaissances en apprentissage automatique et en apprentissage profond.",
      icon: BrainCircuit,
      skills: [
        { name: "Machine Learning" },
        { name: "Deep Learning" },
        { name: "Neural Networks" },
        { name: "AI Fundamentals" },
      ],
    },
    {
      title: isEnglish ? "Data Visualization" : "Visualisation de données",
      description: isEnglish
        ? "Transforming data into clear and interactive visual insights."
        : "Transformation des données en visualisations claires et interactives.",
      icon: BarChart3,
      skills: [
        { name: "Streamlit" },
        { name: "Dash" },
        { name: "Plotly" },
        { name: "Folium" },
        { name: "Matplotlib" },
      ],
    },
    {
      title: isEnglish ? "Tools & Deployment" : "Outils et déploiement",
      description: isEnglish
        ? "Development tools, version control and application deployment."
        : "Outils de développement, gestion de versions et mise en ligne d'applications.",
      icon: Wrench,
      skills: [
        { name: "Git" },
        { name: "GitHub" },
        { name: "Docker" },
        { name: "Vercel" },
        { name: "Render" },
        { name: "Netlify" },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-20 text-slate-900 dark:bg-slate-950 dark:text-white">

      {/* Conteneur principal : limite la largeur du contenu et le centre. */}
      <div className="mx-auto max-w-7xl">

        {/* En-tête de la page */}
        <section className="mb-16 text-center">

          {/* Petit texte au-dessus du titre pour identifier la section. */}
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-blue-600 dark:text-blue-400">
            {isEnglish ? "My Expertise" : "Mon expertise"}
          </p>

          {/* Titre principal */}
          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-5xl">
            {isEnglish ? (
              <>
                My <span className="text-blue-600 dark:text-blue-400">Skills</span>
              </>
            ) : (
              <>
                Mes <span className="text-blue-600 dark:text-blue-400">compétences</span>
              </>
            )}
          </h1>

          {/* Présentation générale des compétences */}
          <p className="mx-auto max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-400 md:text-lg">
            {isEnglish
              ? "A combination of software development, data analysis and continuous learning in artificial intelligence."
              : "Une combinaison de développement logiciel, d'analyse de données et d'apprentissage continu dans le domaine de l'intelligence artificielle."}
          </p>
        </section>

        {/* Grille contenant toutes les catégories de compétences. */}
        <section className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">

          {/* On parcourt le tableau categories pour créer une carte par catégorie. */}
          {categories.map((category) => {

            // On récupère l'icône associée à la catégorie actuelle.
            const Icon = category.icon;

            return (
              <article
                key={category.title}
                className="group rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-400 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500"
              >

                {/* Icône de la catégorie */}
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white dark:bg-blue-500/10 dark:text-blue-400">
                  <Icon size={28} />
                </div>

                {/* Titre de la catégorie */}
                <h2 className="mb-3 text-xl font-bold">
                  {category.title}
                </h2>

                {/* Description de la catégorie */}
                <p className="mb-6 min-h-12 text-sm leading-6 text-slate-600 dark:text-slate-400">
                  {category.description}
                </p>

                {/* Liste des technologies de cette catégorie */}
                <div className="flex flex-wrap gap-2">

                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="rounded-full border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-medium text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-300"
                    >
                      {skill.name}
                    </span>
                  ))}

                </div>
              </article>
            );
          })}

        </section>

        {/* Section de conclusion et lien vers les projets */}
        <section className="mt-20 rounded-3xl border border-blue-200 bg-blue-50 p-8 text-center dark:border-blue-500/20 dark:bg-blue-500/5 md:p-12">

          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white">
            <Code2 size={28} />
          </div>

          <h2 className="mb-4 text-2xl font-bold md:text-3xl">
            {isEnglish
              ? "Skills put into practice"
              : "Des compétences mises en pratique"}
          </h2>

          <p className="mx-auto mb-8 max-w-2xl leading-7 text-slate-600 dark:text-slate-400">
            {isEnglish
              ? "Discover some of the projects where I apply these technologies to build useful digital solutions."
              : "Découvrez quelques projets dans lesquels j'utilise ces technologies pour concevoir des solutions numériques utiles."}
          </p>

          {/* Le lien dirige vers la page des projets dans la langue actuelle. */}
          <Link
            href={`/${locale}/projects`}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700"
          >
            {isEnglish ? "Discover my projects" : "Découvrir mes projets"}
            <ArrowRight size={18} />
          </Link>

        </section>

      </div>
    </main>
  );
}
