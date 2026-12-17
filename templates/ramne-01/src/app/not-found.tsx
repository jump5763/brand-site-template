import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid flex-1 place-items-center px-6 py-16 text-center">
      <div>
        <p className="text-sm font-medium text-muted-foreground">404</p>
        <h1 className="mt-2 text-2xl font-semibold">Page not found</h1>
        <Link className="mt-6 inline-block underline underline-offset-4" href="/">
          Back home
        </Link>
      </div>
    </section>
  );
}
