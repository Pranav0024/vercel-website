import { business } from "@/lib/business";

export default function BusinessDetails() {
  return <section className="business-details" aria-labelledby="business-details-title">
    <h2 id="business-details-title">Business & complaints contact</h2>
    <p><strong>{business.name}</strong> is the trading name of {business.proprietor}, sole proprietor.</p>
    <address>{business.address}</address>
    <p>Website: <a href="https://www.paniar.in">www.paniar.in</a></p>
    <p>Customer care and Grievance Officer: <strong>{business.contact}</strong></p>
    <p><a href={`mailto:${business.email}`}>{business.email}</a> · <a href="tel:+918968310500">{business.phone}</a></p>
    <p>For complaints, include your order reference and the issue. We acknowledge complaints within 48 hours and work to resolve them within one month. You can also contact the National Consumer Helpline at <a href="https://consumerhelpline.gov.in/">consumerhelpline.gov.in</a>.</p>
    <p>Please contact us before visiting or sending a return to this address.</p>
  </section>;
}
