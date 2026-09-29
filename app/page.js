import Image from "next/image";
import Link from "next/link";
import PrivacyPolicyContent from "./components/PrivacyPolicyContent";

export const metadata = {
  title: "Sweet Arrow - Casual Grid Puzzle Game by Anaya Software",
  description: "Official website and privacy policy for Sweet Arrow - A casual grid puzzle game where you slide arrows out of the grid. Developed by Anaya Software.",
};

export default function Home() {
  return (
    <div>
      {/* Privacy Policy is rendered directly so Google Play Console reviewers immediately see it on root URL or subpath! */}
      <PrivacyPolicyContent />
    </div>
  );
}
