export const progressTracker = {
  // Initialize progress for a course
  initializeCourseProgress: (courseId, totalLessons) => {
    const progress = {
      courseId: courseId,
      totalLessons: totalLessons,
      completedLessons: 0,
      currentLesson: 0,
      quizScore: 0,
      totalQuizzes: 1,
      completed: false,
      lastAccessed: new Date().toISOString(),
      timeSpent: 0, // in minutes
      certificates: []
    };
    localStorage.setItem(`progress_${courseId}`, JSON.stringify(progress));
    return progress;
  },

  // Get progress for a course
  getCourseProgress: (courseId) => {
    const progress = localStorage.getItem(`progress_${courseId}`);
    return progress ? JSON.parse(progress) : null;
  },

  // Update lesson progress
  completeLesson: (courseId, lessonId) => {
    const progress = progressTracker.getCourseProgress(courseId);
    if (progress) {
      progress.completedLessons += 1;
      progress.currentLesson = lessonId;
      progress.lastAccessed = new Date().toISOString();
      
      // Mark course as completed if all lessons are done
      if (progress.completedLessons >= progress.totalLessons) {
        progress.completed = true;
      }
      
      localStorage.setItem(`progress_${courseId}`, JSON.stringify(progress));
    }
    return progress;
  },

  // Update quiz score
  updateQuizScore: (courseId, score, totalQuestions) => {
    const progress = progressTracker.getCourseProgress(courseId);
    if (progress) {
      progress.quizScore = score;
      progress.quizTotal = totalQuestions;
      progress.lastAccessed = new Date().toISOString();
      localStorage.setItem(`progress_${courseId}`, JSON.stringify(progress));
    }
    return progress;
  },

  // Add time spent
  addTimeSpent: (courseId, minutes) => {
    const progress = progressTracker.getCourseProgress(courseId);
    if (progress) {
      progress.timeSpent += minutes;
      localStorage.setItem(`progress_${courseId}`, JSON.stringify(progress));
    }
    return progress;
  },

  // Get overall progress percentage
  getProgressPercentage: (courseId) => {
    const progress = progressTracker.getCourseProgress(courseId);
    if (!progress) return 0;
    
    const lessonProgress = (progress.completedLessons / progress.totalLessons) * 70;
    const quizProgress = progress.quizScore > 0 ? 30 : 0;
    
    return Math.min(lessonProgress + quizProgress, 100);
  },

  // Get all courses progress
  getAllProgress: () => {
    const progress = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key.startsWith('progress_')) {
        const courseId = key.replace('progress_', '');
        progress[courseId] = JSON.parse(localStorage.getItem(key));
      }
    }
    return progress;
  },

  // Generate certificate
  generateCertificate: (courseId, courseTitle, userName) => {
    const progress = progressTracker.getCourseProgress(courseId);
    if (progress && progress.completed && progress.quizScore >= progress.quizTotal * 0.7) {
      const certificate = {
        id: `cert_${courseId}_${Date.now()}`,
        courseId: courseId,
        courseTitle: courseTitle,
        userName: userName,
        date: new Date().toISOString(),
        score: progress.quizScore,
        total: progress.quizTotal
      };
      
      if (!progress.certificates) {
        progress.certificates = [];
      }
      progress.certificates.push(certificate);
      localStorage.setItem(`progress_${courseId}`, JSON.stringify(progress));
      
      return certificate;
    }
    return null;
  }
};