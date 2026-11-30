import Link from "next/link";
import BusinessDetails from "@/components/BusinessDetails";
import { business } from "@/lib/business";
import { policies, type PolicySlug } from "@/lib/policies";

export default function PolicyPage({ slug }: { slug: PolicySlug }) {
  const policy = policies[slug];
  return <main id="main-content" className="subpage page-shell legal-page">
    <header className="page-intro"><p className="eyebrow">Paniar · Information & support</p><h1>{policy.title}</h1><p className="intro-copy">{policy.intro}</p><p className="policy-date">Last updated: {business.updated}</p></header>
    <article className="glass-panel legal-copy">
      {policy.sections.map(([title, text]) => <section key={title}><h2>{title}</h2><p>{text}</p></section>)}
      <BusinessDetails />
    </article>
    <nav className="policy-links" aria-label="Policies">{Object.entries(policies).map(([path, item]) => <Link key={path} href={`/${path}`} aria-current={slug === path ? "page" : undefined}>{item.title}</Link>)}</nav>
  </main>;
}
