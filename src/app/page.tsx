import Image from "next/image";
import Link from "next/link";
import Clock from "@/components/Clock";
import Nav from "@/components/Nav";
import EventActions from "@/components/EventActions";
import Sponsors from "@/components/Sponsors";
import Experience from "@/components/Experience";
import { EVENT_LINKS } from "@/lib/event";
import Icon from "@/components/Icon";
import HeroMotion from "@/components/HeroMotion";
import FooterWordmark from "@/components/FooterWordmark";

const faqs = [
  ["New to hackathons?", "You’re welcome here. Build an app, game, website, or hardware project with other high school students. No experience needed."],
  ["When and where?", "June 5, 2027, starting at 8:00 AM Pacific in Almaden Valley, San Jose. The venue and full eligibility details are coming soon."],
  ["Do I need a team?", "Come with friends or meet teammates at the event. Bring a laptop and charger; team details and a packing list will follow."],
  ["Will there be hardware?", "Yes! Hardware will be part of Almaden Hacks, alongside software projects. Details on available equipment and materials are coming soon."],
  ["Can I help or sponsor?", "Yes. Read our sponsor prospectus for ways to contribute funding, tools, hardware, food, or mentoring. Financial contributions can be coordinated through our HCB page."],
];
export default function Home() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a><Nav /><HeroMotion />
    <main id="main">
      <section className="hero" id="top" aria-labelledby="hero-title">
        <picture className="hero-visual">
          <Image className="hero-backdrop" src="/art/almaden-panorama.webp" alt="" fill priority unoptimized sizes="100vw" />
        </picture>
        <div className="hero-copy">
          <div className="hero-title-lockup"><h1 id="hero-title" aria-label="Almaden Hacks" data-enter><span className="hero-line"><span>Almaden</span></span><span className="hero-line"><span className="hero-last-line">Hacks</span></span></h1></div>
          <p className="hero-description" data-enter>A high school hackathon for software and hardware projects in San Jose.</p>
          <div className="hero-actions" data-enter><EventActions /><EventActions kind="discord" className="button button-secondary" /></div>
        </div>
      </section>

      <section className="event-bar section-wrap" aria-label="Event details">
        <div className="event-date"><time dateTime="2027-06-05T08:00:00-07:00">June 5, 2027</time><p>8:00 AM Pacific · Almaden Valley, San Jose</p></div>
        <Clock />
      </section>

      <section className="about section-wrap" id="about" aria-labelledby="about-title">
        <div className="about-grid">
          <h2 id="about-title">Software, hardware,<br />and students who build.</h2>
          <div className="about-copy"><p>Meet other high school students and build a software or hardware project. All experience levels welcome.</p><a className="text-link" href={EVENT_LINKS.discord} target="_blank" rel="noreferrer">Join the Discord <Icon name="arrow-up-right" /></a></div>
        </div>
        <Experience />
      </section>

      <section className="sponsors section-wrap" id="sponsors" aria-labelledby="sponsors-title">
        <div className="sponsor-heading"><h2 id="sponsors-title">Partners &amp; Sponsors</h2><p>Prizes, tools, and support for Almaden Hacks.</p></div>
        <Sponsors />
        <Link className="text-link" href="/sponsor" style={{ marginTop: 28 }}>Become a sponsor · Read the prospectus <Icon name="arrow-up-right" /></Link>
      </section>

      <section className="faq section-wrap" id="faq" aria-labelledby="faq-title">
        <div className="faq-intro"><h2 id="faq-title">A few things<br />to know.</h2></div>
        <div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<Icon name="plus" className="icon faq-icon" /></summary><p>{answer}</p></details>)}</div>
      </section>

    </main>
    <footer className="footer">
      <FooterWordmark />
      <div className="footer-top"><div><a href="#about">About</a><Link href="/sponsor">Sponsorship</Link><a href="#faq">FAQ</a><Link href="/team">Our Team</Link></div><a href="#top" className="back-top">Back to top <Icon name="arrow-up" /></a></div>
      <div className="footer-bottom"><span>Organized by students at Leland High School.</span><a href="https://hcb.hackclub.com/almaden-hacks" target="_blank" rel="noreferrer">Fiscally sponsored by HCB</a></div>
      <div className="design-credit"><span>Website designed by <a href="https://mariolin.com" target="_blank" rel="noreferrer">Mario Lin</a> and <a href="https://rishithc.com" target="_blank" rel="noreferrer">Rishith Chennupati</a></span><a href="https://github.com/rishith-c" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/rishith-chennupati-b4ba202a4/" target="_blank" rel="noreferrer">LinkedIn</a></div>
    </footer>
  </>;
}
