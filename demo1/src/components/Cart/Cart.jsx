import { useState } from "react";
import styles from "./Cart.module.scss"
import { useLocation } from "react-router-dom";

const Cart = ({title, price, image, token, id}) => {
    const [error, setError] = useState();
    const locatin = useLocation();
    

    const hadleAddCart = async () => {
        setError("");

        try{
            const response = await fetch("http://127.0.0.1:8000/api/cart/add/", {
                method: "POST",
                headers: {"Content-type":"application/json",
                    "Authorization":`Token ${token}`
                },
                body: JSON.stringify({product_id : id})
            });
            const data = await response.json();
                if (response.ok){
                    console.log("Добавили товар")
                } else {
                    console.log(data.error)
                    setError(data.error)
                }
        } catch (err) {
            console.log(err)
            console.log(error)
            setError("Ошибка сервера")
        }
    }

    return(
            <div className={styles.container_block}>
                <div className={styles.block}>
                    <img src={image} className={styles.img} />
                    <div className={styles.button_block}>
                        <p className={styles.name}>{title}</p>
                        <div className={styles.button_end}>
                            <button onClick={hadleAddCart} className={styles.button}>+</button>
                        </div>
                    </div>
                    <div className={styles.price_block}>
                        <h5 className={styles.price}>{price} руб.</h5>
                    </div>
                </div>
            
            </div>

    )
}

export default Cart;