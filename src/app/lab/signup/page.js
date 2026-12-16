import SignupForm from '@/components/SignupForm'
import { signups } from '@/constants/sampleData'
import plans from '@/constants/plans'
import states from '@/constants/states'

const planLabels = Object.fromEntries(
  plans.map((plan) => [plan.value, plan.label])
)
const stateLabels = Object.fromEntries(
  states.map((state) => [state.value, state.label])
)

export const metadata = { title: 'Signup' }

export default function SignupPage() {
  return (
    <div>
      <p className="text-sm font-medium text-blue-700">Lab · signup-connect</p>
      <h1 className="mt-1 text-3xl font-semibold tracking-tight text-gray-900">
        Signup
      </h1>
      <p className="mt-3 max-w-3xl text-gray-600">
        Fill in the form. Empty fields fail in the form and again in the route
        handler. A passing signup is returned to this page and then forgotten.
      </p>
      <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <SignupForm />
        <aside>
          <h2 className="text-sm font-semibold uppercase tracking-wide text-gray-500">
            Sample signups
          </h2>
          <ul className="mt-3 space-y-3">
            {signups.map((signup) => (
              <li
                key={signup.id}
                className="rounded-lg border border-gray-200 p-4 text-sm"
              >
                <p className="font-medium text-gray-900">{signup.name}</p>
                <p className="mt-1 text-gray-600">{signup.email}</p>
                <p className="mt-1 text-gray-600">
                  {signup.address}, {stateLabels[signup.state] || signup.state}
                </p>
                <p className="mt-1 text-gray-600">
                  {planLabels[signup.plan] || signup.plan}
                </p>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  )
}
