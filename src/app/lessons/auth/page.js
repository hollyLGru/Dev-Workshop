import lessons from '@/content/course'
import LessonFrame from '@/components/LessonFrame'
import Badge from '@/components/Badge'
import getAuthenticatedUser from '@/utils/getAuthenticatedUser'
import { auth0Configured } from '@/utils/auth0'

const lesson = lessons.find((item) => item.slug === 'auth')

export const metadata = { title: 'Auth0' }

export default async function AuthLesson() {
  const user = await getAuthenticatedUser()
  const configured = auth0Configured()

  return (
    <LessonFrame
      lesson={lesson}
      files={[
        'src/utils/auth0.js',
        'src/utils/getAuthenticatedUser.js',
        'src/constants/baseUrl.js',
        'src/constants/classroomUser.js',
        'src/app/layout.js',
      ]}
    >
      <div className="prose prose-slate max-w-none">
        <p>
          <code>src/utils/auth0.js</code> calls <code>initAuth0</code> the way
          builds does: <code>baseURL</code> from <code>baseUrl</code>, the
          issuer, client id, client secret, and{' '}
          <code>SESSION_COOKIE_SECRET</code> passed as <code>secret</code>. The
          callback route is <code>/api/callback</code>, and the session rolls
          for eight hours. The client is created only when all four values are
          set. Until then this course does not talk to Auth0.
        </p>
        <p>
          <code>getAuthenticatedUser</code> reads the session and copies the
          custom claims onto the user: <code>https://conexon.com/clients</code>{' '}
          becomes <code>user.clients</code>,{' '}
          <code>https://conexon.com/roles</code> becomes <code>user.roles</code>
          , and the email, trainee, lead, and contractor claims follow.{' '}
          <code>isAdminUser</code> is true when the roles include{' '}
          <code>admin</code>. <code>isConexonEmployee</code> is true when the
          name or email ends in <code>conexon.us</code>. builds also derives{' '}
          <code>isSpliceManager</code> from the splicer roles. Pages-router
          screens pass <code>req</code> and <code>res</code> into{' '}
          <code>getSession</code>. This layout calls it with no arguments, which
          is how the App Router reads the cookie.
        </p>
        <p>
          The builds layout stops and renders the login redirect when that
          helper returns nothing. This course stays open, and the header says
          &quot;Signed out&quot;, so you can keep reading. The box under the
          header is that state.
        </p>
      </div>

      <div className="rounded-lg border border-gray-200 bg-white p-4">
        <div className="flex flex-wrap items-center gap-2">
          <p className="text-sm font-medium text-gray-900">
            {configured ? 'Auth0 is configured' : 'Auth0 is not configured'}
          </p>
          {configured ? (
            <Badge type="info">Live session</Badge>
          ) : (
            <Badge type="success">Classroom user</Badge>
          )}
        </div>
        {user ? (
          <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-gray-500">Name</dt>
              <dd className="text-gray-900">{user.name}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Email</dt>
              <dd className="text-gray-900">{user.email}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Roles</dt>
              <dd className="text-gray-900">
                {user.roles.join(', ') || 'None'}
              </dd>
            </div>
            <div>
              <dt className="text-gray-500">Clients</dt>
              <dd className="text-gray-900">
                {user.clients.join(', ') || 'None'}
              </dd>
            </div>
            <div>
              <dt className="text-gray-500">Trainee</dt>
              <dd className="text-gray-900">{user.trainee ? 'Yes' : 'No'}</dd>
            </div>
            <div>
              <dt className="text-gray-500">Conexon employee</dt>
              <dd className="text-gray-900">
                {user.isConexonEmployee ? 'Yes' : 'No'}
              </dd>
            </div>
          </dl>
        ) : (
          <p className="mt-4 text-sm text-gray-600">
            No session. Sign in through Auth0 and reload this lesson.
          </p>
        )}
      </div>
    </LessonFrame>
  )
}
