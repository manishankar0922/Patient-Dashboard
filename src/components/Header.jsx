export default function Header() {
  return (
    <header className="header">
      <div className="header__logo">
        <img src="/assets/TestLogo.svg" alt="Tech.Care" />
      </div>

      <nav>
        <ul className="header__nav">
          <li>
            <a className="header__nav-item" href="#overview">
              <img src="/assets/home_FILL0_wght300_GRAD0_opsz24.svg" alt="" width="17" height="17" />
              Overview
            </a>
          </li>
          <li>
            <a className="header__nav-item header__nav-item--active" href="#patients">
              <img src="/assets/group_FILL0_wght300_GRAD0_opsz24.svg" alt="" width="20" height="17" />
              Patients
            </a>
          </li>
          <li>
            <a className="header__nav-item" href="#schedule">
              <img src="/assets/calendar_today_FILL0_wght300_GRAD0_opsz24.svg" alt="" width="16" height="17" />
              Schedule
            </a>
          </li>
          <li>
            <a className="header__nav-item" href="#message">
              <img src="/assets/chat_bubble_FILL0_wght300_GRAD0_opsz24.svg" alt="" width="19" height="17" />
              Message
            </a>
          </li>
          <li>
            <a className="header__nav-item" href="#transactions">
              <img src="/assets/credit_card_FILL0_wght300_GRAD0_opsz24.svg" alt="" width="20" height="17" />
              Transactions
            </a>
          </li>
        </ul>
      </nav>

      <div className="header__profile">
        <div className="header__doctor">
          <img
            className="header__doctor-avatar"
            src="/assets/senior-woman-doctor-and-portrait-smile-for-health-2023-11-27-05-18-16-utc.png"
            alt="Dr. Jose Simmons"
          />
          <div className="header__doctor-info">
            <span className="header__doctor-name">Dr. Jose Simmons</span>
            <span className="header__doctor-title">General Practitioner</span>
          </div>
        </div>
        <div className="header__actions">
          <button className="icon-btn" aria-label="Settings">
            <img src="/assets/settings_FILL0_wght300_GRAD0_opsz24.svg" alt="" width="19" height="20" />
          </button>
          <button className="icon-btn" aria-label="More options">
            <img src="/assets/more_vert_FILL0_wght300_GRAD0_opsz24.svg" alt="" width="4" height="18" />
          </button>
        </div>
      </div>
    </header>
  );
}
