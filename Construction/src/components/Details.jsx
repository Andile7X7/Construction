
import styles from './Details.module.css'
import { IoConstructSharp } from "react-icons/io5";
import { MdDoneOutline } from "react-icons/md";
import { AiOutlineFileDone } from "react-icons/ai";
import { IoIosStar } from "react-icons/io";

  

function Details(){
    return(
        <>

        <div className={styles.Wrapper}>
            <div id={styles.div1 }></div>
            <div id={styles.div2} >
                <div className={styles.IconWrapper}>
                <IoConstructSharp size={50} style={{color:"#fff"}} id={styles.Icon1}/> 
                </div>
            <h2>10+</h2>
           <h3><br/> Years of dedicated <br/>service</h3>
            </div>
            <div id={styles.div3}>
                <div className={styles.IconWrapper}>
                <AiOutlineFileDone size={50} style={{color:"#fff"}} id={styles.Icon1}/> 
                </div>
                <h3>Total Projects <MdDoneOutline/></h3>
                <h1>2427+</h1>
                <h3>Increase of 207 this month</h3>
                <p>Quality & Effiecieny <br/>is what you get</p>

            </div>

            <div className={styles.Stars}>
                <div className={styles.StarDiv1}>
                <IoIosStar style={{color:"#FFD700"}} id={styles.Star1}/>
                <IoIosStar style={{color:"#FFD700"}} id={styles.Star2}/>
                <IoIosStar style={{color:"#FFD700"}} id={styles.Star3}/>
                <IoIosStar style={{color:"#FFD700"}} id={styles.Star4}/>
                <IoIosStar style={{color:"#FFD700"}} id={styles.Star5}/>
                </div>
                <p id={styles.Text}>Over <b>690</b> 5 star reviews</p>
            </div>
        </div>
        
        
        </>
    )
}

export default Details