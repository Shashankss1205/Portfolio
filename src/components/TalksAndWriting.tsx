import { FiExternalLink } from "react-icons/fi";

const talks = [
  {
    "date": "Nov 2026 · Bengaluru",
    "venue": "WeAreDevelopers Conference India",
    "title": "Agentic forecasting with sktime",
    "summary": "How a forecasting agent can select a model, run an experiment and evaluate its predictions with sktime.",
    "action": "Conference session",
    "href": "https://www.wearedevelopers.com/conference-india/agenda/sessions/agentic-forecasting-with-sktime-towards-autonomous-time-series-analysis-1294208"
  },
  {
    "date": "2026 · Germany",
    "venue": "Google Summer of Code Mentor Summit",
    "title": "CodeGraphContext",
    "summary": "I presented the open-source project I maintain for exploring codebases as graphs of functions, classes and dependencies.",
    "action": "Explore the project",
    "href": "https://github.com/CodeGraphContext/CodeGraphContext"
  }
];
const articles = [
  {
    "date": "Feb 2026",
    "title": "Why I built CodeGraphContext",
    "summary": "What a call graph tells a coding assistant about a repository that a text search can miss.",
    "href": "https://medium.com/@shashankshekharsingh1205/coding-specifically-for-the-love-of-structure-why-i-built-codegraphcontext-598f1d26bac5"
  },
  {
    "date": "Nov 2025",
    "title": "From idea to user tool at HumanAI",
    "summary": "Turning historical-document OCR research into a tool people can use to transcribe archival pages.",
    "href": "https://medium.com/@shashankshekharsingh1205/from-idea-to-user-tool-continuing-my-journey-with-humanai-in-the-google-summer-of-code-2025-96243994fd4f"
  },
  {
    "date": "Aug 2025",
    "title": "Building CodeGraphContext",
    "summary": "My Summer of Bitcoin end-term report on turning a Bitcoin development assistant into a code graph engine.",
    "href": "https://medium.com/@shashankshekharsingh1205/building-codegraphcontext-my-end-term-journey-in-summer-of-bitcoin-2025-422c9a4dc87e"
  },
  {
    "date": "Jul 2025",
    "title": "Building AI-powered Bitcoin development tools",
    "summary": "My mid-term experiments with two sources of context for developers: mailing-list discussions and the structure of the code itself.",
    "href": "https://medium.com/@shashankshekharsingh1205/building-ai-powered-bitcoin-development-tools-my-mid-term-journey-in-summer-of-bitcoin-2025-33af06c39592"
  },
  {
    "date": "Aug 2024",
    "title": "My journey with libbitcoin",
    "summary": "What I learned working on libbitcoin during my first Summer of Bitcoin.",
    "href": "https://medium.com/@shashankshekharsingh1205/my-journey-with-libbitcoin-in-summer-of-bitcoin-program-2024-part-2-7d9ca2d92a17"
  }
];

export default function TalksAndWriting() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <section id="talks" aria-labelledby="talks-heading" className="py-24 scroll-mt-12">
        <h2 id="talks-heading" className="text-4xl sm:text-5xl font-bold mb-10">Talks &amp; demos</h2>
        <div className="grid gap-5 lg:grid-cols-3">
          {talks.map((talk) => (
            <article key={talk.title} className="flex flex-col rounded-2xl border border-card-border bg-card p-6">
              <p className="font-mono text-sm text-accent">{talk.date}</p>
              <h3 className="mt-5 text-2xl font-semibold">{talk.title}</h3>
              <p className="mt-2 text-sm font-medium">{talk.venue}</p>
              <p className="mt-4 mb-6 text-muted leading-relaxed">{talk.summary}</p>
              <a href={talk.href} className="mt-auto text-accent hover:underline">{talk.action}</a>
            </article>
          ))}
          <a href="https://www.youtube.com/watch?v=KYYSdxhg1xU" className="group rounded-2xl border border-card-border bg-card overflow-hidden">
            <img src="https://i.ytimg.com/vi/KYYSdxhg1xU/hqdefault.jpg" alt="" width={480} height={360} className="aspect-video w-full object-cover" />
            <div className="p-6">
              <p className="font-mono text-sm text-accent">Sep 2025 · Video demo</p>
              <h3 className="mt-2 text-xl font-semibold group-hover:underline">Introducing CodeGraphContext</h3>
              <p className="mt-2 text-muted">Watch the code graph in action on YouTube.</p>
            </div>
          </a>
        </div>
      </section>
      <section id="writing" aria-labelledby="writing-heading" className="pb-24 pt-12 scroll-mt-12">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
          <h2 id="writing-heading" className="text-4xl sm:text-5xl font-bold">Writing</h2>
          <a href="https://medium.com/@shashankshekharsingh1205" className="text-accent hover:underline">All articles on Medium</a>
        </div>
        <ul className="divide-y divide-white/10 border-y border-white/10">
          {articles.map((article) => (
            <li key={article.href}>
              <a href={article.href} className="group grid items-baseline gap-2 py-6 sm:grid-cols-[7rem_1fr_auto] sm:gap-6">
                <span className="font-mono text-sm text-accent">{article.date}</span>
                <div>
                  <h3 className="text-xl font-semibold group-hover:underline">{article.title}</h3>
                  <p className="mt-2 text-muted leading-relaxed">{article.summary}</p>
                </div>
                <FiExternalLink aria-hidden="true" className="hidden sm:block text-muted" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
