import PolicyPage from "@/components/PolicyPage";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("Privacy policy", "Privacy policy for Paniar. Read our information and contact our support team.", "/privacy-policy");
export default function Page() { return <PolicyPage slug="privacy-policy" />; }
