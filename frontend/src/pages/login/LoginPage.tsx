import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import LoginPageUi from "../../components/ui/Login";
import { loginAdmin } from "../../services/auth";
import { isAdminAuthenticated, setAdminToken } from "../../utils/auth";

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isAdminAuthenticated()) {
      navigate("/admin", { replace: true });
    }
  }, [navigate]);

  async function submitCredentials(nextLogin: string, nextPassword: string) {
    setIsSubmitting(true);
    setError(null);

    try {
      const response = await loginAdmin({
        login: nextLogin,
        password: nextPassword,
      });
      setAdminToken(response.accessToken);

      const redirectPath =
        typeof location.state === "object" &&
          location.state &&
          "from" in location.state &&
          typeof location.state.from === "string"
          ? location.state.from
          : "/admin";

      navigate(redirectPath, { replace: true });
    } catch (requestError) {
      setError(
        requestError instanceof Error ? requestError.message : "Login failed.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center px-4 py-12">
      <LoginPageUi.VideoBackground videoUrl="/videos/yusha.MP4" />

      <div className="relative z-20 w-full max-w-md animate-fadeIn">
        <LoginPageUi.LoginForm
          onSubmit={async (nextLogin, nextPassword) => {
            setLogin(nextLogin);
            setPassword(nextPassword);
            await submitCredentials(nextLogin, nextPassword);
          }}
          error={error}
          initialLogin={login}
          initialPassword={password}
          isSubmitting={isSubmitting}
        />
      </div>

      <footer className="absolute bottom-4 left-0 right-0 z-20 text-center text-sm text-white/60">
        © 2026 Yusha Shoes
      </footer>
    </main>
  );
}

export default LoginPage;
