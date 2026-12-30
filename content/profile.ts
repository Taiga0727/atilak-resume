// All site content. The wording and numbers follow the résumé PDF in public/; change both together.

export interface Link {
  label: string;
  href: string;
}

export interface Section {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface Project {
  slug: "heritage-3d-scans" | "wound-image-distillation" | "thai-product-rag" | "teewangmai";
  title: string;
  /** One plain sentence for the home page and the top of the project page. */
  summary: string;
  role: string;
  when: string;
  tools: string;
  links: Link[];
  /** Key results, shown large on the project page. */
  results: { value: string; label: string }[];
  sections: Section[];
}

const GITHUB = "https://github.com/Taiga0727";

export const person = {
  name: "Atilak Modetad",
  headline: "I work on computer vision, from wound photos to 3D scans of Thai temples.",
  intro:
    "I'm Atilak Modetad, a second-year Applied Computer Science student at KMUTT in Bangkok. I'm a paid research assistant on a heritage damage detection project, and first author of an IEEE conference paper.",
  description:
    "Atilak Modetad, Applied Computer Science student at KMUTT. Research assistant on 3D heritage damage detection and first author of an ICCI 2025 (IEEE) paper.",
  location: "Bangkok, Thailand",
  email: "atilak.work@gmail.com",
  resume: "/Atilak_Modetad_Resume.pdf",
  github: GITHUB,
  linkedin: "https://www.linkedin.com/in/atilak-modetad-95b727331/",
};

export const projects: Project[] = [
  {
    slug: "heritage-3d-scans",
    title: "Heritage damage detection from 3D scans",
    summary:
      "Laser scans of old temples hold millions of points. I make them small enough to work with and turn them into images where damage can be marked.",
    role: "Research assistant (paid, grant-funded), KMUTT",
    when: "Dec 2025 – Present",
    tools: "Python, Open3D, PyVista, Google Colab",
    links: [],
    results: [
      { value: "72%", label: "fewer points: 5.49M down to 1.53M, with the most curved and rough points kept" },
      { value: "0.0048%", label: "of 3.4M surface points left unseen by the 32 camera views" },
      { value: "3.9 mm", label: "mean error of the textured model, built from a raw scan in 19 minutes" },
    ],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Brick temples from the Ayutthaya period crack, flake and decay. A laser scanner records their surface in fine detail, but one scan can hold more than five million points. That is slow to process, and hard for a person to look through.",
          "The project works on scans of real sites, including Wat Chaiwatthanaram and Wat Yai Chai Mongkhon.",
        ],
      },
      {
        heading: "What I built",
        bullets: [
          "A thinning step. It groups points with DBSCAN, scores how curved and rough the surface is at each one, and keeps the highest-scoring points of every group. The rest are averaged on a 10 cm grid.",
          "A renderer that photographs the scan from 32 directions. It draws every point as a small tilted ellipse (elliptical weighted average splatting), which closes the gaps that round dots leave at steep angles.",
          "A notebook that turns a raw scan into a textured 3D model, ready for someone to mark damage on.",
        ],
      },
      {
        heading: "What is still open",
        paragraphs: [
          "I haven't yet measured how much damage detail the thinning keeps. The detection tests so far used trial labels, so I don't quote a detection accuracy. Real damage has to be marked by hand first, and making that work easier is what I'm doing now.",
          "The research code is private.",
        ],
      },
    ],
  },
  {
    slug: "wound-image-distillation",
    title: "Smaller wound classifier through knowledge distillation",
    summary:
      "A small network learns from a large one, and listens differently depending on how unsure the large one is about each image. Published at ICCI 2025.",
    role: "First author of six",
    when: "Apr 2025",
    tools: "PyTorch, fastai, Albumentations",
    links: [
      { label: "Paper on IEEE Xplore", href: "https://ieeexplore.ieee.org/document/10987261" },
      { label: "Code and models", href: `${GITHUB}/entropy-guided-kd-wound-classification` },
    ],
    results: [
      { value: "95.22%", label: "test accuracy on 9 wound types" },
      { value: "90.89%", label: "for the same small network with standard distillation" },
      { value: "49%", label: "smaller model file: 83.8 MB down to 42.7 MB" },
    ],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Knowledge distillation trains a small model (the student) on the answers of a large one (the teacher). The usual recipe treats every image the same way, although the teacher is certain about some images and torn about others.",
        ],
      },
      {
        heading: "The method",
        paragraphs: [
          "I measure the teacher's uncertainty on each image as entropy, and let it set two values:",
        ],
        bullets: [
          "Temperature: it rises when the teacher is unsure. The aim is a softer answer, so the student sees which other classes were close.",
          "Loss balance: when the teacher is confident, the student follows it. When it is not, the student leans on the true label.",
        ],
      },
      {
        heading: "What it doesn't show",
        paragraphs: [
          "Images were augmented before the data was split, so variants of one photo can sit in both the training and the test set. Every accuracy here is therefore optimistic.",
          "The two students share that split, but not the training length. In the notebook the entropy-guided one trains for 70 epochs and the standard one for 10 (the paper lists 20), so part of the gain may come from training longer.",
          "The code also differs from the paper's text in places. For example, it divides the teacher's probabilities by the temperature, where the standard recipe divides the raw scores. The repository lists these differences and the planned fix for the split.",
          "The work came out of RAC, a national robotics, AI and coding program by IPST that took 25 students.",
        ],
      },
    ],
  },
  {
    slug: "thai-product-rag",
    title: "Thai product Q&A that knows when it doesn't know",
    summary:
      "Answers 100 Thai questions about an electronics shop using only the shop's own 118 documents, and says so when the answer isn't there.",
    role: "Solo entry, FahMai RAG Challenge",
    when: "2026",
    tools: "Python, BGE-M3, BM25, PyThaiNLP, LLM API",
    links: [{ label: "Code", href: `${GITHUB}/fahmai-rag-intent-aware` }],
    results: [
      { value: "118", label: "shop documents, cut into 857 searchable pieces" },
      { value: "5", label: "kinds of question, each with its own search settings" },
      { value: "0.80", label: "score on the 40 ranking questions for the on-time entry; 0.85 for a version sent after the deadline" },
    ],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Some questions need one spec. Others compare three products, or need a price worked out from a policy page. A single search method misses some of them, and a language model without the right page tends to guess.",
        ],
      },
      {
        heading: "How it works",
        bullets: [
          "Simple rules decide what kind of question it is, which sets how many pieces of text the model gets.",
          "Two searches run side by side: BGE-M3 finds text with a similar meaning, BM25 finds exact words such as product codes. Reciprocal rank fusion merges them, weighted by question type.",
          "Every product named in the question is guaranteed a place in the results, so comparisons have both sides.",
          "The prompt lets the model answer “not in the knowledge base”.",
        ],
      },
      {
        heading: "Limits",
        paragraphs: [
          "The scores are coarse. Ranking used 40 of the 100 questions, so one answer moves it by 0.025. On the other 60 the two versions scored 0.78 and 0.75. The platform's table had no column names, so which score is which is my reading of it. There was no answer key, so I couldn't study the mistakes one by one.",
          "Four helper functions started from the organizers' starter kit. I wrote the rest for the Super AI Engineer Season 6 challenge.",
        ],
      },
    ],
  },
  {
    slug: "teewangmai",
    title: "TeeWangMai, a crowd map of the campus",
    summary:
      "Students check how full a building is before walking there. The name is Thai for “any seats free?”",
    role: "Front end and UX/UI, team of three",
    when: "Sep – Nov 2026",
    tools: "Next.js, TypeScript, Supabase (PostgreSQL)",
    links: [{ label: "Code", href: "https://github.com/KongXrZ/teewangmai-Project" }],
    results: [
      { value: "25", label: "of my pull requests merged" },
      { value: "34", label: "campus buildings on the map" },
      { value: "3", label: "people on the team, for two courses" },
    ],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "At lunch the canteens and the library fill up, and you only find out once you are there. Students on site can report how crowded it is, but only if reporting takes a few seconds and can't be faked from home.",
        ],
      },
      {
        heading: "What I built",
        bullets: [
          "The location, profile and login pages, designed for phones first and built from our Figma designs.",
          "APIs for check-in by QR code and GPS, for trading points for rewards, and for vouchers that work once.",
          "Those APIs are safe against repeat requests: pressing twice doesn't give points or spend a voucher twice.",
        ],
      },
      {
        heading: "Limits",
        paragraphs: [
          "This was a course project. It ran on a local database for the demo and has not been opened to real students, so the crowd levels in the screenshots are demo data.",
        ],
      },
    ],
  },
];

