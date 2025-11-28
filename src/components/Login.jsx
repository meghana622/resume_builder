import React, { useContext, useState } from 'react';
import { UserContext } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';
import { API_PATHS } from '../utils/apiPaths';
import { validateEmail } from '../utils/helper';
import { authStyles as styles } from '../assets/dummystyle';
import { Input } from './Inputs';
import { axiosInstance } from '../utils/axiosInstance';

const Login = ({ setCurrentPage }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const { updateUser } = useContext(UserContext);

  const navigate = useNavigate();

  // 2. **ERROR: Logic must be encapsulated in a handler function.**
  const handleLogin = async (e) => {
    e.preventDefault();
    

    if (!validateEmail(email)) { // 💡 Corrected: Call validateEmail with the 'email' state
      setError("Please enter a valid email address.");
      return;
    }
    if (!password) { 
      setError("Please enter your password.");
      return;
    }

    // setError('') is redundant here since we set it to null earlier, but can be kept.

    try {
      const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, { email, password });
      
      const { token } = response.data; // Assuming token is directly on response.data

      // 6. **ERROR: `token` variable is undeclared in the scope.**
      // You must destructure it from `response.data` or use `response.data.token`.
      if (token) { 
        localStorage.setItem('token', token);
        updateUser(response.data); // Pass relevant user data
        navigate('/dashboard');
      } else {
        setError("Login successful, but token was not received. Please try again.");
      }
      
    } catch (error) {
      // Improved error handling
      const errorMessage = error;
      setError(errorMessage,"LoGIN FAILED");
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.headerWrapper}>
        <h3 className={styles.title}>Welcome Back</h3>
        <p className={styles.subtitle}>
          Sign in to continue building amazing resumes
        </p>
      </div>
      
      {/* 7. **ERROR: Missing Form Structure to handle the login logic.** */}
      <form onSubmit={handleLogin} className={styles.form}>
        {/* Placeholder for Input components */}
        {/* You need to ensure the `Input` component is imported and correctly handles props */}
        
        <Input 
          value={email} 
          onChange={({ target }) => setEmail(target.value)}
          label='Email'
          placeholder='email@example.com'
          type='email'
        />
        
        <Input 
          value={password} 
          onChange={({ target }) => setPassword(target.value)}
          label='Password'
          placeholder='Min 8 Characters'
          type='password'
        />
        
        {error && <div className={styles.errorMessage}>{error}</div>}
        
        <button type='submit' className={styles.submitButton}>
          Sign In
        </button>
        
        {/* Footer to switch to sign up */}
        <p className={styles.switchText}>
          Don't have an account?{' '}
          <button
            onClick={() => setCurrentPage('signup')}
            type='button'
            className={styles.switchButton}
          >
            Sign Up
          </button>
        </p>

      </form>
    </div>
  );
};

export default Login;