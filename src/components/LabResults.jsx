export default function LabResults({ labResults = [] }) {
  return (
    <aside className="lab-card">
      <h2 className="card-title lab-card__title">Lab Results</h2>
      <div className="lab-card__scroll">
        {labResults.map((result) => (
          <div key={result} className="lab-item">
            <span className="lab-item__name">{result}</span>
            <button className="icon-btn" aria-label={`Download ${result}`}>
              <img src="/assets/download_FILL0_wght300_GRAD0_opsz24 (1).svg" alt="Download" width="20" height="20" />
            </button>
          </div>
        ))}
      </div>
    </aside>
  );
}
