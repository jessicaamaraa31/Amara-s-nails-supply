import Image from "next/image";
import { ScrollReveal } from "@/components/ScrollReveal/ScrollReveal";
import styles from "./AboutSection.module.css";

export function AboutSection() {
  return (
    <section className={styles.section} aria-labelledby="about-heading">
      <div className={styles.container}>
        <div className={styles.grid}>
          <ScrollReveal type="fadeLeft" className={styles.imageWrapper}>
            <Image
              src="https://picsum.photos/seed/aboutbrand/800/600"
              alt="Premium nail supplies and tools arranged on a professional workstation"
              width={800}
              height={600}
              className={styles.image}
            />
          </ScrollReveal>
          <div className={styles.content}>
            <ScrollReveal type="fadeRight">
              <h2 id="about-heading" className={styles.heading}>
                Crafted for Professionals
              </h2>
              <p className={styles.text}>
                AMARA&apos;S NAIL SUPPLYS was born from a passion for flawless
                nails and the belief that every nail tech deserves access to
                premium products. We source the finest materials and partner
                with trusted manufacturers to bring you professional-grade
                supplies at competitive prices.
              </p>
              <p className={styles.text}>
                Whether you run a busy salon or build your art at home, our
                curated collection of polishes, tools, and accessories is
                designed to elevate your craft and deliver lasting results.
              </p>
              <ul className={styles.list}>
                <li>Professional-grade quality</li>
                <li>Fast, reliable delivery across Ghana</li>
                <li>Expert customer support</li>
              </ul>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
