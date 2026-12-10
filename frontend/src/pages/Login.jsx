
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

import { Password } from "primereact/password";
import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";

import { loginUser } from "../services/api";
import "./Login.css";

export default function Login() {
    const navigate = useNavigate();

    const [step, setStep] = useState("email");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const isEmailInvalid =
        submitted &&
        (!email.trim() ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()));

    const isPasswordInvalid = submitted && !password;

    const handleNext = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setError("");

        if (
            !email.trim() ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ) {
            return;
        }

        setSubmitted(false);
        setStep("password");
    };

    const handleLogin = async (e) => {
        e.preventDefault();

        setSubmitted(true);
        setError("");

        if (!password) {
            return;
        }

        try {
            setLoading(true);

            const response = await loginUser(
                email.trim().toLowerCase(),
                password
            );

            sessionStorage.setItem("accessToken", response.access);
            sessionStorage.setItem("refreshToken", response.refresh);

            navigate("/dashboard");

        } catch (err) {
            console.error("Login error:", err);
            setError(err.message || "Invalid email or password.");

        } finally {
            setLoading(false);
        }
    };

    const handleDifferentAccount = () => {
        setPassword("");
        setError("");
        setSubmitted(false);
        setStep("email");
    };

    return (
        <main className="login_page">

            <header className="login_header">
                <span className="login_logo">
                    MINORI<span>LABS</span>
                </span>
            </header>

            <section className="login_card">

                {step === "email" ? (

                    /* STEP 1: EMAIL */
                    <>
                        <h1>Log in</h1>

                        <form
                            onSubmit={handleNext}
                            className="login_form"
                            noValidate
                        >
                            <div className="login_field">
                                <label htmlFor="loginEmail">
                                    Work email
                                </label>

                                <InputText
                                    id="loginEmail"
                                    type="email"
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        setError("");
                                    }}
                                    className={`login_input ${
                                        isEmailInvalid ? "p-invalid" : ""
                                    }`}
                                    autoComplete="email"
                                />

                                {isEmailInvalid && (
                                    <small className="field-error">
                                        Please enter a valid email.
                                    </small>
                                )}
                            </div>

                            {error && (
                                <small className="login_error">
                                    {error}
                                </small>
                            )}

                            <Button
                                type="submit"
                                label="Next"
                                className="login_primary_button"
                            />

                            <div className="login_divider">
                                <span>or</span>
                            </div>

                            <Button
                                type="button"
                                label="Log in with Outlook"
                                icon="pi pi-envelope"
                                outlined
                                className="login_social_button"
                                disabled
                            />

                            <div className="login_new_account">
                                <span>New to Minori?</span>
                            </div>

                            <p className="login_create_account">
                                <Link to="/signup">
                                    Create account
                                </Link>
                            </p>
                        </form>
                    </>

                ) : (

                    /* STEP 2: PASSWORD */
                    <>
                        <div className="login_step_icon">
                            <i className="pi pi-lock" />
                        </div>

                        <h1>Welcome back</h1>

                        <p className="login_email_display">
                            {email}
                        </p>

                        <form
                            onSubmit={handleLogin}
                            className="login_form"
                            noValidate
                        >
                            <div className="login_password_heading">
                                <label htmlFor="loginPassword">
                                    Password
                                </label>

                                <Link to="/forgot-password">
                                    Forgot password?
                                </Link>
                            </div>

                            <div className="login_field">
                                <Password
                                    inputId="loginPassword"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="login_password"
                                    inputClassName="login_input"
                                    style={{ width: "100%" }}
                                    inputStyle={{ width: "100%" }}
                                    feedback={false}
                                    toggleMask
                                    autoComplete="current-password"
                                />

                                {isPasswordInvalid && (
                                    <small className="field-error">
                                        Please enter your password.
                                    </small>
                                )}
                            </div>

                            {error && (
                                <small className="login_error">
                                    {error}
                                </small>
                            )}

                            <Button
                                type="submit"
                                label="Sign in"
                                className="login_primary_button"
                                loading={loading}
                                disabled={loading}
                            />

                            <button
                                type="button"
                                className="login_different_account"
                                onClick={handleDifferentAccount}
                            >
                                <i className="pi pi-arrow-left" />
                                Use a different account
                            </button>
                        </form>
                    </>
                )}

            </section>

            <footer className="login_footer">
                <span>© Minori</span>
                <a href="#privacy">Privacy</a>
                <a href="#terms">Terms</a>
            </footer>

        </main>
    );
}
