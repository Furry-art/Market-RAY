import styles from "./Header.module.scss";
import { Link, useLocation, useNavigate } from "react-router-dom";


const Header = ({token, onLogout, username, setOpenPage, setOpenPageR}) => {
    const location = useLocation();    
    const isCatalogPage = location.pathname == "/catalog";
    const isCartsPage = location.pathname == "/carts";
    const isHiddenPage = ["/catalog", "/register", "/carts"].includes(location.pathname);

    return(
        <div className={styles.header}>

            {!isHiddenPage ?
                <div className={styles.addres}>
                    <p className={styles.p3}>Спб, пр. Ленина, д. 45 <br/>+7 812 545 24 45</p>
                </div>
            :
                <div className={styles.header_text}>
                    <p className={styles.display_none}>Светильники, которые не только обеспечат яркое и комфортное освещение, но и станут стильным акцентом в вашем интерьере</p>
                </div>
            }
            
            {!isHiddenPage ? 
                <div className={styles.header_text}>
                    <p className={styles.p1}>Светильники, которые не только обеспечат яркое и комфортное освещение, но и станут стильным акцентом в вашем интерьере</p>
                </div> 
                :
                <div className={styles.header_text}>
                    <p className={styles.display_none}>Светильники, которые не только обеспечат яркое и комфортное освещение, но и станут стильным акцентом в вашем интерьере</p>
                </div>
            }

            <div className={styles.block_end}>
                
                
                <div className={styles.header_block_end}>
                    <div className={styles.logo_box}>
                        <h1 className={styles.logo}>RAY</h1>
                    </div>
                    <div className={styles.button_block}>
                        <Link to="/catalog" className={styles.p2}>Каталог</Link>
                        {!token ? 
                        <>
                            <Link to="/info" className={styles.p2}>О нас</Link>
                            <Link className={styles.p2} onClick={() => setOpenPageR(true)}>Регистрация</Link>
                            <Link className={styles.p4} onClick={() => setOpenPage(true)}>Авторизация</Link>
                            {isCatalogPage && <Link to="/" className={styles.p4}>Вернуться</Link>}
                        </> 
                        : 
                        <>
                            <Link to="/carts" className={styles.p2}>Корзина {"(0)"}</Link> 
                            {/* <Link to="/love" className={styles.p2}>Избранное {"(0)"}</Link> */}
                            <p className={styles.p2}>{username}</p>
                            {isCatalogPage && <Link to="/" className={styles.p4}>Вернуться</Link>}
                            {isCartsPage && <Link to="/" className={styles.p4}>Вернуться</Link>}
                            <Link onClick={onLogout} className={styles.p2} to="/">Выход</Link>
                        </>
                        }
                    </div>
                </div>


            </div>

        </div>
    )
}

export default Header