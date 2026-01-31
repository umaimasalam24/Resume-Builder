import './signup.css'
import { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from './Templates/firebase';

export default function Signup() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert('Signed up!');
    } catch (error) {
      alert(error.message);
    }
    then(() => {
      window.location.href = '/home';
    })
  };

return (
  <div className="body">
  <div className="signup-container">
    <h2>Signup</h2>
    <form onSubmit={handleSignup}>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit">Signup</button>
      <p className="auth-link">
  Already have an account? <span onClick={() => window.location.href = "/"}>Login</span>
</p>
    </form>
  </div>
  </div>
);
}

