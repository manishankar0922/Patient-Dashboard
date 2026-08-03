import { useState, useEffect } from 'react';
import { fetchPatients, findJessicaTaylor } from './services/patientApi';
import Header from './components/Header';
import PatientList from './components/PatientList';
import DiagnosisHistory from './components/DiagnosisHistory';
import DiagnosticList from './components/DiagnosticList';
import PatientProfile from './components/PatientProfile';
import LabResults from './components/LabResults';

export default function App() {
  const [patients, setPatients] = useState([]);
  const [jessica, setJessica] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPatients()
      .then((data) => {
        setPatients(data);
        setJessica(findJessicaTaylor(data));
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="loading-screen">
        <p>Loading patient data…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-screen">
        <h2>Unable to load dashboard</h2>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <>
      <Header />

      <main className="dashboard">
        {/* Left Column */}
        <PatientList patients={patients} activePatientName="Jessica Taylor" />

        {/* Center Column */}
        <div className="center-column">
          <DiagnosisHistory diagnosisHistory={jessica?.diagnosis_history || []} />
          <DiagnosticList diagnosticList={jessica?.diagnostic_list || []} />
        </div>

        {/* Right Column */}
        <div className="right-column">
          <PatientProfile patient={jessica} />
          <LabResults labResults={jessica?.lab_results || []} />
        </div>
      </main>
    </>
  );
}
