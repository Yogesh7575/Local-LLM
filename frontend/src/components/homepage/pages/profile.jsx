import "./pages_css/Profile.css";
export default function Profile() {
    return (
        <div className="profile-page">

            <h2>My Profile</h2>
            <p>Manage your account information.</p>

            <div className="profile-card">

                <div className="profile-avatar">
                    <i className="pi pi-user"></i>
                </div>

                <h3>Yogesh</h3>
                <p>Account Profile</p>

                <hr />

                <div className="profile-info">
                    <label>Name</label>
                    <p>Yogesh</p>
                </div>

                <div className="profile-info">
                    <label>Email</label>
                    <p>your-email@example.com</p>
                </div>

            </div>

        </div>
    );
}
