import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import CourseCard from './components/CourseCard';
import CoursePlayer from './components/CoursePlayer';
import InstructorDashboard from './components/InstructorDashboard';
import { Sparkles, Users, Award, BookOpen } from 'lucide-react';

const INITIAL_COURSES = [
  {
    id: 1,
    title: 'Full-Stack Web Development Bootcamp',
    category: 'Development',
    duration: '45h 20m',
    lessons: 120,
    rating: 4.9,
    price: 99,
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500',
    modules: [
      {
        title: 'HTML & CSS Fundamentals',
        lessons: [
          { title: 'Introduction to Web', content: 'Web development is the work involved in developing a website for the Internet...' },
          { title: 'CSS Layouts', content: 'Learn about Box Model, Flexbox, and Grid...' }
        ]
      },
      {
        title: 'JavaScript Deep Dive',
        lessons: [
          { title: 'Variables & Logic', content: 'Understanding the building blocks of JS...' },
          { title: 'Async Operations', content: 'Mastering Promises and Fetch API...' }
        ]
      }
    ],
    quiz: {
      title: 'Foundation Quiz',
      questions: [
        { question: 'What does CSS stand for?', options: ['Colorful Style Sheets', 'Creative Style Sheets', 'Cascading Style Sheets', 'Computer Style Sheets'], correct: 2 },
        { question: 'Which tag is used for links?', options: ['<link>', '<a>', '<href>', '<url>'], correct: 1 }
      ]
    }
  },
  {
    id: 2,
    title: 'Modern UI/UX Design Principles',
    category: 'Design',
    duration: '18h 15m',
    lessons: 45,
    rating: 4.8,
    price: 49,
    image: 'https://images.unsplash.com/photo-1558655146-d09347e92766?w=500',
    modules: [
      {
        title: 'Design Thinking',
        lessons: [
          { title: 'Empathy Mapping', content: 'How to understand your users...' },
          { title: 'Prototyping', content: 'Wireframes to high-fidelity designs...' }
        ]
      }
    ],
    quiz: {
      title: 'Design Quiz',
      questions: [
        { question: 'What is white space?', options: ['Negative space', 'Empty space', 'Both', 'None'], correct: 2 }
      ]
    }
  }
];

