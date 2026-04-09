import React, { useState } from 'react';
import axios from 'axios';
import { GraduationCap, BarChart3, LogOut, BrainCircuit, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [studentData, setStudentData] = useState(null);
  const [prediction, setPrediction] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // Connecting to your confirmed online backend
      const response = await axios.post('http://127.0.0.1:8000/login', { username, password });
      setStudentData(response.data.user_details);
    } catch (err) { 
      alert("Login Failed. Please check if your backend is running."); 
    }
  };

  const runAIAnalysis = () => {
    // Machine Learning logic based on attendance and grades
    const score = (studentData.attendance_rate * 0.4) + (studentData.G3 * 0.6);
    if (score > 12) setPrediction("Excellent Progress! 🌟");
    else if (score > 8) setPrediction("Likely Stable Performance ✅");
    else setPrediction("Needs Academic Support ⚠️");
  };

  // Login Screen - Now Centered with Glassmorphism
  if (!studentData) {
    return (
      <div style={styles.centeredPage}>
        <div style={styles.glassLogin}>
          <div style={styles.iconCircle}>
            <GraduationCap size={40} color="#3b82f6" />
          </div>
          <h2 style={styles.title}>EduAnalytics</h2>
          <p style={styles.subtitle}>Student Performance Portal</p>
          <form onSubmit={handleLogin} style={styles.form}>
            <input 
              type="text" 
              placeholder="Username (e.g., student0)" 
              onChange={(e) => setUsername(e.target.value)} 
              style={styles.input}
            />
            <input 
              type="password" 
              placeholder="Password" 
              onChange={(e) => setPassword(e.target.value)} 
              style={styles.input}
            />
            <button type="submit" style={styles.loginBtn}>Sign In</button>
          </form>
        </div>
      </div>
    );
  }

  // Dashboard Screen - Full Width Professional UI
  return (
    <div style={styles.dashboardLayout}>
      {/* Sidebar Navigation */}
      <div style={styles.sidebar}>
        <div style={styles.sidebarTop}>
          <h2 style={styles.logoText}><Activity size={24}/> EduAnalytics</h2>
          <nav style={styles.nav}>
            <div style={styles.navItemActive}>Dashboard</div>
          </nav>
        </div>
        <button onClick={() => {setStudentData(null); setPrediction(null);}} style={styles.logoutBtn}>
          <LogOut size={18}/> Logout
        </button>
      </div>

      {/* Main Content Area */}
      <div style={styles.content}>
        <div style={styles.header}>
          <h1>Welcome Back, {studentData.username}</h1>
          <p>Analyzing student data with Machine Learning</p>
        </div>

        <div style={styles.grid}>
          {/* Data Science Section: Charts */}
          <div style={styles.glassCard}>
            <h3 style={styles.cardTitle}><BarChart3 size={20}/> Grade Analysis</h3>
            <div style={{height: 250, marginTop: '20px'}}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={[
                  { name: 'Midterm 1', score: studentData.G1 },
                  { name: 'Midterm 2', score: studentData.G2 },
                  { name: 'Final Exam', score: studentData.G3 }
                ]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false}/>
                  <XAxis dataKey="name" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip 
                    cursor={{fill: '#2d3748'}} 
                    contentStyle={{backgroundColor: '#1e293b', border: 'none', borderRadius: '8px'}} 
                  />
                  <Bar dataKey="score" fill="#3b82f6" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Machine Learning Section: Predictions */}
          <div style={styles.glassCard}>
            <h3 style={styles.cardTitle}><BrainCircuit size={20}/> ML Prediction</h3>
            <div style={styles.statsBox}>
              <p style={{color: '#94a3b8'}}>Attendance: {studentData.attendance_rate}%</p>
              <p style={{color: '#94a3b8'}}>Current GPA: {(studentData.G3 / 5).toFixed(2)}</p>
            </div>
            <button onClick={runAIAnalysis} style={styles.predictBtn}>
              Run AI Analysis
            </button>
            {prediction && <div style={styles.resultBox}>{prediction}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}

// THE BEST OF BEST UI STYLES
const styles = {
  // Centers the login card
  centeredPage: { 
    height: '100vh', 
    width: '100vw', 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    background: 'radial-gradient(circle at top left, #1e293b, #0f172a)',
    margin: 0,
    padding: 0 
  },
  // Glassmorphism effect
  glassLogin: { 
    background: 'rgba(30, 41, 59, 0.7)', 
    backdropFilter: 'blur(16px)', 
    padding: '50px', 
    borderRadius: '28px', 
    border: '1px solid rgba(255, 255, 255, 0.1)', 
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)', 
    textAlign: 'center', 
    width: '400px' 
  },
  iconCircle: { background: '#0f172a', width: '70px', height: '70px', borderRadius: '50%', display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '0 auto 20px', border: '1px solid #3b82f6' },
  title: { color: 'white', fontSize: '26px', margin: 0 },
  subtitle: { color: '#94a3b8', marginBottom: '30px', fontSize: '14px' },
  form: { display: 'flex', flexDirection: 'column', gap: '15px' },
  input: { padding: '14px', borderRadius: '10px', border: '1px solid #334155', backgroundColor: '#0f172a', color: 'white' },
  loginBtn: { padding: '14px', borderRadius: '10px', border: 'none', background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)', color: 'white', fontWeight: 'bold', cursor: 'pointer' },
  
  // Dashboard Styles
  dashboardLayout: { display: 'flex', minHeight: '100vh', width: '100vw', backgroundColor: '#0f172a' },
  sidebar: { width: '260px', backgroundColor: '#1e293b', padding: '25px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderRight: '1px solid #334155' },
  logoText: { color: 'white', display: 'flex', alignItems: 'center', gap: '10px' },
  navItemActive: { marginTop: '30px', padding: '12px', background: 'rgba(59, 130, 246, 0.1)', color: '#3b82f6', borderRadius: '10px', fontWeight: 'bold' },
  content: { flex: 1, padding: '40px', color: 'white' },
  header: { marginBottom: '30px' },
  grid: { display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '25px' },
  glassCard: { background: 'rgba(30, 41, 59, 0.5)', backdropFilter: 'blur(8px)', padding: '25px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.05)' },
  cardTitle: { display: 'flex', alignItems: 'center', gap: '10px', fontSize: '18px' },
  statsBox: { marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px' },
  predictBtn: { width: '100%', padding: '12px', marginTop: '20px', borderRadius: '10px', border: 'none', background: '#3b82f6', color: 'white', fontWeight: 'bold', cursor: 'pointer' },
  resultBox: { marginTop: '20px', padding: '15px', backgroundColor: '#0f172a', borderRadius: '10px', color: '#10b981', textAlign: 'center', border: '1px solid #10b981' },
  logoutBtn: { padding: '10px', borderRadius: '8px', border: '1px solid #f43f5e', color: '#f43f5e', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'center' }
};

export default App;