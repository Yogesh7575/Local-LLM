
import { useState } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";

import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Button } from "primereact/button";

import { resetPassword } from "../services/api";
import "./ForgotPassword.css";

export default function ResetPassword() {
    const location = useLocation();
    const navigate = useNavigate();

    const email = location.state?.email || "";

    const [otp, setOtp] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (!email) {
            setError("Email address is missing. Please request a new reset code.");
            return;
        }

        if (!/^\d{6}$/.test(otp)) {
            setError("Please enter the 6-digit OTP.");
            return;
        }

        if (!newPassword || !confirmPassword) {
            setError("Please enter and confirm your new password.");
            return;
        }

        if (newPassword !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        try {
            setLoading(true);

            await resetPassword(
                email,
                otp,
                newPassword,
                confirmPassword
            );

            navigate("/login", {
                replace: true,
                state: { email },
            });

        } catch (err) {
            setError(err.message || "Unable to reset your password.");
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
                    <i className="pi pi-key" />
                </div>

                <h1>Reset password</h1>

                <p className="forgot_description">
                    Enter the OTP sent to your email and choose a new password.
                </p>

                <strong className="reset_email">{email}</strong>

                <form onSubmit={handleSubmit}>
                    <div className="forgot_field">
                        <label htmlFor="resetOtp">Verification code</label>

                        <InputText
                            id="resetOtp"
                            value={otp}
                            onChange={(e) => {
                                setOtp(
                                    e.target.value.replace(/\D/g, "").slice(0, 6)
                                );
                                setError("");
                            }}
                            placeholder="Enter 6-digit OTP"
                            maxLength={6}
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            className="forgot_input"
                        />
                    </div>

                    <div className="forgot_field">
                        <label htmlFor="newPassword">New password</label>

                        <Password
                            inputId="newPassword"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            className="reset_password"
                            inputClassName="forgot_input"
                            style={{ width: "100%" }}
                            inputStyle={{ width: "100%" }}
                            feedback={false}
                            toggleMask
                            autoComplete="new-password"
                        />
                    </div>

                    <div className="forgot_field">
                        <label htmlFor="confirmPassword">
                            Confirm new password
                        </label>

                        <Password
                            inputId="confirmPassword"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            className="reset_password"
                            inputClassName="forgot_input"
                            style={{ width: "100%" }}
                            inputStyle={{ width: "100%" }}
                            feedback={false}
                            toggleMask
                            autoComplete="new-password"
                        />
                    </div>

                    {error && (
                        <small className="forgot_error">{error}</small>
                    )}

                    <Button
                        type="submit"
                        label="Reset password"
                        className="forgot_button"
                        loading={loading}
                        disabled={loading}
                    />
                </form>

                <p className="forgot_back">
                    <Link to="/login">Back to login</Link>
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
