import Projects from "../pages/Projects";

function Portfolio() {
  return (
    <div className="min-h-screen noise-overlay bg-navy-50 dark:bg-navy-900">
      <header className="fixed top-0 inset-x-0 z-50 bg-navy-50/80 dark:bg-navy-900/80 backdrop-blur border-b border-navy-200 dark:border-navy-800">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center">
          <span className="font-display text-xl font-semibold text-navy-900 dark:text-white">
            Tom Erickson
          </span>
          <span className="ml-3 text-sm text-navy-500 dark:text-navy-400">Projects</span>
        </div>
      </header>
      <main>
        <Projects />
      </main>
    </div>
  );
}

export default Portfolio;
