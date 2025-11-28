import React,{useState,useContext} from 'react'
import { authStyles as styles} from '../assets/dummystyle'
import { UserContext } from '../context/UserContext';
import { useNavigate } from 'react-router-dom';
import { validateEmail } from '../utils/helper';
import {axiosInstance} from '../utils/axiosInstance'
import { API_PATHS } from '../utils/apiPaths';

import { Input } from './Inputs';

const SignUp = ({setCurrentPage}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const { updateUser } = useContext(UserContext);
  const navigate = useNavigate();
  const handleSignUp=async(e)=>{
    e.preventDefault()
    if(!fullName){
        setError("Please enter full name")
        return
    }   
    if(!validateEmail(email)){
        setError("Please enter valid email")
        return
    }
    if(!password){
        setError("Please enter password")
        return

    }
    setError('')
    
    try {
        const response=await axiosInstance.post(API_PATHS.AUTH.REGISTER,{
            name:fullName,
            email,
            password
        })
        const {token}=response.data
       if (token) {
        localStorage.setItem('token', token);
        // Assuming response.data contains the user object or you need to pass specific data
        updateUser(response.data);
        navigate('/dashboard');
      } 
        
    } catch (error) {
const errorMessage = error.response // Checks if response exists
 ? error.response.data.message || 'Registration failed. Please try again.'
: error.message || 'An unexpected error occurred.'; // Falls back to error.message (which will contain the network error text)

 setError(errorMessage);

 }
  }
  return (
    <div className={styles.signupContainer}>
       <div className={styles.headerWrapper}>
        <h3 className={styles.signupTitle}>Create Account</h3>
        <p className={styles.signupSubtitle}>Join thousands of professionals today</p>
       </div>
       {/* FORM */}
       <form onSubmit={handleSignUp} className={styles.signupForm}>
        <Input value={fullName} onChange={({target})=>setFullName(target.value)}
        label='FullName'
        placeholder='Ram'
        type='text'
        />
        <Input value={email} onChange={({target})=>setEmail(target.value)}
        label='Email'
        placeholder='email@example.com'
        type='email'
        />
        <Input value={password} onChange={({target})=>setPassword(target.value)}
        label='Password'
        placeholder='Min 8 Characters'
        type='password'
        />
        {error && <div className={styles.errorMessage}>{error}</div>}
        <button type='submit' className={styles.signupSubmit}>
            Create Account
        </button>
        
        {/*Footer*/}
        <p className={styles.switchText}>
         Already have an account?{ ''}
         <button onClick={()=>setCurrentPage('login')}
            type='button' className={styles.signupSwitchButton}>
            Sign In
         </button>
        </p>
       </form>
      
   
    </div>
    
  )
}

export default SignUp
