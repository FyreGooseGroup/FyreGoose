/**
 * FyreGoose - Client Feedback & Testimonials Data
 *
 * Future expansion:
 * 1. Add the new feedback image file inside the `public/` directory (e.g., `public/feedback-2.png`).
 * 2. Append an entry below with its public path (`src`), accessible description (`alt`),
 *    and optional natural `width` and `height`.
 * The homepage carousel automatically enables navigation controls, swiping, and pagination
 * whenever multiple items are present.
 */

export interface FeedbackItem {
  id: string;
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export const FEEDBACK_ITEMS: FeedbackItem[] = [
  {
    id: "oasis-japan-chandhana-karunadeera",
    src: "/feedback.png",
    alt: "Testimonial from Chandhana Karunadeera, CEO of Oasis International Japan Pvt Ltd: With FyreGoose, we at Oasis International Japan found a strategic and reliable technology partner with skilled teams that has truly helped us accelerate our innovation and development.",
    width: 2630,
    height: 1472,
  },
];
