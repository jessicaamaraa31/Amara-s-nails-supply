"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/PageHero/PageHero";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./ContactContent.module.css";

const FAQ_ITEMS = [
  {
    id: "1",
    question: "How long does shipping take?",
    answer:
      "Standard delivery takes 3-5 business days across Ghana. Express delivery (1-2 days) is available for Greater Accra.",
  },
  {
    id: "2",
    question: "What is your return policy?",
    answer:
      "We offer a 30-day return policy on unopened, unused items. Contact us for a return authorization and shipping label.",
  },
  {
    id: "3",
    question: "Are your products safe for professional use?",
    answer:
      "Yes. All our products are formulated for professional nail technicians and meet industry safety standards.",
  },
  {
    id: "4",
    question: "Do you offer wholesale pricing?",
    answer:
      "We offer volume discounts for salons and nail techs. Reach out via our contact form for custom pricing.",
  },
];

export function ContactContent() {
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formState.name.trim()) newErrors.name = "Name is required";
    if (!formState.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formState.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitted(true);
    setFormState({ name: "", email: "", message: "" });
  };

  return (
    <div className={styles.main}>
      <PageHero
        title="Contact / About"
        intro="We would love to hear from you. Get in touch for product questions, orders, or collaborations."
      />

      <section className={styles.about}>
        <div className={styles.container}>
          <div className={styles.aboutGrid}>
            <ScrollReveal type="fadeLeft">
              <div className={styles.aboutImage}>
                <Image
                  src="https://picsum.photos/seed/contactabout/800/500"
                  alt="Professional nail supplies and salon setup"
                  width={800}
                  height={500}
                  className={styles.image}
                />
              </div>
            </ScrollReveal>
            <ScrollReveal type="fadeRight">
              <div className={styles.aboutContent}>
                <h2 className={styles.aboutHeading}>Our Story</h2>
                <p className={styles.aboutText}>
                  AMARA&apos;S NAIL SUPPLYS started with a simple mission: to
                  provide nail techs with premium products at fair prices. We
                  believe that quality tools and supplies should be accessible
                  to every professional, whether you are running a busy salon or
                  building your artistry from home.
                </p>
                <p className={styles.aboutText}>
                  We curate our collection with care, testing each product for
                  durability, ease of use, and results. When you shop with us,
                  you are getting supplies that meet our exacting standards.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className={styles.contact}>
        <div className={styles.container}>
          <div className={styles.contactGrid}>
            <ScrollReveal type="fadeUp">
              <div className={styles.details}>
                <h2 className={styles.detailsHeading}>Get in Touch</h2>
                <p className={styles.detailItem}>
                  <strong>Email:</strong> hello@amarasnails.com.gh
                </p>
                <p className={styles.detailItem}>
                  <strong>Phone:</strong> +233 24 412 3456
                </p>
                <p className={styles.detailItem}>
                  <strong>Location:</strong> Osu, Accra, Ghana
                </p>
                <div className={styles.social}>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialLink}
                    aria-label="Instagram"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    </svg>
                  </a>
                  <a
                    href="https://tiktok.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialLink}
                    aria-label="TikTok"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                    </svg>
                  </a>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal type="fadeUp">
              <form
                className={styles.form}
                onSubmit={handleSubmit}
                noValidate
              >
                <h2 className={styles.formHeading}>Send a Message</h2>
                {submitted && (
                  <p className={styles.success}>
                    Thank you! Your message has been sent.
                  </p>
                )}
                <div className={styles.field}>
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    type="text"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, name: e.target.value }))
                    }
                    className={errors.name ? styles.inputError : ""}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                  />
                  {errors.name && (
                    <span id="name-error" className={styles.error}>
                      {errors.name}
                    </span>
                  )}
                </div>
                <div className={styles.field}>
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, email: e.target.value }))
                    }
                    className={errors.email ? styles.inputError : ""}
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && (
                    <span className={styles.error}>{errors.email}</span>
                  )}
                </div>
                <div className={styles.field}>
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    rows={5}
                    value={formState.message}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, message: e.target.value }))
                    }
                    className={errors.message ? styles.inputError : ""}
                    aria-invalid={!!errors.message}
                  />
                  {errors.message && (
                    <span className={styles.error}>{errors.message}</span>
                  )}
                </div>
                <button type="submit" className={styles.submit}>
                  Send Message
                </button>
              </form>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className={styles.map}>
        <ScrollReveal type="fadeUp">
          <div className={styles.mapWrapper}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3970.348543655071!2d-0.193634!3d5.603717!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf9084b2b7a773%3A0xbed14e93fd4f0f8e!2sAccra%2C%20Ghana!5e0!3m2!1sen!2sgh!4v1710000000000"
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Store location - Osu, Accra, Ghana"
            />
          </div>
        </ScrollReveal>
      </section>

      <section className={styles.faq}>
        <div className={styles.container}>
          <ScrollReveal type="fadeUp">
            <h2 className={styles.faqHeading}>Frequently Asked Questions</h2>
            <div className={styles.faqList}>
              {FAQ_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className={`${styles.faqItem} ${openFaq === item.id ? styles.faqItemOpen : ""}`}
                >
                  <button
                    type="button"
                    className={styles.faqQuestion}
                    onClick={() =>
                      setOpenFaq(openFaq === item.id ? null : item.id)
                    }
                    aria-expanded={openFaq === item.id}
                    aria-controls={`faq-answer-${item.id}`}
                    id={`faq-question-${item.id}`}
                  >
                    {item.question}
                    <span className={styles.faqIcon} aria-hidden>+</span>
                  </button>
                  <div
                    id={`faq-answer-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-question-${item.id}`}
                    className={styles.faqAnswer}
                  >
                    <p>{item.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className={styles.cta}>
        <ScrollReveal type="fadeUp">
          <div className={styles.ctaContent}>
            <h2 className={styles.ctaHeading}>Ready to Shop?</h2>
            <Link href="/shop" className={styles.ctaBtn}>
              Shop Now
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
