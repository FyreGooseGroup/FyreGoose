import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Header from "@/components/navigation/Header";
import Footer from "@/components/navigation/Footer";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b0d10] text-[#f1f2ef]">
      <Header />

      <main className="flex-1 pt-28 sm:pt-36 flex items-center">
        <section className="py-24 w-full">
          <div className="hamol-container max-w-2xl space-y-6">
            <p className="hamol-eyebrow text-[#3aafa9]">404 // ROUTE NOT FOUND</p>

            <h1 className="text-4xl sm:text-5xl font-normal tracking-tight text-[#f1f2ef]">
              The requested page or project could not be found.
            </h1>

            <p className="text-base text-[#9da2a8] font-light leading-relaxed">
              The project slug or route you navigated to does not exist or may have been moved. Return to our portfolio to explore active client systems and prototypes.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link href="/projects" className="hamol-btn-primary text-xs sm:text-sm">
                <span>View Projects Portfolio</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>

              <Link href="/" className="hamol-btn-ghost text-xs sm:text-sm">
                <ArrowLeft className="h-4 w-4" />
                <span>Back to Overview</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
