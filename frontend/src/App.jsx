
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate,
} from "react-router-dom";

import Signup from "./pages/signup.jsx";
import VerifyOTP from "./pages/VerifyOTP.jsx";
import Login from "./pages/Login.jsx";

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/signup" element={<Signup />} />
                <Route path="/verify-email" element={<VerifyOTP />} />
                <Route path="/login" element={<Login />} />

                <Route
                    path="*"
                    element={<Navigate to="/signup" replace />}
                />
            </Routes>
        </BrowserRouter>
    );
}
