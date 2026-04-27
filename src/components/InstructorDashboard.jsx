import React, { useState } from 'react';
import { Plus, Trash2, Video, FileText, HelpCircle, Save, X } from 'lucide-react';

const InstructorDashboard = ({ courses, onAddCourse }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCourse, setNewCourse] = useState({
    title: '',
    category: 'Development',
    duration: '10h 30m',
    lessons: 0,
    rating: 4.8,
    price: 0,
    modules: [
      { title: 'Introduction', lessons: [{ title: 'Welcome', content: 'Start your journey here.' }] }
    ],
    quiz: {
      title: 'Final Quiz',
      questions: [{ question: 'What is the first step?', options: ['A', 'B', 'C', 'D'], correct: 0 }]
    }
  });

  const handleAddModule = () => {
    setNewCourse({
      ...newCourse,
      modules: [...newCourse.modules, { title: 'New Module', lessons: [] }]
    });
  };

  const handleAddLesson = (mIdx) => {
    const updatedModules = [...newCourse.modules];
    updatedModules[mIdx].lessons.push({ title: 'New Lesson', content: '' });
    setNewCourse({ ...newCourse, modules: updatedModules, lessons: newCourse.lessons + 1 });
  };

  return (
    <div className="container animate-fade" style={{ padding: '2rem 0' }}>
      <div className="flex-between" style={{ marginBottom: '3rem' }}>
        <div>
          <h2 style={{ fontSize: '2.5rem' }}>Instructor Dashboard</h2>
          <p style={{ color: 'var(--text-muted)' }}>Manage your courses and student progress</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>
          <Plus size={20} /> Create New Course
        </button>
      </div>

      <div className="grid-auto">
        {courses.map(course => (
          <div key={course.id} className="glass-card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                <img src={course.image} alt="" style={{ width: '80px', height: '60px', borderRadius: '8px', objectFit: 'cover' }} />
                <div>
                    <h3 style={{ fontSize: '1.1rem' }}>{course.title}</h3>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{course.category} • {course.lessons} Lessons</p>
                </div>
            </div>
            <div className="flex-between" style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', marginTop: '1rem' }}>
                <div style={{ textAlign: 'center' }}>
                    <p style={{ fontSize: '1.1rem', fontWeight: 700 }}>124</p>
                    <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Students</p>
                </div>
                <div style={{ textAlign: 'center' }}>
                    <p style={{ fontSize: '1.1rem', fontWeight: 700 }}>$1,240</p>
                    <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Earnings</p>
                </div>
                <div style={{ textAlign: 'center' }}>
                    <p style={{ fontSize: '1.1rem', fontWeight: 700 }}>4.9</p>
                    <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Rating</p>
                </div>
            </div>
          </div>
        ))}
      </div>

      {showAddModal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
          <div className="glass" style={{ width: '100%', maxWidth: '800px', maxHeight: '90vh', overflowY: 'auto', borderRadius: 'var(--radius-lg)', padding: '2.5rem' }}>
            <div className="flex-between" style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.8rem' }}>Create New Course</h2>
              <button onClick={() => setShowAddModal(false)} style={{ background: 'transparent', color: 'var(--text-muted)' }}><X size={24} /></button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
               <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Course Title</label>
                  <input 
                    className="glass-card" 
                    style={{ width: '100%', padding: '0.8rem', background: 'var(--surface)', color: 'white', outline: 'none' }}
                    value={newCourse.title}
                    onChange={(e) => setNewCourse({...newCourse, title: e.target.value})}
                    placeholder="e.g. Master React in 30 Days"
                  />
               </div>
               <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>Category</label>
                  <select 
                     className="glass-card" 
                     style={{ width: '100%', padding: '0.8rem', background: 'var(--surface)', color: 'white', outline: 'none' }}
                     value={newCourse.category}
                     onChange={(e) => setNewCourse({...newCourse, category: e.target.value})}
                  >
                    <option>Development</option>
                    <option>Design</option>
                    <option>Business</option>
                    <option>Marketing</option>
                  </select>
               </div>
            </div>

            <div style={{ marginBottom: '2rem' }}>
                <div className="flex-between" style={{ marginBottom: '1rem' }}>
                    <h3 style={{ fontSize: '1.2rem' }}>Curriculum</h3>
                    <button className="btn btn-outline" style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }} onClick={handleAddModule}>
                        <Plus size={14} /> Add Module
                    </button>
                </div>
                
                {newCourse.modules.map((mod, mIdx) => (
                    <div key={mIdx} style={{ background: 'var(--surface)', padding: '1rem', borderRadius: 'var(--radius-md)', marginBottom: '1rem', border: '1px solid var(--border)' }}>
                        <input 
                            style={{ background: 'transparent', border: 'none', color: 'white', fontSize: '1rem', fontWeight: 600, width: '100%', marginBottom: '0.5rem', outline: 'none' }}
                            value={mod.title}
                            onChange={(e) => {
                                const updated = [...newCourse.modules];
                                updated[mIdx].title = e.target.value;
                                setNewCourse({...newCourse, modules: updated});
                            }}
                        />
                        <div style={{ paddingLeft: '1rem', borderLeft: '2px solid var(--primary)' }}>
                            {mod.lessons.map((lesson, lIdx) => (
                                <div key={lIdx} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                                    <input 
                                        className="glass-card" 
                                        style={{ flex: 1, padding: '0.5rem', background: 'var(--surface-light)', fontSize: '0.85rem' }}
                                        value={lesson.title}
                                        placeholder="Lesson Title"
                                        onChange={(e) => {
                                            const updated = [...newCourse.modules];
                                            updated[mIdx].lessons[lIdx].title = e.target.value;
                                            setNewCourse({...newCourse, modules: updated});
                                        }}
                                    />
                                    <button className="btn" style={{ color: '#ef4444' }} onClick={() => {
                                        const updated = [...newCourse.modules];
                                        updated[mIdx].lessons.splice(lIdx, 1);
                                        setNewCourse({...newCourse, modules: updated, lessons: newCourse.lessons - 1});
                                    }}><Trash2 size={16} /></button>
                                </div>
                            ))}
                            <button className="btn" style={{ fontSize: '0.8rem', color: 'var(--primary)', padding: '0.2rem 0' }} onClick={() => handleAddLesson(mIdx)}>
                                + Add Lesson
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex-between">
                <button className="btn btn-outline" onClick={() => setShowAddModal(false)}>Cancel</button>
                <button className="btn btn-primary" onClick={() => {
                    onAddCourse({ ...newCourse, id: Date.now(), image: `https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500` });
                    setShowAddModal(false);
                }}>
                    <Save size={18} /> Publish Course
                </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InstructorDashboard;