export const openData = {
  title: "Thai Open-Data Storytelling",
  text: "Three public datasets on fires, university enrollment and floods. I scored fire risk in 65 provinces, found 23 critical, and wrote recommendations for each tier.",
  href: `${GITHUB}/thai-data-storytelling-hackathon`,
};

export const awards = [
  { title: "Galactic 2nd Runner-Up, NASA Space Apps Challenge", note: "Presenter, design and research in a team of 7", year: "2024" },
  { title: "RAC Program (Robotics, AI and Coding), IPST", note: "1 of 25 selected nationally by coding test", year: "2024" },
  { title: "Best Excellent Idea, AI + IoT Young Master Competition", note: "Solo pitch of a pest-detection concept", year: "2024" },
  { title: "Honorable Mention, ICT Challenges (KMUTT)", note: "Top 10 nationally", year: "2024" },
];

export const education = [
  { title: "King Mongkut's University of Technology Thonburi (KMUTT)", note: "B.Sc. in Applied Computer Science, second year", year: "2025 – Present" },
  { title: "Wat Rajabopit School", note: "Science-Mathematics (Robotics Engineering)", year: "2025" },
];

export const skills = [
  { group: "Programming", items: "Python, TypeScript, SQL, C++, Java" },
  { group: "Machine learning", items: "PyTorch, fastai, scikit-learn, pandas, NumPy, PointNet/PointNet++" },
  { group: "LLM and retrieval", items: "RAG, embeddings (BGE-M3), hybrid search, prompt design, PyThaiNLP" },
  { group: "Web and tools", items: "Next.js, Supabase, FastAPI, Git, GitHub, Google Colab, Figma, Open3D, Plotly" },
  { group: "Languages", items: "Thai (native), English" },
];
