import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import "./Navbar.css";

const menus = [
  {
    label: "Blogs",
    items: [
      {
        label: "Inzaghi's Group Blog",
        href: "https://medium.com/@izzumiposhaf29",
      },
      {
        label: "WordPress Blog",
        href: "https://inzaghiposuma.wordpress.com/blog-posts",
      },
      {
        label: "Inzaghi's Blog Aggregator",
        target: "_blank",
        href: "https://inzaghis-blog-aggregator.vercel.app",
      },
    ],
  },
  {
    label: "Portals",
    to: "/portals",
    items: [
      { label: "Widgets", to: "/portals/widgets" },
      { label: "Technology Tutorials", to: "/portals/tech-tutorials" },
      { label: "IT Project Lists", to: "/portals/projects" },
      { label: "Language Portal", to: "/portals/language-portal" },
      { label: "Career Portal", to: "/portals/career-portal" },
      { label: "Learning Materials", to: "/portals/learning-materials" },
      { label: "Entertainment Portal", to: "/portals/entertainment-portal" },
      { label: "Link Pages", to: "/portals/link-pages" },
      { label: "Muslims Portal", to: "/portals/muslim-portal" },
      { label: "Miscellaneous", to: "/portals/miscellaneous" },
    ],
    allLabel: "All Portals",
  },
  {
    label: "Apps",
    to: "/apps",
    items: [
      { label: "Converters", to: "/apps/converters" },
      { label: "Calculators", to: "/apps/calculators" },
      { label: "Generators", to: "/apps/generators" },
      { label: "Formatters", to: "/apps/formatters" },
      { label: "File Converter", to: "/apps/file-converter" },
      { label: "Utilities", to: "/apps/utilities" },
      { label: "Tester Tools", to: "/apps/tester-tools" },
    ],
    allLabel: "All Apps",
  },
  {
    label: "About & Profile",
    items: [
      { label: "About", to: "/about" },
      { label: "Profile", to: "/profile" },
      { label: "Disclaimer", to: "/disclaimer" },
      { label: "Privacy Policy", to: "/privacy-policy" },
    ],
  },
  {
    label: "Inzaghi's Group",
    to: "/networks",
    items: [
      { label: "Inzaghi's Blog", href: "/inzaghis-group/inzaghis-blog" },
      { label: "Inzaghi's Media", href: "/inzaghis-group/inzaghis-media" },
      { label: "Inzaghi's Dev", href: "/inzaghis-group/inzaghis-dev" },
      {
        label: "Inzaghi's Archives",
        href: "/inzaghis-group/inzaghis-archives",
      },
      { label: "Inzaghi's App", href: "/inzaghis-group/inzaghis-app" },
      { label: "Inzaghi's AI", href: "/inzaghis-group/inzaghis-ai" },
    ],
    allLabel: "All Networks",
  },
  {
    label: "Switch to",
    items: [
      {
        label: "Old Inzaghi's Sites",
        href: "https://sites.google.com/view/inzaghis-sites",
      },
      { label: "WordPress Site", href: "https://inzaghiposuma.wordpress.com/" },
      { label: "Preview (Webflow)", href: "https://inzaghi-site.webflow.io" },
      {
        label: "InzaTech Poshaf [NEW]",
        target: "_blank",
        href: "https://inzatech.poshaf.workers.dev",
      },
    ],
  },
];

