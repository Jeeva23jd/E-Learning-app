import React from 'react';
import './LessonViewer.css';

const LessonViewer = ({ lesson, onComplete, hasNext }) => {
  if (!lesson) {
    return <div className="lesson-viewer">Lesson not found</div>;
  }

  return (
    <div className="lesson-viewer">
      <div className="lesson-header">
        <h2>{lesson.title}</h2>
        <div className="lesson-progress">Lesson {lesson.id}</div>
      </div>
      
      <div 
        className="lesson-content"
        dangerouslySetInnerHTML={{ __html: lesson.content }}
      />
      
      <div className="lesson-actions">
        <button 
          className="complete-btn"
          onClick={onComplete}
        >
          {hasNext ? 'Next Lesson' : 'Complete Course'}
        </button>
      </div>
    </div>
  );
};

export default LessonViewer;