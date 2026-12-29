import Link from "next/link";

export function TryDemoSection() {
  return (
    <section
      id="try-demo"
      aria-labelledby="try-demo-heading"
      className="scroll-mt-20 px-6 py-20"
    >
      <div className="mx-auto max-w-5xl rounded-[3rem] bg-gradient-to-br from-[#6C5DD3] via-[#5a4dbf] to-[#4a3da8] px-6 py-12 text-center text-white shadow-2xl shadow-[#6C5DD3]/25 sm:p-12 lg:p-20">
        <h2
          id="try-demo-heading"
          className="mb-5 text-4xl font-medium leading-tight tracking-tight md:text-5xl"
        >
          Try the Ez2Chart demo
        </h2>
        <p className="mx-auto mb-8 max-w-md text-lg leading-relaxed text-indigo-100">
          Create a chart from your data with AI, then fine-tune it in the editor.
        </p>
        <Link
          href="/ezcharts"
          className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-base font-bold text-[#6C5DD3] shadow-lg transition-colors hover:bg-indigo-50"
        >
          TRY DEMO
        </Link>
      </div>
    </section>
  );
}
