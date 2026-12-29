import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { fetchCategories } from "../../features/products/productsSlice";
import Header from "./Header";
import Footer from "./Footer";
import ToastContainer from "../../features/ui/ToastContainer";
import CartDrawer from "../../features/ui/CartDrawer";

export default function Layout() {
  const { pathname } = useLocation();
  const dispatch = useDispatch();

  // Remonte en haut à chaque changement de page (SL-101)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  // Charge les catégories une fois au démarrage
  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Aller au contenu principal
      </a>
      <Header />
      <main id="main-content" className="main-content">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <ToastContainer />
    </>
  );
}
