"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { FiMenu, FiX, FiSun, FiMoon, FiArrowUpRight } from "react-icons/fi";

const links = [
  { label: "Work", href: "/projects" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const pathname = usePathname();
  useEffect(() => setMounted(true), []);
  useEffect(() => setOpen(false), [pathname]);

  return <header className="site-header"><nav className="shell nav-inner" aria-label="Main navigation">
    <Link href="/" className="brand" onClick={() => setOpen(false)}><span className="brand-mark">K<span>.</span></span><span>Kaustubh<span className="brand-last"> Pathak</span></span></Link>
    <div className={`nav-links ${open ? "nav-open" : ""}`}>
      {links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} aria-current={pathname === link.href ? "page" : undefined}>{link.label}</Link>)}
      <Link className="nav-resume" href="/resume" onClick={() => setOpen(false)}>Resume <FiArrowUpRight /></Link>
    </div>
    <div className="nav-controls">
      <button className="icon-button" aria-label="Toggle color theme" onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>{mounted && resolvedTheme === "light" ? <FiMoon /> : <FiSun />}</button>
      <button className="icon-button mobile-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <FiX /> : <FiMenu />}</button>
    </div>
  </nav></header>;
}
