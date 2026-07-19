import React, { useState } from 'react';
import { Trophy, Activity, Target, Sparkles, Sliders, Zap, Plus, Key } from 'lucide-react';

const PRESET_SPORTS = [
  { id: 'Cricket', name: 'Cricket', icon: Activity },
  { id: 'Football', name: 'Football', icon: Trophy },
  { id: 'Tennis', name: 'Tennis', icon: Target },
  { id: 'Badminton', name: 'Badminton', icon: Sparkles },
  { id: 'Basketball', name: 'Basketball', icon: Sliders },
  { id: 'Other', name: 'Other', icon: Plus },
];

const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

export default function QuizSetup({ 
  selectedSport, 
  setSelectedSport, 
  selectedDifficulty, 
  setSelectedDifficulty, 
  apiKey, 
  setApiKey, 
  hasBackendKey,
  onStart, 
  isLoading 
}) {
  const isPreset = PRESET_SPORTS.some(s => s.id !== 'Other' && s.id === selectedSport);
  const [isOtherSelected, setIsOtherSelected] = useState(!isPreset);
  const [customSport, setCustomSport] = useState(isPreset ? '' : selectedSport);

  const handleSportClick = (sportId) => {
    if (sportId === 'Other') {
      setIsOtherSelected(true);
      setSelectedSport(customSport.trim());
    } else {
      setIsOtherSelected(false);
      setSelectedSport(sportId);
    }
  };

  const handleCustomSportChange = (e) => {
    const value = e.target.value;
    setCustomSport(value);
    setSelectedSport(value.trim());
  };

  const isKeyMissing = !hasBackendKey && !apiKey;
  const isStartDisabled = !selectedSport || !selectedSport.trim() || !selectedDifficulty || isKeyMissing || isLoading;

  return (
    <div className="card setup-grid">
      <h2 className="setup-title">Configure Quiz</h2>
      <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
        Select a sport or enter a custom one, then pick a difficulty level to trigger the AI agent. The agent retrieves facts from ChromaDB, fetches real-time web search results, and generates a factual multiple-choice quiz.
      </p>

      {/* Sport Selector */}
      <div className="input-group">
        <span className="input-label">Sport Selection</span>
        <div className="sports-options">
          {PRESET_SPORTS.map((sport) => {
            const isSelected = sport.id === 'Other' ? isOtherSelected : (selectedSport === sport.id && !isOtherSelected);
            const IconComponent = sport.icon;
            return (
              <div
                key={sport.id}
                className={`option-card ${isSelected ? 'selected' : ''}`}
                onClick={() => handleSportClick(sport.id)}
              >
                <IconComponent size={20} className="option-icon" strokeWidth={1.8} />
                <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>{sport.name}</span>
              </div>
            );
          })}
        </div>

        {/* Custom Sport Input */}
        {isOtherSelected && (
          <div style={{ marginTop: '0.5rem' }}>
            <input
              type="text"
              className="api-key-input"
              style={{ width: '100%' }}
              placeholder="Type custom sport (e.g. Formula 1, Hockey, Chess, Swimming, Rugby...)"
              value={customSport}
              onChange={handleCustomSportChange}
              autoFocus
            />
          </div>
        )}
      </div>

      {/* Difficulty Selector */}
      <div className="input-group">
        <span className="input-label">Difficulty Level</span>
        <div className="difficulty-options">
          {DIFFICULTIES.map((level) => (
            <div
              key={level}
              className={`option-card ${selectedDifficulty === level ? 'selected' : ''}`}
              onClick={() => setSelectedDifficulty(level)}
            >
              <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>{level}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Gemini API Key Input (if not present in backend env) */}
      {!hasBackendKey && (
        <div className="input-group">
          <span className="input-label">Gemini API Key</span>
          <div style={{ position: 'relative' }}>
            <input
              type="password"
              className="api-key-input"
              style={{ width: '100%' }}
              placeholder="Enter Gemini API Key (AIzaSy...)"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
            />
          </div>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-subtle)' }}>
            Backend has no GEMINI_API_KEY set in .env. Enter one to proceed.
          </span>
        </div>
      )}

      {/* Start Button */}
      <button
        className="btn btn-primary"
        onClick={onStart}
        disabled={isStartDisabled}
        style={{ marginTop: '0.5rem' }}
      >
        <Zap size={16} strokeWidth={2.2} />
        {isLoading ? 'Generating Quiz...' : 'Generate Quiz'}
      </button>
    </div>
  );
}
