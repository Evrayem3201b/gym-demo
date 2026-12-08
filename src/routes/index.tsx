import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { IMG } from '../images'
import { Img } from '../components/Img'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <>
      <Hero />
      <Intro />
      <Bento />
      <Accountability />
      <Roadmap />
      <LetsGo />
      <Footer />
    </>
  )
}

/* ---------- Hero ---------- */
function Hero() {
  const [promoOpen, setPromoOpen] = useState(true)
  return (
    <header className="hero">
      <Img className="hero__bg" src={IMG.hero} alt="Coach training with a medicine ball" />
      <div className="hero__shade" />

      <nav className="pill-nav" aria-label="Primary">
        <span className="logo-mark" aria-label="Future">F</span>
        <a href="#coaches">Coaches</a>
        <a href="#start" className="btn btn--yellow btn--xs">Get Started</a>
      </nav>

      <div className="hero__copy">
        <h1 className="display">
          Personal training
          <em>anytime, anywhere</em>
        </h1>
        <p className="hero__price">$50 first month, then $199/month.</p>
        <p className="hero__fine">Cancel anytime within your first 30 days for a full refund.</p>
        <a id="start" href="#coaches" className="btn btn--yellow">Find Your Coach</a>
        <p className="hero__stars" aria-label="Rated 4.9 out of 5">
          <span aria-hidden="true">★★★★★</span>
          <small>4.9 · 9.7k Reviews</small>
        </p>
      </div>

      <div className="hero__wordmark">FUTURE</div>

      {promoOpen && (
        <aside className="promo" role="dialog" aria-label="Limited time promo">
          <button className="promo__close" onClick={() => setPromoOpen(false)} aria-label="Dismiss promo">×</button>
          <h2>Limited time promo</h2>
          <p>Save 75% on your first month of personal training with Future.</p>
          <button className="btn btn--outline btn--sm" onClick={() => setPromoOpen(false)}>Let’s Go!</button>
        </aside>
      )}
    </header>
  )
}

/* ---------- Intro ---------- */
function Intro() {
  return (
    <section className="intro">
      <h2 className="h2">Here’s how we turn your goals into reality.</h2>
      <a href="#coaches" className="btn btn--yellow btn--xs">Get Started</a>
    </section>
  )
}

/* ---------- Bento ---------- */
const ACTIVITIES = [
  { icon: '🏋️', name: 'Strength', line: 'Heavy compound lifts, built around what you have.' },
  { icon: '🏃', name: 'Running', line: 'Intervals and easy miles that build toward a 5k.' },
  { icon: '🚴', name: 'Cycling', line: 'Low-impact cardio, indoors or out.' },
  { icon: '🧘', name: 'Yoga', line: 'Mobility flows to keep you moving well.' },
  { icon: '🥊', name: 'Boxing', line: 'Fast combinations that keep your heart rate up.' },
  { icon: '🤸', name: 'HIIT', line: 'Short, hard circuits when time is tight.' },
]

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S']

