import { useState, useEffect } from "react";
import QrVerifier from "../components/QrVerifier";
import { VLE_HUBS } from "../data/agriData";

export default function Marketplace({ products, onPlaceOrder, userProfile }) {
  const [category, setCategory] = useState("All");
  const [selectedHub, setSelectedHub] = useState(VLE_HUBS[0].name);
  const [farmerName, setFarmerName] = useState(userProfile?.name || "Arjun Murmu");
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (userProfile?.name) setFarmerName(userProfile.name);
    if (userProfile?.village) {
      const matchedHub = VLE_HUBS.find((h) => h.village === userProfile.village);
      if (matchedHub) setSelectedHub(matchedHub.name);
    }
  }, [userProfile]);

  const filtered = category === "All"
    ? products
    : products.filter((p) => p.category === category);

  const handleBuy = (product) => {
    onPlaceOrder({
      farmerName: farmerName.trim() || "Walk-in Farmer",
      product,
      hubName: selectedHub,
    });
    setToast(`Order placed for ${product.name} via ${selectedHub}!`);
    setTimeout(() => setToast(""), 3500);
  };

  return (
    <div className="page">
      <section className="hero">
        <h1>Authentic Agri-Inputs, Delivered Through Your Village Entrepreneur</h1>
        <p>Order certified seeds, fertilizers, and crop protection online with local VLE pickup and QR batch verification.</p>
      </section>

      <QrVerifier products={products} />

      <div className="controls-bar">
        <div className="filter-pills">
          {["All", "Seeds", "Fertilizers", "Crop Protection"].map((cat) => (
            <button
              key={cat}
              className={category === cat ? "pill active" : "pill"}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="hub-selector">
          <label>Farmer:</label>
          <input
            type="text"
            value={farmerName}
            onChange={(e) => setFarmerName(e.target.value)}
            style={{ width: "140px" }}
          />
          <label>VLE Pickup Hub:</label>
          <select value={selectedHub} onChange={(e) => setSelectedHub(e.target.value)}>
            {VLE_HUBS.map((hub) => (
              <option key={hub.id} value={hub.name}>
                {hub.name} ({hub.distance})
              </option>
            ))}
          </select>
        </div>
      </div>

      {toast && <div className="toast">{toast}</div>}

      <div className="product-grid">
        {filtered.map((item) => (
          <div key={item.id} className="card product-card">
            <span className="badge">{item.category}</span>
            <h3>{item.name}</h3>
            <p className="brand-label">{item.brand} • QR: <code>{item.qrHash}</code></p>
            <p className="desc">{item.description}</p>
            <div className="price-row">
              <div>
                <span className="price">₹{item.price}</span>
                <span className="mrp">₹{item.mrp}</span>
              </div>
              <span className="stock">{item.stockAtHub} in hub stock</span>
            </div>
            <button className="btn-primary full" onClick={() => handleBuy(item)}>
              Book via VLE Hub
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}