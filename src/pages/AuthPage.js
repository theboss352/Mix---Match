import React, { useState } from "react";
import { Navigate } from "react-router-dom";
import { LockKeyhole, UserRound } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const initialRegisterData = {
  fullName: "",
  username: "",
  email: "",
  password: "",
};

const initialLoginData = {
  emailOrUsername: "",
  password: "",
};

export default function AuthPage() {
  const { register, login, isAuthenticated } = useAuth();

  const [mode, setMode] = useState("login");
  const [error, setError] = useState("");
  const [registerData, setRegisterData] = useState(initialRegisterData);
  const [loginData, setLoginData] = useState(initialLoginData);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  const onRegisterSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (
      !registerData.fullName.trim() ||
      !registerData.username.trim() ||
      !registerData.email.trim() ||
      !registerData.password.trim()
    ) {
      setError("Please fill all fields.");
      return;
    }

    if (registerData.password.length < 6) {
      setError("Password should be at least 6 characters.");
      return;
    }

    const result = await register(registerData);
    if (!result.ok) {
      setError(result.message);
    }
  };

  const onLoginSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!loginData.emailOrUsername.trim() || !loginData.password.trim()) {
      setError("Please enter username/email and password.");
      return;
    }

    const result = await login(loginData);
    if (!result.ok) {
      setError(result.message);
    }
  };

  return (
    <main className="relative min-h-screen bg-[#F5F5F7] px-4 py-20 text-[#000000] sm:px-6">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(212,175,55,0.08),transparent_22%),radial-gradient(circle_at_80%_0%,rgba(212,175,55,0.06),transparent_20%)]" />

      <section className="relative mx-auto max-w-md border border-black/10 bg-white/90 p-7 shadow-luxe backdrop-blur-sm sm:p-9">
        <p className="mb-3 text-center text-xs uppercase tracking-[0.35em] text-[#D4AF37]">Mix & Match</p>
        <h1 className="text-center text-4xl font-light">
          {mode === "login" ? "Welcome Back" : "Create Account"}
        </h1>
        <p className="mt-3 text-center text-sm text-black/60">
          {mode === "login"
            ? "Sign in to access your luxury profile and personalized experience."
            : "Join Mix & Match and create your personal luxury profile."}
        </p>

        <div className="mt-7 flex gap-2 border border-black/10 p-1">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setError("");
            }}
            className={[
              "w-1/2 px-3 py-2 text-xs uppercase tracking-[0.2em] transition",
              mode === "login" ? "bg-black text-white" : "text-black/70 hover:text-black",
            ].join(" ")}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("register");
              setError("");
            }}
            className={[
              "w-1/2 px-3 py-2 text-xs uppercase tracking-[0.2em] transition",
              mode === "register" ? "bg-black text-white" : "text-black/70 hover:text-black",
            ].join(" ")}
          >
            Register
          </button>
        </div>

        {error && <p className="mt-4 text-sm text-red-600">{error}</p>}

        {mode === "register" ? (
          <form className="mt-5 space-y-4" onSubmit={onRegisterSubmit}>
            <label className="block">
              <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-black/60">Full name</span>
              <input
                type="text"
                value={registerData.fullName}
                onChange={(event) =>
                  setRegisterData((prev) => ({ ...prev, fullName: event.target.value }))
                }
                className="w-full border border-black/20 px-4 py-3 text-sm outline-none transition focus:border-[#D4AF37]"
                placeholder="Amina Mostafa"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-black/60">Username</span>
              <div className="flex items-center border border-black/20 px-3 focus-within:border-[#D4AF37]">
                <UserRound size={16} className="text-black/50" />
                <input
                  type="text"
                  value={registerData.username}
                  onChange={(event) =>
                    setRegisterData((prev) => ({ ...prev, username: event.target.value }))
                  }
                  className="w-full px-3 py-3 text-sm outline-none"
                  placeholder="amina_style"
                />
              </div>
            </label>

            <label className="block">
              <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-black/60">Email</span>
              <input
                type="email"
                value={registerData.email}
                onChange={(event) =>
                  setRegisterData((prev) => ({ ...prev, email: event.target.value }))
                }
                className="w-full border border-black/20 px-4 py-3 text-sm outline-none transition focus:border-[#D4AF37]"
                placeholder="you@example.com"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-black/60">Password</span>
              <div className="flex items-center border border-black/20 px-3 focus-within:border-[#D4AF37]">
                <LockKeyhole size={16} className="text-black/50" />
                <input
                  type="password"
                  value={registerData.password}
                  onChange={(event) =>
                    setRegisterData((prev) => ({ ...prev, password: event.target.value }))
                  }
                  className="w-full px-3 py-3 text-sm outline-none"
                  placeholder="******"
                />
              </div>
            </label>

            <button
              type="submit"
              className="w-full bg-[#D4AF37] px-5 py-3 text-sm uppercase tracking-[0.2em] text-black transition hover:bg-[#c8a12d]"
            >
              Create Account
            </button>
          </form>
        ) : (
          <form className="mt-5 space-y-4" onSubmit={onLoginSubmit}>
            <label className="block">
              <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-black/60">
                Email, Username, or Full Name
              </span>
              <input
                type="text"
                value={loginData.emailOrUsername}
                onChange={(event) =>
                  setLoginData((prev) => ({ ...prev, emailOrUsername: event.target.value }))
                }
                className="w-full border border-black/20 px-4 py-3 text-sm outline-none transition focus:border-[#D4AF37]"
                placeholder="you@example.com or amina_style"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-xs uppercase tracking-[0.18em] text-black/60">Password</span>
              <div className="flex items-center border border-black/20 px-3 focus-within:border-[#D4AF37]">
                <LockKeyhole size={16} className="text-black/50" />
                <input
                  type="password"
                  value={loginData.password}
                  onChange={(event) =>
                    setLoginData((prev) => ({ ...prev, password: event.target.value }))
                  }
                  className="w-full px-3 py-3 text-sm outline-none"
                  placeholder="******"
                />
              </div>
            </label>

            <button
              type="submit"
              className="w-full bg-black px-5 py-3 text-sm uppercase tracking-[0.2em] text-white transition hover:bg-black/85"
            >
              Sign In
            </button>
          </form>
        )}
      </section>
    </main>
  );
}
