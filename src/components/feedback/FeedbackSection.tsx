import FeedbackCarousel from "@/components/feedback/FeedbackCarousel";
import { FEEDBACK_ITEMS } from "@/data/feedback";

export default function FeedbackSection() {
  if (FEEDBACK_ITEMS.length === 0) {
    return null;
  }

  return (
    <section
      id="feedback"
      aria-labelledby="feedback-heading"
      className="py-24 border-t border-white/[0.08] bg-[#0c0e10] relative overflow-x-clip"
    >
      <div className="hamol-container space-y-12">
        {/* Section Header matching FyreGoose editorial rhythm */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-white/[0.08] pb-8">
          <div className="max-w-2xl">
            <p className="hamol-eyebrow text-[#3aafa9] mb-2">
              WHAT PEOPLE SAY ABOUT US
            </p>
            <h2
              id="feedback-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-normal text-[#f1f2ef]"
            >
              Trusted relationships. Genuine experiences.
            </h2>
          </div>

          <p className="text-sm text-[#9da2a8] max-w-sm font-light leading-relaxed">
            A few words from the people who have experienced our work and journey.
          </p>
        </div>

        {/* Feedback Carousel */}
        <FeedbackCarousel items={FEEDBACK_ITEMS} />
      </div>
    </section>
  );
}
