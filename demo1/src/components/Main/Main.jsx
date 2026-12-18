import styles from "./Main.module.scss"
import img1 from "../../assets/image1.jpeg"
import img2 from "../../assets/image2.jpeg"
import img3 from "../../assets/image3.jpeg"
import { Link } from "react-router-dom";
import { useState } from "react";

const Main = () => {


    return(
        <div className={styles.main_block}>
            <img src={img1} className={styles.img1}/>
            <img src={img2} className={styles.img2}/>
            <div className={styles.info_catalog}>
                <div>
                    <div className={styles.button_block}>

                    <div className={styles.container}>
                        <div className={styles.button_catalog}>
                        <div className={styles.button_box}>
                            <Link to="/catalog" className={styles.button}>Каталог</Link>
                        </div>
                        </div>
                    </div>

                        <img src={img3} className={styles.img3}/>

                    </div>
                </div>

                    <div className={styles.info_block}>
                    <p className={styles.p1}>Компания RAY - это ведущий производитель светильников 
                    в Санкт-Петербурге, предлагающий широкий ассортимент качественных и стильных осветительных приборов
                    </p>
                    <p className={styles.p3}>
                        Благодаря своему многолетнему опыту и инновационному подходу, RAY создаёт светильники, которые не только эффективно освещают помещения, но и становятся настоящими произведениями искусства.
                    </p>

                </div>
            </div>
        </div>
    )
}

export default Main