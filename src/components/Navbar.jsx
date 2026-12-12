import { useState, useEffect } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import "../styles/Navbar.css";

const links = [
  { name: "Home", path: "/" },
  { name: "About", path: "/#about", hash: "#about" },
  { name: "Programs", path: "/classes" },
  { name: "Trainers", path: "/trainers" },
  { name: "Membership", path: "/membership" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname, hash, key } = useLocation();

  const closeMenu = () => setOpen(false);

  // Route / hash badalne par scroll handle karo (ScrollToHash ki zaroorat nahi)
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => {
        document
          .getElementById(hash.slice(1))
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 80);
      return () => clearTimeout(t);
    }
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname, hash, key]);

  // NavLink sirf pathname dekhta hai, isliye hash ko khud check karte hain
  const isLinkActive = (link, routerActive) => {
    if (link.hash) return pathname === "/" && hash === link.hash;
    if (link.path === "/") return pathname === "/" && hash !== "#about";
    return routerActive;
  };

  const getLinkClass = (link) => ({ isActive }) =>
    isLinkActive(link, isActive) ? "nav-link active" : "nav-link";

  // Pehle se "/#about" par hon aur About dobara click karein to router
  // navigate nahi karta, isliye manually scroll
  const handleClick = (link) => () => {
    closeMenu();
    if (link.hash && pathname === "/" && hash === link.hash) {
      document
        .getElementById(link.hash.slice(1))
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        {/* BRAND */}
        <Link to="/" className="logo" onClick={closeMenu}>
          <span className="logo-name">
            LUMORA<span className="logo-dot">.</span>
          </span>
          <span className="logo-subtitle">FITNESS &amp; WELLNESS</span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="desktop-nav">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              end={link.path === "/"}
              className={getLinkClass(link)}
              onClick={handleClick(link)}
            >
              {link.name}
            </NavLink>
          ))}
        </nav>

        {/* CTA */}
        <Link to="/membership" className="nav-cta">
          <span>BOOK A SESSION</span>
          <span className="nav-cta-icon">
            <ArrowUpRight size={17} />
          </span>
        </Link>

        {/* MOBILE TOGGLE */}
        <button
          className={`menu-toggle ${open ? "is-open" : ""}`}
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
        >
          {open ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="mobile-menu-inner">
              <span className="mobile-menu-label">EXPLORE LUMORA</span>

              {links.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.045 }}
                >
                  <NavLink
                    to={link.path}
                    end={link.path === "/"}
                    className={getLinkClass(link)}
                    onClick={handleClick(link)}
                  >
                    {link.name}
                    <ArrowUpRight size={17} />
                  </NavLink>
                </motion.div>
              ))}

              <Link to="/contact" className="mobile-book-btn" onClick={closeMenu}>
                BOOK YOUR SESSION
                <ArrowUpRight size={18} />
              </Link>

              <p className="mobile-menu-note">
                Move better. Feel stronger. Live brighter.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}