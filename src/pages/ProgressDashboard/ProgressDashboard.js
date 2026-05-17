import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { progressTracker } from '../../utils/progressTracker';
import './ProgressDashboard.css';

const ProgressDashboard = () => {
  const [progressData, setProgressData] = useState({});
  const [overallStats, setOverallStats] = useState({});

  useEffect(() => {
    loadProgressData();
  }, []);

  const loadProgressData = () => {
    const progress = progressTracker.getAllProgress();
    setProgressData(progress);
    
    // Calculate overall stats
    const stats = {
      totalCourses: Object.keys(progress).length,
      completedCourses: Object.values(progress).filter(p => p && p.completed).length,
      totalTimeSpent: Object.values(progress).filter(p => p).reduce((sum, p) => sum + (p.timeSpent || 0), 0),
      averageScore: Object.values(progress).filter(p => p && p.quizScore).length > 0 
        ? Object.values(progress).filter(p => p && p.quizScore).reduce((sum, p) => sum + (p.quizScore / p.quizTotal * 100), 0) / Object.values(progress).filter(p => p && p.quizScore).length 
        : 0
    };
    setOverallStats(stats);
  };

  const courses = {
    1: { title: 'JavaScript Fundamentals', icon: '💛' },
    2: { title: 'Python Programming', icon: '🐍' },
    3: { title: 'Java Development', icon: '☕' },
    4: { title: 'React.js Mastery', icon: '⚛️' },
    5: { title: 'Node.js Backend', icon: '🟢' },
    6: { title: 'C++ Programming', icon: '🔷' },
    7: { title: 'Swift for iOS', icon: '📱' }
  };

  return (
    <div className="progress-dashboard">
      <div className="dashboard-container">
        <div className="dashboard-header">
          <h1>Your Learning Progress</h1>
          <p>Track your journey and celebrate your achievements</p>
        </div>

        {/* Overall Stats */}
        <div className="overall-stats">
          <div className="stat-card">
            <div className="stat-icon">📚</div>
            <div className="stat-info">
              <span className="stat-value">{overallStats.totalCourses || 0}</span>
              <span className="stat-label">Courses Enrolled</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <span className="stat-value">{overallStats.completedCourses || 0}</span>
              <span className="stat-label">Courses Completed</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">⏱️</div>
            <div className="stat-info">
              <span className="stat-value">{overallStats.totalTimeSpent || 0}</span>
              <span className="stat-label">Minutes Learned</span>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-info">
              <span className="stat-value">
                {overallStats.averageScore ? overallStats.averageScore.toFixed(1) : '0.0'}%
              </span>
              <span className="stat-label">Average Score</span>
            </div>
          </div>
        </div>

        {/* Course Progress */}
        <div className="course-progress-section">
          <h2>Course Progress</h2>
          <div className="progress-list">
            {Object.entries(courses).map(([courseId, course]) => {
              const progress = progressData[courseId];
              const percentage = progress ? progressTracker.getProgressPercentage(courseId) : 0;
              
              return (
                <div key={courseId} className="progress-item">
                  <div className="course-info">
                    <span className="course-icon">{course.icon}</span>
                    <div className="course-details">
                      <h4>{course.title}</h4>
                      {progress && (
                        <div className="progress-details">
                          <span>{progress.completedLessons || 0} lessons completed</span>
                          {progress.quizScore && (
                            <span>Quiz: {progress.quizScore}/{progress.quizTotal}</span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="progress-display">
                    <div className="progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <span className="progress-text">{Math.round(percentage)}%</span>
                    
                    {/* ✅ Updated path here */}
                    <Link 
                      to={`/courses/${courseId}`} 
                      className="continue-btn"
                    >
                      {progress ? 'Continue' : 'Start'}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Certificates Section */}
        <div className="certificates-section">
          <h2>Your Certificates</h2>
          <div className="certificates-grid">
            {Object.entries(progressData).map(([courseId, progress]) => {
              if (progress && progress.certificates && progress.certificates.length > 0) {
                return progress.certificates.map(cert => (
                  <div key={cert.id} className="certificate-card">
                    <div className="certificate-badge">🏆</div>
                    <h4>{courses[courseId]?.title}</h4>
                    <p>Score: {cert.score}/{cert.total}</p>
                    <span className="certificate-date">
                      {new Date(cert.date).toLocaleDateString()}
                    </span>
                    <button className="view-certificate">
                      View Certificate
                    </button>
                  </div>
                ));
              }
              return null;
            }).filter(Boolean)}
            
            {Object.values(progressData).filter(p => p && p.certificates && p.certificates.length > 0).length === 0 && (
              <div className="no-certificates">
                <p>Complete courses with 70% or higher to earn certificates!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressDashboard;
