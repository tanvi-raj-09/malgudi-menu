
import OrderPanel from "./components/menu/OrderPanel";
import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import SubCategories from "./pages/SubCategories";
import Home from "./pages/Home";
import CategoryMenu from "./pages/CategoryMenu";
import SplashScreen from "./components/layout/SplashScreen";
import AnnouncementBar from "./components/layout/AnnouncementBar";
import { OrderProvider } from "./context/OrderContext";

function AppContent() {
  const location = useLocation();

  const [showSplash, setShowSplash] = useState(
    location.pathname === "/"
  );

  useEffect(() => {
    if (!showSplash) return;

    const timer = window.setTimeout(() => {
      setShowSplash(false);
    }, 2000);

    return () => window.clearTimeout(timer);
  }, [showSplash]);

  return (
    <>
      {showSplash ? (
        <SplashScreen />
      ) : (
        <>
          <AnnouncementBar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/menu/:category"
              element={<CategoryMenu />}
            />
            <Route
              path="/subcategories/:category"
              element={<SubCategories />}
            />
          </Routes>

          <OrderPanel />
        </>
      )}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <OrderProvider>
        <AppContent />
      </OrderProvider>
    </BrowserRouter>
  );
}
