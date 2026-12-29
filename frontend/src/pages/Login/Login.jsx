import { useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/authContext";
import BrandLogo from "../../components/brand/BrandLogo";
import AuthEditorialPanel from "../../components/auth/AuthEditorialPanel";

function Login() {
  const mainRef = useRef(null);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const destination = location.state?.from?.pathname || "/";

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const authenticatedUser = await login(form);
      const redirectDestination =
        authenticatedUser.role === "ADMIN" ? "/admin" : destination;

      navigate(redirectDestination, { replace: true });
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main ref={mainRef} className="auth-page-enter theme-midnight grid min-h-screen bg-editorial-paper text-forest-ink md:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] lg:grid-cols-[minmax(0,1.15fr)_minmax(400px,.85fr)]">
      <AuthEditorialPanel
        image="/images/products/sony-wh1000xm5.webp"
        fallbackImage="/images/products/macbook-air-m2.webp"
        imageAlt="Headphone Sony WH-1000XM5, pilihan audio di Marchel Store"
        eyebrow="Temukan yang sesuai denganmu"
        headline="Teknologi untuk momen yang kamu pilih."
        copy="Jelajahi perangkat dan kebutuhan sehari-hari dari satu tempat."
      />
      <section className="auth-form-panel flex w-full items-center justify-center px-6 py-10 sm:px-10 lg:min-h-screen lg:px-10 xl:px-14">
        <div className="w-full max-w-md">
        <Link to="/" className="auth-enter auth-form-brand inline-flex rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest-ink">
          <BrandLogo tone="dark" size="md" />
        </Link>
        <div className="mb-8 mt-10">
          <p className="auth-enter auth-form-welcome mb-3 text-xs font-medium uppercase tracking-[0.18em] text-forest-ink/60">Selamat datang kembali</p>
          <h1 className="auth-enter auth-form-heading font-display text-4xl font-normal tracking-tight text-forest-ink sm:text-5xl">Masuk</h1>
          <p className="auth-enter auth-form-description mt-3 text-sm leading-6 text-forest-ink/70">Masuk untuk melanjutkan belanja dan melihat pilihanmu.</p>
        </div>

        {error && (
          <p className="mb-5 border-l-2 border-red-700 bg-red-50 px-4 py-3 text-sm text-red-900" role="alert">
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="auth-enter auth-form-field-1">
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-forest-ink">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              autoComplete="email"
              className="ui-control h-12 w-full border border-editorial-rule bg-white/65 px-4 text-forest-ink outline-none transition focus:border-forest-ink focus:ring-2 focus:ring-forest-ink/10"
            />
          </div>

          <div className="auth-enter auth-form-field-2">
            <label htmlFor="password" className="mb-2 block text-sm font-medium text-forest-ink">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              required
              minLength={8}
              autoComplete="current-password"
              className="ui-control h-12 w-full border border-editorial-rule bg-white/65 px-4 text-forest-ink outline-none transition focus:border-forest-ink focus:ring-2 focus:ring-forest-ink/10"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="auth-enter auth-form-action mt-2 h-12 w-full bg-forest-ink px-4 font-medium text-editorial-paper transition duration-250 hover:bg-elevated-panel active:scale-[.99] motion-reduce:transform-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-forest-ink disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Memproses..." : "Masuk"}
          </button>
        </form>

        <p className="auth-enter auth-form-switch mt-7 text-center text-sm text-forest-ink/70">
          Belum punya akun?{" "}
          <Link to="/register" className="font-semibold text-forest-ink underline decoration-accent-primary underline-offset-4 hover:text-forest-ink/75">
            Daftar sekarang
          </Link>
        </p>
        </div>
      </section>
    </main>
  );
}

export default Login;
