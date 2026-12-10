import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FloatLabel } from "primereact/floatlabel";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Button } from "primereact/button";

import { signupUser } from "../services/api";
import "./Signup.css";

export default function Signup() {
    const navigate = useNavigate();

    const [firstName, setFirstName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [submitted, setSubmitted] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const isNameInvalid = submitted && !firstName.trim();

    const isEmailInvalid =
        submitted &&
        (!email.trim() ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()));

    const isPasswordInvalid = submitted && !password;

    const handleSignup = async (e) => {
        e.preventDefault();

        setSubmitted(true);
        setError("");

        if (
            !firstName.trim() ||
            !email.trim() ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
            !password
        ) {
            return;
        }

        const userData = {
            first_name: firstName.trim(),
            last_name: "",
            email: email.trim().toLowerCase(),
            password,
        };

        try {
            setLoading(true);

            // Call signup API only once
            const response = await signupUser(userData);

            console.log("Signup successful:", response);

            // Navigate only after successful signup
            navigate("/verify-email", {
                state: {
                    email: userData.email,
                },
            });

        } catch (err) {
            console.error("Signup error:", err);

            setError(
                err.message || "Signup failed. Please try again."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <main className="signup_page">
            <header className="signup_header">
                <span className="signup-logo">
                    MINORI<span>LABS</span>
                </span>
            </header>

            <section className="signup_card">
                <h1>Sign up</h1>

                <form
                    onSubmit={handleSignup}
                    className="signup_form"
                    noValidate
                >
                    <div className="signup_field">
                        <FloatLabel>
                            <InputText
                                id="firstName"
                                value={firstName}
                                onChange={(e) =>
                                    setFirstName(e.target.value)
                                }
                                className={`signup_input ${
                                    isNameInvalid ? "p-invalid" : ""
                                }`}
                                placeholder=" "
                                autoComplete="given-name"
                            />
                            <label htmlFor="firstName">
                                First Name *
                            </label>
                        </FloatLabel>

                        {isNameInvalid && (
                            <small className="field-error">
                                Please enter your name.
                            </small>
                        )}
                    </div>

                    <div className="signup_field">
                        <FloatLabel>
                            <InputText
                                id="signupEmail"
                                type="email"
                                value={email}
                                onChange={(e) =>
                                    setEmail(e.target.value)
                                }
                                className={`signup_input ${
                                    isEmailInvalid ? "p-invalid" : ""
                                }`}
                                placeholder=" "
                                autoComplete="email"
                            />
                            <label htmlFor="signupEmail">
                                Work email *
                            </label>
                        </FloatLabel>

                        {isEmailInvalid && (
                            <small className="field-error">
                                Please enter a valid email.
                            </small>
                        )}
                    </div>

                    <div className="signup_field">
                        <FloatLabel>
                            <Password
                                inputId="signupPassword"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="signup-password"
                                inputClassName={`signup_input ${
                                    isPasswordInvalid ? "p-invalid" : ""
                                }`}
                                style={{
                                    width: "100%",
                                    display: "flex"
                                }}
                                inputStyle={{
                                    width: "100%",
                                    flex: "1 1 0%",
                                    minWidth: 0
                                }}
                                placeholder=" "
                                feedback={false}
                                toggleMask
                                autoComplete="new-password"
                            />

                            <label htmlFor="signupPassword">
                                Password *
                            </label>
                        </FloatLabel>

                        {isPasswordInvalid && (
                            <small className="field-error">
                                Please enter your password.
                            </small>
                        )}
                    </div>

                    {error && (
                        <small className="signup_error">
                            {error}
                        </small>
                    )}

                    <Button
                        type="submit"
                        label="Create account"
                        className="signup_primary_button"
                        loading={loading}
                        disabled={loading}
                    />

                    <div className="signup_divider">
                        <span>or</span>
                    </div>

                    <p className="signup_login">
                        Already have an account?{" "}
                        <Link to="/login">Sign in</Link>
                    </p>

                    {/* <div className="signup_divider">
                        <span>or</span>
                    </div> */}

                    <Button
                        type="button"
                        label="Sign up with Outlook"
                        icon="pi pi-envelope"
                        outlined
                        className="signup_social_button"
                        disabled
                    />
                </form>
            </section>

            <footer className="signup-footer">
                <span>© Minori</span>
                <a href="#privacy">Privacy</a>
                <a href="#terms">Terms</a>
            </footer>
        </main>
    );
}
