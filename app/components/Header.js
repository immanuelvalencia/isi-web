"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const desktopQuery = "(min-width: 981px)";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Solutions", href: "/#solutions", menu: "solutions" },
  { label: "Projects", href: "/#projects", menu: "projects" },
  { label: "News", href: "/#news", menu: "news" },
  { label: "Company", href: "/#company", menu: "company" },
  { label: "Contact Us", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [activeSolutionView, setActiveSolutionView] = useState("products");

  useEffect(() => {
    function closeMenus(event) {
      if (!event.target.closest(".site-header")) {
        setActiveMenu(null);
      }
    }

    function closeOnEscape(event) {
      if (event.key === "Escape") {
        setActiveMenu(null);
        setIsMobileNavOpen(false);
      }
    }

    function closeOnBreakpointChange() {
      setActiveMenu(null);
      setIsMobileNavOpen(false);
    }

    const media = window.matchMedia(desktopQuery);
    document.addEventListener("click", closeMenus);
    document.addEventListener("keydown", closeOnEscape);
    media.addEventListener("change", closeOnBreakpointChange);

    return () => {
      document.removeEventListener("click", closeMenus);
      document.removeEventListener("keydown", closeOnEscape);
      media.removeEventListener("change", closeOnBreakpointChange);
    };
  }, []);

  function handleNavClick(event, item) {
    const isDesktop = window.matchMedia(desktopQuery).matches;

    if (item.menu && isDesktop) {
      event.preventDefault();
      setIsMobileNavOpen(false);
      setActiveMenu((currentMenu) => {
        const nextMenu = currentMenu === item.menu ? null : item.menu;

        if (nextMenu === "solutions") {
          setActiveSolutionView("products");
        }

        return nextMenu;
      });
      return;
    }

    setActiveMenu(null);
    setIsMobileNavOpen(false);
  }

  function isActive(item) {
    if (activeMenu === item.menu) {
      return true;
    }

    if (item.href === "/contact") {
      return pathname === "/contact";
    }

    if (item.menu === "solutions") {
      return pathname === "/products" || pathname === "/services";
    }

    return pathname === "/" && item.href === "/";
  }

  return (
    <header className="site-header">
      <Link className="brand has-uploaded-logo" href="/" aria-label="Intelligent Systems Innovation home">
        <img className="brand-logo" src="/assets/logo.png" alt="" />
        <span className="brand-mark" aria-hidden="true">
          <span className="logo-node node-one" />
          <span className="logo-node node-two" />
          <span className="logo-node node-three" />
          <span className="logo-line line-one" />
          <span className="logo-line line-two" />
          <strong>ISI</strong>
        </span>
        <span className="brand-text">
          <span>Intelligent Systems</span>
          <span>Innovation</span>
        </span>
      </Link>

      <button
        className="menu-toggle"
        type="button"
        aria-label="Open menu"
        aria-expanded={isMobileNavOpen}
        onClick={() => {
          setIsMobileNavOpen((isOpen) => !isOpen);
          setActiveMenu(null);
        }}
      >
        <span />
        <span />
        <span />
      </button>

      <nav className={`site-nav${isMobileNavOpen ? " is-open" : ""}`} aria-label="Main navigation">
        {navItems.map((item) => (
          <Link
            key={item.label}
            className={`nav-link${isActive(item) ? " is-active" : ""}`}
            href={item.href}
            aria-expanded={item.menu ? activeMenu === item.menu : undefined}
            onClick={(event) => handleNavClick(event, item)}
          >
            {item.label}
          </Link>
        ))}
      </nav>

      <div className={`mega-menu${activeMenu ? " is-open" : ""}`} aria-label="Expanded navigation">
        <SolutionsMegaPanel
          activeMenu={activeMenu}
          activeSolutionView={activeSolutionView}
          setActiveSolutionView={setActiveSolutionView}
          closeMegaMenu={() => setActiveMenu(null)}
        />
        <SimpleMegaPanel
          name="projects"
          title="Projects"
          activeMenu={activeMenu}
          sideLinks={["Smart Intersections", "Urban Corridors", "Public Safety", "Pilot Programs", "City Partnerships"]}
          links={[
            ["Smart Intersection Monitoring", "Analyze vehicle, pedestrian, and cyclist activity at high-priority junctions."],
            ["Safety Intelligence Pilots", "Test AI-assisted safety workflows with measured, human-reviewed outcomes."],
            ["Urban Mobility Dashboards", "Give planning teams clear reporting for infrastructure and policy decisions."],
          ]}
          href="/#projects"
          closeMegaMenu={() => setActiveMenu(null)}
        />
        <SimpleMegaPanel
          name="news"
          title="News"
          activeMenu={activeMenu}
          sideLinks={["Company Updates", "Mobility Insights", "Technology Notes", "Research"]}
          links={[
            ["Latest Company Updates", "Follow new milestones, partnerships, and deployment announcements."],
            ["Mobility Intelligence Insights", "Read about safer transportation, urban data, and AI-enabled operations."],
            ["Human-Centric AI Notes", "Explore how safety systems can remain explainable, useful, and accountable."],
          ]}
          href="/#news"
          closeMegaMenu={() => setActiveMenu(null)}
        />
        <SimpleMegaPanel
          name="company"
          title="Company"
          activeMenu={activeMenu}
          sideLinks={["Overview", "Mission", "Technology", "Approach"]}
          links={[
            ["Our Mission", "Build intelligent mobility systems that help cities become safer and more responsive."],
            ["Our Approach", "Combine AI, transportation knowledge, and human-centered design."],
            ["Our Focus", "Support real city operations with practical tools and reliable data."],
          ]}
          href="/#company"
          closeMegaMenu={() => setActiveMenu(null)}
        />
      </div>
    </header>
  );
}

