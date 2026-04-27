import React, { useState } from 'react';
import { ChevronLeft, Play, CheckCircle, Lock, Trophy } from 'lucide-react';

const CoursePlayer = ({ course, onBack, onCompleteQuiz }) => {
  const [currentModule, setCurrentModule] = useState(0);
  const [currentLesson, setCurrentLesson] = useState(0);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizScore, setQuizScore] = useState(null);

  const lesson = course.modules[currentModule].lessons[currentLesson];

  const handleQuizSubmit = (score) => {
    setQuizScore(score);
    onCompleteQuiz(course.id, score);
  };

  return (
    <div className="container animate-fade" style={{ padding: '2rem 0' }}>
      <button onClick={onBack} className="btn btn-outline" style={{ marginBottom: '2rem' }}>
        <ChevronLeft size={18} /> Back to Dashboard
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem' }}>
        {/* Main Content Area */}
        <div>
          {showQuiz ? (
            <QuizView 
              quiz={course.quiz} 
              onComplete={handleQuizSubmit} 
              onClose={() => setShowQuiz(false)} 
            />
          ) : (
            <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
              <div style={{ background: '#000', aspectAspectRatio: '16/9', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '450px' }}>
                <Play size={64} color="var(--primary)" />
                <p style={{ position: 'absolute', bottom: '20px', color: 'rgba(255,255,255,0.5)' }}>Video Player Mockup</p>
              </div>
              <div style={{ padding: '2rem' }}>
                <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{lesson.title}</h2>
                <p style={{ color: 'var(--text-muted)' }}>{lesson.content}</p>
                
                {currentLesson === course.modules[currentModule].lessons.length - 1 && (
                   <div style={{ marginTop: '3rem', padding: '2rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: 'var(--radius-md)', border: '1px dashed var(--primary)' }}>
                      <h3>Module Complete!</h3>
                      <p style={{ margin: '1rem 0' }}>Ready to test your knowledge?</p>
                      <button className="btn btn-primary" onClick={() => setShowQuiz(true)}>
                        Take Module Quiz
                      </button>
                   </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar: Course Content */}
        <div className="glass-card" style={{ height: 'fit-content' }}>
          <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border)' }}>
            <h3 style={{ fontSize: '1.1rem' }}>Course Content</h3>
          </div>
          <div style={{ padding: '1rem' }}>
            {course.modules.map((module, mIdx) => (
              <div key={mIdx} style={{ marginBottom: '1.5rem' }}>
                <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.75rem', textTransform: 'uppercase' }}>
                  Module {mIdx + 1}: {module.title}
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {module.lessons.map((l, lIdx) => (
                    <button 
                      key={lIdx}
                      onClick={() => { setCurrentModule(mIdx); setCurrentLesson(lIdx); setShowQuiz(false); }}
                      style={{ 
                        width: '100%', 
                        textAlign: 'left', 
                        padding: '0.75rem', 
                        borderRadius: 'var(--radius-sm)',
                        background: currentModule === mIdx && currentLesson === lIdx ? 'var(--surface-light)' : 'transparent',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        color: currentModule === mIdx && currentLesson === lIdx ? 'white' : 'var(--text-muted)'
                      }}
                    >
                      <div style={{ minWidth: '24px' }}>
                        {mIdx < currentModule || (mIdx === currentModule && lIdx < currentLesson) ? <CheckCircle size={18} color="#10b981" /> : <Play size={18} />}
                      </div>
                      <span style={{ fontSize: '0.9rem' }}>{l.title}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const QuizView = ({ quiz, onComplete, onClose }) => {
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    let score = 0;
    quiz.questions.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correct) score++;
    });
    setSubmitted(true);
    onComplete((score / quiz.questions.length) * 100);
  };

  if (submitted) {
    return (
      <div className="glass-card animate-fade" style={{ padding: '4rem', textAlign: 'center' }}>
        <div style={{ marginBottom: '2rem' }}>
          <Trophy size={64} color="#fbbf24" style={{ margin: '0 auto' }} />
        </div>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Congratulations!</h2>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>
          You completed the quiz with a score of <span style={{ color: 'var(--primary)', fontWeight: 700 }}>{Math.round((quiz.questions.filter((q, i) => selectedAnswers[i] === q.correct).length / quiz.questions.length) * 100)}%</span>
        </p>
        <button className="btn btn-primary" onClick={onClose}>Continue Learning</button>
      </div>
    );
  }

  return (
    <div className="glass-card animate-fade" style={{ padding: '2rem' }}>
      <div className="flex-between" style={{ marginBottom: '2rem' }}>
        <h2>{quiz.title}</h2>
        <span style={{ color: 'var(--text-muted)' }}>{quiz.questions.length} Questions</span>
      </div>

      {quiz.questions.map((q, qIdx) => (
        <div key={qIdx} style={{ marginBottom: '2rem', padding: '1.5rem', background: 'var(--surface)', borderRadius: 'var(--radius-md)' }}>
          <p style={{ fontSize: '1.1rem', marginBottom: '1rem', fontWeight: 500 }}>{qIdx + 1}. {q.question}</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {q.options.map((opt, oIdx) => (
              <button 
                key={oIdx}
                onClick={() => setSelectedAnswers({ ...selectedAnswers, [qIdx]: oIdx })}
                style={{ 
                  padding: '1rem', 
                  borderRadius: 'var(--radius-sm)', 
                  border: '1px solid var(--border)',
                  background: selectedAnswers[qIdx] === oIdx ? 'var(--primary)' : 'var(--surface-light)',
                  color: 'white',
                  textAlign: 'left'
                }}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      ))}

      <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'flex-end' }}>
        <button 
          className="btn btn-primary" 
          disabled={Object.keys(selectedAnswers).length < quiz.questions.length}
          onClick={handleSubmit}
        >
          Submit Quiz
        </button>
      </div>
    </div>
  );
};

export default CoursePlayer;
