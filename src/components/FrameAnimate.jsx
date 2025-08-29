

import { motion } from "framer-motion";
import React, { useState, useEffect } from "react";

export default function FrameAnimate() {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Slideshow content
  const slides = [
    {
      title: "Intelligent Conversations",
      description: "Experience AI-powered conversations that feel natural and human-like",
      color: "#6366f1"
    },
    {
      title: "24/7 Availability",
      description: "Your personal assistant is always ready to help, day or night",
      color: "#10b981"
    },
    {
      title: "Multi-Platform Support",
      description: "Access your assistant anywhere - web, mobile, and desktop",
      color: "#f59e0b"
    },
    {
      title: "Secure & Private",
      description: "Your conversations are encrypted and never stored on servers",
      color: "#8b5cf6"
    }
  ];

  // Auto-advance slideshow every 4 seconds (for 15 seconds total)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // Logo animation variants
  const logoVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { 
        duration: 0.8, 
        ease: "easeOut",
        delay: 0.3
      }
    },
    hover: {
      scale: 1.05,
      rotate: 5,
      transition: { duration: 0.3 }
    }
  };

  // Text animation variants
  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.8,
        ease: "easeOut"
      }
    })
  };

  // Button animation variants
  const buttonVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { delay: 1, duration: 0.5 }
    },
    hover: {
      scale: 1.05,
      boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)",
      transition: { duration: 0.3 }
    },
    tap: { scale: 0.95 }
  };

  // Slide animation variants
  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  return (
    <div style={styles.container}>
      {/* Animated background elements */}
      <motion.div 
        style={styles.backgroundCircle1}
        animate={{
          scale: [1, 1.1, 1],
          rotate: [0, 10, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      <motion.div 
        style={styles.backgroundCircle2}
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, -15, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      {/* Header with logo */}
      <motion.header style={styles.header}>
        <motion.div
          variants={logoVariants}
          initial="hidden"
          animate="visible"
          whileHover="hover"
          style={styles.logoContainer}
        >
          <svg width="50" height="50" viewBox="0 0 100 100">
            <motion.circle
              cx="50"
              cy="50"
              r="45"
              fill="#6366f1"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            />
            <motion.path
              d="M30 40 Q50 20 70 40 Q50 70 30 40"
              fill="white"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            />
            <motion.circle
              cx="40"
              cy="40"
              r="5"
              fill="white"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3, delay: 1.2 }}
            />
            <motion.circle
              cx="60"
              cy="40"
              r="5"
              fill="white"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3, delay: 1.4 }}
            />
          </svg>
          <span style={styles.logoText}>NexiChat</span>
        </motion.div>
        
        <motion.nav style={styles.nav}>
          {['Features', 'Pricing', 'About', 'Contact'].map((item, i) => (
            <motion.a
              key={item}
              href="#"
              style={styles.navLink}
              variants={textVariants}
              initial="hidden"
              animate="visible"
              custom={i + 1}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {item}
            </motion.a>
          ))}
        </motion.nav>
      </motion.header>

      {/* Main content */}
      <main style={styles.main}>
        {/* Hero section */}
        <section style={styles.hero}>
          <motion.h1
            variants={textVariants}
            initial="hidden"
            animate="visible"
            custom={0}
            style={styles.heroTitle}
          >
            The Future of Conversational AI
          </motion.h1>
          
          <motion.p
            variants={textVariants}
            initial="hidden"
            animate="visible"
            custom={1}
            style={styles.heroDescription}
          >
            NexiChat is an intelligent assistant that helps you with tasks, answers questions, 
            and provides companionship through natural, human-like conversations.
          </motion.p>
          
          <motion.div style={styles.buttonGroup}>
            <motion.button
              variants={buttonVariants}
              initial="hidden"
              animate="visible"
              whileHover="hover"
              whileTap="tap"
              style={styles.primaryButton}
            >
              Get Started Free
            </motion.button>
            
            <motion.button
              variants={buttonVariants}
              initial="hidden"
              animate="visible"
              whileHover="hover"
              whileTap="tap"
              style={styles.secondaryButton}
            >
              Watch Demo
            </motion.button>
          </motion.div>
        </section>

        {/* Slideshow section */}
        <section style={styles.slideshowSection}>
          <motion.div
            key={currentSlide}
            custom={1}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.8 }}
            style={{...styles.slide, backgroundColor: slides[currentSlide].color}}
          >
            <h2 style={styles.slideTitle}>{slides[currentSlide].title}</h2>
            <p style={styles.slideDescription}>{slides[currentSlide].description}</p>
          </motion.div>
          
          <div style={styles.slideIndicators}>
            {slides.map((_, index) => (
              <button
                key={index}
                style={{
                  ...styles.slideIndicator,
                  opacity: index === currentSlide ? 1 : 0.5
                }}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>
        </section>

        {/* Features section */}
        <motion.section 
          style={styles.featuresSection}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 style={styles.sectionTitle}>Why Choose NexiChat?</h2>
          
          <div style={styles.featuresGrid}>
            {[
              { title: "Natural Language", icon: "💬", description: "Understands context and nuance in conversation" },
              { title: "Multi-Language", icon: "🌎", description: "Communicates in over 20 different languages" },
              { title: "Customizable", icon: "⚙️", description: "Tailor personality and responses to your needs" },
              { title: "Smart Learning", icon: "🧠", description: "Improves over time by learning from interactions" },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                style={styles.featureCard}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
              >
                <div style={styles.featureIcon}>{feature.icon}</div>
                <h3 style={styles.featureTitle}>{feature.title}</h3>
                <p style={styles.featureDescription}>{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </main>

      {/* Footer */}
      <motion.footer 
        style={styles.footer}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <p style={styles.footerText}>© 2023 NexiChat. All rights reserved.</p>
      </motion.footer>
    </div>
  );
}

// Styles
const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#f8fafc",
    backgroundImage: "radial-gradient(#e2e8f0 1px, transparent 1px)",
    backgroundSize: "20px 20px",
    overflowX: "hidden",
    position: "relative",
  },
  backgroundCircle1: {
    position: "absolute",
    top: "10%",
    left: "5%",
    width: "300px",
    height: "300px",
    borderRadius: "50%",
    background: "linear-gradient(45deg, #c7d2fe, #e0e7ff)",
    opacity: 0.4,
    filter: "blur(40px)",
    zIndex: 0,
  },
  backgroundCircle2: {
    position: "absolute",
    bottom: "10%",
    right: "5%",
    width: "400px",
    height: "400px",
    borderRadius: "50%",
    background: "linear-gradient(45deg, #ddd6fe, #fae8ff)",
    opacity: 0.4,
    filter: "blur(40px)",
    zIndex: 0,
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1.5rem 5%",
    position: "relative",
    zIndex: 2,
  },
  logoContainer: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    cursor: "pointer",
  },
  logoText: {
    fontSize: "1.5rem",
    fontWeight: "700",
    color: "#1e293b",
  },
  nav: {
    display: "flex",
    gap: "2rem",
  },
  navLink: {
    color: "#475569",
    textDecoration: "none",
    fontWeight: "500",
  },
  main: {
    position: "relative",
    zIndex: 1,
    padding: "2rem 5%",
  },
  hero: {
    textAlign: "center",
    maxWidth: "800px",
    margin: "0 auto 4rem",
    padding: "2rem 0",
  },
  heroTitle: {
    fontSize: "3.5rem",
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: "1.5rem",
    lineHeight: "1.2",
  },
  heroDescription: {
    fontSize: "1.25rem",
    color: "#64748b",
    marginBottom: "2.5rem",
    lineHeight: "1.6",
  },
  buttonGroup: {
    display: "flex",
    gap: "1rem",
    justifyContent: "center",
  },
  primaryButton: {
    padding: "0.875rem 2rem",
    fontSize: "1rem",
    fontWeight: "600",
    backgroundColor: "#6366f1",
    color: "white",
    border: "none",
    borderRadius: "0.5rem",
    cursor: "pointer",
  },
  secondaryButton: {
    padding: "0.875rem 2rem",
    fontSize: "1rem",
    fontWeight: "600",
    backgroundColor: "transparent",
    color: "#6366f1",
    border: "2px solid #6366f1",
    borderRadius: "0.5rem",
    cursor: "pointer",
  },
  slideshowSection: {
    height: "300px",
    position: "relative",
    margin: "4rem auto",
    maxWidth: "800px",
    borderRadius: "1rem",
    overflow: "hidden",
    boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
  },
  slide: {
    height: "100%",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding: "2rem",
    color: "white",
    textAlign: "center",
  },
  slideTitle: {
    fontSize: "2rem",
    fontWeight: "700",
    marginBottom: "1rem",
  },
  slideDescription: {
    fontSize: "1.125rem",
    maxWidth: "600px",
  },
  slideIndicators: {
    position: "absolute",
    bottom: "1.5rem",
    left: "50%",
    transform: "translateX(-50%)",
    display: "flex",
    gap: "0.5rem",
  },
  slideIndicator: {
    width: "10px",
    height: "10px",
    borderRadius: "50%",
    border: "none",
    backgroundColor: "white",
    cursor: "pointer",
    transition: "opacity 0.3s",
  },
  featuresSection: {
    padding: "4rem 0",
  },
  sectionTitle: {
    textAlign: "center",
    fontSize: "2.5rem",
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: "3rem",
  },
  featuresGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "2rem",
    maxWidth: "1000px",
    margin: "0 auto",
  },
  featureCard: {
    backgroundColor: "white",
    padding: "2rem",
    borderRadius: "1rem",
    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    textAlign: "center",
    transition: "transform 0.3s, box-shadow 0.3s",
  },
  featureIcon: {
    fontSize: "2.5rem",
    marginBottom: "1rem",
  },
  featureTitle: {
    fontSize: "1.25rem",
    fontWeight: "600",
    color: "#1e293b",
    marginBottom: "0.75rem",
  },
  featureDescription: {
    color: "#64748b",
    lineHeight: "1.6",
  },
  footer: {
    textAlign: "center",
    padding: "2rem",
    marginTop: "4rem",
    borderTop: "1px solid #e2e8f0",
  },
  footerText: {
    color: "#64748b",
  },
};