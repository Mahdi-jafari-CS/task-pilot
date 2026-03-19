import { SignUp } from '@clerk/nextjs'

export default function SignUpPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[radial-gradient(circle_at_top_left,_#f8fafc_0%,_#eef2ff_38%,_#f8fafc_100%)]">
      <SignUp />
    </div>
  )
}
