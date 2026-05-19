import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login({onLoginSuccess}){
    const [username,setUsername] = useState("");
    const [password,setPassword] = useState("");
    const [error,setError] = useState("");

    const navigate = useNavigate();

    const handleLogin = () => {
        const correctUsername = "user";
        const correctPassword = "1234";

        if (
            username === correctUsername &&
            password === correctPassword
        ) {
            setError("");
            onLoginSuccess(username);
            navigate("/dashboard");
        } else {
            setError("username/password không đúng");
        }
    };

    return (
        <div>
            <h1>Login</h1>

            <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />

            <br />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <button onClick = {handleLogin}>
                Login
            </button>

            {error && <p>{error}</p>}
        </div>
    );
}

export default Login;