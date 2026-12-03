import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { Outlet } from "react-router-dom";
import { useRef } from "react";
import { useRouteTransition } from "../hooks/useRouteTransition";

function MainLayout() {
  const mainRef = useRef(null);
  useRouteTransition(mainRef);

  return (
    <div className="theme-midnight flex min-h-screen flex-col">
      <Navbar />

      <main ref={mainRef} className="min-w-0 flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

export default MainLayout;
