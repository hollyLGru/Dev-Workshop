import Link from 'next/link'
import lessons from '@/content/course'
import LessonFrame from '@/components/LessonFrame'

const lesson = lessons.find((item) => item.slug === 'forms')

export const metadata = { title: 'Forms' }

export default function FormsLesson() {
  return (
    <LessonFrame
      lesson={lesson}
      files={[
        'src/components/SignupForm.jsx',
        'src/utils/inputValidation.js',
        'src/app/api/signups/route.js',
        'src/app/lab/signup/page.js',
        'src/constants/states.js',
        'src/constants/plans.js',
      ]}
    >
      <div className="prose prose-slate max-w-none">
        <p>
          signup-connect collects a subscriber with React Hook Form. Errors
          render through <code>@hookform/error-message</code>. State and plan
          are React Select. A utility bill uses <code>react-dropzone</code>. The
          signup lab is that form, wired to an App Router handler instead of a
          page in <code>src/pages/api</code>.
        </p>
        <p>
          The rules live in <code>src/utils/inputValidation.js</code> so the
          browser and the handler share them. The form&apos;s resolver calls{' '}
          <code>validateSignup</code>. The handler calls it again. A passing
          response comes back to the page that sent it. It is not written to the
          sample list, and it is not stored. Production signup-connect writes
          the row and uploads the file. This lab keeps the file name only, so
          nothing is uploaded.
        </p>
        <p>
          A successful check shows a toast from <code>react-hot-toast</code>.
          The toaster is mounted once in <code>src/app/layout.js</code>, which
          is where builds mounts it.
        </p>
      </div>
      <Link
        href="/lab/signup"
        className="inline-flex items-center rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-500"
      >
        Open the signup lab
      </Link>
    </LessonFrame>
  )
}
