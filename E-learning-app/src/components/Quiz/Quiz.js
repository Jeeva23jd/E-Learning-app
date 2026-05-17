import React, { useState, useEffect } from 'react';
import ResultScreen from '../ResultScreen/ResultScreen';
import { progressTracker } from '../../utils/progressTracker';
import './Quiz.css';

const Quiz = ({ questions, onComplete, courseId, courseTitle }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [timeSpent, setTimeSpent] = useState(0);

  useEffect(() => {
    // Initialize progress if not exists
    if (courseId) {
      let progress = progressTracker.getCourseProgress(courseId);
      if (!progress) {
        progress = progressTracker.initializeCourseProgress(courseId, 0);
      }
    }

    // Timer for tracking time spent
    const timer = setInterval(() => {
      setTimeSpent(prev => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [courseId]);

  const handleAnswerSelect = (answerIndex) => {
    setSelectedAnswer(answerIndex);
  };

  const handleNext = () => {
    if (!questions || !questions[currentQuestion]) return;
    
    // Update score if answer is correct
    if (selectedAnswer === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    // Move to next question or show results
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      setShowResult(true);
      const finalScore = score + (selectedAnswer === questions[currentQuestion].correctAnswer ? 1 : 0);
      
      // Update progress
      if (courseId) {
        progressTracker.updateQuizScore(courseId, finalScore, questions.length);
        progressTracker.addTimeSpent(courseId, Math.ceil(timeSpent / 60));
      }
      
      if (onComplete) {
        onComplete(finalScore);
      }
    }
  };

  const handleRetry = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setShowResult(false);
    setTimeSpent(0);
  };

  if (showResult) {
    return (
      <ResultScreen
        courseId={courseId}
        courseTitle={courseTitle}
        score={score + (selectedAnswer === questions[questions.length - 1]?.correctAnswer ? 1 : 0)}
        totalQuestions={questions.length}
        onRetry={handleRetry}
        onContinue={() => window.location.href = '/courses'}
      />
    );
  }

  if (!questions || questions.length === 0) {
    return <div className="quiz-container">No questions available</div>;
  }

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <h2>Course Quiz</h2>
        <div className="quiz-meta">
          <div className="quiz-progress">
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <span>Question {currentQuestion + 1} of {questions.length}</span>
          </div>
          <div className="time-spent">
            ⏱️ {Math.floor(timeSpent / 60)}:{(timeSpent % 60).toString().padStart(2, '0')}
          </div>
        </div>
      </div>

      <div className="question-section">
        <h3>{question.question}</h3>
        <div className="options-list">
          {question.options.map((option, index) => (
            <div
              key={index}
              className={`option ${selectedAnswer === index ? 'selected' : ''}`}
              onClick={() => handleAnswerSelect(index)}
            >
              <span className="option-letter">
                {String.fromCharCode(65 + index)}
              </span>
              <span className="option-text">{option}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="quiz-actions">
        <button 
          className="next-btn"
          onClick={handleNext}
          disabled={selectedAnswer === null}
        >
          {currentQuestion + 1 === questions.length ? 'Finish Quiz' : 'Next Question'}
        </button>
      </div>
    </div>
  );
};

export default Quiz;