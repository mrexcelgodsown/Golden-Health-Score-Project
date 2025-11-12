// pages/index.js
export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-r from-green-400 to-blue-500 flex flex-col justify-center items-center text-white p-4">
      
      <section className="text-center animate-fadeIn">
        <h1 className="text-5xl md:text-6xl font-bold mb-4 drop-shadow-lg">
          Golden Health Score Portfolio
        </h1>
        <p className="text-xl md:text-2xl mb-8 drop-shadow">
          Interactive Health & Sustainability Dashboards for Data-Driven Insights
        </p>
        <a
          href="https://share.streamlit.io/mrexcelgodsown/golden-health-score/main/dashboard/app.py"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white text-green-600 font-semibold px-6 py-3 rounded-lg shadow-lg hover:bg-green-100 transition duration-300"
        >
          View Dashboard
        </a>
      </section>

      <section className="mt-16 grid md:grid-cols-3 gap-8 w-full max-w-5xl animate-slideUp">
        <div className="bg-white text-gray-800 p-6 rounded-xl shadow-lg hover:scale-105 transform transition duration-300">
          <h2 className="font-bold text-2xl mb-2">Health Scoring</h2>
          <p>Compute nutrient-based health scores for over 1M products.</p>
        </div>
        <div className="bg-white text-gray-800 p-6 rounded-xl shadow-lg hover:scale-105 transform transition duration-300">
          <h2 className="font-bold text-2xl mb-2">Sustainability Metrics</h2>
          <p>Analyze environmental impact of food products with predictive insights.</p>
        </div>
        <div className="bg-white text-gray-800 p-6 rounded-xl shadow-lg hover:scale-105 transform transition duration-300">
          <h2 className="font-bold text-2xl mb-2">Interactive Dashboards</h2>
          <p>Filter, visualize, and explore health and sustainability data in real time.</p>
        </div>
      </section>

    </main>
  )
}
