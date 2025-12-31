import React, { useState, useEffect } from 'react';
import './Header.css';

function Header({ language, setLanguage }) {
  const [time, setTime] = useState(new Date());
  const [prayerTimes, setPrayerTimes] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    fetch('http://api.aladhan.com/v1/timingsByCity?city=Cairo&country=Egypt')
      .then(response => response.json())
      .then(data => {
        setPrayerTimes(data.data.timings);
      })
      .catch(error => console.error("Error fetching prayer times:", error));
  }, []);

  const toggleLanguage = () => {
    setLanguage(language === 'ar' ? 'en' : 'ar');
  };

  return (
    <header className="header-container">
      <div className="language-switcher">
        <button onClick={toggleLanguage}>
          {language === 'ar' ? 'English' : 'العربية'}
        </button>
      </div>
      <div className="prayer-times">
        {prayerTimes ? `الفجر: ${prayerTimes.Fajr}` : 'جار التحميل...'}
      </div>
      <div className="clock">
        {time.toLocaleTimeString()}
      </div>
    </header>
  );
}

export default Header;
