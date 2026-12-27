import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-secondary px-6 py-16">
      <div className="w-full max-w-lg rounded-[10px] bg-project-bg p-8 text-center shadow-xl sm:p-12">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-secondary/10">
          <Image
            src="/Figmora.png"
            alt="Priscilla Ijomah logo"
            width={40}
            height={40}
            className="h-10 w-10 object-contain"
          />
        </div>

        <p className="text-sm font-semibold tracking-[0.2em] text-primary uppercase">
          404 Error
        </p>
        <h1 className="mt-2 text-3xl font-bold text-secondary sm:text-4xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-base leading-relaxed text-secondary/75">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[100px] bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary/80 sm:w-auto"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/#portfolio"
            className="inline-flex h-11 w-full items-center justify-center rounded-[100px] border border-secondary/20 px-6 text-sm font-semibold text-secondary transition-colors hover:bg-tertiary sm:w-auto"
          >
            View Portfolio
          </Link>
        </div>
      </div>
    </main>
  );
}
