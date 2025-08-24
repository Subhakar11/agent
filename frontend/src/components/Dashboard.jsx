import React, { useEffect, useState } from 'react';
import { apiFetch } from '../services/api';
import AddAgent from './AddAgent';
import UploadCSV from './UploadCSV';

function Dashboard() {
  const [agents, setAgents] = useState([]);
  const [groupedLeads, setGroupedLeads] = useState({});
  const [err, setErr] = useState('');

  async function loadAgents() {
    try {
      const res = await apiFetch('/agents');
      setAgents(res.agents || []);
    } catch (e) {
      setErr(e.message);
    }
  }

  async function loadLeads() {
    try {
      const res = await apiFetch('/leads/distributed');
      setGroupedLeads(res.grouped || {});
    } catch (e) {
      setErr(e.message);
    }
  }

  useEffect(() => {
    loadAgents();
    loadLeads();
  }, []);

  function handleAgentAdded() {
    loadAgents();
  }

  function handleUploaded() {
    loadLeads();
  }

  function logout() {
    localStorage.removeItem('token');
    window.location.href = '/login';
  }

  return (
    <div className="wrap">
      {/* Header */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2>Dashboard</h2>
        <button onClick={logout}>Logout</button>
      </header>

      {/* Agents Section */}
      <section className="card" style={{ marginTop: 12 }}>
        <h3>Agents</h3>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          {agents.map((a, i) => (
            <div key={a._id ?? i} className="agentCard">
              <strong>{a.name || 'Unknown'}</strong>
              <div>{a.email || 'Unknown'}</div>
              <div>{a.phone || 'Unknown'}</div>
            </div>
          ))}
        </div>
        <AddAgent onAdded={handleAgentAdded} />
      </section>

      {/* CSV Upload Section */}
      <section className="card" style={{ marginTop: 12 }}>
        <h3>Upload CSV / XLSX (Distribute to first 5 agents)</h3>
        <UploadCSV onUploaded={handleUploaded} />
      </section>

      {/* Distributed Leads Section */}
      <section className="card" style={{ marginTop: 12 }}>
        <h3>Distributed Lists (per agent)</h3>
        {Object.keys(groupedLeads).length === 0 && <p>No leads yet</p>}
        {Object.entries(groupedLeads).map(([agentId, data]) => (
          <div key={agentId} className="agentLeads" style={{ marginBottom: 20 }}>
            <h4>
              {data.agent?.name || 'Unassigned'} — {data.items?.length || 0}
            </h4>
            <div className="table-container">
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
                  {data.items?.map((it, i) => (
                    <tr key={it.id ?? `${agentId}-${i}`}>
                      <td>{i + 1}</td>
                      <td>{it.firstName || 'Unknown'}</td>
                      <td>{it.phone || 'Unknown'}</td>
                      <td>{it.notes || '-'}</td>
                    </tr>
                  )) || (
                    <tr>
                      <td colSpan={4} style={{ textAlign: 'center' }}>No leads</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </section>

      {/* Error Message */}
      {err && <p className="msg error">{err}</p>}
    </div>
  );
}

export default Dashboard;
