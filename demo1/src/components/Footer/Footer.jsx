import styles from "./Footer.module.scss"
import { Link } from "react-router-dom";

const Footer = () => {
    return(
        <div className={styles.container_block}>
            <div className={styles.logo_box}>
                <h1 className={styles.logo}>RAY</h1>
            </div>
                <div className={styles.container_info_block}>
                    <div className={styles.container_info}>
                        <div className={styles.buttons}>
                        <Link to="/catalog" className={styles.p2}>Каталог</Link>
                        <Link to="/info" className={styles.p2}>О нас</Link>
                        <Link to="/abouts" className={styles.p2}>Контакты</Link>
                        <Link to="/call" className={styles.p2}>Связаться</Link>
                    </div>
                    <div className={styles.info_block}>
                        <p className={styles.p3}>Спб, пр. Ленина, д. 45</p>
                        <p className={styles.p3}>+7 812 545 24 45</p>
                        <p className={styles.p3}>Телеграм</p>
                        <p className={styles.p3}>Вконтакте</p>      
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer;