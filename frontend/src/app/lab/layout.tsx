import type { Metadata } from "next";

// Archived experiments. Kept so they can be reused on other pages; never indexed.
export const metadata: Metadata = {
  title: "Lab",
  robots: { index: false, follow: false },
};

export default function LabLayout({ children }: { children: React.ReactNode }) {
  return children;
}
