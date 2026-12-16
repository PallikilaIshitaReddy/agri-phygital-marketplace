import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Sprout,
  ShieldCheck,
  Store,
  UserCheck,
  ArrowRight,
  QrCode,
  Truck,
  CheckCircle2,
} from "lucide-react";

export default function LandingPage({ onCompleteOnboarding }) {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState("farmer");
  const [userName, setUserName] = useState("");
  const [selectedVillage, setSelectedVillage] = useState("Patamda");

  const roles = [
    {
      id: "farmer",
      title: "Farmer",
      subtitle: "Buy authentic seeds, fertilizers & crop protection via your local VLE",
      route: "/marketplace",
      icon: Sprout,
    },
    {
      id: "vle",
      title: "Rural Entrepreneur (VLE)",
      subtitle: "Manage village pickup orders, verify QR handovers & earn commissions",
      route: "/vle",
      icon: Store,
    },
    {
      id: "admin",
      title: "Agri-Registry Admin",
      subtitle: "Issue certified product batches & monitor anti-counterfeit logs",
      route: "/admin",
      icon: UserCheck,
    },
  ];

  const handleStart = (e) => {
    e.preventDefault();
    const chosen = roles.find((r) => r.id === selectedRole) || roles[0];
    onCompleteOnboarding({
      role: selectedRole,
      name: userName.trim() || (selectedRole === "farmer" ? "Arjun Murmu" : "Ramesh Mahato"),
      village: selectedVillage,
    });
    navigate(chosen.route);
  };

  return (
    <div className="landing-wrapper">
      {/* Hero Banner */}
      <section className="landing-hero">
        <div className="landing-badge">
          <ShieldCheck size={16} />
          <span>100% QR-Verified Phygital Agri-Supply Chain</span>
        </div>
        <h1>
          Authentic Farm Inputs, Delivered Through Trusted Village Entrepreneurs
        </h1>
        <p className="landing-subtitle">
          Eliminating counterfeit seeds and fertilizers by combining digital ordering
          with physical last-mile verification at your nearest Rural Micro-Franchise.
        </p>

        <div className="landing-metrics">
          <div>
            <strong>Zero Fake Inputs</strong>
            <span>Batch-level QR authentication</span>
          </div>
          <div>
            <strong>Last-Mile Access</strong>
            <span>Village-Level Entrepreneur hubs</span>
          </div>
          <div>
            <strong>Assisted Ordering</strong>
            <span>Digital + local physical support</span>
          </div>
        </div>
      </section>

      {/* Interactive Role Onboarding Card */}
      <section className="onboarding-box card">
        <div className="onboarding-header">
          <h2>Quick Role Onboarding</h2>
          <p className="muted">
            Select how you want to experience KrishiSetu Phygital today
          </p>
        </div>

        <form onSubmit={handleStart}>
          <div className="role-grid">
            {roles.map((role) => {
              const Icon = role.icon;
              const isSelected = selectedRole === role.id;
              return (
                <button
                  type="button"
                  key={role.id}
                  className={isSelected ? "role-card active" : "role-card"}
                  onClick={() => setSelectedRole(role.id)}
                >
                  <div className="role-top">
                    <Icon size={22} />
                    {isSelected && <CheckCircle2 size={18} />}
                  </div>
                  <h3>{role.title}</h3>
                  <p>{role.subtitle}</p>
                </button>
              );
            })}
          </div>

          <div className="onboarding-inputs">
            <div className="field-group">
              <label>Your Name (Optional)</label>
              <input
                type="text"
                placeholder={
                  selectedRole === "farmer" ? "e.g., Arjun Murmu" : "e.g., Ramesh Mahato"
                }
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
              />
            </div>

            <div className="field-group">
              <label>Select Cluster / Village</label>
              <select
                value={selectedVillage}
                onChange={(e) => setSelectedVillage(e.target.value)}
              >
                <option value="Patamda">Patamda Cluster</option>
                <option value="Potka">Potka Cluster</option>
                <option value="Ghatshila">Ghatshila Cluster</option>
              </select>
            </div>

            <button type="submit" className="btn-primary launch-btn">
              <span>Enter Platform</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </form>
      </section>

      {/* How Phygital Works */}
      <section className="how-it-works">
        <h2>How the Phygital Micro-Franchise Model Works</h2>
        <div className="steps-grid">
          <div className="card step-card">
            <QrCode size={26} className="step-icon" />
            <h3>1. Digital Discovery & QR Check</h3>
            <p>
              Farmers or VLEs browse certified seeds, fertilizers, and crop protection
              and verify manufacturer batch codes before buying.
            </p>
          </div>
          <div className="card step-card">
            <Store size={26} className="step-icon" />
            <h3>2. Village Micro-Franchise Fulfillment</h3>
            <p>
              Orders route to the nearest Village-Level Entrepreneur hub, cutting
              transport costs and ensuring local stock availability.
            </p>
          </div>
          <div className="card step-card">
            <Truck size={26} className="step-icon" />
            <h3>3. Verified Handover & Margin</h3>
            <p>
              At pickup, the VLE scans the QR seal to confirm authenticity and
              instantly earns a micro-franchise commission.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}