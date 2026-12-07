import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LegalPage } from "@/components/legal/LegalPage";
import { privacyPolicy as doc, legalReviewed } from "@/lib/data/legal";

export const metadata: Metadata = {
  title: doc.title,
  description: doc.metaDescription,
  alternates: { canonical: "/privacy-policy" },
  // Kept out of search results until the text has been reviewed by a lawyer
  robots: legalReviewed ? undefined : { index: false, follow: true },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <LegalPage doc={doc} crumb="Privacy Policy" />
      </main>
      <Footer />
    </>
  );
}
