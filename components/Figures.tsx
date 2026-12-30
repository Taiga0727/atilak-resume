import Image from "next/image";
import type { Project } from "@/content/profile";
import styles from "./Figures.module.css";

// Test results of the ICCI 2025 paper, 100 images per class (figures in the project's repository).
const CLASSES = ["Abrasion", "Bruise", "Burn", "Cut", "Diabetic", "Laceration", "Pressure", "Surgical", "Venous"];
const STUDENT = [
  [96, 1, 2, 0, 0, 0, 0, 1, 0],
  [0, 99, 1, 0, 0, 0, 0, 0, 0],
  [0, 1, 96, 0, 2, 1, 0, 0, 0],
  [0, 0, 3, 96, 0, 1, 0, 0, 0],
  [0, 1, 2, 0, 91, 0, 4, 2, 0],
  [2, 1, 2, 1, 0, 92, 1, 0, 1],
  [0, 0, 0, 0, 4, 0, 93, 1, 2],
  [0, 0, 0, 0, 0, 0, 1, 98, 1],
  [0, 0, 0, 0, 1, 0, 1, 2, 96],
];
const STANDARD = [94, 91, 94, 97, 94, 84, 88, 87, 89];

function ConfusionMatrix() {
  return (
    <figure className={styles.figure}>
      <div className={styles.scroll} tabIndex={0} role="region" aria-label="Confusion matrix">
        <table className={styles.matrix}>
          <thead>
            <tr>
              <th scope="col">True class</th>
              {CLASSES.map((c) => <th key={c} scope="col"><span>{c}</span></th>)}
            </tr>
          </thead>
          <tbody>
            {STUDENT.map((row, i) => (
              <tr key={CLASSES[i]}>
                <th scope="row">{CLASSES[i]}</th>
                {row.map((n, j) => (
                  <td
                    key={CLASSES[j]}
                    title={`${n} of 100 ${CLASSES[i].toLowerCase()} images predicted as ${CLASSES[j].toLowerCase()}`}
                    style={{ background: n ? `color-mix(in oklab, var(--primary) ${n > 50 ? n : 14 + n * 5}%, var(--surface-2))` : undefined }}
                    data-zero={n === 0 || undefined}
                  >
                    {n}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <figcaption>What the small model predicted (columns) for 100 test images of each wound type (rows).</figcaption>
    </figure>
  );
}

function ClassComparison() {
  const x = (n: number) => `${((n - 80) / 20) * 100}%`;
  return (
    <figure className={styles.figure}>
      <p className={styles.legend}>
        <span><i className={styles.ring} /> Standard distillation</span>
        <span><i className={styles.dot} /> Entropy-guided</span>
      </p>
      <ul className={styles.rows}>
        {CLASSES.map((c, i) => {
          const [a, b] = [STANDARD[i], STUDENT[i][i]];
          return (
            <li key={c} title={`${c}: ${a} standard, ${b} entropy-guided, out of 100`}>
              <span>{c}</span>
              <span className={styles.track} aria-hidden>
                <i className={styles.bar} style={{ left: x(Math.min(a, b)), width: `${Math.abs(b - a) * 5}%` }} />
                <i className={styles.ring} style={{ left: x(a) }} />
                <i className={styles.dot} style={{ left: x(b) }} />
              </span>
              <span className={styles.numbers}>{a} <span aria-hidden>→</span><span className={styles.hidden}> to </span> {b}</span>
            </li>
          );
        })}
      </ul>
      <figcaption>Correct predictions out of 100 per class. The scale starts at 80. Two classes, cut and diabetic, got slightly worse.</figcaption>
    </figure>
  );
}

const STEPS = [
  ["Question", "100 in Thai, 10 choices each"],
  ["Sort by kind", "One fact, comparison, policy math…"],
  ["Search twice", "By meaning and by exact words"],
  ["Merge", "Every named product gets a place"],
  ["Answer", "Or “not in the knowledge base”"],
];

function RagSteps() {
  return (
    <figure className={styles.figure}>
      <ol className={styles.steps}>
        {STEPS.map(([name, note]) => (
          <li key={name}><b>{name}</b><span>{note}</span></li>
        ))}
      </ol>
      <figcaption>The path of one question through the system.</figcaption>
    </figure>
  );
}

const KINDS = [
  ["One product, one fact", 50],
  ["Three or more products", 24],
  ["Policy plus a calculation", 16],
  ["Two products compared", 9],
  ["Question buried in a story", 1],
] as const;

function RagKinds() {
  return (
    <figure className={styles.figure}>
      <ul className={styles.rows}>
        {KINDS.map(([name, n]) => (
          <li key={name}>
            <span>{name}</span>
            <span className={styles.track} aria-hidden><i className={styles.fill} style={{ width: `${n * 2}%` }} /></span>
            <span className={styles.numbers}>{n}</span>
          </li>
        ))}
      </ul>
      <figcaption>How the rules sorted the 100 questions.</figcaption>
    </figure>
  );
}

function Render({ name, alt }: { name: string; alt: string }) {
  return <Image src={`/work/heritage-${name}.webp`} alt={alt} width={1024} height={1024} sizes="(max-width: 900px) 100vw, 640px" />;
}

function Phone({ name, alt }: { name: string; alt: string }) {
  return <Image className={styles.phone} src={`/work/teewangmai-${name}.webp`} alt={alt} width={780} height={1688} sizes="(max-width: 900px) 60vw, 320px" />;
}

const map = <Phone name="home" alt="Home screen: a campus map with buildings coloured by how crowded they are" />;
const list = <Phone name="list" alt="List of campus buildings with photos and crowd level" />;
const detail = <Phone name="detail" alt="Library page: quiet, about 8 people, with a choice of floor and opening hours" />;

/** Picture for the home page. */
export const cover: Record<Project["slug"], React.ReactNode> = {
  "heritage-3d-scans": <div className={styles.renders}><Render name="close" alt="Render of the upper half of a leaning brick chedi" /><Render name="top" alt="The same chedi from straight above, its brick rings visible" /></div>,
  "wound-image-distillation": <ClassComparison />,
  "thai-product-rag": <RagSteps />,
  teewangmai: <div className={styles.phones}>{list}{detail}</div>,
};

/** Pictures for the project page: the first under the header, the second between the sections. */
export const figures: Record<Project["slug"], [React.ReactNode, React.ReactNode?]> = {
  "heritage-3d-scans": [
    <figure key="r" className={styles.figure}>
      <div className={styles.renders}>
        <Render name="front" alt="Render of a brick chedi from the front" />
        <Render name="top" alt="The chedi from straight above, its brick rings visible" />
        <Render name="inside" alt="The chedi from above at an angle, with grass around the base" />
      </div>
      <figcaption>Three of the 32 rendered views of one scan, Wat Chaiwatthanaram. Black gaps are places the scanner could not see.</figcaption>
    </figure>,
  ],
  "wound-image-distillation": [<ClassComparison key="c" />, <ConfusionMatrix key="m" />],
  "thai-product-rag": [<RagSteps key="s" />, <RagKinds key="k" />],
  teewangmai: [
    <figure key="p" className={styles.figure}>
      <div className={styles.phones}>{map}{list}{detail}</div>
      <figcaption>The map (built by a teammate), the building list and a building page. Crowd levels are demo data.</figcaption>
    </figure>,
  ],
};
