import Header from './components/Header/Header';
import Main from './components/Main/Main';
import Footer from './components/Footer/Footer';
import Catalog from './components/Catalog/Catalog';
import Carts from './components/Carts/Carts';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import './App.css'
import Login from './components/Login/Login';
import Register from './components/Register/Register';
import { useState } from 'react';


const App = () => {
  const [token, setToken] = useState("");
  const [username, setUsernameApp] = useState(() => localStorage.getItem("username"||""));
  const [openPage, setOpenPage] = useState(false);
  const [openPageR, setOpenPageR] = useState(false);
  const locate = useLocation();
  
  
  const handlerLogout = () => {
    localStorage.removeItem("token");
    setToken("");
  };

  return (
    <div className='app'>
      <div>

        <Routes>
        <Route 
          element={
            <>
            {openPage && <Login setToken={setToken} setUsernameApp={setUsernameApp} setOpenPage={setOpenPage}/>}
            {openPageR && <Register setToken={setToken} setUsernameApp={setUsernameApp} setOpenPageR={setOpenPageR}/>}
            <Header setOpenPageR={setOpenPageR} setOpenPage={setOpenPage} token={token} onLogout={handlerLogout} username={username}/>
            <Main/>
            <Catalog token={token}/>
            <Footer/>
            </>
          }
          path='/'
        />
        <Route
          element={
            <>
            {openPage && <Login setToken={setToken} setUsernameApp={setUsernameApp} setOpenPage={setOpenPage}/>}
            {openPageR && <Register setToken={setToken} setUsernameApp={setUsernameApp} setOpenPageR={setOpenPageR}/>}
            <Header setOpenPageR={setOpenPageR} setOpenPage={setOpenPage} token={token} onLogout={handlerLogout} username={username}/>
            <Catalog token={token}/>
            </>
          }
          path='/catalog'
        />
        <Route 
          element={
            token ? 
            <>
            <Header token={token} onLogout={handlerLogout} username={username}/>
            <Carts token={token} onLogout={handlerLogout} username={username}/>
            </> 
            : 
            <>
            <Login setToken={setToken} setUsernameApp={setUsernameApp} setOpenPage={setOpenPage}/>
            </>
          }
          path='/carts'
        />
        <Route 
          element={
            <Login setToken={setToken} setUsernameApp={setUsernameApp} setOpenPage={setOpenPage}/>
          }
          path='/login'
        />
        <Route 
          element={
            <>
            <Register setToken={setToken} setUsernameApp={setUsernameApp} setOpenPageR={setOpenPageR}/>
            </>
          }
          path='/register'
        />
        </Routes>
      </div>
    </div>
  )
}

export default App