function Bento() {
  const [activity, setActivity] = useState(0)
  // Day indexes that currently have a workout. Starts as Mon, Tue, Wed→Sat swap.
  const [planned, setPlanned] = useState<number[]>([0, 1, 3, 4])
  const [moved, setMoved] = useState(2)

  const toggleDay = (i: number) => {
    setPlanned((p) => (p.includes(i) ? p.filter((d) => d !== i) : [...p, i]))
    setMoved((m) => m + 1)
  }

  return (
    <section className="bento" id="coaches" aria-label="How Future works">
      <article className="card card--photo card--c6">
        <Img className="card__bg" src={IMG.enjoy} alt="Woman doing a lunge" />
        <div className="card__shade" />
        <header className="card__head card__head--light">
          <h3>Do What You Enjoy</h3>
          <p>Your coach learns your likes and dislikes to keep your workouts fresh and fun.</p>
        </header>
        <div className="activity" role="tablist" aria-label="Activities">
          {ACTIVITIES.map((a, i) => (
            <button
              key={a.name}
              role="tab"
              aria-selected={activity === i}
              aria-label={a.name}
              className={`activity__btn ${activity === i ? 'is-on' : ''}`}
              onClick={() => setActivity(i)}
            >
              <span aria-hidden="true">{a.icon}</span>
            </button>
          ))}
        </div>
        <p className="activity__line" aria-live="polite">
          <strong>{ACTIVITIES[activity].name}.</strong> {ACTIVITIES[activity].line}
        </p>
      </article>

      <article className="card card--grey card--c6">
        <header className="card__head">
          <h3>No Equipment, No Problem</h3>
          <p>Workouts are tailored to your location and available equipment, whether in a hotel room or a fully equipped gym.</p>
        </header>
        <div className="collage">
          <div className="collage__a">
            <Img src={IMG.gymA} alt="Barbell lifting" />
            <span className="badge badge--orange" aria-hidden="true">🏋️</span>
          </div>
          <div className="collage__b">
            <Img src={IMG.gymB} alt="Home stretching" />
            <span className="badge badge--blue" aria-hidden="true">🏃</span>
          </div>
        </div>
      </article>

      <article className="card card--grey card--c5">
        <header className="card__head">
          <h3>Step-by-Step Guidance</h3>
          <p>Easy to follow video instruction with weight and rep counts preset by your coach.</p>
        </header>
        <div className="phone phone--sm">
          <div className="phone__screen">
            <Img src={IMG.stepByStep} alt="Exercise video" />
            <div className="phone__sheet">
              <small>Bodyweight · Slow reps</small>
              <b>Sit-Ups</b>
              <span>10 – 12 reps</span>
              <i className="phone__bar"><u /></i>
            </div>
          </div>
        </div>
      </article>

      <article className="card card--photo card--c7">
        <Img className="card__bg" src={IMG.flexible} alt="Man lifting a kettlebell" />
        <div className="card__shade" />
        <header className="card__head card__head--light">
          <h3>Flexible &amp; Swappable</h3>
          <p>Workouts can be adjusted or swapped to accommodate travel, injury, or a change of plans.</p>
        </header>
        <div className="week">
          <p className="week__label" aria-live="polite">
            {moved} workouts moved
            <small>Tap a day to move your workout</small>
          </p>
          <div className="week__days">
            {DAYS.map((d, i) => (
              <button
                key={i}
                className={`day ${planned.includes(i) ? 'is-on' : ''}`}
                onClick={() => toggleDay(i)}
                aria-pressed={planned.includes(i)}
                aria-label={`${['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'][i]} workout`}
              >
                {planned.includes(i) ? '✓' : d}
              </button>
            ))}
          </div>
        </div>
      </article>

      <article className="card card--photo card--c7">
        <Img className="card__bg" src={IMG.wearable} alt="Athlete mid-run" />
        <div className="card__shade card__shade--soft" />
        <header className="card__head card__head--light">
          <h3>Pair Your Wearables</h3>
          <p>Flow through your workout hands-free when you pair an Apple Watch.</p>
        </header>
        <div className="watch">
          <div className="watch__body">
            <small>10 of 12 <span>10:09</span></small>
            <b className="watch__hr">♥ 132 BPM</b>
            <span>20lb</span>
            <strong>Alternating Bicep Curls</strong>
            <i className="watch__bar"><u /></i>
          </div>
          <ul className="watch__list">
            {[
              ['3 Point Dumbbell Rows', '10 reps · 20 lb dbs'],
              ['Dumbbell Goblet Squats', '0:30 · Right Side'],
              ['Alternating Bicep Curls', '20 reps · 20 lb dbs'],
            ].map(([t, s]) => (
              <li key={t}>
                <div><b>{t}</b><small>{s}</small></div>
                <span className="tick" aria-hidden="true">✓</span>
              </li>
            ))}
          </ul>
        </div>
      </article>

      <article className="card card--grey card--c5">
        <header className="card__head">
          <h3>Form Feedback</h3>
          <p>Doubting your form? Press record to get feedback from your coach.</p>
        </header>
        <div className="form-fb">
          <div className="form-fb__video">
            <Img src={IMG.form} alt="Recorded exercise clip" />
            <span className="rec">● Stop Recording <small>00:05</small></span>
          </div>
          <div className="form-fb__msg">
            <Img className="avatar" src={IMG.coachAvatar} alt="Coach" />
            <p>Looking good! Next time, let’s keep the eyes down and spine neutral.</p>
          </div>
        </div>
      </article>
    </section>
  )
}

