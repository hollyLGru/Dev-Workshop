import lessons from '@/content/course'
import LessonFrame from '@/components/LessonFrame'
import Button from '@/components/Button'
import Alert from '@/components/Alert'
import Badge from '@/components/Badge'

const lesson = lessons.find((item) => item.slug === 'components')

export const metadata = { title: 'Components and hooks' }

export default function ComponentsLesson() {
  return (
    <LessonFrame
      lesson={lesson}
      files={[
        'src/components/Button.jsx',
        'src/components/Card.jsx',
        'src/components/Alert.jsx',
        'src/components/Badge.jsx',
        'src/components/Loading.jsx',
        'src/components/Nav/Header.jsx',
        'src/components/layouts/Standard.jsx',
        'src/hooks/usePersistedState.js',
      ]}
    >
      <div className="prose prose-slate max-w-none">
        <p>
          Shared UI lives in <code>src/components</code>, one component per
          file, default export, PascalCase. A feature with several files gets a
          folder, the way the header lives in <code>src/components/Nav</code>.
          builds, PAID, and signup-connect all do this. Button, Card, Alert, and
          Badge on this page are the same components those apps render, with the
          same color props.
        </p>
        <p>
          Files without <code>&apos;use client&apos;</code> are server
          components. They can be imported by a server page, and they cannot use
          state or click handlers. Header, the signup form, and the invoice
          filter are client components because they use state. The directive
          goes at the top of the file that needs it, not on every child.
        </p>
        <p>
          Hooks live in <code>src/hooks</code> and start with <code>use</code>.
          The &quot;Mark lesson done&quot; button on each lesson stores its flag
          with <code>usePersistedState</code>, which writes{' '}
          <code>workshop-progress</code> to localStorage. builds uses the same
          kind of hook for drafts and map state.
        </p>
      </div>

      <div>
        <p className="text-sm font-medium text-gray-700">Button colors</p>
        <div className="mt-3 flex flex-wrap gap-3">
          <Button color="primary">Primary</Button>
          <Button color="secondary">Secondary</Button>
          <Button color="warning">Warning</Button>
          <Button color="yellow">Yellow</Button>
          <Button color="primary" disabled title="Disabled example">
            Disabled
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <Alert type="success">Saved. Green is the default alert.</Alert>
        <Alert type="important">
          Important. Blue, used for maintenance too.
        </Alert>
        <Alert type="warning">
          Warning. Check the field before you submit.
        </Alert>
        <Alert type="error">There was an error fetching data</Alert>
      </div>

      <div>
        <Badge type="success">Active</Badge>
        <Badge type="warning">Construction</Badge>
        <Badge type="info">Trainee</Badge>
        <Badge type="disabled">Design</Badge>
      </div>

      <div className="prose prose-slate max-w-none">
        <p>
          <code>StandardLayout</code> is the white column around the page.
          builds nests it inside another <code>max-w-7xl</code> container in the
          root layout, and this course does the same. When a screen looks
          double-padded, that nesting is why.
        </p>
      </div>
    </LessonFrame>
  )
}
