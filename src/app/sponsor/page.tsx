import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import Nav from "@/components/Nav";
import prospectus from "@/lib/sponsorship.json";
import styles from "./Sponsor.module.css";
import Icon from "@/components/Icon";

export const metadata: Metadata = {
  title: "Sponsor Prospectus | Almaden Hacks",
  description: "Help students build software and hardware projects. Explore sponsorship, equipment, credits, food, and mentoring opportunities with Almaden Hacks.",
};

const contact = `mailto:${prospectus.contact}?subject=Almaden%20Hacks%20sponsorship`;
const partners = [
  { name: "ElevenLabs", logo: "/marks/elevenlabs.svg" },
  { name: "PCBWay", logo: "/marks/pcbway.svg" },
  { name: "iFixit", logo: "/marks/ifixit.svg" },
  { name: "Browserbase", logo: "/marks/browserbase.svg" },
];

export default function SponsorPage() {
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Nav />
    <main id="main" className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.landscape}><Image src="/art/almaden-panorama.webp" alt="" fill priority sizes="100vw" /></div>
        <div className={styles.heroContent}>
          <Link className="text-link" href="/">Almaden Hacks</Link>
          <p className={styles.label}>Sponsor prospectus · 2027</p>
          <h1>Give the next generation<br /><em>room to build.</em></h1>
          <p className={styles.lead}>A student-built day of software, hardware, and possibility. Help make it happen in the heart of Almaden.</p>
          <div className={styles.actions}><a className="button" href={contact}>Let’s partner <Icon name="arrow-up-right" /></a><a className="button button-secondary" href="/downloads/almaden-hacks-sponsor-prospectus.pdf" download>Download prospectus <Icon name="arrow-down" /></a></div>
        </div>
      </header>

      <div className={styles.facts} aria-label="Event at a glance"><div><span>When</span><strong>{prospectus.date}</strong></div><div><span>Where</span><strong>{prospectus.location}</strong></div><div><span>What</span><strong>Software + hardware</strong></div></div>
      <p className={styles.detail}>{prospectus.details}</p>

      <section className={styles.editorial} aria-labelledby="who-title"><h2 id="who-title">Student-led.<br /><em>Built together.</em></h2><div className={styles.copy}><p>{prospectus.intro}</p><p>{prospectus.organizers}</p><Link className="text-link" href="/team">Meet the organizing team <Icon name="arrow-up-right" /></Link></div></section>

      <section className={styles.purpose} aria-labelledby="why-title"><h2 id="why-title">Your support becomes<br />someone’s first <em>“I made that.”</em></h2><p>{prospectus.purpose}</p></section>

      <section className={styles.section} aria-labelledby="support-title"><div className={styles.sectionHeading}><h2 id="support-title">A few ways<br /><em>to make a difference.</em></h2><p>Resources that help students build. Choose what fits your company, or bring us an idea of your own.</p></div><div className={styles.support}>{prospectus.support.map((item, i) => <article key={item.title}><span className={styles.number}>{String(i + 1).padStart(2, "0")}</span><div><h3>{item.title}</h3><p>{item.body}</p></div></article>)}</div></section>

      <section className={styles.section} aria-labelledby="partnership-title"><div className={styles.sectionHeading}><h2 id="partnership-title">A partnership<br /><em>with purpose.</em></h2><p>{prospectus.partnerIntro}</p></div><div className={styles.benefits}>{prospectus.benefits.map(item => <article key={item.title}><h3>{item.title}</h3><p>{item.body}</p></article>)}</div><p className={styles.note}>{prospectus.terms}</p></section>

      <section className={styles.partners} aria-labelledby="partners-title"><div><h2 id="partners-title">In good company.</h2><p>A few of the organizations already supporting Almaden Hacks.</p></div><div className={styles.logos}>{partners.map(partner => <Image key={partner.name} src={partner.logo} alt={partner.name} width={180} height={56} />)}</div><Link className="text-link" href="/#sponsors">See our partners and sponsors <Icon name="arrow-up-right" /></Link></section>

      <section className={styles.contact} aria-labelledby="contact-title"><div><h2 id="contact-title">Let’s build<br /><em>something together.</em></h2><p>Tell us what you would like to support, the resources you can offer, and any requirements. We will work out the details with you.</p><a className="text-link" href={contact}>{prospectus.contact} <Icon name="arrow-up-right" /></a></div><aside><h3>Ready to start?</h3><ol><li>Introduce your company and the support you have in mind.</li><li>Agree on the contribution, logistics, and recognition with our team.</li><li>Help students bring their ideas to life.</li></ol><p>{prospectus.fiscal}</p><a className="text-link" href="https://hcb.hackclub.com/almaden-hacks" target="_blank" rel="noopener noreferrer">Our HCB page <Icon name="arrow-up-right" /></a></aside></section>
    </main>
    <footer className={styles.footer}><Link className={styles.wordmark} href="/">Almaden Hacks</Link><span>Organized by students at Leland High School.</span><a href="/downloads/almaden-hacks-sponsor-prospectus.pdf" download>Download PDF <Icon name="arrow-down" /></a></footer>
  </>;
}
