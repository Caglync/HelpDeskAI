import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { ApiError } from "../api/client";
import { useAuth } from "../context/AuthContext";
import { IconAlert, IconDashboard, IconLock, IconTicket } from "../components/icons";

export default function LoginPage() {
  const navigate = useNavigate();

  // AuthContext içerisindeki login fonksiyonunu kullanıyoruz.
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      // Backend'e login isteğini artık AuthContext gönderiyor.
      await login({
        email,
        password,
      });

      // Login başarılıysa sayfayı reload etmeden dashboard'a geç.
      navigate("/dashboard", { replace: true });
    } catch (error) {
      if (error instanceof ApiError) {
        if (error.status === 401) {
          setError("E-posta veya şifre hatalı.");
        } else {
          setError("Giriş yapılırken bir hata oluştu.");
        }
      } else {
        setError("Beklenmeyen bir hata oluştu.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[var(--color-bg)]">
      {/* Brand panel */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-[var(--color-sidebar-bg)] px-12 py-10 text-white lg:flex">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-20 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, var(--color-accent), transparent 70%)",
          }}
        />
        <div
          className="pointer-events-none absolute -bottom-32 left-0 h-80 w-80 rounded-full opacity-20 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, var(--color-primary), transparent 70%)",
          }}
        />

        <div className="relative flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] text-sm font-bold shadow-sm">
            H
          </div>
          <span className="text-lg font-semibold tracking-tight">
            HelpDeskAI
          </span>
        </div>

        <div className="relative max-w-sm">
          <h2 className="text-3xl font-semibold leading-tight">
            Kurumsal IT desteğinizi tek bir yerden yönetin.
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[var(--color-sidebar-text)]">
            Ticketlarınızı takip edin, durumlarını görüntüleyin ve IT
            ekibinizle hızlıca iletişime geçin.
          </p>

          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-3 text-sm text-[var(--color-sidebar-text)]">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
                <IconDashboard className="h-4 w-4" />
              </span>
              Gerçek zamanlı dashboard ve raporlama
            </div>
            <div className="flex items-center gap-3 text-sm text-[var(--color-sidebar-text)]">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
                <IconTicket className="h-4 w-4" />
              </span>
              Tek tıkla ticket oluşturma ve takip
            </div>
            <div className="flex items-center gap-3 text-sm text-[var(--color-sidebar-text)]">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
                <IconLock className="h-4 w-4" />
              </span>
              Güvenli, rol tabanlı erişim
            </div>
          </div>
        </div>

        <p className="relative text-xs text-[var(--color-sidebar-text)]">
          © {new Date().getFullYear()} HelpDeskAI. Tüm hakları saklıdır.
        </p>
      </div>

      {/* Form panel */}
      <div className="flex w-full flex-1 items-center justify-center px-4 py-12 lg:w-1/2">
        <div className="w-full max-w-sm">
          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-accent)] text-sm font-bold text-white">
              H
            </div>
            <span className="text-lg font-semibold tracking-tight text-[var(--color-text)]">
              HelpDeskAI
            </span>
          </div>

          <h1 className="text-2xl font-semibold text-[var(--color-text)]">
            Tekrar hoş geldiniz
          </h1>
          <p className="mt-2 text-sm text-[var(--color-text-muted)]">
            Devam etmek için hesabınızla giriş yapın.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium text-[var(--color-text)]"
              >
                E-posta
              </label>

              <input
                id="email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
                autoComplete="email"
                className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-2.5 text-sm text-[var(--color-text)] outline-none transition-colors focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)]"
                placeholder="ornek@sirket.com"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-sm font-medium text-[var(--color-text)]"
              >
                Şifre
              </label>

              <input
                id="password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                autoComplete="current-password"
                className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-2.5 text-sm text-[var(--color-text)] outline-none transition-colors focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)]"
                placeholder="Şifrenizi girin"
              />
            </div>

            {error && (
              <div className="flex items-start gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
                <IconAlert className="mt-0.5 h-4 w-4 shrink-0" />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-[var(--color-primary)] px-4 py-2.5 font-medium text-white shadow-sm transition-colors hover:bg-[var(--color-primary-hover)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Giriş yapılıyor..." : "Giriş Yap"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
