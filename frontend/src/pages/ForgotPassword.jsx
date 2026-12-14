
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";

import { forgotPassword } from "../services/api";
import "./ForgotPassword.css";

export default function ForgotPassword() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            setError("Please enter a valid email address.");
            return;
        }

        try {
            setLoading(true);

            const response = await forgotPassword(email);

            setMessage(response.message || "If the account exists, a reset code has been sent.");

            navigate("/reset-password", {
                state: { email: email.trim().toLowerCase() },
            });

        } catch (err) {
            setError(err.message || "Unable to process your request.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="forgot_page">
            <header className="forgot_header">
                <span className="forgot_logo">
                    MINORI<span>LABS</span>
                </span>
            </header>

            <section className="forgot_card">
                <div className="forgot_icon">
                    <i className="pi pi-lock" />
                </div>

                <h1>Forgot password?</h1>

                <p className="forgot_description">
                    Enter your registered email address.
                    We'll send you a password reset code.
                </p>

                <form onSubmit={handleSubmit}>
                    <div className="forgot_field">
                        <label htmlFor="forgotEmail">Work email</label>

                        <InputText
                            id="forgotEmail"
                            type="email"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                setError("");
                            }}
                            placeholder="Enter your email"
                            autoComplete="email"
                            className="forgot_input"
                            disabled={loading}
                        />
                    </div>

                    {error && (
                        <small className="forgot_error">{error}</small>
                    )}

                    {message && (
                        <small className="forgot_success">{message}</small>
                    )}

                    <Button
                        type="submit"
                        label="Send reset code"
                        className="forgot_button"
                        loading={loading}
                        disabled={loading}
                    />
                </form>

                <p className="forgot_back">
                    <Link to="/login">
                        <i className="pi pi-arrow-left" /> Back to login
                    </Link>
                </p>
            </section>

            <footer className="forgot_footer">
                <span>© Minori</span>
                <a href="#privacy">Privacy</a>
                <a href="#terms">Terms</a>
            </footer>
        </main>
    );
}
