export default function VitalCard({ icon, variant, label, value, status, statusIcon }) {
  return (
    <div className={`vital-card vital-card--${variant}`}>
      <img className="vital-card__icon" src={icon} alt={label} />
      <div>
        <div className="vital-card__label">{label}</div>
        <div className="vital-card__value">{value}</div>
      </div>
      <div className="vital-card__status">
        {statusIcon && <img src={statusIcon} alt="" />}
        <span>{status}</span>
      </div>
    </div>
  );
}
