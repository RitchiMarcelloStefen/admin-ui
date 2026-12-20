import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import AuthLayout from '../assets/components/Layouts/AuthLayout'
import FormSignIn from '../assets/components/Fragments/FormSignIn'
import { loginService } from '../services/authService'
import { AuthContext } from '../context/authContext'

function SignIn() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async (email, password) => {
    setErrorMessage('');
    setIsSubmitting(true);

    try {
      const { refreshToken } = await loginService(email.trim(), password);
      login(refreshToken);
      navigate('/', { replace: true });
    } catch (err) {
      setErrorMessage(err.msg || err.message || 'Login gagal. Silakan coba lagi.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout>
      <FormSignIn
        onSubmit={handleLogin}
        errorMessage={errorMessage}
        isSubmitting={isSubmitting}
      />
    </AuthLayout>
  )
}

export default SignIn