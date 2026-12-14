
const API_BASE_URL = (
    import.meta.env.VITE_API_BASE_URL || "/api"
).replace(/\/+$/, "");

async function postRequest(endpoint, payload) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
        },
        body: JSON.stringify(payload),
    });

    const contentType = response.headers.get("content-type") || "";

    const data = contentType.includes("application/json")
        ? await response.json()
        : await response.text();

    if (!response.ok) {
        let message = `Request failed (${response.status}).`;

        if (typeof data === "object" && data !== null) {
            message =
                data.detail ||
                Object.entries(data)
                    .map(([field, errors]) =>
                        `${field}: ${
                            Array.isArray(errors)
                                ? errors.join(", ")
                                : errors
                        }`
                    )
                    .join("\n") ||
                message;
        }

        throw new Error(message);
    }

    return data;
}

// Signup API
export function signupUser(userData) {
    return postRequest("/signup/", userData);
}

// Email verification API
export function verifyEmail(email, otp) {
    return postRequest("/verify-email/", { email, otp });
}

// Resend signup OTP
export function resendOTP(email) {
    return postRequest("/resend-otp/", { email });
}

// Login API
export function loginUser(email, password) {
    return postRequest("/login/", {
        email: email.trim().toLowerCase(),
        password,
    });
}

// Forgot password API
export function forgotPassword(email) {
    return postRequest("/forgotpassword/", {
        email: email.trim().toLowerCase(),
    });
}

export function resetPassword(email, otp, newPassword, confirmPassword) {
    return postRequest("/changepassword/", {
        email: email.trim().toLowerCase(),
        otp,
        new_password: newPassword,
        confirm_password: confirmPassword,
    });
}