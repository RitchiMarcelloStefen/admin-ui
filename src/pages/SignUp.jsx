import AuthLayout from '../assets/components/Layouts/AuthLayout'
import FormSignUp from '../assets/components/Fragments/FormSignUp'

function SignUp({ onSwitch }) {
  return (
    <AuthLayout title="Create an account">
      <FormSignUp onSwitch={onSwitch} />
    </AuthLayout>
  )
}

export default SignUp
