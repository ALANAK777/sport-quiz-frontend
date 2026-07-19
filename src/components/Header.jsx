import React from 'react';
import { Trophy } from 'lucide-react';

export default function Header() {
  return (
    <header className="header">
      <div className="logo-container">
        <div className="logo-icon-box">
          <Trophy size={20} strokeWidth={2.2} />
        </div>
        <div className="logo-text">
          <h1>SportsQuiz AI</h1>
          <p>RAG-Augmented Social Media Trivia Agent</p>
        </div>
      </div>
    </header>
  );
}
