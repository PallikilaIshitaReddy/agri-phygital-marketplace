import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import LandingPage from "./pages/LandingPage";
import Marketplace from "./pages/Marketplace";
import VleDashboard from "./pages/VleDashboard";
import AdminPanel from "./pages/AdminPanel";
import { INITIAL_PRODUCTS, INITIAL_ORDERS } from "./data/agriData";
import "./App.css";

export default function App() {
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [userProfile, setUserProfile] = useState({
    role: "farmer",
    name: "Arjun Murmu",
    village: "Patamda",
  });

  const handlePlaceOrder = ({ farmerName, product, hubName }) => {
    const newOrder = {
      id: `ORD-${5000 + orders.length + 1}`,
      farmerName,
      productName: product.name,
      qty: 1,
      totalAmount: product.price,
      commissionEarned: Math.round((product.price * product.vleCommissionPct) / 100),
      hubName,
      fulfillment: "VLE Hub Pickup",
      status: "Ready for Pickup",
      qrHash: product.qrHash,
    };
    setOrders([newOrder, ...orders]);
    setProducts((prev) =>
      prev.map((p) => (p.id === product.id ? { ...p, stockAtHub: Math.max(0, p.stockAtHub - 1) } : p))
    );
  };

  const handleMarkDelivered = (orderId) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: "Handed Over" } : o))
    );
  };

  const handleAddProduct = (newProduct) => {
    setProducts([newProduct, ...products]);
  };

  return (
    <BrowserRouter>
      <Navbar orderCount={orders.length} userProfile={userProfile} />
      <Routes>
        <Route
          path="/"
          element={<LandingPage onCompleteOnboarding={setUserProfile} />}
        />
        <Route
          path="/marketplace"
          element={
            <Marketplace
              products={products}
              onPlaceOrder={handlePlaceOrder}
              userProfile={userProfile}
            />
          }
        />
        <Route
          path="/vle"
          element={<VleDashboard orders={orders} onMarkDelivered={handleMarkDelivered} />}
        />
        <Route
          path="/admin"
          element={<AdminPanel products={products} onAddProduct={handleAddProduct} />}
        />
      </Routes>
    </BrowserRouter>
  );
}