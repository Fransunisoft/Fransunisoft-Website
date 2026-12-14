"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaYoutube,
  FaXTwitter,
  FaTiktok,
} from "react-icons/fa6";
import Button from "@/app/components/ui/Button";
import Logo from "../Header/Logo";
import map from "@/public/Dotted World Map.png";
import Image from "next/image";

const ecosystemLinks = [
  { name: "FSX Consulting, AI Strategy & Advisory", href: "/consulting" },
  { name: "FSX Academy, AI Workforce Development", href: "/academy" },
  { name: "FSX Labs, AI Products & Venture Studio", href: "/labs" },
  { name: "FSX Tech, Implementation & Infrastructure", href: "/tech" },
  { name: "FSX Events, Innovation Programs", href: "/events" },
  { name: "FSX Connect, Network & Partnerships", href: "/connect" },
];

const quickLinks = [
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/#contact" },
];

export default function Footer() {
  const [newsletterStatus, setNewsletterStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const statusTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (statusTimer.current) clearTimeout(statusTimer.current);
  }, []);

  function showNewsletterStatus(message: string) {
    if (statusTimer.current) clearTimeout(statusTimer.current);
    setNewsletterStatus(message);
    statusTimer.current = setTimeout(() => {
      setNewsletterStatus("");
      statusTimer.current = null;
    }, 5000);
  }

  async function handleNewsletterSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const form = event.currentTarget;
    setIsSubmitting(true);
    if (statusTimer.current) clearTimeout(statusTimer.current);
    statusTimer.current = null;
    setNewsletterStatus("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
        signal: AbortSignal.timeout(45000),
      });
      const result = await response.json();
      if (!response.ok || result?.success !== true) {
        throw new Error(result?.message || "We could not confirm your subscription. Please try again.");
      }

      form.reset();
      showNewsletterStatus(result.message || "Thank you for subscribing to FSX Insights!");
    } catch (error) {
      showNewsletterStatus(error instanceof Error ? error.message : "We could not confirm your subscription. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <footer className="relative w-full overflow-hidden bg-primary-700 text-white">
      {/* Background World Map */}
      <Image
        src={map}
        alt=""
        fill
        sizes="100vw"
        className="pointer-events-none absolute inset-0 z-0 object-cover opacity-30"
      />

      {/* Content */}
      <div className="relative z-10 section-layout">
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:gap-12 xl:grid-cols-[1.3fr_1.2fr_0.8fr_1.3fr]">
          {/* Company */}
          <div className="space-y-4 lg:space-y-6">
            <Logo />

            <p className="max-w-sm text-xs leading-5 text-white/80 lg:text-sm lg:leading-7">
              Fransunisoft | Ventures, Talent &amp; Technology for Africa.
            </p>

            <p className="max-w-sm text-xs leading-5 text-white/80 lg:text-sm lg:leading-7">
              We build ventures, develop talent and implement technology
              solutions, including AI, that help African businesses and
              organisations turn ideas into working solutions and support
              sustainable growth.
            </p>

            <div className="flex flex-wrap gap-2 lg:gap-3">
              <a
                href="https://www.facebook.com/fransunisoft"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Fransunisoft on Facebook"
                className="rounded-md bg-white p-2 text-primary transition hover:scale-105"
              >
                <FaFacebookF size={18} />
              </a>

              <a
                href="https://twitter.com/fransunisoft"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Fransunisoft on X"
                className="rounded-md bg-white p-2 text-primary transition hover:scale-105"
              >
                <FaXTwitter size={18} />
              </a>

              <a
                href="https://www.instagram.com/fransunisoft"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Fransunisoft on Instagram"
                className="rounded-md bg-white p-2 text-primary transition hover:scale-105"
              >
                <FaInstagram size={18} />
              </a>

              <a
                href="https://www.linkedin.com/company/fransunisoft/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Fransunisoft on LinkedIn"
                className="rounded-md bg-white p-2 text-primary transition hover:scale-105"
              >
                <FaLinkedinIn size={18} />
              </a>

              <a
                href="https://www.youtube.com/@fransunisoft"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Fransunisoft on YouTube"
                className="rounded-md bg-white p-2 text-primary transition hover:scale-105"
              >
                <FaYoutube size={18} />
              </a>

              <a
                href="https://www.tiktok.com/@fransunisoft"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Fransunisoft on TikTok"
                className="rounded-md bg-white p-2 text-primary transition hover:scale-105"
              >
                <FaTiktok size={18} />
              </a>
            </div>
          </div>

          {/* Ecosystem */}
          <div>
            <h5 className="mb-3 text-base font-semibold text-secondary-300 lg:mb-6 lg:text-2xl">FSX Ecosystem</h5>

            <ul className="space-y-2 lg:space-y-4">
              {ecosystemLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-xs leading-5 text-white/80 transition hover:text-white lg:text-sm lg:leading-6"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="mb-3 text-base font-semibold text-secondary-300 lg:mb-6 lg:text-2xl">Quick Links</h5>

            <ul className="space-y-2 lg:space-y-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-xs text-white/80 transition hover:text-white lg:text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h5 className="mb-3 text-base font-semibold text-secondary-300 lg:mb-6 lg:text-2xl">Newsletter</h5>

            <p className="mb-4 text-xs leading-5 text-white/80 lg:mb-6 lg:text-sm lg:leading-7">
              Get practical insights on AI adoption, talent development, venture
              building and technology innovation for African organisations and
              builders. Subscribe to FSX Insights.
            </p>

            <form className="flex w-full flex-col items-start gap-3 sm:flex-row lg:gap-4" onSubmit={handleNewsletterSubmit}>
              <input type="hidden" name="type" value="newsletter" />
              <input
                name="email"
                type="email"
                placeholder="Email: johndoe@email.com"
                aria-label="Email address for the newsletter"
                autoComplete="email"
                required
                disabled={isSubmitting}
                className="h-9 w-full rounded-full border border-transparent bg-white px-4 text-xs text-neutral-primary placeholder:text-neutral-muted outline-none focus:border-secondary sm:flex-1 lg:h-12 lg:px-5 lg:text-sm"
              />

              <Button type="submit" variant="accent" disabled={isSubmitting} className="h-9 rounded-full px-5 text-xs lg:h-12 lg:px-6 lg:text-sm">
                {isSubmitting ? "Subscribing..." : "Subscribe"}
              </Button>
            </form>
            {newsletterStatus && (
              <p role="status" className="mt-3 text-xs leading-5 text-white/90 lg:text-sm">
                {newsletterStatus}
              </p>
            )}
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 border-t border-white/20 pt-5 lg:mt-14 lg:pt-6">
          <p className="text-center text-xs leading-5 text-white/70 lg:text-sm">
            © 2026 Fransunisoft. All Rights Reserved. | Ventures, Talent &amp;
            Technology for Africa
          </p>
        </div>
      </div>
    </footer>
  );
}
