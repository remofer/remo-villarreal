import React from 'react';
import { css } from '@emotion/css';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const projects = [
  {
    label: 'Multi-category retailer',
    type: 'POS to Shopify migration',
    description:
      'A US retailer needed to bring its store and sales history into Shopify. I worked on moving 10,000+ products, 20,000+ customers, and thousands of past orders, along with the catalog structure, metafields, filters, and DNS setup.',
  },
  {
    label: 'Consumer brand',
    type: 'Custom theme build',
    description:
      'The store needed more than a standard theme could offer. I built a custom cart drawer and sticky add-to-cart bar, integrated product warranties, and added minimum quantity rules for B2B buyers.',
  },
  {
    label: 'Food & beverage brand',
    type: 'Store and loyalty migration',
    description:
      'Customer data was split between an ecommerce platform and a POS. I wrote Python scripts to extract customers and orders, and used an API to retrieve thousands of loyalty accounts so points could be preserved in the move.',
  },
  {
    label: 'Equipment retailer',
    type: 'Shipping and automation',
    description:
      'The catalog mixed small parcels with heavy freight. I classified hundreds of products by shipping method and built Shopify Flow automations to help prevent fraudulent orders.',
  },
];

const ProjectCard: React.FC<{ project: typeof projects[0]; index: number }> = ({ project, index }) => {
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
      transition={{ duration: 1.2, ease: 'easeOut', delay: 0.15 * index }}
    >
      <div className={styles.cardHeader}>
        <span className={styles.label}>{project.label}</span>
        <span className={styles.type}>{project.type}</span>
      </div>
      <p className={styles.cardText}>{project.description}</p>
    </motion.div>
  );
};

const SelectedWork: React.FC = () => {
  const [headingRef, headingInView] = useInView({ triggerOnce: false, threshold: 0.3 });

  return (
    <section id="work" className={styles.section}>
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
        Selected Work
      </motion.h2>
      <p className={styles.disclaimer}>Client names and identifying details are withheld under NDA.</p>
      <div className={styles.list}>
        {projects.map((project, i) => (
          <ProjectCard key={i} project={project} index={i} />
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
    margin-bottom: 0.75rem;
    font-weight: 700;
    text-align: center;
  `,
  disclaimer: css`
    text-align: center;
    font-size: 0.9rem;
    opacity: 0.5;
    margin-bottom: 2.5rem;
    font-style: italic;
  `,
  list: css`
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
  `,
  card: css`
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 12px;
    padding: 2rem;
  `,
  cardHeader: css`
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0.75rem;
    margin-bottom: 0.75rem;
  `,
  label: css`
    font-size: 1.15rem;
    font-weight: 600;
  `,
  type: css`
    font-size: 0.9rem;
    opacity: 0.6;
    border-left: 1px solid rgba(255, 255, 255, 0.3);
    padding-left: 0.75rem;
  `,
  cardText: css`
    font-size: 1rem;
    line-height: 1.7;
    opacity: 0.85;
  `,
};

export default SelectedWork;
