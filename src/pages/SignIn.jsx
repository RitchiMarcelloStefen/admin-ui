import AuthLayout from '../assets/components/Layouts/AuthLayout'
import FormSignIn from '../assets/components/Fragments/FormSignIn'

function SignIn({ onSwitch }) {
  return (
    <AuthLayout>
      <FormSignIn onSwitch={onSwitch} />
    </AuthLayout>
  )
}

export default SignIn