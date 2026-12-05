import Link from "next/link";

export default function NotFound() {
  return <main id="main-content" className="mx-auto flex min-h-[65vh] max-w-3xl flex-col justify-center px-6 py-16">
    <p className="mb-3 text-sm font-semibold text-blue-800">Page not found</p>
    <h1 className="text-4xl font-semibold tracking-tight text-slate-950">This page is unavailable.</h1>
    <p className="mt-4 max-w-xl leading-7 text-slate-700">The page may have moved. Explore Nova’s services or start an IT readiness assessment.</p>
    <div className="mt-7 flex flex-wrap gap-4"><Link href="/assessment" className="inline-flex min-h-11 items-center bg-slate-950 px-5 text-sm font-semibold text-white hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-blue-700">Start Free Assessment</Link><Link href="/services" className="inline-flex min-h-11 items-center px-3 text-sm font-semibold text-slate-800 underline underline-offset-4 hover:text-blue-800">View Services</Link></div>
  </main>;
}
