import React, { useState } from 'react';
import { Search, ArrowLeft, Printer, Download, Share2, Calendar, BookOpen } from 'lucide-react';
import './PatientDashboard.css';
import './Reports.css';

const reports = [
  {
    id: 'RPT-2026-04-2847',
    name: 'Complete Blood Count (CBC)',
    date: 'Apr 20, 2026',
    status: 'Completed',
    result: 'Attention',
    parameters: [
      { param: 'Hemoglobin (Hb)', result: '14.2', unit: 'g/dL', ref: '13.0 - 17.0', status: 'Normal' },
      { param: 'RBC Count', result: '5.1', unit: 'mill/cmm', ref: '4.5 - 5.5', status: 'Normal' },
      { param: 'WBC Count', result: '12.8', unit: 'thou/cmm', ref: '4.0 - 11.0', status: 'High' },
      { param: 'Platelet Count', result: '245', unit: 'thou/cmm', ref: '150 - 400', status: 'Normal' },
      { param: 'Hematocrit (PCV)', result: '42.5', unit: '%', ref: '38.0 - 50.0', status: 'Normal' },
      { param: 'MCV', result: '83.3', unit: 'fL', ref: '80.0 - 100.0', status: 'Normal' },
    ],
    doctorNote: 'Slightly elevated WBC count observed. This may indicate a mild infection or stress response. Recommend follow-up test in 2 weeks if symptoms persist. Stay hydrated and rest well.',
    doctor: 'Dr. Michael Brown',
    doctorTitle: 'MD, Pathology',
    patient: 'John Doe',
    age: '32 / Male',
    refDoctor: 'Dr. Sarah Wilson',
    sampleDate: 'Apr 19, 10:30 AM',
  },
  {
    id: 'RPT-2026-04-2846',
    name: 'Lipid Profile',
    date: 'Apr 18, 2026',
    status: 'Completed',
    result: 'Attention',
    parameters: [
      { param: 'Total Cholesterol', result: '218', unit: 'mg/dL', ref: '< 200', status: 'High' },
      { param: 'HDL Cholesterol', result: '52', unit: 'mg/dL', ref: '> 40', status: 'Normal' },
      { param: 'LDL Cholesterol', result: '148', unit: 'mg/dL', ref: '< 130', status: 'High' },
      { param: 'Triglycerides', result: '142', unit: 'mg/dL', ref: '< 150', status: 'Normal' },
    ],
    doctorNote: 'LDL and total cholesterol are mildly elevated. Consider dietary modifications and follow up in 3 months.',
    doctor: 'Dr. Michael Brown',
    doctorTitle: 'MD, Pathology',
    patient: 'John Doe',
    age: '32 / Male',
    refDoctor: 'Dr. Sarah Wilson',
    sampleDate: 'Apr 17, 9:00 AM',
  },
];

