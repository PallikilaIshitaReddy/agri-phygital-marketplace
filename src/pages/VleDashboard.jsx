export default function VleDashboard({ orders, onMarkDelivered }) {
  const totalCommission = orders.reduce((sum, o) => sum + o.commissionEarned, 0);

  return (
    <div className="page">
      <h2>Village-Level Entrepreneur (VLE) Micro-Franchise Portal</h2>
      <div className="stats-grid">
        <div className="card stat">
          <span>Active Hub Orders</span>
          <strong>{orders.length}</strong>
        </div>
        <div className="card stat">
          <span>Micro-Franchise Commission</span>
          <strong>₹{totalCommission}</strong>
        </div>
        <div className="card stat">
          <span>QR Authentication Rate</span>
          <strong>100% Verified</strong>
        </div>
      </div>

      <div className="card">
        <h3>Farmer Pickup & Assisted Order Queue</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Farmer</th>
              <th>Product</th>
              <th>VLE Hub</th>
              <th>Amount</th>
              <th>VLE Margin</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>{order.id}</td>
                <td>{order.farmerName}</td>
                <td>{order.productName}</td>
                <td>{order.hubName}</td>
                <td>₹{order.totalAmount}</td>
                <td>₹{order.commissionEarned}</td>
                <td><span className="badge">{order.status}</span></td>
                <td>
                  {order.status !== "Handed Over" ? (
                    <button className="btn-secondary" onClick={() => onMarkDelivered(order.id)}>
                      Verify QR & Handover
                    </button>
                  ) : (
                    <span className="muted">Completed</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}