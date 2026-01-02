import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";


function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setMsg("Login Successful");
      navigate("/Home");
    } catch (err) {

      setMsg("Invalid credentials");
    }
  };

  return (
    <div style={{ height:"100vh", display:"flex", justifyContent:"center", alignItems:"center" }}>
      <div className="auth-box">
        <h2>Login</h2>
        <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
        <button onClick={handleLogin}>Login</button>
        <p>{msg}</p>
        <p onClick={() => navigate("/Register")} style={{cursor:"pointer", color:"#6c63ff"}}>
          New user? Register
        </p>
      </div>
    </div>
  );
}

export default Login;