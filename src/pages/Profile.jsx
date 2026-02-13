import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Profile() {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();
    const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

    useEffect(() => {
        const token = localStorage.getItem("token");

        if (!token) { navigate("/"); return; }

        axios.get(`${API_BASE_URL}/me`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then((res) => setUser(res.data))
            .catch(() => {
                localStorage.removeItem("token");
                navigate("/");
            });
    }, []);

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/");
    };

    return (
        <div>
            <h2>Profile</h2>
            {user && <p>Email: {user.email}</p>}
            {user && <p>Password: {user.password_hash}</p>}
            {user && <p>Created At: {user.created_at}</p>}

            <button onClick={logout}>Logout</button>
        </div>
    );
}

export default Profile;
