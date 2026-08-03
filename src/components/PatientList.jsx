export default function PatientList({ patients = [], activePatientName }) {
  return (
    <aside className="patients-card">
      <div className="patients-card__header">
        <h2 className="card-title">Patients</h2>
        <button className="icon-btn" aria-label="Search patients">
          <img src="/assets/search_FILL0_wght300_GRAD0_opsz24.svg" alt="Search" width="18" height="18" />
        </button>
      </div>

      <div className="patients-card__scroll">
        {patients.map((patient) => (
          <div
            key={patient.name}
            className={`patient-row${patient.name === activePatientName ? ' patient-row--active' : ''}`}
          >
            <div className="patient-row__left">
              <img
                className="patient-row__avatar"
                src={patient.profile_picture}
                alt={patient.name}
              />
              <div>
                <div className="patient-row__name">{patient.name}</div>
                <div className="patient-row__meta">
                  {patient.gender}, {patient.age}
                </div>
              </div>
            </div>
            <button className="icon-btn" aria-label={`Options for ${patient.name}`}>
              <img src="/assets/more_horiz_FILL0_wght300_GRAD0_opsz24.svg" alt="" width="18" height="4" />
            </button>
          </div>
        ))}
      </div>
    </aside>
  );
}
