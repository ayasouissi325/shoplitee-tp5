import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { afficherToast } from "../ui/uiSlice";

export default function AdminRoute() {
  const user = useSelector((state) => state.auth.user);
  const location = useLocation();
  const dispatch = useDispatch();

  const nonAdmin = user && user.role !== "admin";

  useEffect(() => {
    if (nonAdmin) {
      dispatch(afficherToast({ type: "erreur", message: "Accès réservé" }));
    }
  }, [nonAdmin, dispatch]);

  if (!user) {
    return <Navigate to="/connexion" state={{ from: location }} replace />;
  }

  if (nonAdmin) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
