"use client";

import { Menu, X } from "lucide-react";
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

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="shell nav-wrap">
    <Link className="brand" href="/"><span className="brand-mark">Q</span><span className="brand-wordmark">QGRITAI</span></Link>
    <nav className={open ? "nav-links open" : "nav-links"} aria-label="Primary navigation">
      {links.map(([label, href]) => <Link key={label} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
      <a className="button button-small" href={BOOKING_URL} {...(isExternalBooking ? { target: "_blank", rel: "noopener noreferrer" } : {})}>Book a call</a>
    </nav>
    <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
  </div></header>;
}
