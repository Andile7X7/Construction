
import styles from './Section3.module.css'

function Section3(){
    return(
        <>
        <div className={styles.Wrapper}>
            <div className={styles.div1}>
                <div className={styles.Heading}>
                    <h2>End To End Service, <br/> for all your needs</h2>
                    <button id={styles.button}>Get in touch ↗</button>
                </div>
                <div className={styles.panelWrapper}>
                        <div className={styles.panel1}>
                          <p id={styles.num}>01</p>
                          <p id={styles.Paragrah}>Plumbing for residential & commercial</p>
                        </div>
                        <div className={styles.panel2}>
                            <p id={styles.num}>02</p>
                            <p id={styles.Paragrah}>Electrical for residential & commercial</p>
                        </div>
                        <div className={styles.panel3}>
                            <p id={styles.num}>03</p>
                            <p id={styles.Paragrah}>Solar panels & energy systems</p>
                        </div>
                        <div className={styles.panel4}>
                            <p id={styles.num}>04</p>
                            <p id={styles.Paragrah}>Painting & custom finishes</p>
                        </div>
                </div>
            </div>
            <div className={styles.div2}>
                <div className={styles.slider}>

                </div>
            </div>



        </div>
        </>
    )
}

export default Section3