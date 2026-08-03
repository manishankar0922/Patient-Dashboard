import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler
);

function getArrowIcon(levels) {
  if (!levels) return null;
  if (levels.includes('Higher')) return '/assets/ArrowUp.svg';
  if (levels.includes('Lower')) return '/assets/ArrowDown.svg';
  return null;
}

export default function BloodPressureChart({ diagnosisHistory = [] }) {
  const recentSix = diagnosisHistory.slice(0, 6).reverse();

  const labels = recentSix.map(
    (record) => `${record.month.slice(0, 3)}, ${record.year}`
  );

  const systolicData = recentSix.map((r) => r.blood_pressure.systolic.value);
  const diastolicData = recentSix.map((r) => r.blood_pressure.diastolic.value);

  const latest = diagnosisHistory[0];
  const latestSystolic = latest?.blood_pressure?.systolic;
  const latestDiastolic = latest?.blood_pressure?.diastolic;

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Systolic',
        data: systolicData,
        borderColor: '#E66FD2',
        backgroundColor: 'rgba(230, 111, 210, 0.08)',
        tension: 0.4,
        pointBackgroundColor: '#E66FD2',
        pointBorderColor: '#FFFFFF',
        pointBorderWidth: 2,
        pointRadius: 7,
        pointHoverRadius: 9,
        fill: false,
      },
      {
        label: 'Diastolic',
        data: diastolicData,
        borderColor: '#8C6FE6',
        backgroundColor: 'rgba(140, 111, 230, 0.08)',
        tension: 0.4,
        pointBackgroundColor: '#8C6FE6',
        pointBorderColor: '#FFFFFF',
        pointBorderWidth: 2,
        pointRadius: 7,
        pointHoverRadius: 9,
        fill: false,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        mode: 'index',
        intersect: false,
        backgroundColor: '#FFFFFF',
        titleColor: '#072635',
        bodyColor: '#072635',
        borderColor: '#CBC8D4',
        borderWidth: 1,
        padding: 10,
        titleFont: { family: 'Manrope' },
        bodyFont: { family: 'Manrope' },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: {
          color: '#072635',
          font: { family: 'Manrope', size: 12 },
        },
      },
      y: {
        min: 60,
        max: 180,
        ticks: {
          stepSize: 20,
          color: '#072635',
          font: { family: 'Manrope', size: 12 },
        },
        grid: {
          color: '#CBC8D4',
        },
        border: { display: false },
      },
    },
  };

  const systolicArrow = getArrowIcon(latestSystolic?.levels);
  const diastolicArrow = getArrowIcon(latestDiastolic?.levels);

  return (
    <div className="bp-chart">
      <div className="bp-chart__main">
        <div className="bp-chart__header">
          <h3 className="section-title">Blood Pressure</h3>
          <div className="bp-chart__timeframe">
            <span>Last 6 months</span>
            <img src="/assets/expand_more_FILL0_wght300_GRAD0_opsz24.svg" alt="" width="11" height="6" />
          </div>
        </div>
        <div className="bp-chart__canvas">
          <Line data={chartData} options={chartOptions} />
        </div>
      </div>

      <div className="bp-chart__sidebar">
        {/* Systolic */}
        <div className="bp-stat">
          <div className="bp-stat__header">
            <span className="bp-stat__dot bp-stat__dot--systolic"></span>
            <span className="bp-stat__label">Systolic</span>
          </div>
          <div className="bp-stat__value">{latestSystolic?.value ?? '—'}</div>
          <div className="bp-stat__level">
            {systolicArrow && <img src={systolicArrow} alt="" />}
            <span>{latestSystolic?.levels ?? 'Normal'}</span>
          </div>
        </div>

        <hr className="bp-stat__divider" />

        {/* Diastolic */}
        <div className="bp-stat">
          <div className="bp-stat__header">
            <span className="bp-stat__dot bp-stat__dot--diastolic"></span>
            <span className="bp-stat__label">Diastolic</span>
          </div>
          <div className="bp-stat__value">{latestDiastolic?.value ?? '—'}</div>
          <div className="bp-stat__level">
            {diastolicArrow && <img src={diastolicArrow} alt="" />}
            <span>{latestDiastolic?.levels ?? 'Normal'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
