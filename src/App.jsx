import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {motion} from "framer-motion";
import FrameAnimate from "./components/FrameAnimate.jsx";
import LandPage from './components/LandPage.jsx';
import StartPage from './components/StartPage.jsx';
import NexiChatLanding from './components/NexiChatLanding.jsx';
import NexiChatTrailer from './components/NexiChatTrailer.jsx';
import NewPage from './components/NewPage.jsx';
function App() {


  return (
    <>
     {/* <motion.div style={{height:"100px", width:"100px", background:"#8b5cf6", margin:"5rem auto", borderRadius:20 }}
    //  initial={{opacity:0}}
    //  animate={{opacity:1}}
// animate={{x:200}}

// starting phase
     initial={{opacity:0}}
     animate={{opacity:1 ,x:200, rotate:360, borderRadius:"50%"}}
     transition={{duration:1.3, ease:"easeInOut"}}
     />


     {/* FadeIn + Slide Animation */}
     {/* <motion.div
     style={{width:150,height:150,margin:"3rem auto", borderRadius:10, backgroundColor:"#6366f1",}}
     initial={{opacity:0,y:-1000}}
     animate={{opacity:1,y:0}}
     transition={{duration:1.3, ease:"easeInOut"}} />  */}


 {/* <motion.h1
        initial={{x:-1000,opacity:0}}
        animate={{x:[0,900,0],opacity:1}}
        transition={{duration:3, delay:0.2}}

        whileHover={{scale:0.9, opacity:0.2}}

        >

            Hello, React. I'am learning Framer Motion..
        </motion.h1> */}

      <NewPage />
    </>
  )
}

export default App
