import { useState } from "react";
import type * as React from "react";
//import "../css/Login.css";

interface LoginResponse {
    message: string;
    username?: string;
}

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loggedInUsername, setLoggedInUsername] = useState("");
    const [message, setMessage] = useState("");

    async function handleSubmit(
        event: React.FormEvent<HTMLFormElement>
    ) {
        event.preventDefault();

        setMessage("");

        try {
            const response = await fetch("/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({
                    username,
                    password
                })
            });

            const data: LoginResponse = await response.json();

            if (response.ok) {
                setLoggedInUsername(data.username || "");
                setMessage(data.message);
                setPassword("");
            } else {
                setLoggedInUsername("");
                setMessage(data.message);
            }

        } catch (error) {
            console.error(error);
            setLoggedInUsername("");
            setMessage("Unable to connect to the server");
        }
    }

    async function handleLogout() {
        try {
            const response = await fetch("/logout", {
                method: "POST",
                credentials: "include"
            });

            const data: LoginResponse = await response.json();

            if (response.ok) {
                setLoggedInUsername("");
                setUsername("");
                setPassword("");
                setMessage(data.message);
            } else {
                setMessage(data.message);
            }

        } catch (error) {
            console.error(error);
            setMessage("Unable to logout");
        }
    }

    return (
        <div className="login-container">

            <h2>Login</h2>

            {!loggedInUsername ? (
                <form
                    className="login-form"
                    onSubmit={handleSubmit}
                >

                    <div className="form-group">
                        <label htmlFor="username">
                            Username
                        </label>

                        <input
                            id="username"
                            type="text"
                            value={username}
                            onChange={(event) =>
                                setUsername(event.target.value)
                            }
                            placeholder="Enter your username"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">
                            Password
                        </label>

                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(event) =>
                                setPassword(event.target.value)
                            }
                            placeholder="Enter your password"
                            required
                        />
                    </div>

                    <button
                        className="login-button"
                        type="submit"
                    >
                        Login
                    </button>

                </form>
            ) : (
                <div className="logged-in">

                    <p>
                        Logged in as {loggedInUsername}
                    </p>

                    <button
                        className="logout-button"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                </div>
            )}

            {message && (
                <p className="login-message">
                    {message}
                </p>
            )}

        </div>
    );
}