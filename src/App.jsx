import React, { useState, useEffect } from 'react';
import './App.css';
import DietaryAdvice from './DietaryAdvice.jsx';

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [showAdvice, setShowAdvice] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 4000); // 4 seconds
    return () => clearTimeout(timer);
  }, []);

  const schedule = [
    { day: 'السبت', meals: 3 },
    { day: 'الأحد', meals: 2 },
    { day: 'الاثنين', meals: 4 },
    { day: 'الثلاثاء', meals: 3 },
    { day: 'الأربعاء', meals: 0 },
    { day: 'الخميس', meals: 2 },
    { day: 'الجمعة', meals: 2 },
  ];

  const getMealWord = (count) => {
    if (count === 0) return 'راحة';
    if (count === 1) return 'وجبة واحدة';
    if (count === 2) return 'وجبتان';
    if (count >= 3 && count <= 10) return `${count} وجبات`;
    return `${count} وجبة`;
  }

  if (showSplash) {
    return (
      <div className="splash-screen">
        <div className="splash-content">
          <div className="heart"></div>
          <h1>من قيس إلى أميرته وروحه وحياته رهف</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      {showAdvice && <DietaryAdvice onClose={() => setShowAdvice(false)} />}
      <header className="app-header">
        <h1>جدول رهف الصحي</h1>
        <p>مقدم بحب من أميرك قيس ❤️</p>
      </header>
      <main className="schedule-grid">
        {schedule.map((item) => (
          <div className="day-card" key={item.day}>
            <h2>{item.day}</h2>
            <div className="meals-info">
              <p>
                {item.meals > 0 ? (
                  <>
                    <span className="meal-count">{item.meals}</span>
                    <span className="meal-text">{getMealWord(item.meals).split(' ')[1] || 'وجبات'}</span>
                  </>
                ) : (
                  <span className="rest-day">راحة</span>
                )}
              </p>
            </div>
          </div>
        ))}
      </main>
      <div className="advice-button-container">
        <button className="advice-button" onClick={() => setShowAdvice(true)}>
          نصائح مهمة للقولون
        </button>
      </div>
      <footer className="app-footer">
        <p>صنع بكل الحب خصيصاً لـ رهف</p>
      </footer>
    </div>
  );
}

export default App;