function Chevron({ open }) {
  return (
    <svg
      className={`siteNavChevron w-[15px] h-[15px] transition-transform duration-[180ms] ${open ? "isOpen rotate-180" : ""}`}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path
        d="m6 9 6 6 6-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function NavItem({ item, onNavigate }) {
  if (item.to) {
    return (
      <Link
        to={item.to}
        onClick={onNavigate}
        className="siteNavDropdownLink block py-[10px] px-3 rounded-[9px] text-slate-600 text-[13px] font-semibold leading-[1.25] no-underline whitespace-nowrap transition-[background-color,color] duration-[180ms] hover:text-[#0f172a] hover:bg-slate-100 max-[1024px]:py-[10px] max-[1024px]:px-[14px] max-[1024px]:whitespace-normal"
      >
        {item.label}
      </Link>
    );
  }

  const { label, href, ...props } = item;

  return (
    <a
      href={href}
      onClick={onNavigate}
      className="siteNavDropdownLink block py-[10px] px-3 rounded-[9px] text-slate-600 text-[13px] font-semibold leading-[1.25] no-underline whitespace-nowrap transition-[background-color,color] duration-[180ms] hover:text-[#0f172a] hover:bg-slate-100 max-[1024px]:py-[10px] max-[1024px]:px-[14px] max-[1024px]:whitespace-normal"
      {...props}
      rel={props.target === "_blank" ? "noopener noreferrer" : props.rel}
    >
      {label}
    </a>
  );
}

export default function Navbar() {
  const location = useLocation();
  const [activeMenu, setActiveMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const closeOnOutsideClick = (event) => {
      if (!navRef.current?.contains(event.target)) setActiveMenu(null);
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, []);

  const toggleMenu = (label) =>
    setActiveMenu((current) => (current === label ? null : label));
  const isCurrent = (path) =>
    path === "/"
      ? location.pathname === path
      : location.pathname.startsWith(path);
  const closeAll = () => {
    setActiveMenu(null);
    setMobileOpen(false);
  };

  return (
    <header
      className="siteNav sticky top-0 z-[1000] border-b border-[rgba(226,232,240,0.75)] bg-[rgba(255,255,255,0.82)] backdrop-blur-[18px] font-[family-name:Inter,Helvetica_Neue,Arial,sans-serif]"
      ref={navRef}
    >
      <div className="siteNavInner mx-auto flex max-w-[1280px] min-h-[80px] items-center justify-between gap-6 px-6 max-[1280px]:gap-3 max-[1280px]:px-[18px] max-[1024px]:min-h-[72px] max-[768px]:px-[14px]">
        <Link
          to="/"
          className="siteNavBrand flex shrink-0 items-center"
          aria-label="Inzaghi's Sites home"
          onClick={closeAll}
        >
          <img
            src="/icons/inzaghis-sites-logo-vertical-transparent.png"
            title="Inzaghi's Sites"
            alt="Inzaghi's Sites"
            className="block h-14 w-auto max-[1024px]:h-12 max-[768px]:h-11"
          />
        </Link>

        <nav
          className={`siteNavLinks flex flex-1 items-center justify-center gap-1 max-[1024px]:absolute max-[1024px]:top-[calc(100%+8px)] max-[1024px]:right-4 max-[1024px]:left-4 max-[1024px]:max-h-[calc(100vh-88px)] max-[1024px]:overflow-auto max-[1024px]:rounded-2xl max-[1024px]:border max-[1024px]:border-slate-200 max-[1024px]:bg-[#f9fcf9]/95 max-[1024px]:dark-mode:bg-[#222522] max-[1024px]:p-2.5 max-[1024px]:shadow-[0_16px_30px_rgba(15,23,42,0.14)] ${mobileOpen ? "mobileOpen max-[1024px]:block" : "max-[1024px]:hidden"}`}
          aria-label="Main navigation"
        >
          <Link
            to="/"
            className={`siteNavLink appearance-none inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-xl border-0 bg-transparent px-[13px] py-2.5 text-[13px] font-[650] leading-none tracking-[0.01em] text-slate-600 no-underline transition-[color,background-color] duration-[180ms] hover:bg-[#c1e0d1] hover:text-[#0f172a] max-[1280px]:px-[9px] max-[1280px]:text-xs max-[1024px]:w-full max-[1024px]:justify-between max-[1024px]:px-[14px] max-[1024px]:py-[13px] max-[1024px]:text-sm ${isCurrent("/") ? "active bg-[#cfefdf] text-[#059669]" : ""}`}
            onClick={closeAll}
          >
            Home
          </Link>
          <Link
            to="/contact"
            className={`siteNavLink appearance-none inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-xl border-0 bg-transparent px-[13px] py-2.5 text-[13px] font-[650] leading-none tracking-[0.01em] text-slate-600 no-underline transition-[color,background-color] duration-[180ms] hover:bg-[#c1e0d1] hover:text-[#0f172a] max-[1280px]:px-[9px] max-[1280px]:text-xs max-[1024px]:w-full max-[1024px]:justify-between max-[1024px]:px-[14px] max-[1024px]:py-[13px] max-[1024px]:text-sm ${isCurrent("/contact") ? "active bg-[#cfefdf] text-[#059669]" : ""}`}
            onClick={closeAll}
          >
            Contact
          </Link>
          {menus.map((menu) => {
            const open = activeMenu === menu.label;
            const menuIsCurrent = menu.to && isCurrent(menu.to);
            return (
              <div
                className="siteNavMenu relative max-[1024px]:w-full [&:nth-last-child(-n+2)_.siteNavDropdown]:right-0 [&:nth-last-child(-n+2)_.siteNavDropdown]:left-auto"
                key={menu.label}
              >
                <button
                  type="button"
                  className={`siteNavLink siteNavMenuButton appearance-none inline-flex cursor-pointer items-center gap-1 whitespace-nowrap rounded-xl border-0 bg-transparent px-[13px] py-2.5 text-[13px] font-[650] leading-none tracking-[0.01em] text-slate-600 no-underline transition-[color,background-color] duration-[180ms] hover:bg-[#c1e0d1] hover:text-[#0f172a] font-[inherit] max-[1280px]:px-[9px] max-[1280px]:text-xs max-[1024px]:w-full max-[1024px]:justify-between max-[1024px]:px-[14px] max-[1024px]:py-[13px] max-[1024px]:text-sm ${menuIsCurrent ? "active bg-[#cfefdf] text-[#059669]" : ""}`}
                  onClick={() => toggleMenu(menu.label)}
                  aria-expanded={open}
                >
                  {menu.label}
                  <Chevron open={open} />
                </button>
                {open && (
                  <div className="siteNavDropdown absolute top-[calc(100%+10px)] left-0 min-w-[210px] rounded-2xl border border-slate-200 bg-[#f9fcf9]/95 dark-mode:bg-[#222522] p-2 shadow-[0_16px_30px_rgba(15,23,42,0.14)] max-[1024px]:static max-[1024px]:my-[4px_0_8px] max-[1024px]:min-w-0 max-[1024px]:rounded-[10px] max-[1024px]:bg-[#f9fcf9]/95 max-[1024px]:dark-mode:bg-[#222522] max-[1024px]:p-[5px] max-[1024px]:shadow-none">
                    {menu.items.map((item) => (
                      <NavItem
                        item={item}
                        onNavigate={closeAll}
                        key={item.label}
                      />
                    ))}
                    {menu.allLabel && (
                      <>
                        <div className="siteNavDivider mx-[2px] my-[6px] h-px bg-slate-200" />
                        <Link
                          className="siteNavDropdownLink siteNavAllLink block py-[10px] px-3 rounded-[9px] text-[13px] font-[750] leading-[1.25] text-[#059669] no-underline whitespace-nowrap transition-[background-color,color] duration-[180ms] hover:text-[#0f172a] hover:bg-slate-100 max-[1024px]:py-[10px] max-[1024px]:px-[14px] max-[1024px]:whitespace-normal"
                          to={menu.to}
                          onClick={closeAll}
                        >
                          {menu.allLabel}
                        </Link>
                      </>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="siteNavActions flex shrink-0 items-center">
          <a
            className="siteNavSignIn rounded-[13px] border border-[#0f172a] bg-[#020b20] px-[25px] py-[13px] text-[13px] font-[750] text-white no-underline shadow-[0_5px_13px_rgba(15,23,42,0.16)] transition-[transform,background-color] duration-[180ms] hover:translate-y-[-1px] hover:bg-[#18233a] hover:text-white max-[768px]:px-[14px] max-[768px]:py-[11px]"
            href="/includes/login-page"
          >
            Sign in
          </a>
          <button
            type="button"
            className="siteNavMobileToggle ml-2 hidden h-[42px] w-[42px] cursor-pointer rounded-[10px] border-0 bg-transparent p-2.5 hover:bg-[#eef2f5] max-[1024px]:block"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label="Toggle navigation"
            aria-expanded={mobileOpen}
          >
            <span className="mx-auto my-1 block h-[2px] w-[21px] rounded-full bg-[#1e293b]" />
            <span className="mx-auto my-1 block h-[2px] w-[21px] rounded-full bg-[#1e293b]" />
            <span className="mx-auto my-1 block h-[2px] w-[21px] rounded-full bg-[#1e293b]" />
          </button>
        </div>
      </div>
    </header>
  );
}
