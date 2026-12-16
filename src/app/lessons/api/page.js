import lessons from '@/content/course'
import LessonFrame from '@/components/LessonFrame'
import ApiTry from '@/components/ApiTry'

const lesson = lessons.find((item) => item.slug === 'api')

export const metadata = { title: 'Route handlers' }

export default function ApiLesson() {
  return (
    <LessonFrame
      lesson={lesson}
      files={[
        'src/app/api/health/route.js',
        'src/app/api/clients/route.js',
        'src/app/api/invoices/route.js',
        'src/app/api/signups/route.js',
        'src/utils/sameOrigin.js',
        'src/utils/requireUser.js',
      ]}
    >
      <div className="prose prose-slate max-w-none">
        <p>
          A route handler is <code>src/app/api/&lt;name&gt;/route.js</code>. You
          export <code>GET</code>, <code>POST</code>, or another verb. That
          replaces <code>src/pages/api/&lt;name&gt;.js</code>, which is still
          where builds, PAID, and signup-connect keep their handlers. The api
          repo has already moved its handlers under <code>src/app/api</code>.
          New handlers in this course go there too.
        </p>
        <p>
          Handlers return <code>Response.json</code>. They do not use the
          pages-router <code>res.status().json()</code> object. A failed read
          logs the error on the server and sends a short message. It does not
          send the stack.
        </p>
        <p>
          Writes check <code>Sec-Fetch-Site</code>. A browser request from this
          app sends <code>same-origin</code> and is allowed. A value other than{' '}
          <code>same-origin</code> or <code>none</code> is refused. A request
          that omits the header is allowed only when it still sends an Origin.
          Do not compare Origin to Host. Behind the host that serves this app,
          those are not the browser&apos;s address.
        </p>
        <p>
          The clients, invoices, and signups handlers also ask{' '}
          <code>requireUser</code> for a session. With Auth0 unset, that session
          is the classroom user, so these buttons work. With Auth0 set and no
          session, they return 401. <code>GET /api/health</code> stays open. It
          reports that the app is up and nothing else.
        </p>
      </div>
      <ApiTry />
    </LessonFrame>
  )
}
