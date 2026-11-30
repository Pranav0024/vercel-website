import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
export default function Footer() {
  return (
    <footer className="site-footer page-shell">
      <div className="footer-top">
        <div className="footer-brand">
          <Link href="/" aria-label="Paniar home">
            <Image src="/logo v1.png" alt="Paniar" width={132} height={42} />
          </Link>
          <p>
            Materials for spaces.
            <br />
            Possibilities for business.
          </p>
        </div>
        <div>
          <span className="eyebrow">EXPLORE</span>
          <Link href="/#expertise">What we do</Link>
          <Link href="/shop">Our catalogue</Link>
          <Link href="/about">Our story</Link>
        </div>
        <div>
          <span className="eyebrow">LET’S CONNECT</span>
          <a href="mailto:paniar888@gmail.com">
            paniar888@gmail.com <ArrowUpRight size={15} />
          </a>
          <a href="tel:+918968310500">
            +91 89683 10500 <ArrowUpRight size={15} />
          </a>
          <Link href="/contact">
            Make an enquiry <ArrowUpRight size={15} />
          </Link>
        </div>
        <div className="footer-signoff">
          A world of materials.
          <br />
          <span className="blue-type">One point of contact.</span>
        </div>
      </div>
      <ThemeToggle />
      <nav className="policy-links" aria-label="Legal and accessibility">
        <Link href="/privacy-policy">Privacy policy</Link>
        <Link href="/terms-and-conditions">Terms &amp; conditions</Link>
        <Link href="/cookie-policy">Cookie policy</Link>
        <Link href="/refund-policy">Returns &amp; refunds</Link>
        <Link href="/accessibility">Accessibility</Link>
        <Link href="/contact#business-details-title">Business &amp; complaints contact</Link>
      </nav>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Paniar. All rights reserved.</span>
        <span>Textures · Building materials · Tools & stencils</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
