"use client";
import { useState } from "react";
import Link from "next/link";
import ProductGallery from "./ProductGallery";
import type { PublicProduct } from "@/lib/catalogue-types";
import { formatPrice } from "@/lib/product-details";
import { productGuide } from "@/lib/product-guides";
import { productDescription } from "@/lib/product-copy";

export default function ProductDetails({ product }: { product: PublicProduct }) {
  const guide = productGuide(product);
  const variations = product.variations ?? [];
  const [selected, setSelected] = useState(variations[0]?.id ?? "");
  const [search, setSearch] = useState("");
  const variation = variations.find(v => v.id === selected);
  const image = variation?.mainImage || product.mainImage;
  const options = variations.filter(v => `${v.name} ${v.size}`.toLowerCase().includes(search.toLowerCase()));
  const message = `Hello Paniar, I’d like to enquire about ${product.name} (${product.id})${variation ? `, variation ${variation.name} (${variation.id}), size: ${variation.size || "please confirm"}` : ""}. Please confirm availability, taxes, delivery and final quotation.`;
  return <main id="main-content" className="page-shell subpage product-page">
    <Link href="/shop" className="text-link">← Back to catalogue</Link>
    <div className="product-detail-grid">
      <div className="glass-panel product-detail-photo"><ProductGallery key={image} mainImage={image} name={variation ? `${product.name} — ${variation.name}` : product.name} number={1} /></div>
      <section className="glass-panel product-detail-copy">
        <span className="eyebrow">{product.category}</span><h1>{product.name}</h1>
        <p className="product-price" aria-live="polite">{formatPrice(variation?.price || product.price)}</p>
        <p>{productDescription(product)}</p>
        {product.mainImage === "/TEXTURE SPRAYER.png" && <section aria-labelledby="texture-gun-guide">
          <h2 id="texture-gun-guide">Pneumatic hopper spray gun for wall textures</h2>
          <p>A texture gun uses compressed air to apply compatible decorative wall texture materials. This hopper spray gun is intended for texture application.</p>
          <h3>What air pressure does it need?</h3>
          <p>Contact us to confirm the working pressure and compressor requirements for this model before ordering. Share the material you plan to spray so we can check compatibility.</p>
          <h3>What should I confirm before ordering?</h3>
          <p>Ask about nozzle sizes, hopper capacity, included accessories and delivery.</p>
        </section>}
        {guide && <section aria-labelledby="product-guide-title">
          <h2 id="product-guide-title">{guide.title}</h2>
          <p>{guide.introduction}</p>
          <h3>What should I confirm before ordering?</h3>
          <p>{guide.ordering}</p>
        </section>}
        {variations.length > 0 && <fieldset className="product-options"><legend>Choose a variation · {variations.length} options</legend>
          <label htmlFor="variation-search">Find a design or size</label><input id="variation-search" type="search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search variations…" />
          <label htmlFor="variation-choice">Design / size</label><select id="variation-choice" value={selected} onChange={e => setSelected(e.target.value)}>
            {variation && !options.some(v => v.id === selected) && <option value={variation.id}>{variation.name} {variation.size}</option>}
            {options.map(v => <option key={v.id} value={v.id}>{v.name}{v.size ? ` · ${v.size}` : ""}</option>)}
          </select>
          {!options.length && <p role="status">No matching variations. Try another design or size.</p>}
          {variation && <p>Selected: <strong>{variation.name}</strong>{variation.size ? ` · ${variation.size}` : ""}{!variation.mainImage ? " · Product reference photo shown" : ""}</p>}
        </fieldset>}
        <a className="button button-primary" href={`https://wa.me/918968310500?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer">Enquire about {variation ? "this variation" : "this product"} ↗</a>
        <p className="muted">Reference: {product.id}. Confirm availability, applicable taxes and delivery charges before ordering.</p>
        <p className="muted">Some scenes are AI-styled illustrations. Props and pictured finishes are not included unless specified. Use the original photo and confirm the exact item before ordering.</p>
        <p className="muted"><Link href="/refund-policy">10-day unused returns &amp; refund policy</Link> · <Link href="/terms-and-conditions">Order terms</Link>. WhatsApp opens in a new tab.</p>
      </section>
    </div>
  </main>;
}

