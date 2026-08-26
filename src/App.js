import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  Clock3,
  FileText,
  Lightbulb,
  Plus,
  Search,
  X,
} from "lucide-react";
import "./App.css";

function App() {
  const [page, setPage] = useState("landing");

  const [decisions, setDecisions] = useState([
    {
      id: 1,
      title: "Use PostgreSQL as the primary database",
      reason:
        "PostgreSQL provides strong relational integrity and works well with our Django backend.",
      date: "Aug 26, 2026",
      status: "Active",
    },
  ]);

  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    title: "",
    reason: "",
    status: "Active",
  });

  // Guided demo state
  const [demoActive, setDemoActive] = useState(false);
  const [demoStep, setDemoStep] = useState(0);

  const startDemo = () => {
    setPage("dashboard");
    setDemoActive(true);
    setDemoStep(0);
    setShowForm(false);
  };

  const openDecisionForm = () => {
    setShowForm(true);

    if (demoActive && demoStep === 1) {
      setDemoStep(2);
    }
  };

  const handleTitleChange = (e) => {
    const value = e.target.value;

    setForm({
      ...form,
      title: value,
    });

    if (demoActive && demoStep === 2 && value.trim()) {
      setDemoStep(3);
    }
  };

  const handleReasonChange = (e) => {
    const value = e.target.value;

    setForm({
      ...form,
      reason: value,
    });

    if (demoActive && demoStep === 3 && value.trim()) {
      setDemoStep(4);
    }
  };

  const handleStatusChange = (e) => {
    const value = e.target.value;

    setForm({
      ...form,
      status: value,
    });

    if (demoActive && demoStep === 4) {
      setDemoStep(5);
    }
  };

  const createDecision = (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.reason.trim()) {
      return;
    }

    const newDecision = {
      id: Date.now(),
      title: form.title,
      reason: form.reason,
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      status: form.status,
    };

    setDecisions((previous) => [newDecision, ...previous]);

    setForm({
      title: "",
      reason: "",
      status: "Active",
    });

    setShowForm(false);

    if (demoActive) {
      setDemoStep(6);
    }
  };

  const nextDemoStep = () => {
    if (demoStep === 0) {
      setDemoStep(1);
      return;
    }

    if (demoStep === 1) {
      setShowForm(true);
      setDemoStep(2);
      return;
    }

    if (demoStep === 5) {
      const formElement = document.querySelector(".decision-form");

      if (formElement) {
        formElement.requestSubmit();
      }

      return;
    }

    if (demoStep === 6) {
      setDemoActive(false);
      setDemoStep(0);
    }
  };

  const previousDemoStep = () => {
    if (demoStep === 0) {
      return;
    }

    if (demoStep === 2) {
      setShowForm(false);
      setDemoStep(1);
      return;
    }

    if (demoStep > 2) {
      setDemoStep((previous) => previous - 1);
    }
  };

  const skipDemo = () => {
    setDemoActive(false);
    setDemoStep(0);
    setShowForm(false);
  };

  const filteredDecisions = decisions.filter((decision) =>
    `${decision.title} ${decision.reason}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  /*
   * ========================================
   * LANDING PAGE
   * ========================================
   */

  if (page === "landing") {
    return (
      <div className="landing">
        <nav className="navbar landing-nav">
          <div
            className="brand"
            onClick={() => setPage("landing")}
          >
            <div className="brand-icon">
              <FileText size={19} />
            </div>

            <span>Decision Log</span>
          </div>

          <button className="nav-button" onClick={startDemo}>
            Try Demo
            <ArrowRight size={16} />
          </button>
        </nav>

        <section className="hero">
          <div className="hero-content">
            <div className="badge">
              <span></span>
              A better way to remember why
            </div>

            <h1>
              Decisions worth remembering,
              <span> all in one place.</span>
            </h1>

            <p>
              Decision Log helps teams record important project decisions,
              understand the reasoning behind them, and know whether
              they're still relevant.
            </p>

            <div className="hero-actions">
              <button
                className="primary-button hero-button"
                onClick={startDemo}
              >
                Try Demo
                <ArrowRight size={19} />
              </button>

              <button
                className="secondary-button"
                onClick={() =>
                  document
                    .getElementById("features")
                    .scrollIntoView({ behavior: "smooth" })
                }
              >
                Learn more
              </button>
            </div>
          </div>

          <div className="hero-visual">
            <div className="preview-window">
              <div className="preview-header">
                <div className="preview-brand">
                  <div className="brand-icon small">
                    <FileText size={15} />
                  </div>

                  Decision Log
                </div>

                <div className="preview-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>

              <div className="preview-body">
                <p className="preview-label">
                  RECENT DECISION
                </p>

                <h3>
                  Use PostgreSQL as the primary database
                </h3>

                <p className="preview-reason">
                  PostgreSQL provides strong relational integrity
                  and works well with our Django backend.
                </p>

                <div className="preview-meta">
                  <span className="status active">
                    <span></span>
                    Active
                  </span>

                  <span>Aug 26, 2026</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="features" id="features">
          <div className="section-heading">
            <p className="eyebrow">
              SIMPLE BY DESIGN
            </p>

            <h2>
              Everything you need to understand a decision.
            </h2>
          </div>

          <div className="feature-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <Lightbulb />
              </div>

              <h3>What was decided?</h3>

              <p>
                Clearly record the decision so everyone knows
                what the team agreed on.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <FileText />
              </div>

              <h3>Why was it decided?</h3>

              <p>
                Capture the reasoning behind decisions instead
                of losing valuable context.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <Clock3 />
              </div>

              <h3>When did it happen?</h3>

              <p>
                Keep a simple timeline of decisions made
                throughout your project.
              </p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <CheckCircle2 />
              </div>

              <h3>Is it still active?</h3>

              <p>
                Quickly see which decisions are active and
                which have been replaced.
              </p>
            </div>
          </div>
        </section>

        <footer>
          <span>Decision Log</span>
          <span>
            Make decisions easier to remember.
          </span>
        </footer>
      </div>
    );
  }

  /*
   * ========================================
   * DASHBOARD
   * ========================================
   */

  return (
    <div className="app">
      <nav className="navbar">
        <div
          className="brand"
          onClick={() => setPage("landing")}
        >
          <div className="brand-icon">
            <FileText size={19} />
          </div>

          <span>Decision Log</span>
        </div>

        <button
          className="nav-button"
          onClick={openDecisionForm}
        >
          <Plus size={18} />
          New Decision
        </button>
      </nav>

      <main className="dashboard">
        <div className="dashboard-header">
          <div>
            <p className="eyebrow">
              PROJECT DECISIONS
            </p>

            <h1>Your decision history</h1>

            <p className="subtitle">
              Keep track of what your team decided and why.
            </p>
          </div>

          <div className="stats">
            <div>
              <strong>{decisions.length}</strong>
              <span>Total</span>
            </div>

            <div>
              <strong>
                {
                  decisions.filter(
                    (decision) =>
                      decision.status === "Active"
                  ).length
                }
              </strong>

              <span>Active</span>
            </div>
          </div>
        </div>

        <div className="search-box">
          <Search size={19} />

          <input
            placeholder="Search decisions..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="decision-list">
          {filteredDecisions.map((decision) => (
            <div
              className="decision-card"
              key={decision.id}
            >
              <div className="decision-card-top">
                <div className="decision-icon">
                  <Lightbulb size={20} />
                </div>

                <span
                  className={`status ${
                    decision.status === "Active"
                      ? "active"
                      : "inactive"
                  }`}
                >
                  <span></span>
                  {decision.status}
                </span>
              </div>

              <h2>{decision.title}</h2>

              <p>{decision.reason}</p>

              <div className="decision-footer">
                <span>
                  <Clock3 size={15} />
                  {decision.date}
                </span>
              </div>
            </div>
          ))}

          {filteredDecisions.length === 0 && (
            <div className="empty-state">
              <Search size={30} />

              <h3>No decisions found</h3>

              <p>
                Try a different search term.
              </p>
            </div>
          )}
        </div>
      </main>

      {/* ========================================
          GUIDED DEMO
      ======================================== */}

      {demoActive && (
        <div className="demo-overlay">
          {demoStep === 0 && (
            <DemoBubble
              title="Welcome to Decision Log 👋"
              message="Let's create your first project decision. I'll guide you through the process."
              step="1 of 4"
              nextText="Let's start"
              onNext={nextDemoStep}
              onSkip={skipDemo}
              position="center"
            />
          )}

          {demoStep === 1 && (
            <DemoBubble
              title="Create your first decision"
              message="Decisions help your team remember not just what happened, but why. Click New Decision to get started."
              step="1 of 4"
              nextText="Open form"
              onNext={nextDemoStep}
              onBack={previousDemoStep}
              onSkip={skipDemo}
              position="top-right"
              highlight=".nav-button"
            />
          )}

          {demoStep === 2 && showForm && (
            <DemoBubble
              title="What was decided?"
              message="Start by describing the actual decision your team made. For example: Use PostgreSQL as our primary database."
              step="2 of 4"
              nextText="Next"
              onNext={() => setDemoStep(3)}
              onBack={previousDemoStep}
              onSkip={skipDemo}
              position="form-title"
              highlight=".decision-title-input"
            />
          )}

          {demoStep === 3 && showForm && (
            <DemoBubble
              title="Capture the why"
              message="This is the context people often forget. Explain why your team chose this approach."
              step="3 of 4"
              nextText="Next"
              onNext={() => setDemoStep(4)}
              onBack={previousDemoStep}
              onSkip={skipDemo}
              position="form-reason"
              highlight=".decision-reason-input"
            />
          )}

          {demoStep === 4 && showForm && (
            <DemoBubble
              title="Is it still active?"
              message="Choose whether this decision is currently active or has been replaced by another decision."
              step="4 of 4"
              nextText="Next"
              onNext={() => setDemoStep(5)}
              onBack={previousDemoStep}
              onSkip={skipDemo}
              position="form-status"
              highlight=".decision-status-input"
            />
          )}

          {demoStep === 5 && showForm && (
            <DemoBubble
              title="Almost there 🎯"
              message="Everything is ready. Save the decision and you'll see it appear in your decision history."
              step="Final step"
              nextText="Save decision"
              onNext={nextDemoStep}
              onBack={previousDemoStep}
              onSkip={skipDemo}
              position="form-save"
              highlight=".save-decision-button"
            />
          )}

          {demoStep === 6 && (
            <DemoBubble
              title="Decision recorded! 🎉"
              message="Nice work! Your decision is now saved with its reasoning, date, and current status. That's the core idea behind Decision Log."
              step="Complete"
              nextText="Explore dashboard"
              onNext={nextDemoStep}
              onSkip={skipDemo}
              position="center"
              success
            />
          )}
        </div>
      )}

      {/* ========================================
          DECISION FORM
      ======================================== */}

      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <button
              className="close-button"
              onClick={() => {
                setShowForm(false);

                if (demoActive) {
                  skipDemo();
                }
              }}
            >
              <X size={20} />
            </button>

            <p className="eyebrow">
              NEW DECISION
            </p>

            <h2>Record a decision</h2>

            <p className="modal-subtitle">
              Capture what was decided and why.
            </p>

            <form
              className="decision-form"
              onSubmit={createDecision}
            >
              <label>
                What was decided?
              </label>

              <input
                className="decision-title-input"
                value={form.title}
                onChange={handleTitleChange}
                placeholder="e.g. Use React for the frontend"
              />

              <label>
                Why was it decided?
              </label>

              <textarea
                className="decision-reason-input"
                value={form.reason}
                onChange={handleReasonChange}
                placeholder="Explain the reasoning behind this decision..."
                rows="5"
              />

              <label>Status</label>

              <select
                className="decision-status-input"
                value={form.status}
                onChange={handleStatusChange}
              >
                <option>Active</option>
                <option>Superseded</option>
              </select>

              <button
                className="primary-button save-decision-button"
                type="submit"
              >
                Save Decision
                <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

/*
 * ========================================
 * DEMO BUBBLE
 * ========================================
 */

function DemoBubble({
  title,
  message,
  step,
  nextText,
  onNext,
  onBack,
  onSkip,
  position,
  highlight,
  success,
}) {
  useEffect(() => {
    if (!highlight) {
      return;
    }

    const element = document.querySelector(
      highlight
    );

    if (!element) {
      return;
    }

    element.classList.add("demo-highlight");

    return () => {
      element.classList.remove("demo-highlight");
    };
  }, [highlight]);

  return (
    <div
      className={`demo-bubble-wrapper ${position}`}
    >
      <div
        className={`demo-bubble ${
          success ? "success-bubble" : ""
        }`}
      >
        {success && (
          <div className="demo-success-icon">
            <CheckCircle2 size={23} />
          </div>
        )}

        <div className="demo-bubble-header">
          <h3>{title}</h3>
        </div>

        <p>{message}</p>

        <div className="demo-bubble-footer">
          <span className="demo-step">
            {step}
          </span>

          <div className="demo-controls">
            {onBack && (
              <button
                className="demo-back-button"
                onClick={onBack}
              >
                <ChevronLeft size={15} />
                Back
              </button>
            )}

            <button
              className="demo-next-button"
              onClick={onNext}
            >
              {nextText}
              <ArrowRight size={15} />
            </button>
          </div>
        </div>

        {!success && (
          <button
            className="demo-skip"
            onClick={onSkip}
          >
            Skip demo
          </button>
        )}
      </div>
    </div>
  );
}

export default App;