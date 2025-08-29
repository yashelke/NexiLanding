import { motion } from "framer-motion";
import React, { useState, useEffect } from "react";

export default function LandPage() {
  const [currentScene, setCurrentScene] = useState(0);
  
  // Movie-like scenes with cinematic transitions
  const scenes = [
    {
      title: "A New Era of Conversation",
      description: "Where AI understands you like never before",
      bg: "linear-gradient(45deg, #0f0c29, #302b63, #24243e)",
      duration: 4,
      elements: (
        <div style={styles.sceneContainer}>
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 2, type: "spring" }}
            style={styles.cinematicCircle}
          />
          <motion.h1 
            style={styles.mainTitle}
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1.5 }}
          >
            A New Era of Conversation
          </motion.h1>
        </div>
      )
    },
    {
      title: "Intelligent. Adaptive. Human-like.",
      description: "Experience the next generation of AI communication",
      bg: "linear-gradient(45deg, #1a2a6c, #b21f1f, #fdbb2d)",
      duration: 4,
      elements: (
        <div style={styles.sceneContainer}>
          <motion.div
            style={styles.botSilhouette}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
          />
          <motion.div
            style={styles.pulseRing}
            initial={{ scale: 0.5, opacity: 0.7 }}
            animate={{ scale: 2, opacity: 0 }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              repeatType: "loop"
            }}
          />
          <motion.h2
            style={styles.sceneTitle}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
          >
            Intelligent. Adaptive. Human-like.
          </motion.h2>
        </div>
      )
    },
    {
      title: "Always Learning, Always Improving",
      description: "Your conversations make it smarter every day",
      bg: "linear-gradient(45deg, #3a1c71, #d76d77, #ffaf7b)",
      duration: 4,
      elements: (
        <div style={styles.sceneContainer}>
          <motion.div
            style={styles.neuralNetwork}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                style={{
                  ...styles.neuralPath,
                  left: `${12 + i * 11}%`,
                }}
                initial={{ height: 0 }}
                animate={{ height: "80%" }}
                transition={{ delay: i * 0.2, duration: 1 }}
              />
            ))}
            {[...Array(9)].map((_, i) => (
              <motion.div
                key={i}
                style={{
                  ...styles.neuralNode,
                  left: `${10 + i * 10}%`,
                  top: `${20 + (i % 3) * 25}%`,
                }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.1 + 0.5, duration: 0.5 }}
              />
            ))}
          </motion.div>
          <motion.h2
            style={styles.sceneTitle}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
          >
            Always Learning, Always Improving
          </motion.h2>
        </div>
      )
    },
    {
      title: "The Future is Here",
      description: "Join the conversation revolution today",
      bg: "linear-gradient(45deg, #00416a, #e4e5e6)",
      duration: 3,
      elements: (
        <div style={styles.sceneContainer}>
          <motion.div
            style={styles.finalLogo}
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1.5, type: "spring" }}
          >
            <div style={styles.logoInner}></div>
          </motion.div>
          <motion.h2
            style={styles.finalTitle}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1 }}
          >
            The Future is Here
          </motion.h2>
          <motion.button
            style={styles.ctaButton}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Begin Your Journey
          </motion.button>
        </div>
      )
    }
  ];

  // Auto-advance scenes
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentScene((prev) => (prev + 1) % scenes.length);
    }, scenes[currentScene].duration * 1000);
    
    return () => clearInterval(interval);
  }, [currentScene]);

  return (
    <motion.div 
      key={currentScene}
      style={{
        ...styles.container,
        background: scenes[currentScene].bg,
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5 }}
    >
      {/* Animated background elements */}
      <motion.div 
        style={styles.flare}
        animate={{
          rotate: 360,
          scale: [1, 1.2, 1],
        }}
        transition={{
          rotate: { duration: 20, repeat: Infinity, ease: "linear" },
          scale: { duration: 4, repeat: Infinity }
        }}
      />
      
      {/* Film grain overlay for cinematic effect */}
      <div style={styles.filmGrain}></div>
      
      {/* Scene content */}
      {scenes[currentScene].elements}
      
      {/* Scene progress indicator */}
      <div style={styles.progressContainer}>
        {scenes.map((_, index) => (
          <motion.div 
            key={index}
            style={{
              ...styles.progressBar,
              width: index === currentScene ? "100%" : "0%",
            }}
            initial={{ width: "0%" }}
            animate={{ width: index === currentScene ? "100%" : "0%" }}
            transition={{ 
              duration: scenes[currentScene].duration,
              ease: "linear" 
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}

// Cinematic styles
const styles = {
  container: {
    minHeight: "100vh",
    position: "relative",
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
  },
  sceneContainer: {
    textAlign: "center",
    position: "relative",
    zIndex: 2,
    padding: "2rem",
  },
  mainTitle: {
    fontSize: "3.5rem",
    fontWeight: "700",
    textShadow: "0 2px 10px rgba(0,0,0,0.5)",
    marginBottom: "1rem",
  },
  sceneTitle: {
    fontSize: "2.5rem",
    fontWeight: "600",
    textShadow: "0 2px 10px rgba(0,0,0,0.5)",
    marginTop: "2rem",
  },
  finalTitle: {
    fontSize: "3rem",
    fontWeight: "700",
    textShadow: "0 2px 10px rgba(0,0,0,0.5)",
    margin: "2rem 0",
  },
  cinematicCircle: {
    width: "200px",
    height: "200px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.1)",
    border: "2px solid rgba(255,255,255,0.3)",
    margin: "0 auto",
    boxShadow: "0 0 50px rgba(255,255,255,0.2)",
  },
  botSilhouette: {
    width: "150px",
    height: "200px",
    background: `
      radial-gradient(circle at 50% 20%, rgba(255,255,255,0.8) 10%, transparent 10.5%),
      radial-gradient(circle at 50% 45%, rgba(255,255,255,0.8) 15%, transparent 15.5%),
      radial-gradient(circle at 50% 80%, rgba(255,255,255,0.8) 12%, transparent 12.5%)
    `,
    margin: "0 auto",
    position: "relative",
  },
  pulseRing: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "100px",
    height: "100px",
    borderRadius: "50%",
    border: "3px solid rgba(255,255,255,0.5)",
    zIndex: -1,
  },
  neuralNetwork: {
    position: "relative",
    width: "80%",
    height: "200px",
    margin: "0 auto",
  },
  neuralPath: {
    position: "absolute",
    width: "2px",
    background: "rgba(255,255,255,0.3)",
    bottom: "10%",
  },
  neuralNode: {
    position: "absolute",
    width: "12px",
    height: "12px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.9)",
    transform: "translate(-50%, -50%)",
  },
  finalLogo: {
    width: "150px",
    height: "150px",
    borderRadius: "50%",
    background: "linear-gradient(45deg, #ff0080, #ff8c00)",
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 0 40px rgba(255,0,128,0.5)",
  },
  logoInner: {
    width: "60%",
    height: "60%",
    background: "rgba(255,255,255,0.9)",
    borderRadius: "50%",
    position: "relative",
    overflow: "hidden",
  },
  ctaButton: {
    background: "rgba(255,255,255,0.2)",
    border: "2px solid white",
    color: "white",
    padding: "1rem 2rem",
    fontSize: "1.2rem",
    borderRadius: "50px",
    cursor: "pointer",
    backdropFilter: "blur(10px)",
    marginTop: "2rem",
  },
  flare: {
    position: "absolute",
    top: "-50%",
    left: "-50%",
    width: "200%",
    height: "200%",
    background: "radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 60%)",
    zIndex: 1,
  },
  filmGrain: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E")`,
    zIndex: 1,
    pointerEvents: "none",
  },
  progressContainer: {
    position: "absolute",
    bottom: "2rem",
    left: "50%",
    transform: "translateX(-50%)",
    display: "flex",
    gap: "0.5rem",
    width: "200px",
    zIndex: 2,
  },
  progressBar: {
    height: "3px",
    background: "rgba(255,255,255,0.8)",
    borderRadius: "3px",
    overflow: "hidden",
  },
};