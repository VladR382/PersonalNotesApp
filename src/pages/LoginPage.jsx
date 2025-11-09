import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { login, getUserLogged } from "../utils/network-data";
import useInput from "../hooks/useInput";
import useTranslation from "../hooks/useTranslation";
import { useAuth } from "../contexts/AuthContext";

function LoginPage() {
  const [email, onEmailChange] = useInput("");
  const [password, onPasswordChange] = useInput("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { t } = useTranslation();

  const { login: authLogin } = useAuth();

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    setLoading(true);
    const { error: loginError, data } = await login({ email, password });
    setLoading(false);

    if (loginError) {
      setError(t("Login gagal. Periksa kembali email dan password Anda."));
      return;
    }

    if (!loginError) {
      localStorage.setItem("accessToken", data.accessToken);

      const { data: userData } = await getUserLogged();

      authLogin(userData);

      navigate("/");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>{t("Masuk ke Akun")}</h2>

        {error && (
          <div
            className="error-message"
            style={{
              padding: "10px",
              marginBottom: "15px",
              backgroundColor: "#fee",
              color: "#c33",
              borderRadius: "4px",
              border: "1px solid #fcc",
            }}>
            {error}
          </div>
        )}

        <form onSubmit={onSubmitHandler}>
          <div className="form-group">
            <label htmlFor="email">{t("Email")}</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={onEmailChange}
              placeholder="contoh@email.com"
              required
              disabled={loading}
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">{t("Password")}</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={onPasswordChange}
              placeholder="Masukkan password"
              required
              disabled={loading}
              autoComplete="current-password"
              minLength={6}
            />
          </div>

          <button
            type="submit"
            className="btn-login"
            disabled={loading}
            style={{
              opacity: loading ? 0.6 : 1,
              cursor: loading ? "not-allowed" : "pointer",
            }}>
            {loading ? t("Memproses...") : t("Masuk")}
          </button>
        </form>

        <p className="auth-link">
          {t("Belum punya akun?")}{" "}
          <Link to="/register">{t("Daftar di sini")}</Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
