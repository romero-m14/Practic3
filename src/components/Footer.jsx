const Footer = () => {
  return (
    <footer className="w-full bg-transparent border-t border-slate-100 dark:border-slate-800/60 py-5 mt-auto transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-center justify-center gap-1.5 text-[11px] font-medium text-slate-400">
        <span>© 2024 SaaS Dash Inc. All rights reserved.</span>
        <span className="hidden sm:inline text-slate-300 dark:text-slate-700">
          •
        </span>
        <div className="flex items-center gap-1.5">
          <a
            href="#privacy"
            className="hover:text-slate-600 dark:hover:text-slate-200 underline underline-offset-2 transition-colors"
          >
            Privacy Policy
          </a>
          <span className="text-slate-300 dark:text-slate-700">•</span>
          <a
            href="#terms"
            className="hover:text-slate-600 dark:hover:text-slate-200 underline underline-offset-2 transition-colors"
          >
            Terms of Service
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
