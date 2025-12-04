
import styles from './Intro.module.css'
import { FaDraftingCompass } from "react-icons/fa";
import { FaBuilding } from "react-icons/fa";
import { FaTools } from "react-icons/fa";
import { FaHardHat } from "react-icons/fa";
import { FaTruckMoving } from "react-icons/fa";
import { FaRegClipboard } from "react-icons/fa";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

// function AnimatedSection({ children, delay = 0 }) {
//   const ref = useRef(null);
//   const inView = useInView(ref, { once: true });

//   return (
//     <motion.div
//       ref={ref}
//       initial={{ opacity: 0, y: 50 }}
//       animate={inView ? { opacity: 1, y: 0 } : {}}
//       transition={{ duration: 0.6, delay }}
//     >
//       {children}
//     </motion.div>
//   );
// }



function Intro(){
    return(
        <>
        <div className={styles.Wrapper}>
            {/* <AnimatedSection delay={0.2}> */}
            <div className={styles.Heading}><h2>Build with confidence<br/> using our end-to-end construction expertise</h2></div>
            {/* </AnimatedSection> */}
            {/* <AnimatedSection delay={0.3}> */}
            <div className={styles.div1}>
                <div className={styles.icon}>
                  <FaDraftingCompass size={30} style={{color:"#fff"}}/>
                </div>
                <div className={styles.Text}>
                   <b>project Planning & Design</b> <br/> 
                   <span id={styles.Summary}>Strategic planning, architectural design, and feasibility studies to ensure sucess.</span> 
                </div>
            </div>
            {/* </AnimatedSection> */}
            {/* <AnimatedSection delay={0.4}> */}
            <div className={styles.div2}>
                <div className={styles.icon}>
                    <FaBuilding size={30} style={{color:"#fff"}}/>
                </div>
                <div className={styles.Text}>
                    <b>Residential & Coomercial</b>  <br/> 
                   <span id={styles.Summary}>Expertise in building homes, offices, retail spaces, and industrial facilities with quality craftsmanship.</span> 
                </div>
            </div>
            {/* </AnimatedSection> */}
            {/* <AnimatedSection delay={0.5}> */}
            <div className={styles.div3}>
                <div className={styles.icon}>
                    <FaTools size={30} style={{color:"#fff"}}/>
                </div>
                <div className={styles.Text}>
                    <b>Renovation & Remodeling</b><br/> 
                   <span id={styles.Summary}>Transform existing structures with modern upgrades, layout changes, and energy-efficient improvements</span> 
                </div>
            </div>
            {/* </AnimatedSection> */}
            {/* <AnimatedSection delay={0.6}> */}
            <div className={styles.div4}>
                <div className={styles.icon}>
                    <FaHardHat size={30} style={{color:"#fff"}}/>
                </div>
                <div className={styles.Text}>
                    <b>Structurak Engeering & Safety</b> <br/> 
                   <span id={styles.Summary}>Robust engineering solutions and compliance with safety standards for durable, secure builds.strong.</span> 
                </div>
            </div>
            {/* </AnimatedSection> */}
            {/* <AnimatedSection delay={0.7}> */}
            <div className={styles.div5}>
                <div className={styles.icon}>
                    <FaTruckMoving size={30} style={{color:"#fff"}}/>
                </div>
                <div className={styles.Text}>
                    <b>Site Management & Logistics</b> <br/> 
                   <span id={styles.Summary}>Efficient coordination of materials, labor, and timelines to keep your project on track</span> 
                </div>
            </div>
            {/* </AnimatedSection> */}
            {/* <AnimatedSection delay={0.8}> */}
            <div className={styles.div6}>
                <div className={styles.icon}>
                    <FaRegClipboard size={30} style={{color:"#fff"}}/>
                </div>
                <div className={styles.Text}>
                    <b>Consulting & Regulatory Support</b> <br/> 
                   <span id={styles.Summary}>Guidance through permits, zoning laws, and environmental regulations to streamline approvals.</span> 
                </div>
            </div>
            {/* </AnimatedSection> */}
       
        </div>
        </>
    )
}
 export default Intro;