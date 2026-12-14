import { useState } from "react";
import { ShieldCheck, ShieldAlert, QrCode } from "lucide-react";

export default function QrVerifier({ products }) {
  const [code, setCode] = useState("");
  const [result, setResult] = useState(null);

  const handleVerify = (e) => {
    e.preventDefault();
    const cleaned = code.trim().toUpperCase();
    if (!cleaned) return;

    const match = products.find(
      (p) => p.qrHash.toUpperCase() === cleaned || p.batchCode.toUpperCase() === cleaned
    );

    if (match) {
      setResult({ valid: true, product: match });
    } else {
      setResult({ valid: false, queried: cleaned });
    }
  };

  return (
    <div className="card verifier-card">
      <div className="card-header">
        <QrCode size={20} />
        <h3>Verify Input Authenticity (QR / Batch Check)</h3>
      </div>
      <p className="muted">
        Try sample codes: <code>QR-9921-SWARNA</code> or <code>QR-4410-NANO</code>
      </p>
      <form onSubmit={handleVerify} className="inline-form">
        <input
          type="text"
          placeholder="Enter QR Hash or Batch Code..."
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        <button type="submit" className="btn-primary">Verify</button>
      </form>

      {result && result.valid && (
        <div className="alert success">
          <ShieldCheck size={20} />
          <div>
            <strong>Authentic Certified Input</strong>
            <p>{result.product.name} — {result.product.brand} (Batch: {result.product.batchCode})</p>
          </div>
        </div>
      )}

      {result && !result.valid && (
        <div className="alert danger">
          <ShieldAlert size={20} />
          <div>
            <strong>Unverified / Potential Counterfeit ({result.queried})</strong>
            <p>Batch not found in central registry. Do not apply to crops; report via your VLE hub.</p>
          </div>
        </div>
      )}
    </div>
  );
}