import React from 'react';
import { Play, Star, Clock, BookOpen } from 'lucide-react';

const CourseCard = ({ course, onEnroll, isEnrolled }) => {
  return (
    <div className="glass-card" style={{ overflow: 'hidden' }}>
      <div style={{ position: 'relative', height: '180px' }}>
        <img 
          src={course.image || `https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500&auto=format&fit=crop&q=60`} 
          alt={course.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(0,0,0,0.6)', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Star size={14} color="#fbbf24" fill="#fbbf24" />
          {course.rating}
        </div>
      </div>

      <div style={{ padding: '1.5rem' }}>
        <p style={{ color: 'var(--primary)', fontSize: '0.8rem', fontWeight: 600, marginBottom: '0.5rem', textTransform: 'uppercase' }}>{course.category}</p>
        <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>{course.title}</h3>
        
        <div className="flex-between" style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Clock size={16} />
            {course.duration}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <BookOpen size={16} />
            {course.lessons} Lessons
          </div>
        </div>

        <div className="flex-between">
          <div style={{ fontWeight: 700, fontSize: '1.25rem' }}>
            {course.price === 0 ? 'Free' : `$${course.price}`}
          </div>
          <button 
            className={`btn ${isEnrolled ? 'btn-outline' : 'btn-primary'}`}
            onClick={() => onEnroll(course)}
          >
            {isEnrolled ? 'View Course' : 'Enroll Now'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
