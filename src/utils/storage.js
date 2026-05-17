// LocalStorage helper functions
export const storage = {
  // Progress tracking
  getProgress: (lessonId) => {
    const progress = localStorage.getItem(`progress_${lessonId}`);
    return progress ? JSON.parse(progress) : { currentSection: 0, completed: false, score: 0 };
  },

  saveProgress: (lessonId, progress) => {
    localStorage.setItem(`progress_${lessonId}`, JSON.stringify(progress));
  },

  // Quiz state
  getQuizState: (lessonId) => {
    const quizState = localStorage.getItem(`quiz_${lessonId}`);
    return quizState ? JSON.parse(quizState) : null;
  },

  saveQuizState: (lessonId, quizState) => {
    localStorage.setItem(`quiz_${lessonId}`, JSON.stringify(quizState));
  },

  // User preferences
  getUserPrefs: () => {
    const prefs = localStorage.getItem('userPrefs');
    return prefs ? JSON.parse(prefs) : { language: 'en' };
  },

  saveUserPrefs: (prefs) => {
    localStorage.setItem('userPrefs', JSON.stringify(prefs));
  }
};