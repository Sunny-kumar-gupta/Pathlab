import React, { useState } from 'react';
import { Search, CheckCircle2, Plus } from 'lucide-react';
import './PatientDashboard.css';
import './BookTest.css';

const tests = [
  { id: 1, name: 'Complete Blood Count (CBC)', desc: 'RBC, WBC, Platelets, Hemoglobin levels', price: 45, category: 'Blood', popular: false },
  { id: 2, name: 'Lipid Profile', desc: 'Total Cholesterol, HDL, LDL, Triglycerides', price: 65, category: 'Blood', popular: false },
  { id: 3, name: 'Thyroid Panel (T3, T4, TSH)', desc: 'Complete thyroid function assessment', price: 85, category: 'Blood', popular: false },
  { id: 4, name: 'HbA1c (Diabetes Screening)', desc: 'Average blood sugar over 3 months', price: 55, category: 'Blood', popular: false },
  { id: 5, name: 'Full Body Health Checkup', desc: '50+ tests including CBC, Lipid, Thyroid, Liver, Kidney', price: 199, category: 'Packages', popular: true },
  { id: 6, name: 'Urine Routine & Microscopy', desc: 'Complete urine analysis with microscopic examination', price: 25, category: 'Urine', popular: false },
];

const categories = ['All Tests', 'Blood', 'Urine', 'Imaging', 'Packages'];

const BookTest = () => {
  const [activeCategory, setActiveCategory] = useState('All Tests');
  const [selectedTests, setSelectedTests] = useState([tests[0]]);
  const [collectionType, setCollectionType] = useState('home');
  const [step, setStep] = useState(1);

  const filteredTests = activeCategory === 'All Tests'
    ? tests
    : tests.filter(t => t.category === activeCategory);

  const toggleTest = (test) => {
    setSelectedTests(prev =>
      prev.find(t => t.id === test.id)
        ? prev.filter(t => t.id !== test.id)
        : [...prev, test]
    );
  };

  const subtotal = selectedTests.reduce((sum, t) => sum + t.price, 0);
  const collectionFee = collectionType === 'home' ? 5 : 0;
  const discount = selectedTests.length > 0 ? 5 : 0;
  const total = subtotal + collectionFee - discount;

  const steps = ['Select Test', 'Schedule', 'Payment', 'Confirm'];

  return (
    <div className="page-content animate-in">
      <div className="topbar">
        <h1>Book a Test</h1>
        <div className="topbar-right">
          <div className="search-bar">
            <Search size={16} />
            <input placeholder="Search tests..." />
          </div>
        </div>
      </div>

      {/* STEPPER */}
      <div className="stepper">
        {steps.map((s, i) => (
          <React.Fragment key={i}>
            <div className={`step ${step > i + 1 ? 'done' : ''} ${step === i + 1 ? 'active' : ''}`}>
              <div className="step-circle">{step > i + 1 ? <CheckCircle2 size={14} /> : i + 1}</div>
              <span>{s}</span>
            </div>
            {i < steps.length - 1 && <div className={`step-line ${step > i + 1 ? 'done' : ''}`} />}
          </React.Fragment>
        ))}
      </div>

      <div className="book-layout">
        {/* LEFT: Test List */}
        <div className="book-left">
          {/* Categories */}
          <div className="cat-tabs">
            {categories.map(c => (
              <button
                key={c}
                className={`cat-tab ${activeCategory === c ? 'active' : ''}`}
                onClick={() => setActiveCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>

          {/* Tests */}
          <div className="tests-list">
            {filteredTests.map(test => {
              const isSelected = selectedTests.find(t => t.id === test.id);
              return (
                <div
                  key={test.id}
                  className={`test-card ${isSelected ? 'selected' : ''} ${test.popular ? 'popular-card' : ''}`}
                  onClick={() => toggleTest(test)}
                >
                  {test.popular && <span className="popular-tag">POPULAR</span>}
                  <div className="test-card-left">
                    <div className={`test-card-icon ${test.popular ? 'icon-white' : ''}`}>
                      <Search size={16} />
                    </div>
                    <div>
                      <h4 className="test-card-name">{test.name}</h4>
                      <p className="test-card-desc">{test.desc}</p>
                    </div>
                  </div>
                  <div className="test-card-right">
                    <span className="test-card-price">${test.price.toFixed(2)}</span>
                    {test.popular ? (
                      <button className="btn-add-white" onClick={e => { e.stopPropagation(); toggleTest(test); }}>
                        <Plus size={14} /> Add
                      </button>
                    ) : (
                      <div className={`test-checkbox ${isSelected ? 'checked' : ''}`}>
                        {isSelected && <CheckCircle2 size={16} />}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT: Booking Summary */}
        <div className="booking-summary">
          <h3>Booking Summary</h3>

          <div className="summary-selected">
            <p className="summary-sub">Selected Tests ({selectedTests.length})</p>
            {selectedTests.map(t => (
              <div key={t.id} className="summary-test-item">
                <div>
                  <p className="summary-test-name">{t.name}</p>
                  <p className="summary-test-type">Blood Test</p>
                </div>
                <span className="summary-test-price">${t.price.toFixed(2)}</span>
              </div>
            ))}
            {selectedTests.length === 0 && <p className="empty-text">No tests selected</p>}
          </div>

          <div className="summary-section">
            <p className="summary-sub">Collection Type</p>
            <div className="collection-tabs">
              <button
                className={`collection-tab ${collectionType === 'home' ? 'active' : ''}`}
                onClick={() => setCollectionType('home')}
              >Home Collection</button>
              <button
                className={`collection-tab ${collectionType === 'lab' ? 'active' : ''}`}
                onClick={() => setCollectionType('lab')}
              >Lab Visit</button>
            </div>
          </div>

          <div className="summary-section">
            <p className="summary-sub">Preferred Date & Time</p>
            <div className="date-time-row">
              <div className="date-box">Apr 25, 2026</div>
              <div className="date-box">10:00 AM</div>
            </div>
          </div>

          <div className="summary-totals">
            <div className="total-row">
              <span>Subtotal</span><span>${subtotal.toFixed(2)}</span>
            </div>
            {collectionFee > 0 && (
              <div className="total-row">
                <span>Home Collection Fee</span><span>${collectionFee.toFixed(2)}</span>
              </div>
            )}
            <div className="total-row discount-row">
              <span>Discount</span><span>-${discount.toFixed(2)}</span>
            </div>
            <div className="total-row total-final">
              <span>Total</span><span>${total.toFixed(2)}</span>
            </div>
          </div>

          <button
            className="btn-proceed"
            disabled={selectedTests.length === 0}
            onClick={() => setStep(Math.min(4, step + 1))}
          >
            {step < 4 ? 'Proceed to Payment' : 'Confirm Booking'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookTest;
