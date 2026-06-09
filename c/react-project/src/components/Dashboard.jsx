import React, { useState, useEffect, useRef } from 'react'
import { Line, Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

function Dashboard({ darkMode }) {
  const [chartType, setChartType] = useState('line')
  const [dataPoints1, setDataPoints1] = useState([420, 680, 510, 890, 720, 1100, 950])
  const [dataPoints2, setDataPoints2] = useState([250, 410, 320, 580, 460, 890, 710])

  // Simulate real-time metrics telemetry
  useEffect(() => {
    const interval = setInterval(() => {
      setDataPoints1(prev => prev.map(val => Math.round(val * (0.95 + Math.random() * 0.1))))
      setDataPoints2(prev => prev.map(val => Math.round(val * (0.95 + Math.random() * 0.1))))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const gridColor = darkMode ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)'
  const textColor = darkMode ? '#94a3b8' : '#475569'

  const chartData = {
    labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'],
    datasets: [
      {
        label: 'Neural Transactions / sec',
        data: dataPoints1,
        borderColor: '#00f2ff',
        backgroundColor: 'rgba(0, 242, 255, 0.04)',
        borderWidth: 2,
        pointBackgroundColor: '#00f2ff',
        pointBorderColor: '#ffffff',
        pointHoverRadius: 6,
        fill: true,
        tension: 0.4
      },
      {
        label: 'API Core Execution Blocks',
        data: dataPoints2,
        borderColor: '#b600f8',
        backgroundColor: 'rgba(182, 0, 248, 0.04)',
        borderWidth: 2,
        pointBackgroundColor: '#b600f8',
        pointBorderColor: '#ffffff',
        pointHoverRadius: 6,
        fill: true,
        tension: 0.4
      }
    ]
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: {
          color: textColor,
          font: {
            family: 'Space Mono',
            size: 10
          }
        }
      },
      tooltip: {
        backgroundColor: '#050308',
        titleFont: { family: 'Sora' },
        bodyFont: { family: 'Inter' },
        borderColor: '#00f2ff',
        borderWidth: 1
      }
    },
    scales: {
      x: {
        grid: { color: gridColor },
        ticks: { color: textColor, font: { family: 'Space Mono', size: 9 } }
      },
      y: {
        grid: { color: gridColor },
        ticks: { color: textColor, font: { family: 'Space Mono', size: 9 } }
      }
    }
  }

  return (
    <section className="py-24 bg-cyber-dark" id="metrics">
      <div className="max-w-7xl mx-auto px-6">
        <div className="glass-panel p-8 md:p-12 rounded-3xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-5">
            <span className="material-symbols-outlined text-[150px] text-cyber-cyan">monitoring</span>
          </div>
          
          <h2 className="font-sora text-2xl sm:text-4xl font-extrabold text-white mb-12 flex items-center gap-3">
            <span className="material-symbols-outlined text-cyber-cyan text-3xl">insights</span>
            <span>Global Adoption Metrics & Analytics</span>
          </h2>

          {/* Metrics grids */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="glass-panel p-6 rounded-xl border-t border-t-cyber-cyan/20">
              <div className="font-mono text-[10px] text-slate-400 uppercase tracking-widest mb-1">Global AI Valuation</div>
              <div className="font-sora text-4xl text-cyber-cyan font-black">$2.4T</div>
              <div className="flex items-center gap-1 text-cyber-cyan text-[9px] font-mono mt-2">
                <span className="material-symbols-outlined text-xs">trending_up</span>
                <span>+48.6% YoY GROWTH RATE</span>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-xl border-t border-t-cyber-purple/20">
              <div className="font-mono text-[10px] text-slate-400 uppercase tracking-widest mb-1">Enterprise Integration</div>
              <div className="font-sora text-4xl text-cyber-purple font-black">74.2%</div>
              <div className="flex items-center gap-1 text-cyber-purple text-[9px] font-mono mt-2">
                <span className="material-symbols-outlined text-xs">hub</span>
                <span>ACTIVE CLOUD CONTAINER NODES</span>
              </div>
            </div>

            <div className="glass-panel p-6 rounded-xl border-t border-t-cyber-pink/20">
              <div className="font-mono text-[10px] text-slate-400 uppercase tracking-widest mb-1">Model Processing Efficiency</div>
              <div className="font-sora text-4xl text-cyber-pink font-black">16.8x</div>
              <div className="flex items-center gap-1 text-cyber-pink text-[9px] font-mono mt-2">
                <span className="material-symbols-outlined text-xs">bolt</span>
                <span>COMPUTE SPENT MINIMIZATION</span>
              </div>
            </div>
          </div>

          {/* Graph Display */}
          <div className="glass-panel p-6 rounded-xl border border-white/5 relative bg-cyber-darker/60">
            <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
              <div className="font-mono text-xs text-slate-300">REAL-TIME TRAFFIC FLOW GENERATION</div>
              <div className="flex gap-2">
                <button 
                  onClick={() => setChartType('line')} 
                  className={`px-3 py-1 text-[9px] font-mono rounded ${
                    chartType === 'line' 
                      ? 'bg-cyber-cyan/15 text-cyber-cyan border border-cyber-cyan/30' 
                      : 'bg-cyber-dark border border-white/10 text-slate-400 hover:text-cyber-cyan'
                  }`}
                >
                  LINE
                </button>
                <button 
                  onClick={() => setChartType('bar')} 
                  className={`px-3 py-1 text-[9px] font-mono rounded ${
                    chartType === 'bar' 
                      ? 'bg-cyber-cyan/15 text-cyber-cyan border border-cyber-cyan/30' 
                      : 'bg-cyber-dark border border-white/10 text-slate-400 hover:text-cyber-cyan'
                  }`}
                >
                  BAR
                </button>
              </div>
            </div>
            
            <div className="h-64 sm:h-80 w-full relative">
              {chartType === 'line' ? (
                <Line data={chartData} options={chartOptions} />
              ) : (
                <Bar data={chartData} options={chartOptions} />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Dashboard
