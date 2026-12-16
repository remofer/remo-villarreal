import React from 'react';

const ContactSection = () => {
  return (
    <section id="contact" style={styles.contactSection}>
      <h2 style={styles.heading}>Have a store that needs work?</h2>
      <p style={styles.paragraph}>
        Whether you're planning a migration, building a custom theme, or stuck on an integration,
        tell me what's going on. I'm available for select freelance projects.
      </p>
      <div style={styles.links}>
        <a href="mailto:remofer98@gmail.com" style={styles.link}>remofer98@gmail.com</a>
        <a
          href="https://www.linkedin.com/in/remo-villarreal/"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.link}
        >
          LinkedIn
        </a>
        <a
          href="https://github.com/remofer"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.link}
        >
          GitHub
        </a>
      </div>
    </section>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  contactSection: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '4rem 2rem',
    textAlign: 'left',
    fontFamily: "'Source Serif 4', Georgia, serif",
    color: 'white',
  },
  heading: {
    fontSize: '2rem',
    marginBottom: '1.5rem',
    fontWeight: 600,
  },
  paragraph: {
    fontSize: '1.1rem',
    marginBottom: '1.5rem',
    lineHeight: 1.7,
    opacity: 0.85,
  },
  links: {
    display: 'flex',
    gap: '1.5rem',
    flexWrap: 'wrap' as const,
  },
  link: {
    color: '#66ccff',
    textDecoration: 'none',
    fontWeight: 500,
    fontSize: '1rem',
  },
};

export default ContactSection;
