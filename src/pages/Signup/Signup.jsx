import { useContext } from "react";
import { AuthContext } from "../../provider/AuthProvider";
import signupImg from "../../assets/images/login/login.svg";
import { Link, useNavigate } from "react-router-dom";
import { updateProfile } from "firebase/auth";

const Signup = () => {
  const { createUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSignup = (event) => {
    event.preventDefault();

    const form = event.target;
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;

    createUser(email, password)
      .then(async (result) => {
        const user = result.user;

        // firebase profile update
        await updateProfile(user, {
          displayName: name,
        });

        // save user to mongodb
        const saveUser = {
          name,
          email,
          role: "user",
        };

        fetch(`${import.meta.env.VITE_API_URL}/users`, {
          method: "POST",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify(saveUser),
        })
          .then((res) => res.json())
          .then((data) => {
            console.log(data);
            alert("Signup Successful");
            form.reset();
            navigate("/");
          });
      })
      .catch((error) => {
        console.log(error);
        alert("Signup Failed");
      });
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#050505] overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-orange-500/20 blur-[140px]" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-500/10 blur-[160px]" />

      <div className="relative w-full max-w-5xl grid md:grid-cols-2 gap-10 items-center px-6">
        {/* LEFT */}
        <div className="text-white text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Create Smart Account
          </h1>

          <p className="text-gray-400 mb-8">
            Join our intelligent automotive service platform and unlock premium
            booking experience.
          </p>

          <img
            src={signupImg}
            className="w-full max-w-md mx-auto md:mx-0 drop-shadow-[0_0_30px_rgba(255,115,0,0.3)]"
          />
        </div>

        {/* RIGHT FORM */}
        <form onSubmit={handleSignup}>
          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-10 shadow-[0_0_60px_rgba(255,115,0,0.15)]">
            <h2 className="text-2xl font-bold text-white mb-8">
              Register New User 🚀
            </h2>

            <div className="mb-5">
              <label className="text-sm text-gray-400">Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter full name"
                required
                className="w-full mt-2 p-3 rounded-xl bg-black/30 text-white border border-white/10 focus:outline-none focus:border-orange-500"
              />
            </div>

            <div className="mb-5">
              <label className="text-sm text-gray-400">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Enter email"
                required
                className="w-full mt-2 p-3 rounded-xl bg-black/30 text-white border border-white/10 focus:outline-none focus:border-orange-500"
              />
            </div>

            <div className="mb-6">
              <label className="text-sm text-gray-400">Password</label>
              <input
                type="password"
                name="password"
                placeholder="Create password"
                required
                className="w-full mt-2 p-3 rounded-xl bg-black/30 text-white border border-white/10 focus:outline-none focus:border-orange-500"
              />
            </div>

            <div className="text-right mb-6 text-gray-400">
              Already have account?{" "}
              <Link to="/login" className="text-orange-400 hover:underline">
                Login
              </Link>
            </div>

            <button
              type="submit"
              className="relative w-full py-3 rounded-xl bg-gradient-to-r from-orange-600 to-orange-500 text-white font-semibold shadow-[0_0_25px_rgba(255,115,0,0.4)] hover:scale-[1.03] transition overflow-hidden"
            >
              <span className="relative z-10">Create Account</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;
