function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
}

export default function PatientProfile({ patient }) {
  if (!patient) return null;

  const genderIcon = patient.gender === 'Female' 
    ? '/assets/FemaleIcon.svg' 
    : '/assets/MaleIcon.svg';

  return (
    <aside className="profile-card">
      <img
        className="profile-card__avatar"
        src={patient.profile_picture}
        alt={patient.name}
      />
      <h2 className="profile-card__name">{patient.name}</h2>

      <div className="profile-card__info-list">
        
        <div className="profile-info">
          <img className="profile-info__icon" src="/assets/BirthIcon.svg" alt="DOB icon" />
          <div>
            <div className="profile-info__label">Date Of Birth</div>
            <div className="profile-info__value">{formatDate(patient.date_of_birth)}</div>
          </div>
        </div>

        <div className="profile-info">
          <img className="profile-info__icon" src={genderIcon} alt="Gender icon" />
          <div>
            <div className="profile-info__label">Gender</div>
            <div className="profile-info__value">{patient.gender}</div>
          </div>
        </div>

        <div className="profile-info">
          <img className="profile-info__icon" src="/assets/PhoneIcon.svg" alt="Phone icon" />
          <div>
            <div className="profile-info__label">Contact Info.</div>
            <div className="profile-info__value">{patient.phone_number}</div>
          </div>
        </div>

        <div className="profile-info">
          <img className="profile-info__icon" src="/assets/PhoneIcon.svg" alt="Emergency phone icon" />
          <div>
            <div className="profile-info__label">Emergency Contacts</div>
            <div className="profile-info__value">{patient.emergency_contact}</div>
          </div>
        </div>

        <div className="profile-info">
          <img className="profile-info__icon" src="/assets/InsuranceIcon.svg" alt="Insurance icon" />
          <div>
            <div className="profile-info__label">Insurance Provider</div>
            <div className="profile-info__value">{patient.insurance_type}</div>
          </div>
        </div>

      </div>

      <button className="profile-card__btn">Show All Information</button>
    </aside>
  );
}
