import React, { useState } from 'react';
import './Login.css';
import Header from './Header';

const translations = {
  ar: {
    title: "Nour Smart Advisor",
    usernamePlaceholder: "اسم المستخدم",
    passwordPlaceholder: "كلمة المرور",
    loginButton: "تسجيل الدخول",
    demoButton: "تسجيل دخول تجريبي",
  },
  en: {
    title: "Nour Smart Advisor",
    usernamePlaceholder: "Username",
    passwordPlaceholder: "Password",
    loginButton: "Login",
    demoButton: "Demo Login",
  }
};

function Login() {
  const [language, setLanguage] = useState('ar');
  const t = translations[language];

  const playClickSound = () => {
    const audio = new Audio('/click.mp3');
    audio.play();
  };

  return (
    <div className="login-container">
      <Header language={language} setLanguage={setLanguage} />
      <h2>{t.title}</h2>
      <form className="login-form">
        <input type="text" placeholder={t.usernamePlaceholder} />
        <input type="password" placeholder={t.passwordPlaceholder} />
        <button type="submit" onClick={playClickSound}>
          <img src="/icons/gavel.svg" alt="Gavel Icon" />
          {t.loginButton}
        </button>
        <button type="button" onClick={playClickSound}>
          <img src="/icons/balance-scale.svg" alt="Balance Scale Icon" />
          {t.demoButton}
        </button>
      </form>
    </div>
  );
}

export default Login;
