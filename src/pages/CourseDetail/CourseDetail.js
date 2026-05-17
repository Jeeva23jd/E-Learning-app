import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import LessonViewer from '../../components/LessonViewer/LessonViewer';
import Quiz from '../../components/Quiz/Quiz';
import ProgressBar from '../../components/common/ProgressBar/ProgressBar';
import { storage } from '../../utils/storage';
import './CourseDetail.css';

const CourseDetail = () => {
  const { id } = useParams();
  const [currentView, setCurrentView] = useState('lesson');
  const [currentLesson, setCurrentLesson] = useState(0);
  const [course, setCourse] = useState(null);
  const [progress, setProgress] = useState({ currentSection: 0, completed: false, quizCompleted: false, score: 0 });

  useEffect(() => {
    // Load course data based on ID
    const courseData = getCourseData(parseInt(id));
    setCourse(courseData);
    
    // Load progress from localStorage
    const savedProgress = storage.getProgress(id);
    setProgress(savedProgress);
  }, [id]);

  const getCourseData = (courseId) => {
    const courses = {
      1: {
        id: 1,
        title: 'JavaScript Fundamentals',
        description: 'Master the language of the web',
        lessons: [
          {
            id: 1,
            title: 'Introduction to JavaScript',
            content: `
              <h2>What is JavaScript?</h2>
              <p>JavaScript is a programming language that adds interactivity to your website.</p>
              <h3>Key Features:</h3>
              <ul>
                <li>Client-side scripting</li>
                <li>Event-driven programming</li>
                <li>Object-oriented capabilities</li>
              </ul>
              <pre><code>console.log("Hello, World!");</code></pre>
            `
          },
          {
            id: 2,
            title: 'Variables and Data Types',
            content: `
              <h2>Variables in JavaScript</h2>
              <p>Variables are containers for storing data values.</p>
              <pre><code>let name = "John";
const age = 25;
var isStudent = true;</code></pre>
            `
          },
          {
            id: 3,
            title: 'Functions',
            content: `
              <h2>JavaScript Functions</h2>
              <p>Functions are blocks of code designed to perform a particular task.</p>
              <pre><code>function greet(name) {
  return "Hello, " + name;
}</code></pre>
            `
          },
          {
            id: 4,
            title: 'DOM Manipulation',
            content: `
              <h2>Document Object Model</h2>
              <p>The DOM represents the document as a tree of objects.</p>
              <pre><code>document.getElementById("demo").innerHTML = "Hello World!";</code></pre>
            `
          }
        ],
        quiz: [
          {
            id: 1,
            question: 'Which keyword is used to declare a variable in JavaScript?',
            options: ['var', 'let', 'const', 'All of the above'],
            correctAnswer: 3
          },
          {
            id: 2,
            question: 'What does DOM stand for?',
            options: [
              'Document Object Model',
              'Data Object Management',
              'Digital Object Model',
              'Document Orientation Mode'
            ],
            correctAnswer: 0
          },
          {
            id: 3,
            question: 'Which method outputs a message to the web console?',
            options: ['console.log()', 'print()', 'log.console()', 'output()'],
            correctAnswer: 0
          }
        ]
      },
      2: {
        id: 2,
        title: 'Python Programming',
        description: 'Start with Python basics',
        lessons: [
          {
            id: 1,
            title: 'Python Introduction',
            content: `<h2>Python Basics</h2><p>Python is a high-level programming language.</p>`
          }
        ],
        quiz: [
          {
            id: 1,
            question: 'Python is an interpreted language?',
            options: ['True', 'False'],
            correctAnswer: 0
          }
        ]
      },
      3: {
        id: 3,
        title: 'Java Development',
        description: 'Learn Java programming',
        lessons: [
          {
            id: 1,
            title: 'Java Basics',
            content: `<h2>Java Introduction</h2><p>Java is a popular programming language.</p>`
          }
        ],
        quiz: [
          {
            id: 1,
            question: 'Java is platform independent?',
            options: ['True', 'False'],
            correctAnswer: 0
          }
        ]
      },
      4: {
        id: 4,
        title: 'React.js Mastery',
        description: 'Build modern web applications',
        lessons: [
          {
            id: 1,
            title: 'React Introduction',
            content: `<h2>What is React?</h2><p>React is a JavaScript library for building user interfaces.</p>`
          }
        ],
        quiz: [
          {
            id: 1,
            question: 'React is developed by?',
            options: ['Google', 'Facebook', 'Microsoft', 'Apple'],
            correctAnswer: 1
          }
        ]
      },
      5: {
        id: 5,
        title: 'Node.js Backend',
        description: 'Create server-side applications',
        lessons: [
          {
            id: 1,
            title: 'Node.js Basics',
            content: `<h2>Node.js Introduction</h2><p>Node.js is a JavaScript runtime.</p>`
          }
        ],
        quiz: [
          {
            id: 1,
            question: 'Node.js runs on?',
            options: ['Browser', 'Server', 'Both', 'Neither'],
            correctAnswer: 1
          }
        ]
      },
      6: {
        id: 6,
        title: 'C++ Programming',
        description: 'Master C++ programming',
        lessons: [
          {
            id: 1,
            title: 'C++ Basics',
            content: `<h2>C++ Introduction</h2><p>C++ is a powerful programming language.</p>`
          }
        ],
        quiz: [
          {
            id: 1,
            question: 'C++ is?',
            options: ['Object-oriented', 'Procedural', 'Both', 'Neither'],
            correctAnswer: 2
          }
        ]
      },
      7: {
        id: 7,
        title: 'Swift for iOS',
        description: 'Build iOS applications',
        lessons: [
          {
            id: 1,
            title: 'Swift Basics',
            content: `<h2>Swift Introduction</h2><p>Swift is for iOS development.</p>`
          }
        ],
        quiz: [
          {
            id: 1,
            question: 'Swift is used for?',
            options: ['Android', 'iOS', 'Web', 'Desktop'],
            correctAnswer: 1
          }
        ]
      }
    };
    
    return courses[courseId] || courses[1];
  };

  const handleLessonComplete = () => {
    if (!course) return;
    
    const newProgress = {
      ...progress,
      currentSection: currentLesson + 1,
      completed: currentLesson + 1 >= course.lessons.length
    };
    setProgress(newProgress);
    storage.saveProgress(id, newProgress);
    
    if (currentLesson + 1 < course.lessons.length) {
      setCurrentLesson(currentLesson + 1);
    }
  };

  const handleQuizComplete = (score) => {
    const newProgress = {
      ...progress,
      quizCompleted: true,
      score: score
    };
    setProgress(newProgress);
    storage.saveProgress(id, newProgress);
  };

  if (!course) {
    return <div className="loading">Loading course...</div>;
  }

  const progressPercentage = course.lessons.length > 0 
    ? ((currentLesson + 1) / course.lessons.length) * 100 
    : 0;

  return (
    <div className="course-detail">
      <div className="course-header">
        <h1>{course.title}</h1>
        <p>{course.description}</p>
        <ProgressBar progress={progressPercentage} />
      </div>

      <div className="course-layout">
        <div className="lesson-container">
          {currentView === 'lesson' ? (
            <LessonViewer
              lesson={course.lessons[currentLesson]}
              onComplete={handleLessonComplete}
              hasNext={currentLesson < course.lessons.length - 1}
            />
          ) : (
            <Quiz
              questions={course.quiz}
              onComplete={handleQuizComplete}
              courseId={course.id}
              courseTitle={course.title}
            />
          )}
        </div>

        <div className="sidebar">
          <div className="sidebar-section">
            <h3>Course Content</h3>
            <div className="lessons-list">
              {course.lessons.map((lesson, index) => (
                <div
                  key={lesson.id}
                  className={`lesson-item ${index === currentLesson ? 'active' : ''} ${index < currentLesson ? 'completed' : ''}`}
                  onClick={() => {
                    setCurrentLesson(index);
                    setCurrentView('lesson');
                  }}
                >
                  <span className="lesson-number">{index + 1}</span>
                  <span className="lesson-title">{lesson.title}</span>
                  {index < currentLesson && <span className="checkmark">✓</span>}
                </div>
              ))}
            </div>
          </div>

          <div className="sidebar-section">
            <h3>Assessment</h3>
            <button
              className="quiz-btn"
              onClick={() => setCurrentView('quiz')}
            >
              🧠 Take Quiz
            </button>
            {progress.quizCompleted && (
              <div className="quiz-result">
                <p>Quiz Score: {progress.score}/{course.quiz.length}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;