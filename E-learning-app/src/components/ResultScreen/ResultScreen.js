import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { progressTracker } from '../../utils/progressTracker';
import './ResultScreen.css';

const ResultScreen = ({ courseId, courseTitle, score, totalQuestions, onRetry, onContinue }) => {
  const [userName, setUserName] = useState('');
  const [showCertificate, setShowCertificate] = useState(false);
  const [certificate, setCertificate] = useState(null);

  useEffect(() => {
    // Get user name from localStorage
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    setUserName(user.fullName || user.email || 'Student');
    
    // Check if certificate can be generated
    const progress = progressTracker.getCourseProgress(courseId);
    if (progress && progress.completed && score >= totalQuestions * 0.7) {
      const cert = progressTracker.generateCertificate(courseId, courseTitle, userName);
      if (cert) {
        setCertificate(cert);
      }
    }
  }, [courseId, courseTitle, score, totalQuestions, userName]);

  const percentage = (score / totalQuestions) * 100;
  const isPassed = percentage >= 70;

  const getResultMessage = () => {
    if (percentage >= 90) return { message: "Outstanding! 🎉", color: "#10b981" };
    if (percentage >= 80) return { message: "Excellent! 👏", color: "#3b82f6" };
    if (percentage >= 70) return { message: "Great Job! 👍", color: "#8b5cf6" };
    if (percentage >= 60) return { message: "Good Effort! 💪", color: "#f59e0b" };
    return { message: "Keep Practicing! 📚", color: "#ef4444" };
  };

  const resultInfo = getResultMessage();

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `I scored ${score}/${totalQuestions} in ${courseTitle}!`,
        text: `Check out my result on CodeMaster!`,
        url: window.location.href,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(`I scored ${score}/${totalQuestions} in ${courseTitle} on CodeMaster!`);
      alert('Result copied to clipboard!');
    }
  };

  const handleDownloadCertificate = () => {
    if (certificate) {
      // In a real app, this would generate a PDF certificate
      const certificateData = {
        ...certificate,
        downloadUrl: '#', // This would be the PDF URL
      };
      console.log('Downloading certificate:', certificateData);
      alert('Certificate download started!');
    }
  };

  return (
    <div className="result-screen">
      <div className="result-container">
        <div className="result-header">
          <h1>Quiz Completed!</h1>
          <p>You have finished the assessment for {courseTitle}</p>
        </div>

        <div className="result-content">
          {/* Score Circle */}
          <div className="score-circle" style={{ borderColor: resultInfo.color }}>
            <div className="score-main">
              <span className="score">{score}</span>
              <span className="total">/{totalQuestions}</span>
            </div>
            <div className="percentage" style={{ color: resultInfo.color }}>
              {percentage.toFixed(1)}%
            </div>
          </div>

          {/* Result Message */}
          <div className="result-message" style={{ color: resultInfo.color }}>
            {resultInfo.message}
          </div>

          {/* Performance Breakdown */}
          <div className="performance-breakdown">
            <h3>Performance Breakdown</h3>
            <div className="breakdown-items">
              <div className="breakdown-item">
                <span className="label">Correct Answers</span>
                <span className="value correct">{score}</span>
              </div>
              <div className="breakdown-item">
                <span className="label">Incorrect Answers</span>
                <span className="value incorrect">{totalQuestions - score}</span>
              </div>
              <div className="breakdown-item">
                <span className="label">Success Rate</span>
                <span className="value percentage">{percentage.toFixed(1)}%</span>
              </div>
              <div className="breakdown-item">
                <span className="label">Status</span>
                <span className={`value status ${isPassed ? 'passed' : 'failed'}`}>
                  {isPassed ? 'Passed' : 'Failed'}
                </span>
              </div>
            </div>
          </div>

          {/* Certificate Section */}
          {certificate && (
            <div className="certificate-section">
              <div className="certificate-badge">
                🏆 Certificate Earned!
              </div>
              <p>Congratulations! You've earned a certificate for completing this course.</p>
              <button 
                className="certificate-btn"
                onClick={() => setShowCertificate(true)}
              >
                View Certificate
              </button>
            </div>
          )}

          {/* Action Buttons */}
          <div className="result-actions">
            <button className="action-btn retry" onClick={onRetry}>
              🔄 Retry Quiz
            </button>
            <button className="action-btn share" onClick={handleShare}>
              📤 Share Result
            </button>
            <Link to="/courses" className="action-btn continue">
              📚 Continue Learning
            </Link>
          </div>

          {/* Progress Summary */}
          <div className="progress-summary">
            <h3>Your Learning Journey</h3>
            <div className="progress-stats">
              <div className="progress-stat">
                <span className="stat-value">{score}</span>
                <span className="stat-label">Quiz Score</span>
              </div>
              <div className="progress-stat">
                <span className="stat-value">{totalQuestions}</span>
                <span className="stat-label">Total Questions</span>
              </div>
              <div className="progress-stat">
                <span className="stat-value">{percentage.toFixed(1)}%</span>
                <span className="stat-label">Success Rate</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Certificate Modal */}
      {showCertificate && certificate && (
        <div className="certificate-modal">
          <div className="certificate-content">
            <button 
              className="close-modal"
              onClick={() => setShowCertificate(false)}
            >
              ×
            </button>
            
            <div className="certificate">
              <div className="certificate-header">
                <h2>Certificate of Completion</h2>
                <div className="certificate-badge">🏆</div>
              </div>
              
              <div className="certificate-body">
                <p className="awarded-to">This certificate is awarded to</p>
                <h3 className="student-name">{userName}</h3>
                <p className="course-completed">for successfully completing the course</p>
                <h4 className="course-title">{courseTitle}</h4>
                
                <div className="certificate-details">
                  <div className="detail">
                    <span className="label">Score:</span>
                    <span className="value">{score}/{totalQuestions}</span>
                  </div>
                  <div className="detail">
                    <span className="label">Date:</span>
                    <span className="value">{new Date(certificate.date).toLocaleDateString()}</span>
                  </div>
                  <div className="detail">
                    <span className="label">Certificate ID:</span>
                    <span className="value">{certificate.id}</span>
                  </div>
                </div>
              </div>
              
              <div className="certificate-footer">
                <div className="signature">
                  <div className="signature-line"></div>
                  <p>CodeMaster Academy</p>
                </div>
              </div>
            </div>
            
            <button className="download-certificate" onClick={handleDownloadCertificate}>
              📥 Download Certificate
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultScreen;