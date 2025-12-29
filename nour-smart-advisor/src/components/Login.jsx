import React from 'react';
import './Login.css';

function Login() {
  return (
    <div className="login-container">
      <h2>Nour Smart Advisor</h2>
      <form className="login-form">
        <input type="text" placeholder="اسم المستخدم" />
        <input type="password" placeholder="كلمة المرور" />
        <button type="submit">تسجيل الدخول</button>
        <button type="button">تسجيل دخول تجريبي</button>
      </form>
    </div>
  );
}

export default Login;
