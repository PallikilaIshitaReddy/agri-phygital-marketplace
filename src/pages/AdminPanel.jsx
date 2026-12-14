import { useState } from "react";

export default function AdminPanel({ products, onAddProduct }) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("Seeds");
  const [brand, setBrand] = useState("");
  const [price, setPrice] = useState("");
  const [qrHash, setQrHash] = useState("");

  const handleCreate = (e) => {
    e.preventDefault();
    if (!name || !price || !qrHash) return;
    onAddProduct({
      id: `PRD-${Math.floor(200 + Math.random() * 700)}`,
      name,
      category,
      brand: brand || "Certified Partner",
      price: Number(price),
      mrp: Math.round(Number(price) * 1.12),
      batchCode: `BATCH-${Date.now().toString().slice(-4)}`,
      qrHash: qrHash.trim().toUpperCase(),
      vleCommissionPct: 8,
      stockAtHub: 50,
      description: "Newly registered manufacturer-verified batch.",
    });
    setName("");
    setBrand("");
    setPrice("");
    setQrHash("");
  };

  return (
    <div className="page">
      <h2>Central Agri-Input Registry & Batch Control</h2>
      <div className="card">
        <h3>Register Authentic Product Batch</h3>
        <form onSubmit={handleCreate} className="admin-form">
          <input placeholder="Product Name" value={name} onChange={(e) => setName(e.target.value)} required />
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option>Seeds</option>
            <option>Fertilizers</option>
            <option>Crop Protection</option>
          </select>
          <input placeholder="Manufacturer / Brand" value={brand} onChange={(e) => setBrand(e.target.value)} />
          <input type="number" placeholder="Price (₹)" value={price} onChange={(e) => setPrice(e.target.value)} required />
          <input placeholder="QR Hash (e.g. QR-8812-ZINC)" value={qrHash} onChange={(e) => setQrHash(e.target.value)} required />
          <button type="submit" className="btn-primary">Issue Batch</button>
        </form>
      </div>

      <div className="card">
        <h3>Registered Authentic Batches ({products.length})</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Batch Code</th>
              <th>QR Hash</th>
              <th>Price</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.category}</td>
                <td>{p.batchCode}</td>
                <td><code>{p.qrHash}</code></td>
                <td>₹{p.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}