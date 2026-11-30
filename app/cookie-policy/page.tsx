import PolicyPage from "@/components/PolicyPage";
import { pageMetadata } from "@/lib/seo";
export const metadata = pageMetadata("Cookie policy", "Cookie policy for Paniar. Read our information and contact our support team.", "/cookie-policy");
export default function Page() { return <PolicyPage slug="cookie-policy" />; }
