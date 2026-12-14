import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const Nav = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  const isHome = pathname === "/";
  const isWork = pathname === "/work" || pathname.startsWith("/case-studies");
  const isCaseStudy = pathname.startsWith("/case-studies");
  const isAbout = pathname === "/about";
  const isContact = pathname === "/contact";

  // On the home page the top links are Work / Approach / About / Contact.
  // Work and About open their pages; Approach and Contact jump to sections of the home page.
  const homeLinks = [
    { label: "Work", to: "/work" },
    { label: "Approach", href: "#how" },
    { label: "About", to: "/about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav className={["nav", isHome && "nav-home", isCaseStudy ? "nav-case" : (isHome || isWork || isAbout || isContact) && "nav-wide"].filter(Boolean).join(" ")}>
      <div className="nav-inner">
        <Link to="/" className="nav-mark">
          Lucas Daneluz — <b>Product Manager</b>
        </Link>
        <div className="nav-status" />
        <div className="nav-links">
          {isHome ? (
            homeLinks.map((l) =>
              l.to ? <Link key={l.label} to={l.to}>{l.label}</Link> : <a key={l.label} href={l.href}>{l.label}</a>
            )
          ) : (
            <>
              <Link to="/" className={isHome ? "active" : ""}>Home</Link>
              <Link to="/work" className={isWork ? "active" : ""}>Work</Link>
              <Link to="/about" className={isAbout ? "active" : ""}>About</Link>
              <Link to="/contact" className={isContact ? "active" : ""}>Contact</Link>
            </>
          )}
          <button
            className="nav-hamburger"
            onClick={() => setOpen(v => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="nav-mobile">
          {isHome ? (
            homeLinks.map((l) =>
              l.to ? (
                <Link key={l.label} to={l.to} onClick={() => setOpen(false)}>{l.label}</Link>
              ) : (
                <a key={l.label} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
              )
            )
          ) : (
            <>
              <Link to="/" onClick={() => setOpen(false)} className={isHome ? "active" : ""}>Home</Link>
              <Link to="/work" onClick={() => setOpen(false)} className={isWork ? "active" : ""}>Work</Link>
              <Link to="/about" onClick={() => setOpen(false)} className={isAbout ? "active" : ""}>About</Link>
              <Link to="/contact" onClick={() => setOpen(false)} className={isContact ? "active" : ""}>Contact</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Nav;
