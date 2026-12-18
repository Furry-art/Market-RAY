import { data, Link, useNavigate } from "react-router-dom"
import styles from "./Carts.module.scss"
import Header from "../Header/Header"
import { useEffect, useState } from "react"
import img1 from "../../assets/image1.jpeg"
import Cart from "../Cart/Cart"


const Carts = ({token, username, onLogout}) => {
    const [products, setProducts] = useState([]);
    const [error, setError] = useState([]);
    const navigate = useNavigate();

    

    useEffect(() => {
        fetch("http://127.0.0.1:8000/api/cart/", {
            method: "GET",
            headers: {"Content-Type":"application/json",
                "Authorization": `Token ${token}`
            }
        })
        .then((response) => response.json())
        .then((data) => setProducts(data))
    },[]);

    const hanleDelete = async (id) => {
        setError("")
        
        try{
            const response = await fetch(`http://127.0.0.1:8000/api/cart/remove/${id}/`, {
                method: "DELETE",
                headers: {"Authorization": `Token ${token}`},
            });
            const data = await response.json();
            if (response.ok){
                setProducts((prev) => prev.filter((product) => product.id !== id))
            } else {
                setError(data.error);
                console.log(error)
            }
        } catch (err) {
            console.log(err)
        }
    }

    return(
        <div className={styles.block}>
            <div>
                {/* <img src={img1} className={styles.image} /> */}
            </div>
            <div className={styles.cart_block_display}>
                <div className={styles.cart_block2}>
                    {products.map((product) => {return(
                            <div className={styles.container_block}>
                                <div className={styles.block}>
                                    <div>
                                        <img src={product.image} className={styles.img} />
                                    </div>
                                    <div className={styles.button_block}>
                                        <div>
                                            <p className={styles.name}>{product.title}</p>
                                        </div>
                                        <h5 className={styles.price}>{product.price} руб.</h5>
                                    </div>
                                    <div className={styles.price_block}>
                                        <div className={styles.button_end}>
                                            <button className={styles.button} onClick={() => hanleDelete(product.id)}>-</button>
                                        </div>
                                    </div>
                                </div>
                                <div className={styles.border_1px}>

                                </div>
                            </div>
                        )})}
                </div>
                <div className={styles.container_block_lost}>
                    <div className={styles.block2_button}>
                        <div className={styles.display2}>
                            <button className={styles.lost_button}>Перейти к оформлению</button>
                        </div>
                        <div className={styles.display}>
                            <Link to="/" className={styles.p1}>Вернуться обратно</Link>
                        </div>
                    </div>
                    <h4 className={styles.p1}>Итого:</h4>
                </div>
            </div>
        </div>
    )
}

export default Carts