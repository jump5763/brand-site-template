import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid flex-1 place-items-center px-6 py-16 text-center">
      <div>
        <p className="t-eyebrow text-muted-foreground">404</p>
        <h1 className="t-h2 mt-2">Page not found</h1>
        <Link className="t-body mt-6 inline-block underline underline-offset-4" href="/">
          Back home
        </Link>
      </div>
    </section>
  );
}
