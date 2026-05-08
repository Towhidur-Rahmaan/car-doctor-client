import { useContext } from "react";
import { AuthContext } from "../../provider/AuthProvider";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import loginImg from "../../assets/images/login/login.svg";

const Login = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { signIn } = useContext(AuthContext);

  const handleLogin = async (event) => {
    event.preventDefault();

    const email = event.target.email.value;
    const password = event.target.password.value;

    try {
      const result = await signIn(email, password);
      const loggedInUser = result.user;

      const user = { email: loggedInUser.email };

      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/jwt`,
        user,
        {
          withCredentials: true,
        },
      );

      if (res.data.success) {
        navigate(location?.state?.from?.pathname || "/");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#050505] overflow-hidden">
      {/* 🌌 BACKGROUND GLOW */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-orange-500/20 blur-[140px]" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/10 blur-[160px]" />

      <div className="relative w-full max-w-5xl grid md:grid-cols-2 gap-10 items-center px-6">
        {/* LEFT SIDE IMAGE */}
        <div className="text-white text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Secure Login Portal
          </h1>

          <p className="text-gray-400 mb-8">
            Access your smart automotive dashboard with encrypted authentication
            system.
          </p>

          <img
            src={loginImg}
            className="w-full max-w-md mx-auto md:mx-0 drop-shadow-[0_0_30px_rgba(255,115,0,0.3)]"
          />
        </div>

        {/* RIGHT LOGIN CARD */}
        <form onSubmit={handleLogin} className="relative">
          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-10 shadow-[0_0_60px_rgba(255,115,0,0.15)]">
            <h2 className="text-2xl font-bold text-white mb-8">
              Welcome Back 👋
            </h2>

            {/* EMAIL */}
            <div className="mb-5">
              <label className="text-sm text-gray-400">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter email"
                className="
                  w-full mt-2 p-3 rounded-xl
                  bg-black/30 text-white
                  border border-white/10
                  focus:outline-none focus:border-orange-500
                  transition
                "
              />
            </div>

            {/* PASSWORD */}
            <div className="mb-6">
              <label className="text-sm text-gray-400">Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter password"
                className="
                  w-full mt-2 p-3 rounded-xl
                  bg-black/30 text-white
                  border border-white/10
                  focus:outline-none focus:border-orange-500
                  transition
                "
              />
            </div>

            {/* FORGOT */}
            <div className="text-right mb-6">
              <a className="text-sm text-orange-400 hover:underline cursor-pointer">
                Forgot password?
              </a>
            </div>

            {/* BUTTON */}
            <button
              type="submit"
              className="
                relative w-full py-3 rounded-xl
                bg-gradient-to-r from-orange-600 to-orange-500
                text-white font-semibold
                shadow-[0_0_25px_rgba(255,115,0,0.4)]
                hover:scale-[1.03]
                transition
                overflow-hidden
              "
            >
              <span className="absolute inset-0 bg-white/10 translate-x-[-100%] hover:translate-x-[100%] transition duration-700"></span>
              <span className="relative z-10">Login Securely</span>
            </button>
            <h2 className="mt-4">
              Don't have an account?{" "}
              <Link to="/signup" className="text-orange-400 hover:underline">
                Sign up
              </Link>
            </h2>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
