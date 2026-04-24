import styles from "./PopUpMessage.module.css";

export default function PopUpMessage({message}) {
    return <div className={styles.message}>{message}</div>;
}
