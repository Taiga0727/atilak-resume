import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cover } from "@/components/Figures";
import { awards, education, openData, person, projects, skills } from "@/content/profile";
import styles from "./page.module.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <>
      <section className={`wrap ${styles.hero}`}>
        <div>
          <h1>{person.headline}</h1>
          <p className={styles.intro}>{person.intro}</p>
          <div className={styles.actions}>
            <a className="button primary" href={person.resume} target="_blank">Résumé (PDF)</a>
            <a className="button" href={`mailto:${person.email}`}>Email me</a>
            <a className="button" href={person.linkedin}>LinkedIn</a>
            <a className="button" href={person.github}>GitHub</a>
          </div>
        </div>
        <figure className={styles.scan}>
          <Image src="/work/chedi.webp" alt="Laser scan of a leaning brick chedi on a square base" width={506} height={750} priority unoptimized />
          <figcaption>A chedi at Wat Chaiwatthanaram, Ayutthaya, drawn from a laser scan of 3.4 million points.</figcaption>
        </figure>
      </section>

      <section id="work" className={`wrap ${styles.section}`}>
        <h2>Work</h2>
        <div className={styles.projects}>
          {projects.map((p) => (
            <article key={p.slug} className={`panel ${styles.project}`} data-project={p.slug}>
              <div className={styles.text}>
                <h3><Link href={`/work/${p.slug}`}>{p.title}</Link></h3>
                <p>{p.summary}</p>
                <p className={styles.meta}>{p.role}<br />{p.when}</p>
                <p className={styles.links}>
                  <span className={styles.more} aria-hidden>Read more</span>
                  {p.links.map((l) => <a key={l.href} className="link" href={l.href}>{l.label}</a>)}
                </p>
              </div>
              <div className={styles.cover}>{cover[p.slug]}</div>
            </article>
          ))}
        </div>
        <div className={styles.also}>
          <h3>{openData.title}</h3>
          <p>{openData.text}</p>
          <a className="link" href={openData.href}>Code and charts</a>
        </div>
      </section>

      <section id="about" className={`wrap ${styles.section} ${styles.about}`}>
        <h2>About</h2>
        <Rows title="Education" rows={education} />
        <Rows title="Awards and programs" rows={awards} />
        <div className={styles.group}>
          <h3>Skills</h3>
          <dl className={styles.skills}>
            {skills.map((s) => <div key={s.group}><dt>{s.group}</dt><dd>{s.items}</dd></div>)}
          </dl>
        </div>
      </section>
    </>
  );
}

function Rows({ title, rows }: { title: string; rows: { title: string; note: string; year: string }[] }) {
  return (
    <div className={styles.group}>
      <h3>{title}</h3>
      <ul className={styles.rows}>
        {rows.map((r) => (
          <li key={r.title}>
            <div><b>{r.title}</b><p>{r.note}</p></div>
            <span>{r.year}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
