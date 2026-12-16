import React from 'react';
import { css } from '@emotion/css';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const ContactSection = () => {
  const [headingRef, headingInView] = useInView({ triggerOnce: true, threshold: 0.3 });
  const [paraRef, paraInView] = useInView({ triggerOnce: true, threshold: 0.3 });
  const [linksRef, linksInView] = useInView({ triggerOnce: true, threshold: 0.3 });

  const reveal = (inView: boolean, delay = 0) => ({
    animate: inView
      ? { opacity: 1, filter: 'blur(0px)', y: 0 }
      : { opacity: 0, filter: 'blur(6px)', y: 30 },
    transition: { duration: 1.2, ease: 'easeOut' as const, delay },
    initial: false as const,
  });

  return (
    <section id="contact" className={styles.contactSection}>
      <motion.h2
        ref={headingRef}
        className={styles.heading}
        {...reveal(headingInView)}
      >
        Have a store that needs work?
      </motion.h2>
      <motion.p
        ref={paraRef}
        className={styles.paragraph}
        {...reveal(paraInView, 0.15)}
      >
        Whether you're planning a migration, building a custom theme, or stuck on an integration,
        tell me what's going on. I'm available for select freelance projects.
      </motion.p>
      <motion.div
        ref={linksRef}
        className={styles.links}
        {...reveal(linksInView, 0.3)}
      >
        <a href="mailto:remofer98@gmail.com" className={styles.link}>remofer98@gmail.com</a>
        <a
          href="https://www.linkedin.com/in/remo-villarreal/"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/remofer"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          GitHub
        </a>
      </motion.div>
    </section>
  );
};

const styles = {
  contactSection: css`
    max-width: 1000px;
    margin: 0 auto;
    padding: 2rem 2rem;
    text-align: left;
    font-family: 'Poppins', sans-serif;
    color: white;
    position: relative;
    z-index: 2;
  `,
  heading: css`
    font-size: 2rem;
    margin-bottom: 1.5rem;
    font-weight: 600;
  `,
  paragraph: css`
    font-size: 1.1rem;
    margin-bottom: 1.5rem;
    line-height: 1.7;
    opacity: 0.85;
  `,
  links: css`
    display: flex;
    gap: 1.5rem;
    flex-wrap: wrap;
  `,
  link: css`
    color: #66ccff;
    text-decoration: underline;
    text-underline-offset: 3px;
    font-weight: 500;
    font-size: 1rem;
  `,
};

export default ContactSection;
