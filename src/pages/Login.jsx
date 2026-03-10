import React, { useState } from "react";
import { Eye, EyeOff, X } from "lucide-react";
import { useLogin } from "../mutations/Common";
import { notifications } from "@mantine/notifications";
import { useNavigate } from "react-router-dom";
function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
  });
const { mutate: createLogin } = useLogin({
    onSuccess: (data) => {
      
      localStorage.setItem("safari_token", data.token);
      localStorage.setItem("user_data", JSON.stringify(data.admin));
      navigate('/bookings');
      notifications.show({
        position: "top-right",
        color: "green",
        title: 'Success',
        message: 'User login success',
      })
    }, onError: (err) => {
      
      notifications.show({
        position: "top-right",
        color: "red",
        icon: <X />,
        title: 'Error',
        message: err.message || err.error || err?.Error || "Something went wrong",
      })
    }
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => setShowPassword((s) => !s);

  const validate = () => {
    const newErrors = {};

    if (!form.email) {
      newErrors.email = "Email is required";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(form.email)
    ) {
      newErrors.email = "Invalid email address";
    }

    if (!form.password) {
      newErrors.password = "Password is required";
    } else if (form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    return newErrors;
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    console.log("Login Data:", form);
 const payload = { email: form.email, password: form.password };

    createLogin(payload);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#6B4A2B] relative overflow-hidden">

      {/* Background gradient accents */}
      <div className="absolute w-[500px] h-[500px] bg-[#C69C6D] opacity-20 blur-3xl rounded-full -top-32 -left-32"></div>
      <div className="absolute w-[500px] h-[500px] bg-[#E6C79C] opacity-20 blur-3xl rounded-full -bottom-32 -right-32"></div>

      {/* Card */}
      <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl p-8 w-full max-w-md">

        {/* Logo */}
        <div className="flex flex-col items-center mb-6">
          <img
            src="/logo.png"
            alt="XIMBA"
            className="w-20 h-20 mb-3"
          />
          <h1 className="text-2xl font-semibold text-[#E6C79C] tracking-widest">
            XIMBA
          </h1>
          <p className="text-sm text-[#E6C79C]/70">
            Welcome back
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}
          <div>
            <label className="block text-sm text-[#E6C79C] mb-1">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className={`w-full px-4 py-3 rounded-lg bg-white/10 text-white border ${
                errors.email
                  ? "border-red-400"
                  : "border-white/20"
              } focus:outline-none focus:border-[#C69C6D] focus:ring-2 focus:ring-[#C69C6D]/30 transition`}
            />

            {errors.email && (
              <p className="text-red-400 text-sm mt-1">
                {errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm text-[#E6C79C] mb-1">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className={`w-full pr-12 px-4 py-3 rounded-lg bg-white/10 text-white border ${
                  errors.password
                    ? "border-red-400"
                    : "border-white/20"
                } focus:outline-none focus:border-[#C69C6D] focus:ring-2 focus:ring-[#C69C6D]/30 transition`}
              />

              <button
                type="button"
                onClick={toggleShowPassword}
                aria-pressed={showPassword}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#E6C79C] opacity-90 hover:opacity-100"
              >
                {showPassword ? (
                  <EyeOff className="h-5 w-5" />
                ) : (
                  <Eye className="h-5 w-5" />
                )}
              </button>
            </div>

            {errors.password && (
              <p className="text-red-400 text-sm mt-1">
                {errors.password}
              </p>
            )}
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-lg font-semibold tracking-wide text-[#6B4A2B] bg-[#E6C79C] hover:bg-[#C69C6D] hover:text-white transition duration-300 shadow-lg"
          >
            Sign In
          </button>

        </form>

      </div>
    </div>
  );
}

export default Login;