const Reports = () => {
  const [selected, setSelected] = useState(null);

  if (selected) {
    const r = selected;
    const abnormal = r.parameters.filter(p => p.status !== 'Normal').length;
    return (
      <div className="page-content animate-in">
        <div className="topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <button className="back-btn" onClick={() => setSelected(null)}>
              <ArrowLeft size={18} />
            </button>
            <h1>Report Details</h1>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button className="action-btn"><Printer size={14} /> Print</button>
            <button className="btn-teal-sm"><Download size={14} /> Download PDF</button>
          </div>
        </div>

        <div className="report-detail-layout">
          <div className="report-main">
            {/* Header */}
            <div className="report-header-card">
              <div className="report-lab-info">
                <div className="report-lab-logo">PathLab Diagnostics</div>
                <span className="verified-badge">Verified</span>
              </div>
              <h2 className="report-test-name">{r.name}</h2>
              <p className="report-id">Report ID: {r.id} | Date: {r.date}</p>
              <div className="report-meta">
                <div className="meta-item"><span className="meta-label">Patient Name</span><span className="meta-value">{r.patient}</span></div>
                <div className="meta-item"><span className="meta-label">Age / Gender</span><span className="meta-value">{r.age}</span></div>
                <div className="meta-item"><span className="meta-label">Referring Doctor</span><span className="meta-value">{r.refDoctor}</span></div>
                <div className="meta-item"><span className="meta-label">Sample Collected</span><span className="meta-value">{r.sampleDate}</span></div>
              </div>
            </div>

            {/* Results Table */}
            <div className="section-card">
              <h3 style={{ marginBottom: 16, fontSize: 15, fontWeight: 700 }}>TEST RESULTS</h3>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>PARAMETER</th>
                    <th>RESULT</th>
                    <th>UNIT</th>
                    <th>REFERENCE</th>
                    <th>STATUS</th>
                  </tr>
                </thead>
                <tbody>
                  {r.parameters.map((p, i) => (
                    <tr key={i}>
                      <td className="test-name">{p.param}</td>
                      <td style={{ fontWeight: 700, color: p.status === 'High' ? 'var(--danger)' : 'var(--navy)' }}>{p.result}</td>
                      <td className="text-slate">{p.unit}</td>
                      <td className="text-slate">{p.ref}</td>
                      <td>
                        <span className={`status-badge ${p.status === 'Normal' ? 'status-completed' : 'status-high'}`}>{p.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Sidebar */}
          <div className="report-sidebar">
            {/* Overall Status */}
            <div className="section-card">
              <h4>Overall Status</h4>
              <div className={`overall-status ${abnormal > 0 ? 'status-attention' : 'status-normal-box'}`}>
                <span className="status-icon">{abnormal > 0 ? '!' : '✓'}</span>
                <div>
                  <p className="status-title">{abnormal > 0 ? 'Needs Attention' : 'All Normal'}</p>
                  <p className="status-desc">{abnormal > 0 ? `${abnormal} parameter${abnormal > 1 ? 's' : ''} outside normal range` : 'All parameters within range'}</p>
                </div>
              </div>
            </div>

            {/* Doctor Notes */}
            <div className="section-card">
              <h4>Doctor's Notes</h4>
              <p className="doctor-note">{r.doctorNote}</p>
            </div>

            {/* Quick Actions */}
            <div className="section-card">
              <h4>Quick Actions</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14 }}>
                <button className="quick-action-btn primary-action"><Share2 size={14} /> Share with Doctor</button>
                <button className="quick-action-btn"><Calendar size={14} /> Book Follow-up Test</button>
                <button className="quick-action-btn"><BookOpen size={14} /> View Test History</button>
              </div>
            </div>

            {/* Verified By */}
            <div className="section-card">
              <p className="meta-label" style={{ marginBottom: 10 }}>Report Verified By</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div className="user-avatar" style={{ background: '#dbeafe', width: 40, height: 40, fontSize: 16 }}>M</div>
                <div>
                  <p style={{ fontWeight: 700, fontSize: 14 }}>{r.doctor}</p>
                  <p style={{ fontSize: 12, color: 'var(--slate)' }}>{r.doctorTitle}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-content animate-in">
      <div className="topbar">
        <h1>My Reports</h1>
        <div className="topbar-right">
          <div className="search-bar">
            <Search size={16} />
            <input placeholder="Search reports..." />
          </div>
        </div>
      </div>

      <div className="section-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>TEST NAME</th>
              <th>DATE</th>
              <th>STATUS</th>
              <th>RESULT</th>
              <th>ACTION</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r, i) => (
              <tr key={i} style={{ cursor: 'pointer' }} onClick={() => setSelected(r)}>
                <td className="test-name">{r.name}</td>
                <td className="text-slate">{r.date}</td>
                <td><span className="status-badge status-completed">{r.status}</span></td>
                <td><span className={`result-text result-${r.result.toLowerCase()}`}>{r.result}</span></td>
                <td>
                  <button className="action-btn" onClick={(e) => { e.stopPropagation(); setSelected(r); }}>
                    View Report
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Reports;
