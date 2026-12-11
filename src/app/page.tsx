import Image from "next/image";
import Link from "next/link";
import Clock from "@/components/Clock";
import Nav from "@/components/Nav";
import EventActions from "@/components/EventActions";
import Sponsors from "@/components/Sponsors";
import Experience from "@/components/Experience";
import Statement from "@/components/Statement";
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

const STATEMENT = "Almaden Hacks is a one-day high school hackathon in San Jose. Meet other students, form a team, and build a software or hardware project. All experience levels welcome.";

export default function Home() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a><Nav /><HeroMotion />
    <main id="main">
      <section className="hero" id="top" aria-labelledby="hero-title">
        <picture className="hero-visual">
          <Image className="hero-backdrop" src="/art/almaden-panorama.webp" alt="" fill priority unoptimized sizes="100vw" />
        </picture>
        <div className="hero-copy">
          <h1 id="hero-title" aria-label="Almaden Hacks" data-enter><span className="hero-line"><span>Almaden</span></span><span className="hero-line"><span>Hacks</span></span></h1>
          <p className="hero-description" data-enter>A high school hackathon for software and hardware projects in San Jose.</p>
          <div className="hero-actions" data-enter><EventActions /><EventActions kind="discord" className="button button-secondary" /></div>
        </div>
      </section>

      <dl className="facts wrap" aria-label="Event details" data-enter>
        <div><dt>Date</dt><dd><time dateTime="2027-06-05">Saturday, June 5, 2027</time></dd></div>
        <div><dt>Time</dt><dd><time dateTime="2027-06-05T08:00:00-07:00">8:00 AM Pacific</time></dd></div>
        <div><dt>Location</dt><dd>Almaden Valley, San Jose</dd></div>
        <div><dt>Starts in</dt><dd><Clock /></dd></div>
      </dl>

      <section className="statement-section wrap" id="about" aria-labelledby="about-title">
        <h2 id="about-title" className="visually-hidden">About Almaden Hacks</h2>
        <Statement text={STATEMENT} />
        <div className="statement-links">
          <a className="text-link" href={EVENT_LINKS.discord} target="_blank" rel="noreferrer">Join the Discord <Icon name="arrow-up-right" /></a>
          <Link className="text-link" href="/team">Meet the organizers <Icon name="arrow-up-right" /></Link>
        </div>
      </section>

      <section className="build wrap" aria-labelledby="build-title">
        <div className="section-head"><h2 id="build-title">Software, hardware,<br />and students who build.</h2></div>
        <Experience />
      </section>

      <section className="sponsors" id="sponsors" aria-labelledby="sponsors-title">
        <div className="section-head wrap"><h2 id="sponsors-title">Partners &amp; Sponsors</h2><p>Prizes, tools, and support for Almaden Hacks.</p></div>
        <Sponsors />
      </section>

      <section className="faq section-wrap" id="faq" aria-labelledby="faq-title">
        <div className="faq-intro">
          <h2 id="faq-title">A few things<br />to know.</h2>
          <p>Anything else? Ask the organizers directly.</p>
          <a className="text-link" href={EVENT_LINKS.discord} target="_blank" rel="noreferrer">Ask in Discord <Icon name="arrow-up-right" /></a>
        </div>
        <div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<Icon name="plus" className="icon faq-icon" /></summary><p>{answer}</p></details>)}</div>
      </section>

      <section className="closing" aria-labelledby="closing-title">
        <h2 id="closing-title">Big ideas<br /><em>start here.</em></h2>
        <div>
          <p>Saturday, June 5, 2027 · 8:00 AM Pacific<br />Almaden Valley, San Jose</p>
          <div className="actions"><EventActions className="button button-light" /><EventActions kind="discord" className="button button-outline-light" /></div>
        </div>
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
