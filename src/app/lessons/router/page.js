import { connection } from 'next/server'
import { headers } from 'next/headers'
import { DateTime } from 'luxon'
import lessons from '@/content/course'
import LessonFrame from '@/components/LessonFrame'
import Card from '@/components/Card'

const lesson = lessons.find((item) => item.slug === 'router')

export const metadata = { title: 'The App Router' }

export default async function RouterLesson() {
  await connection()
  const headerList = await headers()
  const proxy = headerList.get('x-workshop-proxy')
  const rendered = DateTime.now()
    .setZone('America/Denver')
    .toFormat('MMM d, yyyy, h:mm:ss a')

  return (
    <LessonFrame
      lesson={lesson}
      files={[
        'src/app/layout.js',
        'src/app/page.js',
        'src/app/error.js',
        'src/app/not-found.js',
        'src/app/lab/loading.js',
        'src/app/lab/clients/[id]/page.js',
        'src/proxy.js',
      ]}
    >
      <div className="prose prose-slate max-w-none">
        <p>
          A route is a folder. <code>src/app/page.js</code> is the course home.{' '}
          <code>src/app/lab/clients/page.js</code> is <code>/lab/clients</code>.
          A folder named <code>[id]</code> is a dynamic segment, and in this
          version of Next the <code>params</code> prop is a promise you await.
          An id that is not on file stays on that page and shows a warning. A
          URL with no matching folder uses <code>not-found.js</code>.
        </p>
        <p>
          The pages router puts the shell in <code>src/pages/_app.js</code> and{' '}
          <code>_document.js</code>. The App Router uses{' '}
          <code>src/app/layout.js</code> for that shell. This layout loads the
          stylesheet, reads the user, and renders the header, the same pieces
          builds puts in <code>src/app/layout.js</code> for its newer screens.
          There is no <code>_app.js</code> here.
        </p>
        <p>
          <code>loading.js</code> shows while a segment is waiting.{' '}
          <code>error.js</code> is a client component that catches a failed
          server render. <code>not-found.js</code> is the 404. builds still has{' '}
          <code>src/pages/404.js</code> and <code>_error.js</code> for the old
          tree. New screens use the files under <code>src/app</code>.
        </p>
        <h2>Server components are the default</h2>
        <p>
          This page is a server component. It rendered the time below on the
          server, with Luxon, in Mountain time. It did not ship a clock
          component to the browser to do that.
        </p>
      </div>

      <Card>
        <p className="text-sm text-gray-500">Rendered on the server</p>
        <p className="mt-1 text-lg font-medium text-gray-900">
          {rendered} Mountain time
        </p>
        <p className="mt-4 text-sm text-gray-500">Header set by src/proxy.js</p>
        <p className="mt-1 font-mono text-sm text-gray-900">
          x-workshop-proxy: {proxy || 'missing'}
        </p>
      </Card>

      <div className="prose prose-slate max-w-none">
        <h2>proxy.js is the old middleware.js</h2>
        <p>
          Next 16 renamed <code>middleware.js</code> to <code>proxy.js</code>.
          The file sits next to <code>src/app</code>, exports a{' '}
          <code>proxy</code> function, and can export a <code>matcher</code>.
          PAID uses that file to check the Auth0 session and rewrite{' '}
          <code>/api/proxy</code> to the shared api. This course&apos;s proxy
          only sets a response header, which is the value in the card above, so
          you can see the file ran without sending the request to another
          service.
        </p>
        <p>
          The thin blue bar at the top of the page during a navigation is
          NProgress. Pages-router apps start it from <code>Router.events</code>{' '}
          inside <code>_app.js</code>. Those events do not fire for App Router
          navigations, so <code>src/components/RouteProgress.jsx</code> listens
          for link clicks and finishes the bar when the pathname changes.
        </p>
      </div>
    </LessonFrame>
  )
}
