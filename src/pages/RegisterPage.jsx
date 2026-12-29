import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import RegisterForm from "../features/auth/RegisterForm";
import { afficherToast } from "../features/ui/uiSlice";
import { usePageTitle } from "../utils/usePageTitle";

export default function RegisterPage() {
  usePageTitle("Inscription");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  function handleSucces(user) {
    dispatch(
      afficherToast({
        type: "succes",
        message: `Compte créé avec succès. Bienvenue, ${user.nom} !`,
      })
    );
    navigate("/", { replace: true });
  }

  return (
    <div className="container" style={{ paddingBlock: "var(--space-6)" }}>
      <RegisterForm onSucces={handleSucces} />
    </div>
  );
}
