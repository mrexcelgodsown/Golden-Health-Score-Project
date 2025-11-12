// pages/index.js
export default function Home() {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'sans-serif' }}>
      <h1>Golden Health Score Portfolio</h1>
      <p>Welcome to my data science portfolio project!</p>
      <p>
        View my interactive Health Scoring Dashboard below:
      </p>
      <p>
        <a 
          href="https://share.streamlit.io/mrexcelgodsown/golden-health-score/main/dashboard/app.py" 
          target="_blank" 
          rel="noopener noreferrer"
          style={{ color: '#0070f3', textDecoration: 'underline' }}
        >
          Open Health Scoring Dashboard
        </a>
      </p>
    </div>
  );
}
