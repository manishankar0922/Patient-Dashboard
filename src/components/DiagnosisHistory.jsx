import BloodPressureChart from './BloodPressureChart';
import VitalCard from './VitalCard';

function getStatusIcon(levels) {
  if (!levels) return null;
  if (levels.includes('Higher')) return '/assets/ArrowUp.svg';
  if (levels.includes('Lower')) return '/assets/ArrowDown.svg';
  return null;
}

export default function DiagnosisHistory({ diagnosisHistory = [] }) {
  const latest = diagnosisHistory[0];

  const respiratory = latest?.respiratory_rate;
  const temperature = latest?.temperature;
  const heartRate = latest?.heart_rate;

  return (
    <section className="diagnosis-card">
      <h2 className="card-title diagnosis-card__title">Diagnosis History</h2>

      <BloodPressureChart diagnosisHistory={diagnosisHistory} />

      <div className="vital-cards">
        <VitalCard
          icon="/assets/respiratory rate.svg"
          variant="respiratory"
          label="Respiratory Rate"
          value={respiratory ? `${respiratory.value} bpm` : '— bpm'}
          status={respiratory?.levels ?? 'Normal'}
          statusIcon={getStatusIcon(respiratory?.levels)}
        />
        <VitalCard
          icon="/assets/temperature.svg"
          variant="temperature"
          label="Temperature"
          value={temperature ? `${temperature.value}°F` : '—°F'}
          status={temperature?.levels ?? 'Normal'}
          statusIcon={getStatusIcon(temperature?.levels)}
        />
        <VitalCard
          icon="/assets/HeartBPM.svg"
          variant="heart"
          label="Heart Rate"
          value={heartRate ? `${heartRate.value} bpm` : '— bpm'}
          status={heartRate?.levels ?? 'Normal'}
          statusIcon={getStatusIcon(heartRate?.levels)}
        />
      </div>
    </section>
  );
}
