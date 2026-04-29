import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  CheckCircle, 
  Clock, 
  AlertCircle, 
  User, 
  Upload, 
  ShieldCheck, 
  ChevronRight,
  ArrowLeft,
  Search,
  Filter,
  MoreVertical,
  Bell
} from 'lucide-react';

const App = () => {
  const [view, setView] = useState('landing');
  const [currentStep, setCurrentStep] = useState(1);
  const [appealType, setAppealType] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Styling Constants
  const colors = {
    primary: '#2563eb',
    primaryHover: '#1d4ed8',
    success: '#16a34a',
    warning: '#f59e0b',
    danger: '#dc2626',
    border: '#e2e8f0',
    bg: '#f8fafc',
    textMain: '#0f172a',
    textMuted: '#64748b'
  };

  const styles = {
    app: {
      minHeight: '100vh',
      backgroundColor: colors.bg,
      color: colors.textMain,
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    nav: {
      height: '64px',
      backgroundColor: '#ffffff',
      borderBottom: `1px solid ${colors.border}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 2rem',
      position: 'sticky',
      top: 0,
      zIndex: 10
    },
    logo: {
      fontSize: '1.25rem',
      fontWeight: '800',
      color: colors.primary,
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    main: {
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '2.5rem 1rem'
    },
    card: {
      backgroundColor: '#ffffff',
      borderRadius: '12px',
      border: `1px solid ${colors.border}`,
      boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1)',
      overflow: 'hidden'
    },
    button: (variant = 'primary') => ({
      padding: '0.625rem 1.25rem',
      borderRadius: '8px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'all 0.2s',
      backgroundColor: variant === 'primary' ? colors.primary : variant === 'outline' ? 'transparent' : colors.danger,
      color: variant === 'outline' ? colors.textMuted : '#ffffff',
      border: variant === 'outline' ? `1px solid ${colors.border}` : 'none',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px'
    }),
    badge: (status) => ({
      padding: '4px 12px',
      borderRadius: '999px',
      fontSize: '0.75rem',
      fontWeight: '600',
      backgroundColor: status === 'Approved' ? '#dcfce7' : status === 'In Review' ? '#dbeafe' : '#fef3c7',
      color: status === 'Approved' ? '#166534' : status === 'In Review' ? '#1e40af' : '#92400e',
    })
  };

  const handleSubmission = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setCurrentStep(3);
    }, 1500);
  };

  const renderLanding = () => (
    <div style={styles.main}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '2.5rem', fontWeight: '900', letterSpacing: '-0.025em', marginBottom: '1rem' }}>
          Academic Appeals System
        </h1>
        <p style={{ color: colors.textMuted, fontSize: '1.125rem', maxWidth: '600px', margin: '0 auto' }}>
          An integrated platform for students and faculty to manage, review, and resolve academic disputes with full transparency.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <RoleActionCard 
          icon={<User size={32} color={colors.primary} />}
          title="Students"
          description="Log a new formal appeal, upload supporting evidence, and track adjudication progress in real-time."
          onClick={() => setView('student')}
        />
        <RoleActionCard 
          icon={<ShieldCheck size={32} color={colors.success} />}
          title="Administrators"
          description="Vet incoming applications, verify student eligibility, and manage faculty review committee assignments."
          onClick={() => setView('admin')}
        />
        <RoleActionCard 
          icon={<FileText size={32} color="#9333ea" />}
          title="Faculty Reviewers"
          description="Review anonymized case files, provide expert feedback, and cast official votes on pending resolutions."
          onClick={() => setView('reviewer')}
        />
      </div>
    </div>
  );

  const renderStudent = () => (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '2rem 1rem' }}>
      <button onClick={() => setView('landing')} style={{ background: 'none', border: 'none', color: colors.textMuted, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2rem' }}>
        <ArrowLeft size={18} /> Back to Selection
      </button>

      <div style={styles.card}>
        <div style={{ backgroundColor: colors.primary, padding: '2rem', color: 'white' }}>
          <h2 style={{ margin: 0, fontSize: '1.5rem' }}>Formal Appeal Submission</h2>
          <p style={{ margin: '4px 0 0 0', opacity: 0.8, fontSize: '0.875rem' }}>Phase {currentStep} of 3</p>
        </div>

        <div style={{ padding: '2.5rem' }}>
          {currentStep === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <h3 style={{ margin: 0 }}>Category Selection</h3>
              <div style={{ display: 'grid', gap: '1rem' }}>
                {['Grade Discrepancy', 'Extenuating Circumstances', 'Administrative Malpractice'].map(type => (
                  <button 
                    key={type}
                    onClick={() => { setAppealType(type); setCurrentStep(2); }}
                    style={{
                      padding: '1.25rem',
                      textAlign: 'left',
                      borderRadius: '12px',
                      border: `2px solid ${appealType === type ? colors.primary : colors.border}`,
                      backgroundColor: appealType === type ? '#eff6ff' : 'white',
                      cursor: 'pointer',
                      fontWeight: '600'
                    }}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div style={{ textAlign: 'center' }}>
              <h3 style={{ marginBottom: '1.5rem' }}>Document Evidence: {appealType}</h3>
              <div style={{ border: `2px dashed ${colors.border}`, padding: '4rem 2rem', borderRadius: '16px', backgroundColor: '#fcfcfc', marginBottom: '2rem' }}>
                <Upload size={48} color={colors.textMuted} style={{ marginBottom: '1rem' }} />
                <p style={{ fontWeight: '600' }}>Click or drag files to upload</p>
                <p style={{ fontSize: '0.875rem', color: colors.textMuted }}>Medical reports, graded assignments, or emails (PDF/JPEG)</p>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <button onClick={() => setCurrentStep(1)} style={styles.button('outline')}>Previous</button>
                <button onClick={handleSubmission} style={styles.button('primary')}>
                  {isSubmitting ? 'Processing...' : 'Submit Appeal'}
                </button>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div style={{ textAlign: 'center', padding: '2rem 0' }}>
              <div style={{ width: '80px', height: '80px', backgroundColor: '#dcfce7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
                <CheckCircle size={40} color={colors.success} style={{ margin: '0 auto' }} />
              </div>
              <h2 style={{ marginBottom: '0.5rem' }}>Appeal Logged</h2>
              <p style={{ color: colors.textMuted, marginBottom: '2rem' }}>Reference: <strong>#AAR-2025-0042</strong></p>
              <button onClick={() => { setView('landing'); setCurrentStep(1); }} style={{ ...styles.button('primary'), margin: '0 auto' }}>Return to Home</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderAdmin = () => (
    <div style={styles.main}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', fontWeight: '800' }}>Admin Registry</h1>
          <p style={{ color: colors.textMuted }}>Vetting and eligibility management</p>
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <div style={{ position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '10px', color: colors.textMuted }} />
            <input type="text" placeholder="Search appeals..." style={{ padding: '8px 12px 8px 36px', borderRadius: '8px', border: `1px solid ${colors.border}`, outline: 'none' }} />
          </div>
          <button style={styles.button('outline')}><Filter size={18} /> Filter</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
        <DashboardStat label="Total Active" value="54" color={colors.primary} />
        <DashboardStat label="Awaiting Vetting" value="12" color={colors.warning} />
        <DashboardStat label="In Review" value="28" color="#9333ea" />
        <DashboardStat label="Completed" value="14" color={colors.success} />
      </div>

      <div style={styles.card}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ backgroundColor: '#fcfcfc', borderBottom: `1px solid ${colors.border}` }}>
            <tr>
              {['Case ID', 'Student', 'Type', 'Submitted', 'Status', ''].map(h => (
                <th key={h} style={{ textAlign: 'left', padding: '1rem 1.5rem', fontSize: '0.75rem', fontWeight: '700', textTransform: 'uppercase', color: colors.textMuted }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              { id: '#0042', name: 'James Wilson', type: 'Grade Discrepancy', date: 'Feb 12', status: 'In Review' },
              { id: '#0041', name: 'Sarah Chen', type: 'Administrative', date: 'Feb 11', status: 'Pending Vetting' },
              { id: '#0040', name: 'Markus Roe', type: 'Medical', date: 'Feb 10', status: 'Approved' },
            ].map((row, i) => (
              <tr key={i} style={{ borderBottom: i < 2 ? `1px solid ${colors.border}` : 'none' }}>
                <td style={{ padding: '1.25rem 1.5rem', fontWeight: '600' }}>{row.id}</td>
                <td style={{ padding: '1.25rem 1.5rem' }}>{row.name}</td>
                <td style={{ padding: '1.25rem 1.5rem', fontSize: '0.875rem' }}>{row.type}</td>
                <td style={{ padding: '1.25rem 1.5rem', color: colors.textMuted, fontSize: '0.875rem' }}>{row.date}</td>
                <td style={{ padding: '1.25rem 1.5rem' }}>
                  <span style={styles.badge(row.status)}>{row.status}</span>
                </td>
                <td style={{ padding: '1.25rem 1.5rem', textAlign: 'right' }}>
                  <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: colors.textMuted }}><MoreVertical size={18} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderReviewer = () => (
    <div style={{ ...styles.main, maxWidth: '900px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <h2 style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><FileText color="#9333ea" /> Case Evaluation Panel</h2>
        <button onClick={() => setView('landing')} style={styles.button('outline')}>Close Case</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ ...styles.card, padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
              <span style={{ fontSize: '0.75rem', fontWeight: '800', color: colors.primary, textTransform: 'uppercase' }}>Evidence Portfolio #0042</span>
              <span style={{ fontSize: '0.75rem', color: colors.danger, fontWeight: '700' }}>2 Days Remaining</span>
            </div>
            <h3 style={{ marginBottom: '1rem' }}>Grade Discrepancy: CS50 Final Project</h3>
            <p style={{ color: colors.textMuted, lineHeight: '1.6', fontSize: '0.9375rem', marginBottom: '1.5rem' }}>
              "The student argues that the rubric for the 'Asynchronous Logic' section was applied inconsistently compared to peer submissions. Specifically, they cite a lack of feedback on code optimization points which resulted in a 15% reduction."
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div style={{ padding: '1rem', border: `1px solid ${colors.border}`, borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FileText size={20} color={colors.textMuted} />
                <span style={{ fontSize: '0.8125rem', fontWeight: '500' }}>Project_Rubric.pdf</span>
              </div>
              <div style={{ padding: '1rem', border: `1px solid ${colors.border}`, borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FileText size={20} color={colors.textMuted} />
                <span style={{ fontSize: '0.8125rem', fontWeight: '500' }}>Student_Code.zip</span>
              </div>
            </div>
          </div>

          <div style={{ ...styles.card, padding: '2rem' }}>
            <h4 style={{ marginBottom: '1rem' }}>Faculty Determination</h4>
            <textarea 
              placeholder="State your technical grounds for approval or rejection..."
              style={{ width: '100%', minHeight: '150px', padding: '1rem', borderRadius: '8px', border: `1px solid ${colors.border}`, marginBottom: '1.5rem', outline: 'none', resize: 'vertical' }}
            />
            <div style={{ display: 'flex', gap: '1rem' }}>
              <button style={{ ...styles.button('primary'), flex: 1, backgroundColor: colors.success }}>Endorse Appeal</button>
              <button style={{ ...styles.button('primary'), flex: 1, backgroundColor: colors.danger }}>Dismiss Case</button>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ ...styles.card, padding: '1.5rem' }}>
            <h4 style={{ marginBottom: '1rem', fontSize: '0.875rem' }}>Review Committee</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <CommitteeMember name="Dr. Aris Thorne" status="Voted" />
              <CommitteeMember name="Prof. L. Miller" status="Pending" />
              <CommitteeMember name="You" status="Reviewing" />
            </div>
          </div>
          <div style={{ ...styles.card, padding: '1.5rem', backgroundColor: '#fff7ed', border: '1px solid #fed7aa' }}>
            <h4 style={{ color: '#9a3412', marginBottom: '0.5rem', fontSize: '0.875rem' }}>Policy Reminder</h4>
            <p style={{ fontSize: '0.8125rem', color: '#c2410c', lineHeight: '1.4' }}>
              Adjudication must be based strictly on documented grading rubrics and verified IT logs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div style={styles.app}>
      <nav style={styles.nav}>
        <div style={styles.logo}>
          <div style={{ width: '32px', height: '32px', backgroundColor: colors.primary, borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '14px', fontWeight: '900' }}>A</div>
          AARRS Portal
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <Bell size={20} color={colors.textMuted} style={{ cursor: 'pointer' }} />
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ textAlign: 'right' }}>
              <p style={{ margin: 0, fontSize: '0.8125rem', fontWeight: '700' }}>Academic Registry</p>
              <p style={{ margin: 0, fontSize: '0.75rem', color: colors.textMuted }}>Session ID: 4821</p>
            </div>
            <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#cbd5e1', border: `2px solid #fff` }}></div>
          </div>
        </div>
      </nav>

      <main>
        {view === 'landing' && renderLanding()}
        {view === 'student' && renderStudent()}
        {view === 'admin' && renderAdmin()}
        {view === 'reviewer' && renderReviewer()}
      </main>
    </div>
  );
};

// Sub-components
const RoleActionCard = ({ icon, title, description, onClick }) => {
  const [hover, setHover] = useState(false);
  
  return (
    <div 
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{ 
        backgroundColor: 'white', 
        padding: '2.5rem', 
        borderRadius: '20px', 
        border: '1px solid #e2e8f0', 
        cursor: 'pointer', 
        transition: 'transform 0.2s, box-shadow 0.2s',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.25rem',
        transform: hover ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hover ? '0 12px 24px -10px rgba(0,0,0,0.1)' : 'none'
      }}
    >
      <div style={{ marginBottom: '0.5rem' }}>{icon}</div>
      <h3 style={{ fontSize: '1.5rem', fontWeight: '700', margin: 0 }}>{title}</h3>
      <p style={{ color: '#64748b', fontSize: '0.9375rem', lineHeight: '1.6', margin: 0 }}>{description}</p>
      <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', color: '#2563eb', fontWeight: '700', fontSize: '0.875rem' }}>
        Enter Portal <ChevronRight size={16} />
      </div>
    </div>
  );
};

const DashboardStat = ({ label, value, color }) => (
  <div style={{ backgroundColor: 'white', padding: '1.5rem', borderRadius: '12px', border: '1px solid #e2e8f0' }}>
    <p style={{ margin: '0 0 4px 0', fontSize: '0.75rem', fontWeight: '700', color: '#64748b', textTransform: 'uppercase' }}>{label}</p>
    <p style={{ margin: 0, fontSize: '1.75rem', fontWeight: '800', color: color }}>{value}</p>
  </div>
);

const CommitteeMember = ({ name, status }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <span style={{ fontSize: '0.8125rem', fontWeight: '500' }}>{name}</span>
    <span style={{ fontSize: '0.75rem', color: status === 'Voted' ? '#16a34a' : status === 'Pending' ? '#94a3b8' : '#2563eb', fontWeight: '600' }}>{status}</span>
  </div>
);

export default App;