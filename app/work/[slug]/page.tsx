import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { figures } from "@/components/Figures";
import { projects } from "@/content/profile";
import styles from "./page.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return { title: project?.title, description: project?.summary, alternates: { canonical: `/work/${slug}` } };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const [first, second] = figures[project.slug];

  return (
    <article className="wrap">
      <header className={styles.header}>
        <Link className={styles.back} href="/#work"><span aria-hidden>←</span> All work</Link>
        <h1>{project.title}</h1>
        <p className={styles.summary}>{project.summary}</p>
        <dl className={styles.facts}>
          <div><dt>Role</dt><dd>{project.role}</dd></div>
          <div><dt>When</dt><dd>{project.when}</dd></div>
          <div><dt>Tools</dt><dd>{project.tools}</dd></div>
        </dl>
        {project.links.length > 0 && (
          <div className={styles.links}>
            {project.links.map((l) => <a key={l.href} className="button" href={l.href}>{l.label}</a>)}
          </div>
        )}
      </header>

      <div className="panel">{first}</div>

      <ul className={styles.results}>
        {project.results.map((r) => <li key={r.label}><b>{r.value}</b> {r.label}</li>)}
      </ul>

      <div className={styles.body}>
        {project.sections.map((s, i) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            <div className={styles.prose}>
              {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
              {s.bullets && <ul>{s.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
            </div>
            {i === 1 && second && <div className={`panel ${styles.second}`}>{second}</div>}
          </section>
        ))}
      </div>

      <Link className={`panel ${styles.next}`} href={`/work/${next.slug}`}>
        <span>Next project</span>
        <b>{next.title}</b>
      </Link>
    </article>
  );
}
