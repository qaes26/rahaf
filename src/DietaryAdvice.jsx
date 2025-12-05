import React from 'react';
import './DietaryAdvice.css';

function DietaryAdvice({ onClose }) {
  const foodsToAvoid = [
    "الأطعمة الغنية بالدهون والمقلية",
    "منتجات الألبان التي تحتوي على اللاكتوز",
    "الفواكه التي تحتوي على نسبة عالية من الفركتوز (التفاح، البطيخ)",
    "البقوليات (الفاصوليا، العدس، الحمص)",
    "الخضروات التي تسبب الغازات (البروكلي، القرنبيط، الملفوف)",
    "المشروبات التي تحتوي على الكافيين (القهوة، الشاي)",
    "الأطعمة الحارة والتوابل",
    "المحليات الصناعية",
    "الأطعمة المصنعة والمعلبة"
  ];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-button" onClick={onClose}>&times;</button>
        <h2>أطعمة يُنصح بتجنبها لصحة القولون</h2>
        <ul>
          {foodsToAvoid.map((food, index) => (
            <li key={index}>{food}</li>
          ))}
        </ul>
        <p className="disclaimer">
          هذه نصائح عامة. يرجى استشارة الطبيب للحصول على توصيات تناسب حالتك الصحية.
        </p>
      </div>
    </div>
  );
}

export default DietaryAdvice;
