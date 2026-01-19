import './Navbar.css';

function Navbar({ activeTab, onTabChange }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">🏜️ Dune Imperium</div>
        <div className="navbar-tabs">
          <button
            className={`nav-tab ${activeTab === 'randomizer' ? 'active' : ''}`}
            onClick={() => onTabChange('randomizer')}
          >
            Leader Randomizer
          </button>
          <button
            className={`nav-tab ${activeTab === 'cardList' ? 'active' : ''}`}
            onClick={() => onTabChange('cardList')}
          >
            Card List
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
