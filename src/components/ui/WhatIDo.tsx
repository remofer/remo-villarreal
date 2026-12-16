import React from 'react';
import { css } from '@emotion/css';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const services = [
  {
    title: 'Custom Theme Development',
    description:
      'Mobile-first storefronts, custom sections, product pages, and cart drawers, plus upgrades for heavily customized themes.',
  },
  {
    title: 'Store Migrations',
    description:
      'Products, customers, orders, and redirects moved from WooCommerce or Square, through DNS cutover and launch.',
  },
  {
    title: 'Apps & Integrations',
    description:
      'Custom Shopify apps, Checkout UI Extensions, carrier-calculated shipping, and tools like Klaviyo, ShipStation, Appstle, Judge.me, and Rebuy.',
  },
  {
    title: 'Automation & Support',
    description:
      'Shopify Flow automations, fraud prevention, technical SEO audits, accessibility improvements, and post-launch troubleshooting.',
  },
];

const ServiceCard: React.FC<{ service: typeof services[0]; index: number }> = ({ service, index }) => {
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.3 });

  return (
    <motion.div
      ref={ref}
      className={styles.card}
      initial={false}
      animate={
        inView
          ? { opacity: 1, filter: 'blur(0px)', y: 0 }
          : { opacity: 0, filter: 'blur(6px)', y: 30 }
      }
      transition={{ duration: 1.2, ease: 'easeOut', delay: 0.1 * index }}
    >
      <h3 className={styles.cardTitle}>{service.title}</h3>
      <p className={styles.cardText}>{service.description}</p>
    </motion.div>
  );
};

const WhatIDo: React.FC = () => {
  const [headingRef, headingInView] = useInView({ triggerOnce: false, threshold: 0.3 });

  return (
    <section className={styles.section}>
      <motion.h2
        ref={headingRef}
        className={styles.heading}
        initial={false}
        animate={
          headingInView
            ? { opacity: 1, filter: 'blur(0px)', y: 0 }
            : { opacity: 0, filter: 'blur(6px)', y: 30 }
        }
        transition={{ duration: 1.2, ease: 'easeOut' }}
      >
        What I Do
      </motion.h2>
      <div className={styles.grid}>
        {services.map((service, i) => (
          <ServiceCard key={i} service={service} index={i} />
        ))}
      </div>
    </section>
  );
};

const styles = {
  section: css`
    max-width: 1000px;
    margin: 0 auto;
    padding: 4rem 2rem;
    color: white;
    font-family: 'Source Serif 4', Georgia, serif;
  `,
  heading: css`
    font-size: 2.5rem;
    margin-bottom: 2rem;
    font-weight: 700;
    text-align: center;
  `,
  grid: css`
    display: grid;
    grid-template-columns: 1fr;
    gap: 1.5rem;

    @media (min-width: 768px) {
      grid-template-columns: 1fr 1fr;
    }
  `,
  card: css`
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 12px;
    padding: 2rem;
  `,
  cardTitle: css`
    font-size: 1.2rem;
    font-weight: 600;
    margin-bottom: 0.75rem;
  `,
  cardText: css`
    font-size: 1rem;
    line-height: 1.7;
    opacity: 0.85;
  `,
};

export default WhatIDo;
