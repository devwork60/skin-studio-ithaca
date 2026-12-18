import type { ServicePageData } from "./types";
import { SQUARE_ALL_SERVICES_URL } from "@/constant/squareServices";

// Wording supplied by the client — keep claims exactly as written (NY advertising rules are strict).
export const DEEP_SEA_GREEN_PEEL: ServicePageData = {
  slug: "deep-sea-green-peel",
  seo: {
    title: "Deep Sea Green Peel | Skin Studio Ithaca",
    description:
      "A Korean skin-style peel designed to refresh the look and feel of your complexion. Deep Sea Green Peel in Ithaca, NY.",
  },
  hero: {
    image: {
      src: "/assets/services/deep-green-peel.webp",
      alt: "Deep Sea Green Peel treatment at Skin Studio Ithaca",
    },
    breadcrumbLabel: "Deep Sea Green Peel",
    title: (
      <>
        Deep Sea Green <span className="heading-serif-italic">Peel</span>
      </>
    ),
    description:
      "A different kind of skin-renewal experience: a Korean skin-style peel designed to refresh the look and feel of your complexion.",
  },
  detail: {
    image: {
      src: "/assets/services/deep-green-peel.webp",
      alt: "Deep Sea Green Peel applied to a client's cheek",
    },
    eyebrow: "Korean Skin-Style Peel",
    heading: (
      <>
        Renew Your <span className="heading-serif-italic">Skin</span>
      </>
    ),
    paragraphs: [
      "Discover a different kind of skin-renewal experience with the Deep Sea Green Peel, a Korean skin-style peel designed to refresh the look and feel of your complexion. This distinctive treatment targets the appearance of acne scarring, hyperpigmentation, uneven skin tone, and fine lines, helping skin look smoother and more even over time.",
      "For best results, a course of about three sessions, spaced four weeks apart, is recommended. Expect approximately 48 hours of downtime after each treatment as your skin recovers. Results and experiences can vary from person to person.",
    ],
    highlights: [
      "Targets the appearance of acne scarring",
      "Targets the appearance of hyperpigmentation and uneven skin tone",
      "Targets the appearance of fine lines",
      "Recommended course: about three sessions, four weeks apart",
      "Approximately 48 hours of downtime after each treatment",
    ],
    tags: ["Acne Scarring", "Hyperpigmentation", "Uneven Tone", "Fine Lines"],
    primaryCta: { text: "Book This Treatment", url: SQUARE_ALL_SERVICES_URL, external: true },
  },
  results: [],
};
