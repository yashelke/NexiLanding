import { motion, AnimatePresence } from "framer-motion";
import React, { useEffect } from "react";

export default function NexiChatTrailer() {
  const trailerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
  };

  const textVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.8 },
    visible: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, y: -50, scale: 1.2 }
  };

  const logoVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: { scale: 1, rotate: 0 },
    pulse: { scale: [1, 1.1, 1], transition: { duration: 1, repeat: Infinity } }
  };

  const particleVariants = {
    animate: {
      y: [0, -30, 0],
      opacity: [0, 1, 0],
      transition: {
        duration: Math.random() * 4 + 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  // Sequence of trailer "frames"
  const frames = [
    {
      content: (
        <motion.h1
          variants={textVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={{ duration: 2, ease: "easeInOut" }}
          style={styles.epicTitle}
        >
          In a Digital Universe...
        </motion.h1>
      ),
      duration: 3000
    },
    {
      content: (
        <motion.p
          variants={textVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
          style={styles.narrativeText}
        >
          Where conversations transcend boundaries
        </motion.p>
      ),
      duration: 4000
    },
    {
      content: (
        <div style={styles.featureContainer}>
          <motion.div
            initial={{ opacity: 0, x: -200 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.5, type: "spring" }}
            style={styles.featureIcon}
          >
            ⚡
          </motion.div>
          <motion.h2
            variants={textVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 1.5, delay: 0.3 }}
            style={styles.featureTitle}
          >
            Lightning-Fast Intelligence
          </motion.h2>
        </div>
      ),
      duration: 3000
    },
    {
      content: (
        <div style={styles.featureContainer}>
          <motion.div
            initial={{ opacity: 0, x: 200 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.5, type: "spring" }}
            style={styles.featureIcon}
          >
            🔄
          </motion.div>
          <motion.h2
            variants={textVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 1.5, delay: 0.3 }}
            style={styles.featureTitle}
          >
            Adaptive Learning Engine
          </motion.h2>
        </div>
      ),
      duration: 3000
    },
    {
      content: (
        <div style={styles.featureContainer}>
          <motion.div
            initial={{ opacity: 0, y: 200 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, type: "spring" }}
            style={styles.featureIcon}
          >
            💬
          </motion.div>
          <motion.h2
            variants={textVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 1.5, delay: 0.3 }}
            style={styles.featureTitle}
          >
            Human-Like Conversations
          </motion.h2>
        </div>
      ),
      duration: 3000
    },
    {
      content: (
        <motion.div
          style={styles.logoContainer}
          initial="hidden"
          animate={["visible", "pulse"]}
          variants={logoVariants}
          transition={{ duration: 2, type: "spring" }}
        >
          <div style={styles.logoText}>NexiChat</div>
          <motion.div
            style={styles.logoGlow}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      ),
      duration: 4000
    },
    {
      content: (
        <motion.p
          variants={textVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={{ duration: 2 }}
          style={styles.tagline}
        >
          The Future of AI Chat is Here
        </motion.p>
      ),
      duration: 3000
    },
    {
      content: (
        <motion.button
          style={styles.ctaButton}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, type: "spring" }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          Enter the Conversation
        </motion.button>
      ),
      duration: 5000 // Longer to allow interaction
    }
  ];

  useEffect(() => {
    let current = 0;
    const playTrailer = () => {
      current = (current + 1) % frames.length;
      setCurrentFrame(current);
    };

    const timer = setInterval(playTrailer, frames[current].duration);
    return () => clearInterval(timer);
  }, []);

  const [currentFrame, setCurrentFrame] = React.useState(0);

  return (
    <div style={styles.container}>
      {/* Background particles for cinematic effect */}
      <div style={styles.particleOverlay}>
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            style={{
              ...styles.particle,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            variants={particleVariants}
            animate="animate"
          />
        ))}
      </div>

      {/* Dramatic lens flare */}
      <motion.div
        style={styles.lensFlare}
        animate={{
          rotate: [0, 360],
          scale: [1, 1.2, 1]
        }}
        transition={{
          rotate: { duration: 20, repeat: Infinity, ease: "linear" },
          scale: { duration: 3, repeat: Infinity }
        }}
      />

      {/* Film grain for trailer feel */}
      <div style={styles.filmGrain} />

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentFrame}
          variants={trailerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={{ duration: 1, ease: "easeInOut" }}
          style={styles.frameContainer}
        >
          {frames[currentFrame].content}
        </motion.div>
      </AnimatePresence>

      {/* Progress bar like a trailer timeline */}
      <div style={styles.progressBarContainer}>
        <motion.div
          style={styles.progressBar}
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: frames[currentFrame].duration / 1000, ease: "linear" }}
          key={currentFrame}
        />
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    width: "100vw",
    background: "radial-gradient(circle at center, #000022, #000000)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    overflow: "hidden",
    color: "#ffffff",
    fontFamily: "'Cinzel', serif", // Cinematic font
    boxSizing: "border-box",
  },
  frameContainer: {
    textAlign: "center",
    padding: "clamp(1rem, 5vw, 4rem)",
    maxWidth: "90vw",
  },
  epicTitle: {
    fontSize: "clamp(2.5rem, 8vw, 5rem)",
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: "0.2em",
    textShadow: "0 0 20px rgba(255, 255, 255, 0.8)",
  },
  narrativeText: {
    fontSize: "clamp(1.2rem, 4vw, 2rem)",
    fontStyle: "italic",
    textShadow: "0 0 10px rgba(255, 255, 255, 0.5)",
    margin: "2rem 0",
  },
  featureContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "1rem",
  },
  featureIcon: {
    fontSize: "clamp(3rem, 10vw, 6rem)",
    filter: "drop-shadow(0 0 15px rgba(255, 255, 255, 0.7))",
  },
  featureTitle: {
    fontSize: "clamp(1.8rem, 5vw, 3rem)",
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    textShadow: "0 0 15px rgba(255, 255, 255, 0.6)",
  },
  logoContainer: {
    position: "relative",
    width: "clamp(150px, 30vw, 300px)",
    height: "clamp(150px, 30vw, 300px)",
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    fontSize: "clamp(2rem, 6vw, 4rem)",
    fontWeight: "bold",
    zIndex: 2,
    textShadow: "0 0 30px #ff00ff",
  },
  logoGlow: {
    position: "absolute",
    width: "150%",
    height: "150%",
    background: "radial-gradient(circle, #ff00ff 0%, transparent 70%)",
    filter: "blur(30px)",
    zIndex: 1,
  },
  tagline: {
    fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: "0.15em",
    textShadow: "0 0 20px rgba(255, 255, 255, 0.7)",
  },
  ctaButton: {
    background: "linear-gradient(45deg, #ff00ff, #00ffff)",
    border: "none",
    color: "#000022",
    padding: "clamp(0.8rem, 2vw, 1.2rem) clamp(2rem, 5vw, 3rem)",
    fontSize: "clamp(1rem, 3vw, 1.5rem)",
    fontWeight: "bold",
    borderRadius: "5px",
    cursor: "pointer",
    textTransform: "uppercase",
    boxShadow: "0 0 30px rgba(255, 0, 255, 0.8)",
  },
  particleOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    zIndex: 0,
  },
  particle: {
    position: "absolute",
    width: "clamp(2px, 0.5vw, 4px)",
    height: "clamp(2px, 0.5vw, 4px)",
    background: "#ffffff",
    borderRadius: "50%",
    filter: "blur(1px)",
  },
  lensFlare: {
    position: "absolute",
    top: "-50%",
    left: "-50%",
    width: "200%",
    height: "200%",
    background: "radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 60%)",
    zIndex: 0,
  },
  filmGrain: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.1'/%3E%3C/svg%3E")`,
    pointerEvents: "none",
    zIndex: 1,
  },
  progressBarContainer: {
    position: "absolute",
    bottom: "2rem",
    width: "clamp(200px, 50vw, 400px)",
    height: "4px",
    background: "rgba(255,255,255,0.2)",
    borderRadius: "2px",
    overflow: "hidden",
  },
  progressBar: {
    height: "100%",
    background: "linear-gradient(to right, #ff00ff, #00ffff)",
    borderRadius: "2px",
  }
};