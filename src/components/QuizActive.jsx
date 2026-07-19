import React, { useState } from 'react';
import { CheckCircle2, XCircle, ArrowRight, BarChart3 } from 'lucide-react';

export default function QuizActive({ questions, onFinish, sport, difficulty }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null); // 'A', 'B', 'C', or 'D'
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const currentQuestion = questions[currentIdx];
  if (!currentQuestion) return null;

  // Extract option letter from string, e.g. "A. India" -> "A"
  const getOptionLetter = (optStr) => {
    if (!optStr) return null;
    const cleanStr = optStr.trim().toUpperCase();
    if (cleanStr.startsWith('A.') || cleanStr.startsWith('A:')) return 'A';
    if (cleanStr.startsWith('B.') || cleanStr.startsWith('B:')) return 'B';
    if (cleanStr.startsWith('C.') || cleanStr.startsWith('C:')) return 'C';
    if (cleanStr.startsWith('D.') || cleanStr.startsWith('D:')) return 'D';
    return null;
  };

  const handleOptionClick = (optionStr, index) => {
    if (isAnswered) return;
    
    let parsedLetter = getOptionLetter(optionStr);
    if (!parsedLetter) {
      parsedLetter = ['A', 'B', 'C', 'D'][index];
    }
    
    setSelectedOption(parsedLetter);
    setIsAnswered(true);

    const correctLetter = currentQuestion.correct_answer ? currentQuestion.correct_answer.trim().toUpperCase() : 'A';
    const isCorrect = parsedLetter === correctLetter;
    if (isCorrect) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      onFinish(score);
    }
  };

  const getOptionClass = (optionStr, index) => {
    if (!isAnswered) return '';
    
    let letter = getOptionLetter(optionStr);
    if (!letter) {
      letter = ['A', 'B', 'C', 'D'][index];
    }
    
    const correctLetter = currentQuestion.correct_answer ? currentQuestion.correct_answer.trim().toUpperCase() : 'A';
    const isCorrectChoice = letter === correctLetter;
    const isUserChoice = letter === selectedOption;

    if (isCorrectChoice) {
      return 'correct';
    }
    if (isUserChoice && !isCorrectChoice) {
      return 'incorrect';
    }
    return 'disabled';
  };

  const correctLetter = currentQuestion.correct_answer ? currentQuestion.correct_answer.trim().toUpperCase() : 'A';
  const isUserCorrect = selectedOption === correctLetter;

  return (
    <div className="card">
      <div className="quiz-header-bar">
        <div className="question-meta">
          <strong>{sport}</strong> ({difficulty}) — Question {currentIdx + 1} of {questions.length}
        </div>
        <div className="score-badge">
          Score: {score}/{questions.length}
        </div>
      </div>

      <div className="question-text">
        {currentQuestion.question}
      </div>

      <div className="answers-list">
        {currentQuestion.options.map((option, idx) => {
          let letter = getOptionLetter(option);
          if (!letter) {
            letter = ['A', 'B', 'C', 'D'][idx];
          }
          return (
            <button
              key={idx}
              className={`answer-option ${getOptionClass(option, idx)} ${selectedOption === letter ? 'selected' : ''}`}
              onClick={() => handleOptionClick(option, idx)}
              disabled={isAnswered}
            >
              <span>{option}</span>
              {isAnswered && letter === correctLetter && (
                <CheckCircle2 size={16} style={{ color: 'var(--status-green)', flexShrink: 0 }} />
              )}
              {isAnswered && selectedOption === letter && letter !== correctLetter && (
                <XCircle size={16} style={{ color: 'var(--status-red)', flexShrink: 0 }} />
              )}
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div className={`feedback-box ${isUserCorrect ? 'correct' : 'incorrect'}`}>
          <div className={`feedback-title ${isUserCorrect ? 'correct' : 'incorrect'}`}>
            {isUserCorrect ? (
              <>
                <CheckCircle2 size={16} /> Correct Answer
              </>
            ) : (
              <>
                <XCircle size={16} /> Incorrect Answer
              </>
            )}
          </div>
          <div className="feedback-explanation">
            <strong>Explanation:</strong> {currentQuestion.explanation}
          </div>
        </div>
      )}

      {isAnswered && (
        <button className="btn btn-primary" onClick={handleNext} style={{ width: '100%' }}>
          {currentIdx < questions.length - 1 ? (
            <>
              Next Question <ArrowRight size={16} />
            </>
          ) : (
            <>
              View Results <BarChart3 size={16} />
            </>
          )}
        </button>
      )}
    </div>
  );
}
