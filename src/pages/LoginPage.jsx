import { useNavigate, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import LoginForm from "../features/auth/LoginForm";
import { afficherToast } from "../features/ui/uiSlice";
import { usePageTitle } from "../utils/usePageTitle";

export default function LoginPage() {
  usePageTitle("Connexion");
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const destination = location.state?.from?.pathname
    ? location.state.from.pathname + (location.state.from.search ?? "")
    : "/";

  function handleSucces(user) {
    dispatch(afficherToast({ type: "succes", message: `Bienvenue, ${user.nom} !` }));
    navigate(destination, { replace: true });
  }

  return (
    <div className="container" style={{ paddingBlock: "var(--space-6)" }}>
      <LoginForm onSucces={handleSucces} />
    </div>
  );
}
