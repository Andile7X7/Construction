
import TextType from './TextType';
import styles from './Landing.module.css'

function Landing(){
    return(
        <>
    <div className={styles.Wrapper}>
    <TextType 
    text={["Welcome to", "King Construction", "Where Construction meets Quality"]}
    typingSpeed={75}
    pauseDuration={1500}
    showCursor={true}
    cursorCharacter="|"
    />
    </div>
        </>
    );
}

export default Landing;

