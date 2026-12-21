"use client";

import { Brand } from "./brand";
import { Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { BOOKING_URL, isExternalBooking } from "@/lib/marketing-links";

const links = [
  ["Services", "/solutions"],
  ["Industries", "/industries"],
  ["Work", "/work"],
  ["AI Tools", "/tools"],
  ["Insights", "/insights"],
  ["About", "/about"],
  ["Careers", "/careers"],
];

function switchTheme() {
  const root = document.documentElement;
  const dark = root.dataset.theme
    ? root.dataset.theme === "dark"
    : window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
  try {
    localStorage.setItem("qgritai-theme", root.dataset.theme);
  } catch {
    // The current page still works when the browser blocks storage.
  }
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="shell nav-wrap">
    <Link aria-label="QGritAI home" href="/"><Brand/></Link>
    <nav className={open ? "nav-links open" : "nav-links"} aria-label="Primary navigation">
      {links.map(([label, href]) => <Link key={label} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
      <a className="button button-small" href={BOOKING_URL} {...(isExternalBooking ? { target: "_blank", rel: "noopener noreferrer" } : {})}>Book a call</a>
    </nav>
    <button type="button" className="theme-toggle" onClick={switchTheme}>
      <span className="to-light"><Sun size={19} aria-hidden="true"/>Switch to light mode</span>
      <span className="to-dark"><Moon size={19} aria-hidden="true"/>Switch to dark mode</span>
    </button>
    <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
  </div></header>;
}
