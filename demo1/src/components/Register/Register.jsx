import { useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom";
import styles from "./Register.module.scss"


const Register = ({setOpenPageR}) => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [passwordTwo, setPasswordTwo] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();
    
    const handleRegister = async (e) => {
        e.preventDefault();
        setError("");

        if (password !== passwordTwo){
            setError("Пароль не совпадает");
            return;
        }
        
        try{
            const response = await fetch("http://127.0.0.1:8000/api/register/", {
                method: "POST",
                headers: {"Content-type": "application/json"},
                body: JSON.stringify({username, password})
            }); 

            const data = await response.json();

            if (response.ok){
                localStorage.setItem("token", data.token);
                localStorage.setItem("username", data.username);
                navigate("/");
            } else {
                setError(data.error);
            }
        } catch (err) {
            console.log(err);
            setError("Сервер не работает");
        }
    }

    return(
        <div className={styles.overlay}>
            <Link to={"/"} className={styles.closeBtn} onClick={() => setOpenPageR(false)}>
                x
            </Link>
            <form onSubmit={handleRegister} className={styles.modal}>
                    <h2 className={styles.title}>Регистрация</h2>
                    <input 
                    className={styles.input}
                    type="text"
                    placeholder="Логин"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    />
                    <input
                        className={styles.input}
                        type="password"
                        placeholder="Введите пароль"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <input 
                        className={styles.input}
                        type="password"
                        placeholder="Введите пароль еще раз"
                        value={passwordTwo}
                        onChange={(e) => setPasswordTwo(e.target.value)}
                        required
                    />
                <div className={styles.block_button}>
                    <button type="submit" className={styles.submitBtn}>Зарегистрироваться</button>
                    {error && <p className={styles.p4}>{error}</p>}
                </div>
            </form>
        </div>
    )
} 

export default Register