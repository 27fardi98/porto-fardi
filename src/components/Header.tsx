import { Link } from "@tanstack/react-router";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-(--line) bg-(--header-bg) px-4 backdrop-blur-lg">
      <nav className="page-wrap flex w-full items-center gap-x-4 py-3 sm:py-4">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-sm font-semibold sm:ml-4">
          <Link
            to="/"
            className="nav-link"
            activeProps={{ className: "nav-link is-active" }}
          >
            Home
          </Link>
          <Link
            to="/about"
            className="nav-link"
            activeProps={{ className: "nav-link is-active" }}
          >
            About
          </Link>
          <a
            href="https://www.linkedin.com/in/fardi-ansyah-282a991bb/"
            className="nav-link"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            href="https://www.cake.me/resumes/s--xyim-Dn7oo-uvTvfZY8dAg--/fardiansyah-34e6a7"
            className="nav-link"
            target="_blank"
            rel="noreferrer"
          >
            CV
          </a>
        </div>
        <div className="ml-auto shrink-0 sm:mr-4">
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
