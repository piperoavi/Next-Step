import React from 'react';
import { Link } from 'react-router-dom';

export default function AgentsSection() {
  const agents = [
    { name: 'A. Ibrahimi', role: 'Agjent', phone: '+355 69 000 1111', email: 'a.ibrahimi@example.com' },
    { name: 'B. Leka', role: 'Agjent', phone: '+355 69 000 2222', email: 'b.leka@example.com' },
    { name: 'C. Malaj', role: 'Agjent', phone: '+355 69 000 3333', email: 'c.malaj@example.com' }
  ];

  return (
    <section id="teams" className="agents-section">
      <div className="container">
        <h2 className="section-title">Agjentët tanë</h2>
        
        <div className="agents-grid">
          {agents.map((agent, index) => (
            <div key={index} className="agent-card">
              <div className="agent-avatar">
                <svg fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                </svg>
              </div>
              <h3 className="agent-name">{agent.name}</h3>
              <p className="agent-role">{agent.role}</p>
              <div className="agent-contact">
                <span className="agent-phone">{agent.phone}</span>
                <a className="agent-email" href={`mailto:${agent.email}`}>{agent.email}</a>
              </div>
              <Link to={`/ofertat?agent=${encodeURIComponent(agent.name)}`} className="btn-agent">
                Shiko listimet e mia
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
