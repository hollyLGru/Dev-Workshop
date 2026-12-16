import lessons from '@/content/course'
import LessonFrame from '@/components/LessonFrame'
import SampleNotice from '@/components/SampleNotice'
import { dataSource } from '@/utils/db'
import { listClients } from '@/utils/clients'

const lesson = lessons.find((item) => item.slug === 'data')

export const metadata = { title: 'Postgres and sample data' }

export default async function DataLesson() {
  const clients = await listClients()
  const source = dataSource()

  return (
    <LessonFrame
      lesson={lesson}
      files={[
        'src/utils/dbConfig.js',
        'src/utils/db.js',
        'src/utils/clients.js',
        'src/utils/invoices.js',
        'src/constants/sampleData.js',
      ]}
    >
      <div className="prose prose-slate max-w-none">
        <p>
          <code>src/utils/dbConfig.js</code> is the same helper builds uses. It
          reads <code>DB_USER</code>, <code>DB_HOST</code>, <code>DB</code>,{' '}
          <code>DB_PASSWORD</code>, <code>DB_PORT</code>, and{' '}
          <code>APP_NAME</code>. <code>getPool</code> opens a <code>pg</code>{' '}
          pool only when <code>DB_HOST</code> is set. Leave it unset unless the
          database is one you created for this course. Do not point it at a
          shared production database.
        </p>
        <p>
          Queries use parameters. The id in the client page is passed as{' '}
          <code>$1</code>, not concatenated into the SQL. The statements below
          read <code>workshop_clients</code> and <code>workshop_invoices</code>.
          Those names belong to this course. They are not the production schema.
          If the tables are missing, the page hits <code>error.js</code> instead
          of quietly showing sample rows.
        </p>
      </div>

      <SampleNotice source={source} />

      <pre className="overflow-x-auto rounded-md bg-gray-900 p-4 text-xs leading-5 text-gray-100">{`select id, name, state, status, subscribers, notes
from workshop_clients
order by name
limit 100`}</pre>

      <p className="text-sm text-gray-700">
        {source === 'database'
          ? `${clients.length} rows returned from workshop_clients.`
          : `${clients.length} sample cooperatives are standing in for that query.`}
      </p>

      <div className="prose prose-slate max-w-none">
        <p>
          The client lab calls <code>listClients()</code> from a server
          component and passes the rows into <code>ClientTable</code>. The
          invoice lab does the other half: the browser calls{' '}
          <code>GET /api/invoices</code>, and that handler calls{' '}
          <code>listInvoices()</code>. Same helper, two ways a page consumes it.
          Dates go through Luxon in <code>src/utils/format.js</code>.
        </p>
      </div>
    </LessonFrame>
  )
}