function App() {
  const [user, setUser] = useState({ name: 'Alex Johnson', role: 'Student' });
  const [courses, setCourses] = useState(INITIAL_COURSES);
  const [enrolledIds, setEnrolledIds] = useState([1]);
  const [page, setPage] = useState('home'); // home, dashboard, player
  const [activeCourse, setActiveCourse] = useState(null);

  const handleEnroll = (course) => {
    if (enrolledIds.includes(course.id)) {
      setActiveCourse(course);
      setPage('player');
    } else {
      setEnrolledIds([...enrolledIds, course.id]);
    }
  };

  const handleAddCourse = (newCourse) => {
    setCourses([newCourse, ...courses]);
  };

  const renderContent = () => {
    if (page === 'player' && activeCourse) {
      return <CoursePlayer course={activeCourse} onBack={() => setPage('dashboard')} onCompleteQuiz={() => {}} />;
    }

    if (page === 'dashboard') {
      if (user.role === 'Instructor') {
        return <InstructorDashboard courses={courses} onAddCourse={handleAddCourse} />;
      }
      return (
        <div className="container animate-fade" style={{ padding: '4rem 0' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>My Learning</h2>
          <div className="grid-auto">
            {courses.filter(c => enrolledIds.includes(c.id)).map(course => (
              <CourseCard 
                key={course.id} 
                course={course} 
                isEnrolled={true} 
                onEnroll={() => { setActiveCourse(course); setPage('player'); }} 
              />
            ))}
          </div>
        </div>
      );
    }

    // Home Page
    return (
      <div className="animate-fade">
        {/* Hero Section */}
        <section style={{ padding: '8rem 0 4rem 0', textAlign: 'center', position: 'relative' }}>
          <div style={{ position: 'absolute', top: '10%', left: '50%', transform: 'translateX(-50%)', width: '600px', height: '300px', background: 'var(--primary)', filter: 'blur(150px)', opacity: 0.15, zIndex: -1 }}></div>
          <div className="container">
            <span style={{ background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)', padding: '0.5rem 1rem', borderRadius: '30px', fontSize: '0.9rem', fontWeight: 600, border: '1px solid var(--border)' }}>
              🚀 Start your learning journey today
            </span>
            <h1 style={{ fontSize: '4.5rem', margin: '2rem 0', lineHeight: 1.1 }}>
              Master New Skills with <br /><span className="gradient-text">Lumina Academy</span>
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem', maxWidth: '700px', margin: '0 auto 3rem auto' }}>
              Access high-quality courses from world-class instructors. Learn at your own pace and achieve your goals with Lumina.
            </p>
            <div className="flex-between" style={{ justifyContent: 'center', gap: '1.5rem' }}>
              <button className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }} onClick={() => {
                const element = document.getElementById('catalog');
                element.scrollIntoView({ behavior: 'smooth' });
              }}>
                Browse Courses
              </button>
              <button className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                Join as Instructor
              </button>
            </div>

            <div className="flex-between" style={{ justifyContent: 'center', gap: '4rem', marginTop: '5rem' }}>
               <div style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: '1.5rem', fontWeight: 700 }}>10k+</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Students</p>
               </div>
               <div style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: '1.5rem', fontWeight: 700 }}>500+</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Courses</p>
               </div>
               <div style={{ textAlign: 'center' }}>
                  <p style={{ fontSize: '1.5rem', fontWeight: 700 }}>95%</p>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Success Rate</p>
               </div>
            </div>
          </div>
        </section>

        {/* Featured Courses */}
        <section id="catalog" style={{ padding: '6rem 0' }}>
          <div className="container">
            <div className="flex-between" style={{ marginBottom: '3rem' }}>
              <div>
                <h2 style={{ fontSize: '2.5rem' }}>Popular Courses</h2>
                <p style={{ color: 'var(--text-muted)' }}>Handpicked courses to start your career</p>
              </div>
              <button className="btn btn-outline">View All</button>
            </div>
            
            <div className="grid-auto">
              {courses.map(course => (
                <CourseCard 
                  key={course.id} 
                  course={course} 
                  isEnrolled={enrolledIds.includes(course.id)} 
                  onEnroll={handleEnroll} 
                />
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section style={{ padding: '6rem 0', background: 'var(--surface)' }}>
          <div className="container">
            <div className="grid-auto" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
               <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
                  <div style={{ background: 'rgba(99, 102, 241, 0.1)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
                    <Sparkles color="var(--primary)" />
                  </div>
                  <h3>Expert Mentors</h3>
                  <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Learn from industry experts with real-world experience.</p>
               </div>
               <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
                  <div style={{ background: 'rgba(168, 85, 247, 0.1)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
                    <Award color="var(--secondary)" />
                  </div>
                  <h3>Certificates</h3>
                  <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Get recognized for your hard work with digital certificates.</p>
               </div>
               <div className="glass-card" style={{ padding: '2rem', textAlign: 'center' }}>
                  <div style={{ background: 'rgba(236, 72, 153, 0.1)', width: '60px', height: '60px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem auto' }}>
                    <Users color="var(--accent)" />
                  </div>
                  <h3>Community</h3>
                  <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Join a global community of learners and collaborators.</p>
               </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer style={{ padding: '4rem 0', borderTop: '1px solid var(--border)' }}>
          <div className="container" style={{ textAlign: 'center' }}>
             <p style={{ color: 'var(--text-muted)' }}>© 2026 Lumina Academy. Built with Excellence.</p>
          </div>
        </footer>
      </div>
    );
  };

  return (
    <div className="App">
      <Navbar user={user} setUser={setUser} setPage={setPage} />
      <main>
        {renderContent()}
      </main>
    </div>
  );
}

export default App;
