export default function Home() {
  const bookings = [
    {
      id: "EC-1048",
      customer: "Jasmine Reed",
      phone: "(713) 555-0188",
      email: "jasmine@email.com",
      service: "Signature Clean",
      plan: "Bi-Weekly",
      date: "Apr 30, 2026",
      time: "10:00 AM",
      total: "$214",
      status: "Awaiting Confirmation",
      address: "2200 Westcreek Ln Apt 418, Houston, TX",
    },
    {
      id: "EC-1049",
      customer: "Marcus Bell",
      phone: "(832) 555-0142",
      email: "marcus@email.com",
      service: "Elite Deep Clean",
      plan: "One-Time",
      date: "May 1, 2026",
      time: "2:00 PM",
      total: "$289",
      status: "Confirmed",
      address: "1450 Lake Robbins Dr Apt 902, The Woodlands, TX",
    },
  ];

  return (
    <div style={{ minHeight: "100vh", background: "#f8f1e7", fontFamily: "Arial, sans-serif" }}>
      <div style={{ display: "flex" }}>
        <aside style={{ width: 260, background: "#251b16", color: "white", padding: 24, minHeight: "100vh" }}>
          <h1 style={{ margin: 0 }}>Echelon</h1>
          <p style={{ color: "#f4d48b", marginTop: 4 }}>Cleaning Admin</p>

          <div style={{ marginTop: 40 }}>
            {["Dashboard", "Bookings", "Customers", "Messages", "Settings"].map((item, i) => (
              <div
                key={item}
                style={{
                  padding: 14,
                  marginBottom: 10,
                  borderRadius: 14,
                  background: i === 0 ? "#f4d48b" : "transparent",
                  color: i === 0 ? "#251b16" : "#ddd",
                  fontWeight: i === 0 ? "bold" : "normal",
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </aside>

        <main style={{ flex: 1, padding: 32 }}>
          <p style={{ color: "#9a6b21", letterSpacing: 2, fontSize: 13 }}>PRIVATE DASHBOARD</p>
          <h2 style={{ fontSize: 36, margin: "5px 0" }}>Echelon Cleaning Backend</h2>
          <p style={{ color: "#665" }}>Manage paid bookings, customers, and text confirmations.</p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginTop: 28 }}>
            {[
              ["Paid Today", "$622"],
              ["Upcoming", "18"],
              ["Texts Queued", "4"],
              ["Subscribers", "34"],
            ].map(([label, value]) => (
              <div key={label} style={card}>
                <p style={small}>{label}</p>
                <h3 style={{ fontSize: 32, margin: 0 }}>{value}</h3>
              </div>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1.2fr .8fr", gap: 24, marginTop: 24 }}>
            <section style={card}>
              <h3>Paid Booking Requests</h3>
              <p style={small}>Customers who paid before requesting cleaning.</p>

              {bookings.map((b) => (
                <div key={b.id} style={bookingCard}>
                  <div>
                    <h4 style={{ margin: 0 }}>{b.customer}</h4>
                    <p style={small}>{b.id} · {b.service} · {b.plan}</p>
                    <p style={small}>{b.date} at {b.time}</p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <strong>{b.total}</strong>
                    <p style={badge}>{b.status}</p>
                  </div>
                </div>
              ))}
            </section>

            <section style={card}>
              <h3>Booking Detail</h3>
              <p style={small}>EC-1048</p>

              <div style={{ background: "#fff8ed", padding: 16, borderRadius: 18 }}>
                <h3>Jasmine Reed</h3>
                <p>📞 (713) 555-0188</p>
                <p>✉️ jasmine@email.com</p>
                <p>📍 2200 Westcreek Ln Apt 418, Houston, TX</p>
              </div>

              <div style={{ marginTop: 16 }}>
                <p><b>Service:</b> Signature Clean</p>
                <p><b>Plan:</b> Bi-Weekly</p>
                <p><b>Date:</b> Apr 30, 2026</p>
                <p><b>Time:</b> 10:00 AM</p>
                <p><b>Total Paid:</b> $214</p>
              </div>

              <button style={button}>Send Confirm Text</button>
              <button style={buttonAlt}>Email Customer</button>
            </section>
          </div>

          <section style={{ ...card, marginTop: 24 }}>
            <h3>Backend Flow</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
              {[
                "Customer pays before booking",
                "Booking saves to database",
                "You receive email notification",
                "You send confirmation text",
                "Customer sees progress in app",
                "Job stays in history",
              ].map((step) => (
                <div key={step} style={{ background: "#fff8ed", padding: 14, borderRadius: 14 }}>
                  ✅ {step}
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

const card = {
  background: "white",
  border: "1px solid #ead7b7",
  borderRadius: 24,
  padding: 22,
  boxShadow: "0 10px 30px rgba(37,27,22,0.05)",
};

const small = {
  color: "#7c6f64",
  fontSize: 14,
};

const bookingCard = {
  display: "flex",
  justifyContent: "space-between",
  border: "1px solid #eee",
  borderRadius: 20,
  padding: 16,
  marginTop: 14,
  background: "#fffaf4",
};

const badge = {
  background: "#fff1c2",
  color: "#7a4d00",
  padding: "6px 10px",
  borderRadius: 999,
  fontSize: 13,
};

const button = {
  width: "100%",
  padding: 14,
  borderRadius: 16,
  border: "none",
  background: "#251b16",
  color: "white",
  fontWeight: "bold",
  marginTop: 16,
  cursor: "pointer",
};

const buttonAlt = {
  width: "100%",
  padding: 14,
  borderRadius: 16,
  border: "1px solid #d6b36a",
  background: "white",
  color: "#7a4d00",
  fontWeight: "bold",
  marginTop: 10,
  cursor: "pointer",
};
