
import styles from './Form.module.css'

function Form(){
    return(
        <>
            <div className={styles.Wrapper}>
            <form action="
            " id={styles.Form}>
                <fieldset>
                    <legend> Lets Talk</legend>
                    <input type="text" id='Name' placeholder='Name' />
                    <input type="text" id='Email' placeholder='Email' />
                    <label htmlFor="Type">Type:</label>
                        <select id="Type" name="Type">
                        <option value="Commercial">Commercial</option>
                        <option value="Residential">Residential</option>
                        </select>
                    <button type='submit'>Submit</button>



                </fieldset>
            </form>
            </div>

        </>
    )
}

export default Form