import Link from "next/link";
import { CtaBlock } from "@/components/CtaBlock";

export default function NotFound() {
  return (
    <>
      <section className="px-6 py-20 text-center">
        <p className="marker text-amber-deep">404</p>
        <h1 className="display mt-2 text-4xl sm:text-5xl">
          This glass is empty.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-lg font-semibold">
          Whatever was here either moved or never existed. The whiskey,
          thankfully, is where we left it.
        </p>
        <Link href="/" className="btn btn-mess wobble-sm mt-8 no-underline">
          Back to the good stuff →
        </Link>
      </section>
      <CtaBlock showStack={false} />
    </>
  );
}
