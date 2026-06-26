import Link from "next/link";

const quickLinks = [
  { title: "Home", path: "/" },
  { title: "Teams", path: "/teams" },
  { title: "Fixtures", path: "/fixtures" },
  { title: "Standings", path: "/standings" },
];

const resources = [
  { title: "About", path: "/about" },
  { title: "Contact", path: "/contact" },
  { title: "Privacy Policy", path: "/privacy-policy" },
  { title: "Terms & Conditions", path: "/terms" },
];

const Footer = () => {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo */}
          <div>
            <h2 className="text-2xl font-bold text-white">
              FIFA <span className="text-green-400">WC26</span>
            </h2>

            <p className="mt-4 text-sm leading-7">
              Your ultimate destination for FIFA World Cup 2026 fixtures,
              standings, teams, statistics, and live tournament updates.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className="hover:text-green-400 transition"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">Resources</h3>

            <ul className="space-y-3">
              {resources.map((link) => (
                <li key={link.path}>
                  <Link
                    href={link.path}
                    className="hover:text-green-400 transition"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="mb-5 text-lg font-semibold text-white">
              Stay Updated
            </h3>

            <p className="mb-4 text-sm">
              Get the latest World Cup news and match updates.
            </p>

            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="w-full rounded-l-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none focus:border-green-400"
              />

              <button className="rounded-r-lg bg-green-500 px-5 font-semibold text-black transition hover:bg-green-400">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="my-10 border-t border-zinc-800"></div>

        <div className="flex flex-col items-center justify-between gap-4 text-sm md:flex-row">
          <p>© {new Date().getFullYear()} FIFA WC26. All rights reserved.</p>

          <div className="flex gap-6">
            <Link href="#" className="hover:text-green-400">
              Facebook
            </Link>

            <Link href="#" className="hover:text-green-400">
              X
            </Link>

            <Link href="#" className="hover:text-green-400">
              Instagram
            </Link>

            <Link href="#" className="hover:text-green-400">
              YouTube
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
