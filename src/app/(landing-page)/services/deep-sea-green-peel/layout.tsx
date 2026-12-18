import type { Metadata } from "next";
import { DEEP_SEA_GREEN_PEEL } from "@/constant/servicePages/deepSeaGreenPeelData";
import { buildServiceMetadata } from "@/utils/serviceMetadata";

export const metadata: Metadata = buildServiceMetadata(DEEP_SEA_GREEN_PEEL);

export default function DeepSeaGreenPeelLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
