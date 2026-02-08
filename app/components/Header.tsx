import { Link } from "react-router";

export function Header() {
  return (
    <header>
      <nav className="bg-slate-800 text-white py-4 sticky top-0 z-50 shadow-lg border-b border-blue-500/20">
        <div className="max-w-6xl mx-auto px-4 md:px-5 flex justify-between items-center">
          <div className="text-2xl font-bold">
            <Link
              to="/"
              className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent no-underline transition-opacity duration-300 hover:opacity-80"
            >
              Portfolio
            </Link>
          </div>
          <ul className="flex flex-col md:flex-row list-none gap-4 md:gap-8">
            <li>
              <Link
                to="/"
                className="text-slate-300 no-underline transition-colors duration-300 font-medium hover:text-blue-400"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="text-slate-300 no-underline transition-colors duration-300 font-medium hover:text-blue-400"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/services"
                className="text-slate-300 no-underline transition-colors duration-300 font-medium hover:text-blue-400"
              >
                Services
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="text-slate-300 no-underline transition-colors duration-300 font-medium hover:text-blue-400"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
}
