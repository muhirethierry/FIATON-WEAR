import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import ProductDetailsPanel from "../product/ProductDetailsPanel";
import StorePanel from "../store/StorePanel";

export default function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <ProductDetailsPanel />
      <StorePanel />
    </>
  );
}