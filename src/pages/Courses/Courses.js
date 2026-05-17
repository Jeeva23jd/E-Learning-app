// src/pages/Courses/Courses.js

import React from 'react';
import { Link } from 'react-router-dom';
import './Courses.css';

const Courses = () => {
  const programmingCourses = [
    {
      id: 1,
      title: 'JavaScript Fundamentals',
      description: 'Master the language of the web. Learn variables, functions, DOM manipulation and modern ES6+ features.',
      icon: '💛',
      level: 'Beginner',
      duration: '4 weeks',
      lessons: 12,
      color: '#f7df1e'
    },
    {
      id: 2,
      title: 'Python Programming',
      description: 'Start with Python basics and progress to data structures, OOP, and real-world applications.',
      icon: '🐍',
      level: 'Beginner',
      duration: '6 weeks',
      lessons: 18,
      color: '#3776ab'
    },
    {
      id: 3,
      title: 'Java Development',
      description: 'Learn Java from scratch. Master OOP concepts, collections, and build desktop applications.',
      icon: '☕',
      level: 'Intermediate',
      duration: '8 weeks',
      lessons: 24,
      color: '#007396'
    },
    {
      id: 4,
      title: 'React.js Mastery',
      description: 'Build modern web applications with React. Learn hooks, context API, and state management.',
      icon: '⚛️',
      level: 'Intermediate',
      duration: '5 weeks',
      lessons: 15,
      color: '#61dafb'
    },
    {
      id: 5,
      title: 'Node.js Backend',
      description: 'Create server-side applications with Node.js. Learn Express, MongoDB, and REST APIs.',
      icon: '🟢',
      level: 'Intermediate',
      duration: '6 weeks',
      lessons: 16,
      color: '#339933'
    },
    {
      id: 6,
      title: 'C++ Programming',
      description: 'Master C++ from basics to advanced topics including memory management and STL.',
      icon: '🔷',
      level: 'Advanced',
      duration: '10 weeks',
      lessons: 28,
      color: '#00599c'
    },
    {
      id: 7,
      title: 'Swift for iOS',
      description: 'Build iOS applications with Swift. Learn UIKit, SwiftUI, and mobile development patterns.',
      icon: '📱',
      level: 'Intermediate',
      duration: '7 weeks',
      lessons: 20,
      color: '#ffac45'
    }
  ];

  return (
    <div className="courses-page">
      <div className="courses-container">
        <div className="courses-header">
          <h1>Programming Courses</h1>
          <p>Choose your path and start learning today. All courses include interactive lessons and quizzes.</p>
        </div>
        
        <div className="courses-grid">
          {programmingCourses.map(course => (
            // ✅ Corrected path: /courses/:id
            <Link to={`/courses/${course.id}`} key={course.id} className="course-card">
              <div className="course-icon" style={{ color: course.color }}>
                {course.icon}
              </div>
              <div className="course-content">
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <div className="course-meta">
                  <span className="level-badge">{course.level}</span>
                  <span className="duration">{course.duration}</span>
                  <span className="lessons">{course.lessons} lessons</span>
                </div>
              </div>
              <div className="course-hover">
                <span>Start Learning →</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Courses;
