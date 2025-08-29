import { motion } from "framer-motion";
import React, { useState, useEffect } from "react";

export default function NexiChatLanding() {
  const [currentScene, setCurrentScene] = useState(0);
  
  // Enhanced movie-like scenes tailored for NexiChat with cinematic transitions
  const scenes = [
    {
      title: "Welcome to NexiChat",
      description: "Your Intelligent Conversation Partner",
      bg: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
      duration: 5,
      elements: (
        <div style={styles.sceneContainer}>
          <motion.div
            initial={{ scale: 0, rotate: -360, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ duration: 2.5, type: "spring", stiffness: 100 }}
            style={styles.cinematicOrb}
          >
            <motion.div
              style={styles.orbGlow}
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
          <motion.h1 
            style={styles.mainTitle}
            initial={{ opacity: 0, y: 150, skewY: 10 }}
            animate={{ opacity: 1, y: 0, skewY: 0 }}
            transition={{ delay: 0.8, duration: 1.8, ease: "easeOut" }}
          >
            Welcome to NexiChat
          </motion.h1>
          <motion.p 
            style={styles.sceneDescription}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 1.2 }}
          >
            Your Intelligent Conversation Partner
          </motion.p>
        </div>
      )
    },
    {
      title: "Smart. Responsive. Intuitive.",
      description: "Revolutionizing how you chat with AI",
      bg: "linear-gradient(135deg, #1a2a6c, #b21f1f, #fdbb2d)",
      duration: 5,
      elements: (
        <div style={styles.sceneContainer}>
          <motion.div
            style={styles.botAvatar}
            initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 2, type: "spring" }}
          >
            <div style={styles.botHead} />
            <div style={styles.botBody} />
            <div style={styles.botArmLeft} />
            <div style={styles.botArmRight} />
          </motion.div>
          <motion.div
            style={styles.pulseAura}
            initial={{ scale: 0.3, opacity: 0.8 }}
            animate={{ scale: 2.5, opacity: 0 }}
            transition={{ 
              duration: 2.5, 
              repeat: Infinity,
              repeatType: "loop",
              ease: "easeOut"
            }}
          />
          <motion.h2
            style={styles.sceneTitle}
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2, duration: 1.5, ease: "easeOut" }}
          >
            Smart. Responsive. Intuitive.
          </motion.h2>
          <motion.p 
            style={styles.sceneDescription}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.8, duration: 1.2 }}
          >
            Revolutionizing how you chat with AI
          </motion.p>
        </div>
      )
    },
    {
      title: "Learning from Every Interaction",
      description: "Getting better with each conversation",
      bg: "linear-gradient(135deg, #3a1c71, #d76d77, #ffaf7b)",
      duration: 5,
      elements: (
        <div style={styles.sceneContainer}>
          <motion.div
            style={styles.neuralNetwork}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5 }}
          >
            {[...Array(3)].map((_, layer) => (
              <div key={layer} style={{ ...styles.neuralLayer, left: `${layer * 33}%` }}>
                {[...Array(4)].map((_, node) => (
                  <motion.div
                    key={`${layer}-${node}`}
                    style={{
                      ...styles.neuralNode,
                      top: `${20 + node * 20}%`,
                    }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: (layer + node) * 0.3, duration: 0.8, type: "spring" }}
                  />
                ))}
              </div>
            ))}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={`path-${i}`}
                style={{
                  ...styles.neuralConnection,
                  left: `${20 + (i % 2) * 33}%`,
                  top: `${10 + Math.floor(i / 2) * 20}%`,
                  transform: `rotate(${i * 10 - 40}deg)`,
                }}
                initial={{ width: 0 }}
                animate={{ width: "30vw" }}
                transition={{ delay: i * 0.2 + 1, duration: 1.2 }}
              />
            ))}
          </motion.div>
          <motion.h2
            style={styles.sceneTitle}
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.5, duration: 1.2 }}
          >
            Learning from Every Interaction
          </motion.h2>
          <motion.p 
            style={styles.sceneDescription}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 3, duration: 1 }}
          >
            Getting better with each conversation
          </motion.p>
        </div>
      )
    },
    {
      title: "Join the Future of Chat",
      description: "Start chatting with NexiChat today",
      bg: "linear-gradient(135deg, #00416a, #7a00ff, #ff00e6)",
      duration: 4,
      elements: (
        <div style={styles.sceneContainer}>
          <motion.div
            style={styles.aiLogo}
            initial={{ scale: 0, rotate: 360, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ duration: 2, type: "spring", stiffness: 120 }}
          >
            <div style={styles.logoCore}>N</div>
            <motion.div 
              style={styles.logoRing}
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />
            <motion.div 
              style={styles.logoGlow}
              animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
          </motion.div>
          <motion.h2
            style={styles.finalTitle}
            initial={{ opacity: 0, y: 80, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 1.2, duration: 1.5, ease: "easeOut" }}
          >
            Join the Future of Chat
          </motion.h2>
          <motion.p 
            style={styles.sceneDescription}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 1.2 }}
          >
            Start chatting with NexiChat today
          </motion.p>
          <motion.button
            style={styles.ctaButton}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2.5, duration: 1.2 }}
            whileHover={{ scale: 1.08, boxShadow: "0 0 20px rgba(255,255,255,0.4)" }}
            whileTap={{ scale: 0.92 }}
          >
            Get Started
          </motion.button>
        </div>
      )
    }
  ];

  // Auto-advance scenes with smoother timing
  useEffect(() => {
    const timeout = setTimeout(() => {
      setCurrentScene((prev) => (prev + 1) % scenes.length);
    }, scenes[currentScene].duration * 1000);
    
    return () => clearTimeout(timeout);
  }, [currentScene]);

  return (
    <motion.div 
      key={currentScene}
      style={{
        ...styles.container,
        background: scenes[currentScene].bg,
      }}
      initial={{ opacity: 0, filter: "blur(10px)" }}
      animate={{ opacity: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, filter: "blur(10px)" }}
      transition={{ duration: 1.8, ease: "easeInOut" }}
    >
      {/* Enhanced animated background elements with particles */}
      <div style={styles.particleContainer}>
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            style={{
              ...styles.particle,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: `rgba(255,255,255,${Math.random() * 0.3 + 0.1})`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 5 + 5,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
      
      {/* Rotating lens flare for cinematic depth */}
      <motion.div 
        style={styles.lensFlare}
        animate={{
          rotate: 360,
          scale: [1, 1.15, 1],
        }}
        transition={{
          rotate: { duration: 30, repeat: Infinity, ease: "linear" },
          scale: { duration: 5, repeat: Infinity, ease: "easeInOut" }
        }}
      />
      
      {/* Enhanced film grain overlay */}
      <div style={styles.filmGrain}></div>
      
      {/* Scene content */}
      {scenes[currentScene].elements}
      
      {/* Improved scene progress indicator */}
      <div style={styles.progressContainer}>
        {scenes.map((_, index) => (
          <div key={index} style={styles.progressWrapper}>
            <motion.div 
              style={styles.progressFill}
              initial={{ width: index < currentScene ? "100%" : "0%" }}
              animate={{ width: index < currentScene ? "100%" : index === currentScene ? "100%" : "0%" }}
              transition={{ 
                duration: index === currentScene ? scenes[currentScene].duration : 0,
                ease: "linear" 
              }}
            />
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// Enhanced cinematic styles with responsiveness using clamp and vw/vh
const styles = {
  container: {
    minHeight: "100vh",
    width: "100vw",
    position: "relative",
    overflow: "hidden",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
    fontFamily: "'Montserrat', sans-serif",
    boxSizing: "border-box",
  },
  sceneContainer: {
    textAlign: "center",
    position: "relative",
    zIndex: 3,
    padding: "clamp(1rem, 5vw, 3rem)",
    maxWidth: "90vw",
    width: "100%",
  },
  mainTitle: {
    fontSize: "clamp(2.5rem, 6vw, 4rem)",
    fontWeight: "800",
    textShadow: "0 4px 20px rgba(0,0,0,0.6)",
    marginBottom: "1rem",
    letterSpacing: "0.05em",
  },
  sceneTitle: {
    fontSize: "clamp(2rem, 5vw, 3rem)",
    fontWeight: "700",
    textShadow: "0 4px 20px rgba(0,0,0,0.6)",
    marginTop: "clamp(1rem, 3vw, 2.5rem)",
    letterSpacing: "0.03em",
  },
  finalTitle: {
    fontSize: "clamp(2.2rem, 5.5vw, 3.5rem)",
    fontWeight: "800",
    textShadow: "0 4px 20px rgba(0,0,0,0.6)",
    margin: "clamp(1rem, 3vw, 2.5rem) 0",
  },
  sceneDescription: {
    fontSize: "clamp(1rem, 3vw, 1.5rem)",
    fontWeight: "400",
    textShadow: "0 2px 10px rgba(0,0,0,0.4)",
    opacity: 0.9,
    marginTop: "clamp(0.5rem, 2vw, 1rem)",
  },
  cinematicOrb: {
    width: "clamp(150px, 20vw, 220px)",
    height: "clamp(150px, 20vw, 220px)",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(255,255,255,0.3), transparent)",
    border: "3px solid rgba(255,255,255,0.4)",
    margin: "0 auto clamp(1rem, 3vw, 2rem)",
    position: "relative",
    boxShadow: "0 0 60px rgba(255,255,255,0.3)",
  },
  orbGlow: {
    position: "absolute",
    top: "-20%",
    left: "-20%",
    width: "140%",
    height: "140%",
    borderRadius: "50%",
    background: "radial-gradient(circle, rgba(255,255,255,0.2), transparent)",
    filter: "blur(20px)",
  },
  botAvatar: {
    width: "clamp(120px, 18vw, 180px)",
    height: "clamp(160px, 24vw, 240px)",
    position: "relative",
    margin: "0 auto clamp(1rem, 3vw, 2rem)",
  },
  botHead: {
    position: "absolute",
    top: 0,
    left: "30%",
    width: "40%",
    height: "30%",
    background: "radial-gradient(circle, rgba(255,255,255,0.9) 50%, transparent)",
    borderRadius: "50%",
  },
  botBody: {
    position: "absolute",
    top: "30%",
    left: "20%",
    width: "60%",
    height: "50%",
    background: "linear-gradient(rgba(255,255,255,0.8), rgba(255,255,255,0.6))",
    borderRadius: "20px",
  },
  botArmLeft: {
    position: "absolute",
    top: "35%",
    left: "5%",
    width: "20%",
    height: "40%",
    background: "rgba(255,255,255,0.7)",
    borderRadius: "10px",
    transform: "rotate(15deg)",
  },
  botArmRight: {
    position: "absolute",
    top: "35%",
    right: "5%",
    width: "20%",
    height: "40%",
    background: "rgba(255,255,255,0.7)",
    borderRadius: "10px",
    transform: "rotate(-15deg)",
  },
  pulseAura: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: "clamp(100px, 15vw, 140px)",
    height: "clamp(100px, 15vw, 140px)",
    borderRadius: "50%",
    border: "4px solid rgba(255,255,255,0.6)",
    boxShadow: "0 0 30px rgba(255,255,255,0.4)",
    zIndex: -1,
  },
  neuralNetwork: {
    position: "relative",
    width: "clamp(70%, 90vw, 90%)",
    height: "clamp(180px, 30vh, 240px)",
    margin: "0 auto clamp(1rem, 3vw, 2rem)",
  },
  neuralLayer: {
    position: "absolute",
    top: 0,
    height: "100%",
    width: "20%",
  },
  neuralNode: {
    position: "absolute",
    left: "50%",
    transform: "translateX(-50%)",
    width: "clamp(10px, 1.5vw, 16px)",
    height: "clamp(10px, 1.5vw, 16px)",
    borderRadius: "50%",
    background: "rgba(255,255,255,1)",
    boxShadow: "0 0 15px rgba(255,255,255,0.8)",
  },
  neuralConnection: {
    position: "absolute",
    height: "2px",
    background: "rgba(255,255,255,0.5)",
    transformOrigin: "left",
    boxShadow: "0 0 10px rgba(255,255,255,0.3)",
  },
  aiLogo: {
    width: "clamp(120px, 18vw, 180px)",
    height: "clamp(120px, 18vw, 180px)",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #ff00e6, #7a00ff)",
    margin: "0 auto clamp(1rem, 3vw, 2rem)",
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 0 50px rgba(255,0,255,0.6)",
    overflow: "hidden",
    fontSize: "clamp(3rem, 8vw, 5rem)",
    fontWeight: "bold",
    color: "white",
  },
  logoCore: {
    zIndex: 2,
  },
  logoRing: {
    position: "absolute",
    width: "120%",
    height: "120%",
    border: "3px dashed rgba(255,255,255,0.7)",
    borderRadius: "50%",
  },
  logoGlow: {
    position: "absolute",
    top: "-30%",
    left: "-30%",
    width: "160%",
    height: "160%",
    background: "radial-gradient(circle, rgba(255,0,255,0.3), transparent)",
    filter: "blur(30px)",
  },
  ctaButton: {
    background: "linear-gradient(45deg, rgba(255,255,255,0.3), rgba(255,255,255,0.1))",
    border: "3px solid rgba(255,255,255,0.8)",
    color: "white",
    padding: "clamp(0.8rem, 2vw, 1.2rem) clamp(2rem, 4vw, 3rem)",
    fontSize: "clamp(1rem, 2.5vw, 1.4rem)",
    fontWeight: "600",
    borderRadius: "50px",
    cursor: "pointer",
    backdropFilter: "blur(15px)",
    marginTop: "clamp(1.5rem, 4vw, 3rem)",
    transition: "all 0.3s",
  },
  lensFlare: {
    position: "absolute",
    top: "-40%",
    left: "-40%",
    width: "180%",
    height: "180%",
    background: "radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 50%)",
    filter: "blur(20px)",
    zIndex: 1,
  },
  filmGrain: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 250 250' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.08'/%3E%3C/svg%3E")`,
    backgroundSize: "cover",
    zIndex: 2,
    pointerEvents: "none",
  },
  particleContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    zIndex: 1,
    overflow: "hidden",
  },
  particle: {
    position: "absolute",
    width: "4px",
    height: "4px",
    borderRadius: "50%",
  },
  progressContainer: {
    position: "absolute",
    bottom: "clamp(1.5rem, 4vw, 3rem)",
    left: "50%",
    transform: "translateX(-50%)",
    display: "flex",
    gap: "1rem",
    width: "clamp(200px, 60vw, 300px)",
    zIndex: 3,
  },
  progressWrapper: {
    flex: 1,
    height: "4px",
    background: "rgba(255,255,255,0.3)",
    borderRadius: "4px",
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    background: "rgba(255,255,255,0.9)",
    boxShadow: "0 0 10px rgba(255,255,255,0.5)",
  },
};