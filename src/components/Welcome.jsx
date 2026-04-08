import styles from './Welcome.module.css'
const Welcome=({todoItems})=>{
    return todoItems.length==0 && <p className={styles.welcome}> Enjoy Your Day</p>
}
export default Welcome