import React, { useEffect, useState } from "react";

function DistributedList() {
  const [groupedLeads, setGroupedLeads] = useState({});
  const [err, setErr] = useState("");

  useEffect(() => {
    const fetchLeads = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/leads/distributed");
        const data = await res.json();

        if (!res.ok) throw new Error(data.message || "Failed to fetch leads");

        setGroupedLeads(data.grouped || {});
      } catch (err) {
        console.error("❌ Error fetching leads:", err);
        setErr(err.message);
      }
    };

    fetchLeads();
  }, []);

  // Consider as invalid if all fields are unknown or empty
  const isValidLead = (item) => {
    const invalidValues = ["", "-", "Unknown", null, undefined];
    return (
      !invalidValues.includes(item.firstName?.trim()) ||
      !invalidValues.includes(item.phone?.trim()) ||
      !invalidValues.includes(item.notes?.trim())
    );
  };

  // Convert object to array and filter agents with valid leads
  const agentsWithValidLeads = Object.entries(groupedLeads).filter(
    ([_, data]) => data.items?.some(isValidLead)
  );

  return (
    <div>
      <h2>Distributed Lists (per agent)</h2>
      {err && <p className="error">{err}</p>}

      {agentsWithValidLeads.length === 0 && <p>No leads yet</p>}

      {agentsWithValidLeads.map(([agentId, data]) => {
        const validItems = data.items.filter(isValidLead);

        return (
          <div key={agentId} style={{ marginBottom: 20 }}>
            <h3>
              {data.agent?.name || "Unassigned"} — {validItems.length}
            </h3>
            <div style={{ overflowX: "auto" }}>
              <table>
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>Notes</th>
                  </tr>
                </thead>
                <tbody>
                  {validItems.map((it, i) => (
                    <tr key={it.id ?? `${agentId}-${i}`}>
                      <td>{i + 1}</td>
                      <td>{it.firstName}</td>
                      <td>{it.phone}</td>
                      <td>{it.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default DistributedList;
