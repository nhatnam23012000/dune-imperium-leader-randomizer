import { useState } from 'react';
import { cardList as cards } from '../assets/cardList';
import './CardList.css';
import SmallCaps from './SmallCaps';

function CardList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterFaction, setFilterFaction] = useState('all');
  const [filterCardSource, setFilterCardSource] = useState('all');

  // Cost filter
  const [costMin, setCostMin] = useState('');
  const [costMax, setCostMax] = useState('');

  // Reveal Persuasion filter
  const [persuasionMin, setPersuasionMin] = useState('');
  const [persuasionMax, setPersuasionMax] = useState('');

  // Ability filters
  const [filterAbilities, setFilterAbilities] = useState({
    revealSwords: false,
    fremenBond: false,
    uniqueAbility: false,
    disruptive: false,
    requiresExpansion: false,
    graft: false,
    unload: false,
    infiltration: false
  });

  const toggleAbilityFilter = (ability) => {
    setFilterAbilities(prev => ({
      ...prev,
      [ability]: !prev[ability]
    }));
  };

  const getCardSources = () => {
    const sources = new Set(cards.map(card => card.cardSource).filter(Boolean));
    return Array.from(sources).sort();
  };

  // Filter cards based on all criteria
  const filteredCards = cards.filter(card => {
    // Search filter
    const matchesSearch = card.cardName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      card.cardSource?.toLowerCase().includes(searchTerm.toLowerCase());

    if (!matchesSearch) return false;

    // Faction filter
    if (filterFaction !== 'all') {
      const factionKey = `${filterFaction}Faction`;
      if (!card[factionKey]) return false;
    }

    // Card Source filter
    if (filterCardSource !== 'all') {
      if (card.cardSource !== filterCardSource) return false;
    }

    // Cost range filter
    if (costMin !== '' || costMax !== '') {
      const cardCost = parseInt(card.cost) || 0;
      if (costMin !== '' && cardCost < parseInt(costMin)) return false;
      if (costMax !== '' && cardCost > parseInt(costMax)) return false;
    }

    // Reveal Persuasion range filter
    if (persuasionMin !== '' || persuasionMax !== '') {
      const cardPersuasion = parseInt(card.revealPersuasion) || 0;
      if (persuasionMin !== '' && cardPersuasion < parseInt(persuasionMin)) return false;
      if (persuasionMax !== '' && cardPersuasion > parseInt(persuasionMax)) return false;
    }

    // Ability filters
    if (filterAbilities.revealSwords && !card.revealSwords) return false;
    if (filterAbilities.fremenBond && !card.fremenBond) return false;
    if (filterAbilities.uniqueAbility && !card.uniqueAbility) return false;
    if (filterAbilities.disruptive && !card.disruptive) return false;
    if (filterAbilities.requiresExpansion && !card.requiresExpansion) return false;
    if (filterAbilities.graft && !card.graft) return false;
    if (filterAbilities.unload && !card.unload) return false;
    if (filterAbilities.infiltration && !card.infiltration) return false;

    return true;
  });

  return (
    <div className="card-list-container">
      <h1>Card List</h1>

      {/* Search and Basic Filters */}
      <div className="card-controls">
        <input
          type="text"
          placeholder="Search cards..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />

        <select
          value={filterFaction}
          onChange={(e) => setFilterFaction(e.target.value)}
          className="faction-filter"
        >
          <option value="all">All Factions</option>
          <option value="beneGesserit">Bene Gesserit</option>
          <option value="spacingGuild">Spacing Guild</option>
          <option value="emperor">Emperor</option>
          <option value="fremen">Fremen</option>
        </select>

        <select
          value={filterCardSource}
          onChange={(e) => setFilterCardSource(e.target.value)}
          className="source-filter"
        >
          <option value="all">All Sources</option>
          {getCardSources().map((source) => (
            <option key={source} value={source}>
              {source}
            </option>
          ))}
        </select>
      </div>

      {/* Range Filters */}
      <div className="range-filters">
        <div className="filter-group">
          <label>Cost</label>
          <div className="range-inputs">
            <input
              type="number"
              placeholder="Min"
              value={costMin}
              onChange={(e) => setCostMin(e.target.value)}
              className="range-input"
            />
            <span>to</span>
            <input
              type="number"
              placeholder="Max"
              value={costMax}
              onChange={(e) => setCostMax(e.target.value)}
              className="range-input"
            />
          </div>
        </div>

        <div className="filter-group">
          <label>Reveal Persuasion</label>
          <div className="range-inputs">
            <input
              type="number"
              placeholder="Min"
              value={persuasionMin}
              onChange={(e) => setPersuasionMin(e.target.value)}
              className="range-input"
            />
            <span>to</span>
            <input
              type="number"
              placeholder="Max"
              value={persuasionMax}
              onChange={(e) => setPersuasionMax(e.target.value)}
              className="range-input"
            />
          </div>
        </div>
      </div>

      {/* Ability Toggle Filters */}
      <div className="ability-filters">
        <h3>Abilities</h3>
        <div className="ability-buttons">
          <button
            className={`ability-btn ${filterAbilities.revealSwords ? 'active' : ''}`}
            onClick={() => toggleAbilityFilter('revealSwords')}
          >
            ⚔️ Reveal Swords
          </button>
          <button
            className={`ability-btn ${filterAbilities.fremenBond ? 'active' : ''}`}
            onClick={() => toggleAbilityFilter('fremenBond')}
          >
            🏜️ Fremen Bond
          </button>
          <button
            className={`ability-btn ${filterAbilities.uniqueAbility ? 'active' : ''}`}
            onClick={() => toggleAbilityFilter('uniqueAbility')}
          >
            ✨ Unique Ability
          </button>
          <button
            className={`ability-btn ${filterAbilities.disruptive ? 'active' : ''}`}
            onClick={() => toggleAbilityFilter('disruptive')}
          >
            💥 Disruptive
          </button>
          <button
            className={`ability-btn ${filterAbilities.requiresExpansion ? 'active' : ''}`}
            onClick={() => toggleAbilityFilter('requiresExpansion')}
          >
            📦 Requires Expansion
          </button>
          <button
            className={`ability-btn ${filterAbilities.graft ? 'active' : ''}`}
            onClick={() => toggleAbilityFilter('graft')}
          >
            🧬 Graft
          </button>
          <button
            className={`ability-btn ${filterAbilities.unload ? 'active' : ''}`}
            onClick={() => toggleAbilityFilter('unload')}
          >
            📤 Unload
          </button>
          <button
            className={`ability-btn ${filterAbilities.infiltration ? 'active' : ''}`}
            onClick={() => toggleAbilityFilter('infiltration')}
          >
            🕵️ Infiltration
          </button>
        </div>
      </div>

      <div className="card-stats">
        <p>Showing {filteredCards.length} of {cards.length} cards</p>
      </div>

      <div className="cards-grid">
        {filteredCards.map((card, index) => (
          <div key={index} className="card-item">
            <div className="card-header">
              <h3><SmallCaps>{card.cardName}</SmallCaps></h3>
              <span className="card-cost">{card.cost}</span>
            </div>

            {/* Faction Tags */}
            <div className="card-faction-tags">
              {card.beneGesseritFaction && <span className="faction-tag bg-tag">Bene Gesserit</span>}
              {card.spacingGuildFaction && <span className="faction-tag sg-tag">Spacing Guild</span>}
              {card.emperorFaction && <span className="faction-tag em-tag">Emperor</span>}
              {card.fremenFaction && <span className="faction-tag fr-tag">Fremen</span>}
            </div>

            {/* Space Icons */}
            {(card.yellowSpace || card.blueSpace || card.greenSpace || card.emperorSpace || card.guildSpace || card.beneSpace || card.fremenSpace || card.spySpace) && (
              <div className="card-spaces">
                {card.greenSpace && <span className="icon-space icon-space-green"></span>}
                {card.blueSpace && <span className="icon-space icon-space-blue"></span>}
                {card.yellowSpace && <span className="icon-space icon-space-yellow"></span>}
                {card.emperorSpace && <span className="icon-space icon-space-emperor"></span>}
                {card.guildSpace && <span className="icon-space icon-space-guild"></span>}
                {card.beneSpace && <span className="icon-space icon-space-bene"></span>}
                {card.fremenSpace && <span className="icon-space icon-space-fremen"></span>}
                {card.spySpace && <span className="icon-space icon-space-spy"></span>}
              </div>
            )}

            {/* Agent Ability */}
            {card.agentAbility && (
              <div className="card-ability-text">
                {card.agentAbility}
              </div>
            )}

            {/* Reveal Section */}
            {(card.revealPersuasion || card.revealSwords || card.revealAbility) && (
              <div className="card-reveal-section">
                <div className="reveal-stats">
                  {card.revealPersuasion && (
                    <span className="reveal-stat persuasion">
                      <span className="stat-icon">💎</span> {card.revealPersuasion}
                    </span>
                  )}
                  {card.revealSwords && (
                    <span className="reveal-stat swords">
                      <span className="stat-icon">⚔️</span> {card.revealSwords}
                    </span>
                  )}
                </div>
                {card.revealAbility && (
                  <div className="reveal-ability">
                    {card.revealAbility}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredCards.length === 0 && (
        <div className="no-cards">
          <p>No cards found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}

export default CardList;
