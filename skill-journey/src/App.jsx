import { useState } from 'react'
import './App.css'

const courses = [
  { id: 1, title: 'UI Design Fundamentals', category: 'Design', progress: 72, lessons: '12 / 16', image: '/illustrations/doing.png' },
  { id: 2, title: 'The Art of Public Speaking', category: 'Communication', progress: 40, lessons: '4 / 10', image: '/illustrations/mentored.png' },
  { id: 3, title: 'Creative Problem Solving', category: 'Business', progress: 18, lessons: '2 / 12', image: '/illustrations/clarity.png' },
]

function App() {
  const [activeNav, setActiveNav] = useState('Overview')

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="brand" type="button" onClick={() => setActiveNav('Overview')} aria-label="Skill Journey home">
          <span className="brand-mark">s</span>
          <span>skill journey</span>
        </button>

        <nav className="main-nav" aria-label="Main navigation">
          {[
            ['Overview', 'grid'],
            ['My Courses', 'book'],
            ['Explore', 'compass'],
            ['Messages', 'chat'],
          ].map(([label, icon]) => (
            <button
              key={label}
              type="button"
              className={activeNav === label ? 'nav-item active' : 'nav-item'}
              onClick={() => setActiveNav(label)}
            >
              <span className={`nav-icon ${icon}`} aria-hidden="true" />
              <span>{label}</span>
              {label === 'Messages' && <span className="notification">3</span>}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button type="button" className="nav-item">
            <span className="nav-icon settings" aria-hidden="true" />
            <span>Settings</span>
          </button>
          <div className="user-card">
            <div className="avatar">AM</div>
            <div>
              <strong>Alex Morgan</strong>
              <span>Pro member</span>
            </div>
            <button type="button" className="more-button" aria-label="Open user menu">•••</button>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="eyebrow">Tuesday, 24 September</p>
            <h1>Welcome back, Alex</h1>
          </div>
          <div className="header-actions">
            <button type="button" className="search-button" aria-label="Search">
              <span className="search-symbol" aria-hidden="true" />
            </button>
            <button type="button" className="bell-button" aria-label="Notifications">
              <span aria-hidden="true">♢</span>
              <i />
            </button>
          </div>
        </header>

        <section className="hero-card" aria-labelledby="hero-title">
          <div className="hero-copy">
            <span className="hero-tag">NEW LEARNING PATH</span>
            <h2 id="hero-title">Build skills that<br />shape your future.</h2>
            <p>Follow a clear learning path designed around your goals and pace.</p>
            <button type="button" className="primary-button" onClick={() => setActiveNav('My Courses')}>
              Explore courses <span aria-hidden="true">→</span>
            </button>
          </div>
          <div className="hero-art">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <img src="/illustrations/achieve.png" alt="Student working on a laptop" />
          </div>
        </section>

        <section className="progress-section" aria-labelledby="progress-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">KEEP GOING</p>
              <h2 id="progress-title">Continue learning</h2>
            </div>
            <button type="button" className="text-button" onClick={() => setActiveNav('My Courses')}>
              View all <span aria-hidden="true">→</span>
            </button>
          </div>

          <div className="course-grid">
            {courses.map((course) => (
              <article className="course-card" key={course.id}>
                <div className="course-image">
                  <img src={course.image} alt="" />
                  <span className="course-category">{course.category}</span>
                </div>
                <div className="course-body">
                  <h3>{course.title}</h3>
                  <div className="progress-meta">
                    <span>{course.lessons} lessons</span>
                    <strong>{course.progress}%</strong>
                  </div>
                  <div className="progress-track" aria-label={`${course.progress}% complete`}>
                    <span style={{ width: `${course.progress}%` }} />
                  </div>
                  <button type="button" className="continue-button" onClick={() => setActiveNav(course.title)}>
                    Continue <span aria-hidden="true">→</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}

export default App
