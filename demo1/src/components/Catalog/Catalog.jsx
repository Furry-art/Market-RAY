import styles from "./Catalog.module.scss"
import Cart from "../Cart/Cart"
import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"

const Catalog = ({token}) => {

    const location = useLocation();
    const isCatalogPage = location.pathname == "/catalog";
    const [products, setProducts] = useState([]);
    
    useEffect(() => {
        fetch("http://127.0.0.1:8000/api/products/")
            .then((response) => response.json())
            .then((data) => setProducts(data))
    }, [])

    
    return(
        <div className={styles.container_block}>
            <div className={`${styles.cart_block} ${isCatalogPage ? styles.cart_block2 : ''}`}>
                {products.map((product => {
                    return(
                        <Cart
                        key={product.id}
                        id={product.id}
                        image={product.image}
                        title={product.title}
                        price={product.price}
                        token={token}
                    />
                    )
                }))}
            </div>
        </div>
    )
}

export default Catalog