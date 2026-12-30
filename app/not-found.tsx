import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap" style={{ paddingTop: 120, display: "grid", gap: 24, justifyItems: "start" }}>
      <h1>This page doesn&apos;t exist</h1>
      <p>The site was rebuilt, so an old link may point here.</p>
      <Link className="button primary" href="/">Go to the home page</Link>
    </div>
  );
}
