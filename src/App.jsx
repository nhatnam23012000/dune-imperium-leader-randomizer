import { useState } from 'react'
import './App.css'
import CardList from './components/CardList'
import Navbar from './components/Navbar'

function App() {
  const [activeTab, setActiveTab] = useState('randomizer')
  // Dune Imperium Leaders - you can customize this list
  const allLeaders = [
    '"Princess" Yuna Moritani',
    'Archduke Armand Ecaz',
    'Tessia Vernius',
    'Viscount Hundro Moritani',
    'Ilesa Ecaz',
    'Lady Margot Fenring',
    'Prince Rhombur Vernius',
    'Countess Ariana Thorvald',
    'Paul Atreides',
    'Earl Memnon Thorvald',
    'Baron Vladimir Harkonnen',
    'Glossu "The Beast" Rabban',
    'Helena Richese',
    'Count Ilban Richese',
    'Duke Leto Atreides',
    'Shaddam Corrino IV',
    'Duncan Idaho',
    'Lady Jessica',
    'Kota Odax of Ix',
    'Steersman Y\'Rkoon',
    'Chani',
    'Staban Tuek',
    'Lady Amber Metulli',
    'Piter De Vries',
    'Liet Kynes',
    'Count Hasimir Fenring',
    'Esmar Tuek',
    'Gaius Helen Mohiam',
    'Gurney Halleck',
    'Princess Irulan',
    'Feyd-Rautha Harkonnen',
    'Muad\'Dib',
  ];

  const [selectedLeaders, setSelectedLeaders] = useState(allLeaders);
  const [numberOfPlayers, setNumberOfPlayers] = useState(2);
  const [randomizedLeaders, setRandomizedLeaders] = useState([]);
  const [showResults, setShowResults] = useState(false);

  const toggleLeader = (leader) => {
    if (selectedLeaders.includes(leader)) {
      setSelectedLeaders(selectedLeaders.filter(l => l !== leader));
    } else {
      setSelectedLeaders([...selectedLeaders, leader]);
    }
    setShowResults(false);
  };

  const selectAllLeaders = () => {
    setSelectedLeaders(allLeaders);
    setShowResults(false);
  };

  const deselectAllLeaders = () => {
    setSelectedLeaders([]);
    setShowResults(false);
  };

  const summonLeaders = () => {
    const numberOfLeadersToSelect = numberOfPlayers + 1;

    if (selectedLeaders.length < numberOfLeadersToSelect) {
      alert(`You need at least ${numberOfLeadersToSelect} leaders selected for ${numberOfPlayers} players!`);
      return;
    }

    // Shuffle and select leaders
    const shuffled = [...selectedLeaders].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, numberOfLeadersToSelect);
    setRandomizedLeaders(selected);
    setShowResults(true);
  };

  const closeModal = () => {
    setShowResults(false);
  };

  const reset = () => {
    setSelectedLeaders(allLeaders);
    setNumberOfPlayers(2);
    setRandomizedLeaders([]);
    setShowResults(false);
  };

  return (
    <div className="app-container">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />

      {activeTab === 'randomizer' && (
        <div className="content">
          <h1 className="title">🏜️ Dune Imperium Leader Randomizer</h1>

          <div className="main-content">
            {/* Leader Selection Section */}
            <section className="section">
              <h2>Select Leaders</h2>
              <div className="selection-controls">
                <button onClick={selectAllLeaders} className="btn-secondary">
                  Select All
                </button>
                <button onClick={deselectAllLeaders} className="btn-secondary">
                  Deselect All
                </button>
                <span className="selection-count">
                  {selectedLeaders.length} / {allLeaders.length} selected
                </span>
              </div>

              <div className="leaders-grid">
                {allLeaders.map((leader) => (
                  <div
                    key={leader}
                    className={`leader-card ${selectedLeaders.includes(leader) ? 'selected' : 'deselected'}`}
                    onClick={() => toggleLeader(leader)}
                  >
                    <span className="leader-name">{leader}</span>
                    <span className="checkmark">{selectedLeaders.includes(leader) ? '✓' : ''}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Player Number Selection */}
            <section className="section">
              <h2>Number of Players</h2>
              <div className="player-selection">
                {[2, 3, 4, 6].map((num) => (
                  <button
                    key={num}
                    className={`player-btn ${numberOfPlayers === num ? 'active' : ''}`}
                    onClick={() => {
                      setNumberOfPlayers(num);
                      setShowResults(false);
                    }}
                  >
                    {num}
                  </button>
                ))}
              </div>
              <p className="info-text">
                Will select {numberOfPlayers + 1} leaders for {numberOfPlayers} players
              </p>
            </section>

            {/* Action Buttons */}
            <section className="section actions">
              <button onClick={summonLeaders} className="btn-primary">
                ⚔️ Summon the Leaders
              </button>
              <button onClick={reset} className="btn-reset">
                🔄 Reset
              </button>
            </section>

          </div>
        </div>
      )}

      {/* Modal for Results */}
      {showResults && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal} aria-label="Close">
              ✕
            </button>
            <h2 className="modal-title">🏜️ Arrakis awaiting you!!! 🏜️</h2>
            <div className="results-grid">
              {randomizedLeaders.map((leader, index) => (
                <div key={index} className="result-card">
                  <span className="result-number">{index + 1}</span>
                  <span className="result-leader">{leader}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'cardList' && (
        <CardList />
      )}
    </div>
  );
}

export default App;
