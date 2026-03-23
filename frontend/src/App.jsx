import { useState } from 'react';
import './App.css';

function App() {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [preferences, setPreferences] = useState('moderate');
  const [targetGoal, setTargetGoal] = useState('lean_bulk');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await fetch('http://127.0.0.1:8000/prompt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          height,
          weight,
          preferences: preferences === 'moderate' ? 'medium' : preferences,
          target_goal: targetGoal,
        }),
      });

      if (!res.ok) throw new Error('Failed to generate workout program');

      const json = await res.json();
      setData(json.message);
      console.log(json);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const days = [
    'monday',
    'tuesday',
    'wednesday',
    'thursday',
    'friday',
    'saturday',
    'sunday',
  ];

  const categoryLabels = {
    upper_body: 'Upper Body',
    lower_body: 'Lower Body',
    core: 'Core',
    cardio: 'Cardio',
  };

  return (
    <div className='app-wrapper'>
      <header className='app-header'>
        <div className='header-content'>
          <h1 className='app-title'>FitFlow</h1>
          <p className='app-subtitle'>Your Personalized Workout Program</p>
        </div>
      </header>

      <main className='app-main'>
        <section className='form-section'>
          <div className='form-wrapper'>
            <h2>Let's Get Started</h2>
            <p className='form-description'>
              Enter your details and we'll create a custom workout plan just for
              you
            </p>

            <form onSubmit={handleSubmit} className='form'>
              <div className='form-group'>
                <label htmlFor='height'>Height</label>
                <input
                  id='height'
                  type='text'
                  placeholder="e.g., 5'6 or 180cm"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  required
                />
              </div>

              <div className='form-group'>
                <label htmlFor='weight'>Weight</label>
                <input
                  id='weight'
                  type='text'
                  placeholder='e.g., 70kg or 155lbs'
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  required
                />
              </div>

              <div className='form-group'>
                <label htmlFor='preferences'>Experience Level</label>
                <div className='radio-group'>
                  <label className='radio-label'>
                    <input
                      type='radio'
                      name='preferences'
                      value='easy'
                      checked={preferences === 'easy'}
                      onChange={(e) => setPreferences(e.target.value)}
                    />
                    <span className='radio-custom'></span>
                    <span>Beginner</span>
                  </label>
                  <label className='radio-label'>
                    <input
                      type='radio'
                      name='preferences'
                      value='moderate'
                      checked={preferences === 'moderate'}
                      onChange={(e) => setPreferences(e.target.value)}
                    />
                    <span className='radio-custom'></span>
                    <span>Intermediate</span>
                  </label>
                  <label className='radio-label'>
                    <input
                      type='radio'
                      name='preferences'
                      value='hard'
                      checked={preferences === 'hard'}
                      onChange={(e) => setPreferences(e.target.value)}
                    />
                    <span className='radio-custom'></span>
                    <span>Advanced</span>
                  </label>
                </div>
              </div>

              <div className='form-group'>
                <label htmlFor='goal'>Target Goal</label>
                <div className='radio-group'>
                  <label className='radio-label'>
                    <input
                      type='radio'
                      name='goal'
                      value='lose_weight'
                      checked={targetGoal === 'lose_weight'}
                      onChange={(e) => setTargetGoal(e.target.value)}
                    />
                    <span className='radio-custom'></span>
                    <span>Lose Weight</span>
                  </label>
                  <label className='radio-label'>
                    <input
                      type='radio'
                      name='goal'
                      value='lean_bulk'
                      checked={targetGoal === 'lean_bulk'}
                      onChange={(e) => setTargetGoal(e.target.value)}
                    />
                    <span className='radio-custom'></span>
                    <span>Lean Bulk</span>
                  </label>
                  <label className='radio-label'>
                    <input
                      type='radio'
                      name='goal'
                      value='bulk'
                      checked={targetGoal === 'bulk'}
                      onChange={(e) => setTargetGoal(e.target.value)}
                    />
                    <span className='radio-custom'></span>
                    <span>Bulk</span>
                  </label>
                  <label className='radio-label'>
                    <input
                      type='radio'
                      name='goal'
                      value='maintain'
                      checked={targetGoal === 'maintain'}
                      onChange={(e) => setTargetGoal(e.target.value)}
                    />
                    <span className='radio-custom'></span>
                    <span>Maintain</span>
                  </label>
                </div>
              </div>

              <button type='submit' disabled={loading} className='submit-btn'>
                {loading ? (
                  <>
                    <span className='spinner'></span>
                    Generating...
                  </>
                ) : (
                  'Generate Program'
                )}
              </button>
            </form>

            {error && (
              <div className='alert alert-error'>
                <span>{error}</span>
              </div>
            )}
          </div>
        </section>

        {data && (
          <section className='results-section'>
            <div className='results-header'>
              <h2>Your Weekly Plan</h2>
              <p>Follow this structured program for optimal results</p>
            </div>

            <div className='week-grid'>
              {days.map((day) => {
                const dayData = data[day];
                const categories = [
                  'upper_body',
                  'lower_body',
                  'core',
                  'cardio',
                ];
                const hasWorkout = categories.some(
                  (cat) => dayData[cat] && dayData[cat].length > 0,
                );

                return (
                  <div key={day} className='day-card'>
                    <div className='day-header'>
                      <h3>{day.charAt(0).toUpperCase() + day.slice(1)}</h3>
                      {!hasWorkout && <span className='rest-badge'>Rest</span>}
                    </div>

                    {hasWorkout ? (
                      <div className='workout-content'>
                        {categories.map((category) => {
                          const exercises = dayData[category];
                          if (!exercises || exercises.length === 0) return null;

                          return (
                            <div key={category} className='category-block'>
                              <div className='category-header'>
                                <span className='category-name'>
                                  {categoryLabels[category]}
                                </span>
                              </div>
                              <div className='exercises'>
                                {exercises.map((exercise, idx) => (
                                  <div key={idx} className='exercise'>
                                    <div className='exercise-header'>
                                      <span className='exercise-name'>
                                        {exercise.name}
                                      </span>
                                      <span className='exercise-volume'>
                                        {exercise.sets}x{exercise.reps}
                                      </span>
                                    </div>
                                    <p className='exercise-desc'>
                                      {exercise.description}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className='rest-day-content'>
                        <p>Recovery Day</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
