import { useState } from "react"
import styles from "./Login.module.scss"
import { Link, useNavigate } from "react-router-dom"

const Login = ({setToken, setUsernameApp, setOpenPage}) => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");


        try{
            const response = await fetch("http://127.0.0.1:8000/api/login/", {
            method: "POST",
            headers: {"Content-type": "application/json"},
            body: JSON.stringify({username, password})
        });
        const data = await response.json()
            if (response.ok){
                localStorage.getItem("token")
                setToken(data.token)
                setOpenPage(false)
                localStorage.getItem("username")
                setUsernameApp(data.username)
                navigate("/carts");
            } else {
                setError(data.error);
                console.log(data.error)
            }      
             
        } catch (err) {
            console.log(err)
            setError("Server is busy")
        }
    }

    
    return(
        <div className={styles.overlay}>
                <Link to="/" className={styles.closeBtn} onClick={() => setOpenPage(false)}>
                        x
                </Link>
                <form className={styles.modal} onSubmit={handleLogin}>
                    <h2 className={styles.title}>Вход</h2>
                        <input 
                            className={styles.input}
                            type="login"
                            placeholder="Логин"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                        <input
                            className={styles.input}
                            type="password"
                            placeholder="Пароль"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    
                    <div className={styles.block_button}>
                        <button type="submit" className={styles.submitBtn}>Авторизация</button>
                        {error && <p classNaыme={styles.p4}>{error}</p>}
                    </div>
                
                </form>
        </div>
    )
};

export default Login