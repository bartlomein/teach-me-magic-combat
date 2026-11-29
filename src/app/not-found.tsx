import Link from "next/link";

export const metadata = { title: "Page not found · Magic combat" };

export default function NotFound() {
  return (
    <section className="border-[3px] border-ink bg-panel p-6 sm:p-10">
      <h1 className="text-3xl font-extrabold tracking-[-0.02em]">There&apos;s no page here.</h1>
      <Link
        href="/"
        transitionTypes={["nav-back"]}
        className="mt-6 inline-flex min-h-12 items-center justify-center border-2 border-ink bg-ink px-5 font-bold text-panel no-underline hover:border-spot hover:bg-spot"
      >
        Back to the start
      </Link>
    </section>
  );
}
