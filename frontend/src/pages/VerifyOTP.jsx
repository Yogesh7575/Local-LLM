
import { useState, useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";

import { InputText } from "primereact/inputtext";
import { Button } from "primereact/button";

import { verifyEmail, resendOTP } from "../services/api";
import "./VerifyOTP.css";

export default function VerifyOTP() {
    const location = useLocation();
    const navigate = useNavigate();

    const email = location.state?.email || "";

    const [otp, setOtp] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const [loading, setLoading] = useState(false);
    const [resending, setResending] = useState(false);
    const [countdown, setCountdown] = useState(60);

    // OTP resend countdown
    useEffect(() => {
        if (countdown <= 0) return;

        const timer = setTimeout(() => {
            setCountdown((previous) => previous - 1);
        }, 1000);

        return () => clearTimeout(timer);
    }, [countdown]);

    // Verify OTP
    const handleVerify = async (e) => {
        e.preventDefault();

        setError("");
        setMessage("");

        if (!email) {
            setError("Email address is missing. Please sign up again.");
            return;
        }

        if (!/^\d{6}$/.test(otp)) {
            setError("Please enter the 6-digit OTP.");
            return;
        }

        try {
            setLoading(true);

            const response = await verifyEmail(email, otp);

            // Check JWT tokens from Django
            if (!response.access || !response.refresh) {
                throw new Error(
                    "Authentication tokens were not received."
                );
            }

            // Store JWT tokens
            sessionStorage.setItem("accessToken", response.access);
            sessionStorage.setItem("refreshToken", response.refresh);

            setMessage("Email verified successfully. Redirecting...");

            // Navigate directly to dashboard
            navigate("/dashboard", { replace: true });

        } catch (err) {
            console.error("OTP verification error:", err);
            setError(err.message || "OTP verification failed.");
        } finally {
            setLoading(false);
        }
    };

    // Resend OTP
    const handleResend = async () => {
        setError("");
        setMessage("");

        if (!email) {
            setError("Email address is missing. Please sign up again.");
            return;
        }

        try {
            setResending(true);

            const response = await resendOTP(email);

            setMessage(response.message || "A new OTP has been sent.");

            setOtp("");
            setCountdown(
                response.retry_after || 60
            );

        } catch (err) {
            setError(err.message || "Unable to resend OTP.");
        } finally {
            setResending(false);
        }
    };

    return (
        <main className="verify_page">
            <section className="verify_card">

                <div className="verify_icon">
                    <i className="pi pi-envelope" />
                </div>

                <h1>Verify your email</h1>

                <p className="verify_description">
                    We've sent a verification code to
                </p>

                <strong className="verify_email">
                    {email || "Email address unavailable"}
                </strong>

                <form onSubmit={handleVerify}>

                    <div className="verify_field">
                        <label htmlFor="otp">
                            Enter OTP
                        </label>

                        <InputText
                            id="otp"
                            value={otp}
                            onChange={(e) => {
                                const value = e.target.value
                                    .replace(/\D/g, "")
                                    .slice(0, 6);

                                setOtp(value);
                                setError("");
                            }}
                            placeholder="Enter 6-digit OTP"
                            maxLength={6}
                            inputMode="numeric"
                            autoComplete="one-time-code"
                            className="verify_input"
                            disabled={loading}
                        />
                    </div>

                    {error && (
                        <small className="verify_error">
                            {error}
                        </small>
                    )}

                    {message && (
                        <small className="verify_success">
                            {message}
                        </small>
                    )}

                    <Button
                        type="submit"
                        label="Verify email"
                        className="verify_button"
                        loading={loading}
                        disabled={loading || !email}
                    />

                </form>

                <div className="resend_section">

                    <span>Didn't receive the code?</span>

                    {countdown > 0 ? (
                        <p>Resend OTP in {countdown}s</p>
                    ) : (
                        <Button
                            type="button"
                            label="Resend OTP"
                            link
                            onClick={handleResend}
                            loading={resending}
                            disabled={resending}
                        />
                    )}

                </div>

                <button
                    type="button"
                    className="back_link"
                    onClick={() => navigate("/signup")}
                >
                    Back to signup
                </button>

            </section>
        </main>
    );
}
