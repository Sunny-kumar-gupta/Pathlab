import React, { useState } from 'react';
import { Search, Plus, Download, Printer } from 'lucide-react';
import './PatientDashboard.css';
import './Billing.css';

const invoices = [
  { id: 'INV-2026-04-2847', patient: 'John Doe', test: 'Complete Blood Count', amount: 45, status: 'Paid', date: 'Apr 20', email: 'john.doe@email.com', phone: '+1 234 567 8900', items: [{ desc: 'Complete Blood Count (CBC)', sub: 'Blood Test', amt: 45 }, { desc: 'Home Collection', sub: 'Service Fee', amt: 5 }, { desc: 'First-time Discount', sub: 'Promotional', amt: -5 }], payMethod: 'Credit Card ****4242', txnId: 'TXN-87654321', issued: 'April 20, 2026', due: 'April 27, 2026' },
  { id: 'INV-2026-04-2846', patient: 'Emily Johnson', test: 'Lipid Profile', amount: 65, status: 'Pending', date: 'Apr 19', email: 'emily@email.com', phone: '+1 234 567 8901', items: [{ desc: 'Lipid Profile', sub: 'Blood Test', amt: 65 }], payMethod: 'Pending', txnId: '-', issued: 'April 19, 2026', due: 'April 26, 2026' },
  { id: 'INV-2026-04-2845', patient: 'Michael Chen', test: 'Thyroid Panel', amount: 85, status: 'Overdue', date: 'Apr 15', email: 'michael@email.com', phone: '+1 234 567 8902', items: [{ desc: 'Thyroid Panel (T3, T4, TSH)', sub: 'Blood Test', amt: 85 }], payMethod: 'Pending', txnId: '-', issued: 'April 15, 2026', due: 'April 22, 2026' },
  { id: 'INV-2026-04-2844', patient: 'Sarah Williams', test: 'Full Body Checkup', amount: 199, status: 'Paid', date: 'Apr 14', email: 'sarah@email.com', phone: '+1 234 567 8903', items: [{ desc: 'Full Body Health Checkup', sub: 'Package', amt: 199 }], payMethod: 'UPI', txnId: 'TXN-12345678', issued: 'April 14, 2026', due: 'April 21, 2026' },
];

const Billing = () => {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(invoices[0]);

  const filtered = filter === 'All' ? invoices : invoices.filter(i => i.status === filter);

  return (
    <div className="page-content animate-in">
      <div className="topbar">
        <h1>Billing &amp; Invoices</h1>
        <div className="topbar-right">
          <div className="search-bar">
            <Search size={16} />
            <input placeholder="Search invoices..." />
          </div>
          <button className="btn-teal-sm"><Plus size={14} /> New Invoice</button>
        </div>
      </div>

      {/* Summary */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)', marginBottom: 20 }}>
        <div className="stat-card">
          <div><p className="stat-card-label">Total Revenue</p><p className="stat-card-value">$48,392</p><p style={{ fontSize: 12, color: 'var(--success)', marginTop: 4 }}>+12.5% this month</p></div>
        </div>
        <div className="stat-card">
          <div><p className="stat-card-label">Pending</p><p className="stat-card-value" style={{ color: 'var(--warning)' }}>$3,240</p><p style={{ fontSize: 12, color: 'var(--slate)', marginTop: 4 }}>8 invoices</p></div>
        </div>
        <div className="stat-card">
          <div><p className="stat-card-label">Overdue</p><p className="stat-card-value" style={{ color: 'var(--danger)' }}>$840</p><p style={{ fontSize: 12, color: 'var(--slate)', marginTop: 4 }}>2 invoices</p></div>
        </div>
      </div>

      <div className="billing-layout">
        {/* Left: Invoice List */}
        <div className="invoices-panel">
          {/* Filter Tabs */}
          <div className="filter-tabs">
            {['All', 'Paid', 'Pending', 'Overdue'].map(f => (
              <button key={f} className={`filter-tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>

          <div className="invoices-list">
            {filtered.map(inv => (
              <div
                key={inv.id}
                className={`invoice-card ${selected?.id === inv.id ? 'active' : ''}`}
                onClick={() => setSelected(inv)}
              >
                <div className="invoice-card-top">
                  <span className="invoice-id">{inv.id}</span>
                  <span className={`status-badge status-${inv.status.toLowerCase()}`}>{inv.status}</span>
                </div>
                <p className="invoice-patient">{inv.patient}</p>
                <div className="invoice-card-bottom">
                  <span className="invoice-test">{inv.test}</span>
                  <div>
                    <span className="invoice-amount">${inv.amount.toFixed(2)}</span>
                    <span className="invoice-date"> · {inv.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Invoice Detail */}
        {selected && (
          <div className="invoice-detail section-card">
            <div className="invoice-detail-header">
              <div className="invoice-lab-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div className="logo-icon" style={{ width: 32, height: 32 }}>P</div>
                  <span style={{ fontWeight: 700, fontSize: 16 }}>PathLab</span>
                </div>
                <span className={`status-badge status-${selected.status.toLowerCase()}`}>{selected.status}</span>
              </div>
              <h2 className="invoice-number">Invoice #{selected.id}</h2>
              <p style={{ fontSize: 13, color: 'var(--slate)', marginTop: 4 }}>Issued: {selected.issued} | Due: {selected.due}</p>
            </div>

            <div className="invoice-bill-to">
              <p className="invoice-section-label">BILL TO</p>
              <p style={{ fontWeight: 700, fontSize: 15 }}>{selected.patient}</p>
              <p style={{ fontSize: 13, color: 'var(--slate)', marginTop: 3 }}>{selected.email} | {selected.phone}</p>
            </div>

            <div className="invoice-items">
              <p className="invoice-section-label">ITEMS</p>
              <div className="items-header">
                <span>DESCRIPTION</span>
                <span>AMOUNT</span>
              </div>
              {selected.items.map((item, i) => (
                <div key={i} className="item-row">
                  <div>
                    <p style={{ fontWeight: 600, fontSize: 14 }}>{item.desc}</p>
                    <p style={{ fontSize: 12, color: 'var(--slate)' }}>{item.sub}</p>
                  </div>
                  <span style={{ fontWeight: 600, color: item.amt < 0 ? 'var(--success)' : 'var(--navy)' }}>
                    {item.amt < 0 ? `-$${Math.abs(item.amt).toFixed(2)}` : `$${item.amt.toFixed(2)}`}
                  </span>
                </div>
              ))}
              <div className="item-total">
                <span>Total</span>
                <span style={{ color: 'var(--teal)', fontWeight: 800, fontSize: 18 }}>
                  ${selected.items.reduce((s, i) => s + i.amt, 0).toFixed(2)}
                </span>
              </div>
            </div>

            <div className="invoice-payment-info">
              <div className="payment-row"><span>Payment Method</span><span>{selected.payMethod}</span></div>
              <div className="payment-row"><span>Transaction ID</span><span>{selected.txnId}</span></div>
            </div>

            <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
              <button className="action-btn" style={{ flex: 1, justifyContent: 'center' }}><Printer size={14} /> Print</button>
              <button className="btn-teal-sm" style={{ flex: 1, justifyContent: 'center' }}><Download size={14} /> Download</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Billing;
