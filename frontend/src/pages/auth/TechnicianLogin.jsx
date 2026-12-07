import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../../components/formschema/api";
import { jwtDecode } from "jwt-decode";

function TechnicianLogin() {
    const navigate = useNavigate();
    const location = useLocation();

    const [logindata, setLogindata] = useState({
        email: "",
        password: "",
    });

    function handlechange(e) {
        e.preventDefault();
        setLogindata({
            ...logindata,
            [e.target.name]: e.target.value,
        });
    }

    const handlesubmit = async (event) => {
        event.preventDefault();

        try {
            const response = await API.post("/api/auth/login", logindata);

            if (response.data.success === true) {

                localStorage.setItem("token", response.data.token);

                const decode = jwtDecode(response.data.token);
                console.log(decode);

                if (decode.role === "technician") {
                    alert("Login success");
                    navigate("/technician-dashboard", { state: response.data.user });
                } else {
                    alert("Invalid Technician Credentials");
                }
            }
        } catch (error) {
            console.log(error.response?.data);
            alert(error.response?.data?.message || "Login failed");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-100 to-teal-200 p-5">
            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">
                <h1 className="text-3xl font-bold text-center text-teal-700 mb-2">AquaCare</h1>
                <h2 className="text-2xl font-semibold text-center text-gray-800 mb-2">Technician Login</h2>
                <p className="text-center text-gray-500 mb-6">Login to your AquaCare Technician Account</p>

                <form onSubmit={handlesubmit} className="flex flex-col gap-5">

                    <input
                        type="email"
                        required
                        placeholder="Enter your email"
                        name="email"
                        value={logindata.email}
                        onChange={handlechange}
                        className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-teal-500"
                    />

                    <input
                        type="password"
                        required
                        placeholder="Enter your password"
                        name="password"
                        value={logindata.password}
                        onChange={handlechange}
                        className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-teal-500"
                    />

                    <button
                        type="submit"
                        className="w-full bg-teal-600 text-white p-3 rounded-lg font-semibold hover:bg-teal-700 transition duration-300"
                    >
                        Login
                    </button>

                </form>
            </div>
        </div>
    );
}

export default TechnicianLogin;
