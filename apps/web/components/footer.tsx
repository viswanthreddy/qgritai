import { Brand } from "./brand";
import Link from "next/link";
import { BOOKING_URL, LINKEDIN_URL } from "@/lib/marketing-links";

export function Footer() {
  return <footer><div className="shell footer-grid"><div><Brand/><p>Founder-led. Agent-powered. Accountable for outcomes.</p></div><div><strong>Explore</strong><Link href="/solutions">Services</Link><Link href="/work">Work</Link><Link href="/tools">AI Tools</Link><Link href="/about">About</Link><Link href="/careers">Careers</Link></div><div><strong>Trust</strong><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/accessibility">Accessibility</Link><Link href="/security">Security</Link></div><div><strong>Contact</strong><a href={BOOKING_URL}>Book a call</a><a href="mailto:info@qgritai.com">info@qgritai.com</a><a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn</a><span>Hyderabad, India · Working globally</span></div></div><div className="shell footer-base"><span>© {new Date().getFullYear()} QGRITAI. All rights reserved.</span><span>Quantum ambition · Grit-driven execution · AI-powered transformation</span></div></footer>;
}
