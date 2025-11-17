import React, { useState, useEffect } from "react";
import "./Tracker2.css"; // neon + glass styling

export default function Home() {
  const [input, setInput] = useState("");
  const [ipData, setIpData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchIP = async (query = "") => {
    setLoading(true);
    setError(null);
    setIpData(null);

    const url = query
      ? `https://ipapi.co/${query}/json/`
      : `https://ipapi.co/json/`;

    try {
      const res = await fetch(url);
      const data = await res.json();

      if (data.error) {
        setError(data.reason || "Invalid IP address.");
        setLoading(false);
        return;
      }

      setIpData(data);
    } catch (err) {
      setError("Unable to fetch data.");
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchIP(""); // auto-detect user IP
  }, []);

  return (
    <section className="tracker-section">
      <div className="tracker-card glass">
        <h2 className="title">🔍 IP Address Tracker</h2>

        {/* Input + Actions */}
        <div className="controls">
          <input
            className="ip-input"
            placeholder="Enter IP address or leave blank"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fetchIP(input)}
          />

          <button className="btn neon-btn" onClick={() => fetchIP(input)}>
            {loading ? "Searching..." : "Track IP"}
          </button>
        </div>

        {/* Output Panel */}
        <div className="content no-map">
          <div className="info-card glass inner-glass">
            {/* Example Placeholder */}
            {!loading && !error && !ipData && (
              <>
                <div className="row"><strong>IP:</strong> 192.168.1.25</div>
                <div className="row"><strong>City:</strong> Example City</div>
                <div className="row"><strong>Region:</strong> Example Region</div>
                <div className="row"><strong>Country:</strong> ExampleLand</div>
                <div className="row"><strong>Postal:</strong> 12345</div>
                <div className="row"><strong>Timezone:</strong> UTC +0</div>
                <div className="row"><strong>ISP:</strong> Example Internet Provider</div>
              </>
            )}

            {/* Errors */}
            {error && <p className="error">{error}</p>}

            {/* Loading */}
            {loading && <p className="loading">Loading...</p>}

            {/* Real API Output */}
            {ipData && !error && (
              <>
                <div className="row"><strong>IP:</strong> {ipData.ip}</div>
                <div className="row"><strong>City:</strong> {ipData.city}</div>
                <div className="row"><strong>Region:</strong> {ipData.region}</div>
                <div className="row"><strong>Country:</strong> {ipData.country_name}</div>
                <div className="row"><strong>Postal:</strong> {ipData.postal}</div>
                <div className="row"><strong>Timezone:</strong> {ipData.timezone}</div>
                <div className="row"><strong>ISP:</strong> {ipData.org}</div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