function SolutionsMegaPanel({ activeMenu, activeSolutionView, setActiveSolutionView, closeMegaMenu }) {
  return (
    <div className={`mega-panel${activeMenu === "solutions" ? " is-active" : ""}`}>
      <aside className="mega-side" aria-label="Solutions categories">
        <button
          className={activeSolutionView === "products" ? "active" : ""}
          type="button"
          onClick={() => setActiveSolutionView("products")}
        >
          Products
        </button>
        <button
          className={activeSolutionView === "services" ? "active" : ""}
          type="button"
          onClick={() => setActiveSolutionView("services")}
        >
          Services
        </button>
      </aside>
      <div className="mega-content">
        <div className={`solution-view${activeSolutionView === "products" ? " is-active" : ""}`}>
          <div className="mega-heading-row">
            <div>
              <h2>Products</h2>
              <p className="mega-intro">Product solutions for understanding road movement, foot traffic, and violations.</p>
            </div>
            <Link className="button secondary mega-action" href="/products" onClick={closeMegaMenu}>
              Learn More
            </Link>
          </div>
          <div className="mega-links">
            <MegaLink href="/products" title="Road Traffic Analytics" onClick={closeMegaMenu}>
              Vehicle classification technology for understanding road movement and traffic patterns.
            </MegaLink>
            <MegaLink href="/products" title="Foot Traffic Analytics" onClick={closeMegaMenu}>
              People counting technology for measuring pedestrian activity and public-space flow.
            </MegaLink>
            <MegaLink href="/products" title="Traffic Violations Detection" onClick={closeMegaMenu}>
              License plate recognition technology for detecting and reviewing traffic violations.
            </MegaLink>
          </div>
        </div>

        <div className={`solution-view${activeSolutionView === "services" ? " is-active" : ""}`}>
          <div className="mega-heading-row">
            <div>
              <h2>Services</h2>
              <p className="mega-intro">Expert services for learning, planning, and applying intelligent mobility systems.</p>
            </div>
            <Link className="button secondary mega-action" href="/services" onClick={closeMegaMenu}>
              Learn More
            </Link>
          </div>
          <div className="mega-links">
            <MegaLink href="/services" title="Consulting" onClick={closeMegaMenu}>
              Advisory support for mobility intelligence strategy, deployment, and data use.
            </MegaLink>
            <MegaLink href="/services" title="Seminars" onClick={closeMegaMenu}>
              Focused sessions on AI mobility intelligence, city safety, and traffic analytics.
            </MegaLink>
            <MegaLink href="/services" title="Workshops" onClick={closeMegaMenu}>
              Hands-on programs for teams exploring AI-powered mobility and safety systems.
            </MegaLink>
          </div>
        </div>
      </div>
    </div>
  );
}

function SimpleMegaPanel({ name, title, activeMenu, sideLinks, links, href, closeMegaMenu }) {
  return (
    <div className={`mega-panel${activeMenu === name ? " is-active" : ""}`}>
      <aside className="mega-side" aria-label={`${title} categories`}>
        {sideLinks.map((link, index) => (
          <Link key={link} className={index === 0 ? "active" : ""} href={href} onClick={closeMegaMenu}>
            {link}
          </Link>
        ))}
      </aside>
      <div className="mega-content">
        <h2>{title}</h2>
        <div className="mega-links">
          {links.map(([linkTitle, description]) => (
            <MegaLink key={linkTitle} href={href} title={linkTitle} onClick={closeMegaMenu}>
              {description}
            </MegaLink>
          ))}
        </div>
      </div>
    </div>
  );
}

function MegaLink({ href, title, children, onClick }) {
  return (
    <Link href={href} onClick={onClick}>
      <strong>{title}</strong>
      <span>{children}</span>
    </Link>
  );
}
