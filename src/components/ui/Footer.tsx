import React from 'react';
import { css } from '@emotion/css';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Footer = () => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <motion.footer
      ref={ref}
      className={styles.footer}
      initial={false}
      animate={
        inView
          ? { opacity: 1, filter: 'blur(0px)', y: 0 }
          : { opacity: 0, filter: 'blur(6px)', y: 20 }
      }
      transition={{ duration: 1.2, ease: 'easeOut' }}
    >
      <div className={styles.wrapper}>
        <div className={styles.name}>Remo Villarreal</div>
      </div>
      <div className={styles.fullDivider} />
      <div className={styles.wrapper}>
        <ul className={styles.navList}>
          <li><a href="#home" className={styles.link}>Home</a></li>
          <li><a href="#about-me" className={styles.link}>About</a></li>
          <li><a href="#work" className={styles.link}>Work</a></li>
          <li><a href="#contact" className={styles.link}>Contact</a></li>
        </ul>
      </div>
    </motion.footer>
  );
};

const styles = {
  footer: css`
    font-family: 'Poppins', sans-serif;
    background-color: rgba(0, 0, 0, 0.4);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    padding-top: 1.5rem;
    border-radius: 12px;
    padding-bottom: 2rem;
    color: white;
    margin-top: 1rem;
  `,
  wrapper: css`
    max-width: 1000px;
    margin: 0 auto;
    padding: 0 2rem;
  `,
  name: css`
    font-weight: bold;
    font-size: 2.25rem;
    margin-bottom: 1rem;
  `,
  fullDivider: css`
    height: 1px;
    margin: 0 2rem;
    padding: 0 2rem;
    background-color: rgba(255, 255, 255, 0.3);
    margin-bottom: 1.5rem;
  `,
  navList: css`
    display: flex;
    gap: 2rem;
    list-style: none;
    padding: 0;
    margin: 0;

    @media (max-width: 500px) {
      flex-direction: column;
      gap: 1rem;
    }
  `,
  link: css`
    color: white;
    text-decoration: underline;
    text-underline-offset: 3px;
    text-decoration-color: rgba(255, 255, 255, 0.4);
    font-weight: 500;
    font-size: 1rem;
  `,
};

export default Footer;
