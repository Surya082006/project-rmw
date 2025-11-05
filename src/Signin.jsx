import React, { useState } from 'react';

const Signin = ({ onSwitchToSignup, onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSignin = (e) => {
    e.preventDefault();
    onLoginSuccess();
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <div style={styles.left}>
          <img
            src="https://cdni.iconscout.com/illustration/premium/thumb/login-access-protection-illustration-svg-download-png-4500319.png"
            alt="signin illustration"
            style={styles.image}
          />
        </div>

        <div style={styles.right}>
          <h1 style={styles.logo}>synergy</h1>
          <h2 style={styles.title}>sign in to your account</h2>

          <form onSubmit={handleSignin} style={styles.form}>
            <input
              type="email"
              placeholder="Enter your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={styles.input}
            />
            <input
              type="password"
              placeholder="Enter your Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={styles.input}
            />
            <button type="submit" style={styles.button}>sign in</button>
          </form>

          <p style={styles.text}>
            don’t have an account? 
            <a href="#" onClick={onSwitchToSignup} style={styles.link}> sign up</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signin;

const styles = {
  page: {
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#f0f2f5',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
  },
  container: {
    display: 'flex',
    backgroundColor: '#fff',
    borderRadius: '15px',
    overflow: 'hidden',
    width: '85%',
    maxWidth: '1100px',
    minHeight: '650px',
  },
  left: {
    flex: 1,
    background: 'linear-gradient(135deg, #6a82fb, #fc5c7d)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: '85%',
    height: 'auto',
    maxWidth: '400px',
  },
  right: {
    flex: 1,
    padding: '60px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
  },
  logo: {
    textAlign: 'center',
    marginBottom: '20px',
    fontSize: '2em',
    color: '#333',
    textTransform: 'lowercase',
  },
  title: {
    textAlign: 'center',
    marginBottom: '30px',
    color: '#333',
    fontSize: '1.4em',
    textTransform: 'lowercase',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  input: {
    padding: '12px 16px',
    border: '1px solid #ccc',
    borderRadius: '6px',
    fontSize: '1.05em',
  },
  button: {
    backgroundColor: '#007bff',
    color: '#fff',
    padding: '14px',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '1.1em',
    marginTop: '5px',
    transition: 'background-color 0.3s',
  },
  text: {
    textAlign: 'center',
    marginTop: '25px',
    color: '#555',
    fontSize: '1em',
    textTransform: 'lowercase',
  },
  link: {
    color: '#007bff',
    textDecoration: 'none',
  },
};
