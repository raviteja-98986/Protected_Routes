import React, { useState } from "react";
import axios from "axios";
import './login.css';
import { useNavigate } from "react-router-dom";
export default function Login() {
    const navigate=useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    function handleInputs(e) {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            const res = await axios.post(
                "http://localhost:5000/login",
                formData
            );

            console.log("Response:", res.data);
            localStorage.setItem("access_token", res.data.access_token);
            navigate("/home");

        } catch (error) {
            console.log("Login Failed:", error.response?.data);
        }
    }


return (
    <div className="login-container">
        <form className="login-form" onSubmit={handleSubmit}>
            <h2>Login</h2>

            <div className="input-group">
                <label>Email</label>
                <input
                    type="text"
                    name="email"
                    value={formData.email}
                    onChange={handleInputs}
                    placeholder="Enter your email"
                />
            </div>

            <div className="input-group">
                <label>Password</label>
                <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputs}
                    placeholder="Enter your password"
                />
            </div>

            <button type="submit">Login</button>
        </form>
    </div>
);

}
