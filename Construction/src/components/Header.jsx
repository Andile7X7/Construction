import styles from './Header.module.css'
import logoUrl from '../assets/1061-logo-1713383225.412color-F97306.svg';
function Header(){
    return(
        <>
        <div className={styles.Hero}>
         <div className={styles.Image}>
             <img src={logoUrl} alt="" />
             <h3>King Construction</h3>
         </div>
         <div className={styles.Nav}>

            <span id={styles.Link1}>Services</span>
            <span id={styles.Link2}>Gallery</span>
            <span id={styles.Link3}>About</span>
         </div>
         <div className={styles.Contact}>
            Contact
         </div>
        </div>
        </>
    )

}

export default Header;