/* ---------- Accountability ---------- */
function Accountability() {
  return (
    <section className="dark">
      <h2 className="h2 h2--light">
        Say hello to your
        <em className="serif-it">accountability partner.</em>
      </h2>
      <div className="phone phone--lg">
        <div className="phone__island" />
        <div className="phone__chat-head">
          <Img className="avatar" src={IMG.coachAvatar} alt="Coach Katie" />
          <div>
            <b>Coach Katie</b>
            <small>New video check-in</small>
          </div>
        </div>
        <div className="phone__video">
          <Img src={IMG.coach} alt="Coach Katie smiling" />
        </div>
        <p className="bubble">Nice lift, Alex! You recovered quickly between sets — that Zone 2 work’s paying off 💪</p>
      </div>
    </section>
  )
}

/* ---------- Roadmap ---------- */
function Roadmap() {
  const groups = [
    { t: 'Schedule', l: ['Committed to 4 days/week', 'Prefers AM workouts', 'Travels for work 1x/month'] },
    { t: 'Experience', l: ['Short distance running', 'Yoga', 'HIIT classes'] },
    { t: 'Goals', l: ['Build a consistent routine', 'Feel confident in the gym', 'Train for a 5k in two months'] },
    { t: 'Equipment', l: ['Access to a gym', 'Yoga mat & dumbbells at home'] },
    { t: 'Injury Record', l: ['Lower back pain', 'Recovered from knee injury'] },
  ]
  return (
    <section className="roadmap">
      <div className="roadmap__intro">
        <h2 className="h2">A 360° fitness roadmap that’s uniquely yours.</h2>
        <p>Your coach learns about you, crafts a personalized plan around your goals, and optimizes it over time.</p>
      </div>
      <div className="roadmap__stage">
        <Img className="card__bg" src={IMG.roadmap} alt="Runner on a trail" />
        <div className="card__shade card__shade--side" />
        <div className="member">
          <Img className="avatar avatar--lg" src={IMG.member} alt="Michael" />
          <div><b>Michael</b><small>Future Member</small></div>
        </div>
        <div className="glass-grid">
          {groups.map((g) => (
            <div className="glass" key={g.t}>
              <h4>{g.t}</h4>
              <ul>{g.l.map((x) => <li key={x}>+ {x}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- Let's go ---------- */
function LetsGo() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  return (
    <section className="letsgo">
      <p className="letsgo__title">Let’s go</p>
      <form
        className="letsgo__form"
        onSubmit={(e) => {
          e.preventDefault()
          if (email.trim()) setSent(true)
        }}
      >
        <label htmlFor="email">Stay up to date with Future</label>
        {sent ? (
          <p className="letsgo__ok" role="status">You’re on the list. Demo only — nothing was saved.</p>
        ) : (
          <div className="field">
            <input id="email" type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <button type="submit" aria-label="Subscribe">→</button>
          </div>
        )}
      </form>
    </section>
  )
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div>
          <p>Ready for your Future?</p>
          <a href="#coaches" className="btn btn--yellow btn--xs">Find My Coach</a>
        </div>
        <nav className="footer__cols" aria-label="Footer">
          <div><h5>Learn</h5><a href="#coaches">Coaches</a><a href="#coaches">Blog</a><a href="#coaches">FAQ</a></div>
          <div><h5>Company</h5><a href="#coaches">About</a><a href="#coaches">Shop</a><a href="#coaches">Careers</a></div>
          <div><h5>Connect</h5><a href="#coaches">Instagram</a><a href="#coaches">TikTok</a><a href="#coaches">X</a></div>
        </nav>
      </div>
      <div className="footer__giant" aria-hidden="true">FUTURE</div>
      <div className="footer__legal">
        <span>© 2026 All rights reserved</span>
        <span>Privacy Policy &nbsp; Consumer Health Data Policy &nbsp; Terms</span>
      </div>
    </footer>
  )
}
