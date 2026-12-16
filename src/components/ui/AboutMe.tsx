import React from 'react';
import { css } from '@emotion/css';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import SkillsCarousel from './SkillsCarousel';
import AsciiPhoto from './AsciiPhoto';
import WhatIDo from './WhatIDo';
import SelectedWork from './SelectedWork';
import ContactSection from './Contact';
import Footer from './Footer';

export const AboutMe: React.VFC = () => {
  const [headingRef, headingInView] = useInView({ triggerOnce: false, threshold: 0.3 });

  const paragraphs = [
    `I'm Remo Villarreal, a Shopify developer based in Argentina. I work with a US agency across multiple client stores, with projects ranging from custom theme builds to full platform migrations.`,
    `Much of my work happens where design, data, and operations meet. I write Liquid, JavaScript, and CSS for the storefront, and Node.js and Python scripts to clean and move the data behind it. I've migrated stores from WooCommerce and Square, including catalogs with more than 10,000 products, along with their customers and order history.`,
    `I also work on what happens after launch: shipping rules, subscriptions, loyalty programs, fraud prevention, and the bugs nobody can explain. I like finding the real cause of a problem and leaving behind code the next developer can understand.`,
    `I'm currently completing a degree in Systems Engineering. I work in English and Spanish.`,
  ];

  return (
    <>
      <div id="about-me" className={styles.container}>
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
          About Me
        </motion.h2>

        <div className={styles.contentWrapper}>
          <AsciiPhoto
            src={process.env.PUBLIC_URL + '/assets/remo-profile.jpg'}
            alt="Remo Villarreal, Shopify developer"
          />
          <div className={styles.textBlock}>
            {paragraphs.map((text, i) => (
              <AnimatedParagraph key={i} text={text} delay={0.2 * (i + 1)} />
            ))}
          </div>
        </div>

        <SkillsCarousel />
      </div>

      <WhatIDo />
      <SelectedWork />
      <ContactSection />
      <Footer />
    </>
  );
};

const AnimatedParagraph: React.FC<{ text: string; delay?: number }> = ({ text, delay = 0 }) => {
  const [ref, inView] = useInView({ triggerOnce: false, threshold: 0.3 });

  return (
    <motion.p
      ref={ref}
      className={styles.text}
      initial={false}
      animate={
        inView
          ? { opacity: 1, filter: 'blur(0px)', y: 0 }
          : { opacity: 0, filter: 'blur(6px)', y: 30 }
      }
      transition={{ duration: 1.2, ease: 'easeOut', delay }}
    >
      {text}
    </motion.p>
  );
};

const styles = {
  container: css`
    max-width: 1000px;
    margin: 0 auto;
    padding: 4rem 2rem;
    color: white;
    font-family: 'Poppins', sans-serif;
    position: relative;
    z-index: 2;
  `,
  heading: css`
    font-size: 2.5rem;
    margin-bottom: 2rem;
    font-weight: 700;
    text-align: center;
  `,
  contentWrapper: css`
    display: flex;
    flex-direction: row;
    gap: 2.5rem;
    align-items: flex-start;
    justify-content: center;
    flex-wrap: wrap;

    @media (max-width: 768px) {
      flex-direction: column;
      align-items: center;
    }
  `,
  textBlock: css`
    flex: 1;
    min-width: 0;
  `,
  text: css`
    font-size: 1.1rem;
    line-height: 1.8;
    margin-bottom: 1.2rem;
    text-align: left;
  `,
};
