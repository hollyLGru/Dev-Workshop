import lessons from '@/content/course'
import LessonFrame from '@/components/LessonFrame'

const lesson = lessons.find((item) => item.slug === 'layout')

const rows = [
  [
    'src/app',
    'Routes, layouts, and route handlers',
    'builds, api, this course',
  ],
  [
    'src/pages',
    'Older screens, and API routes in the pages router. This course does not have the folder.',
    'builds, PAID, signup-connect, api',
  ],
  [
    'src/components',
    'Shared UI. PascalCase files, sometimes a folder per feature.',
    'builds, PAID, signup-connect',
  ],
  ['src/hooks', 'Client hooks named useSomething.js', 'builds, PAID'],
  [
    'src/utils',
    'Auth, the database helper, formatting, validation',
    'all four',
  ],
  ['src/constants', 'Lists that do not change per request', 'all four'],
  ['src/content', 'Longer copy, such as this course outline', 'builds'],
  [
    'src/css/styles.css',
    'Tailwind layers, then shared CSS such as the NProgress bar',
    'builds, PAID, signup-connect',
  ],
  [
    'src/proxy.js',
    'Code that runs before the response. Next 15 called this file middleware.js.',
    'PAID, api. builds and signup-connect still use middleware.js',
  ],
  ['package.json', 'Dependencies, pinned, installed with yarn', 'every repo'],
  [
    'tailwind.config.js',
    'Theme, plus the forms, typography, and aspect-ratio plugins',
    'builds, PAID, signup-connect',
  ],
  [
    'postcss.config.js',
    'postcss-import, tailwindcss, autoprefixer',
    'builds, PAID, signup-connect',
  ],
  [
    '.prettierrc',
    'prettier-plugin-tailwindcss, no semicolons, single quotes',
    'builds, PAID, signup-connect',
  ],
  ['jsconfig.json', '@/ aliases rooted at src', 'every repo'],
]

export const metadata = { title: 'Where the code lives' }

export default function LayoutLesson() {
  return (
    <LessonFrame
      lesson={lesson}
      files={[
        'package.json',
        'tailwind.config.js',
        'postcss.config.js',
        '.prettierrc',
        'jsconfig.json',
        'src/proxy.js',
      ]}
    >
      <div className="prose prose-slate max-w-none">
        <p>
          Open builds, PAID, signup-connect, or api and the top of the tree
          looks like this repo. JavaScript, not TypeScript. Yarn, not npm. Node
          24, from the <code>.nvmrc</code>. A <code>src</code> directory.
          Tailwind comes in through <code>src/css/styles.css</code>, not through
          a generated <code>globals.css</code>.
        </p>
        <p>
          New screens go in <code>src/app</code>. builds and api already have
          that folder next to an older <code>src/pages</code> tree. PAID and
          signup-connect are still entirely on the pages router. This course
          keeps the shared folders and leaves <code>src/pages</code> out, so the
          only router you practice is the App Router.
        </p>
      </div>

      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200 text-left text-sm">
          <thead className="bg-gray-50 text-xs font-medium uppercase tracking-wide text-gray-500">
            <tr>
              <th className="px-4 py-3">Path</th>
              <th className="px-4 py-3">What it holds</th>
              <th className="px-4 py-3">You will also see it in</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {rows.map((row) => (
              <tr key={row[0]}>
                <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-gray-900">
                  {row[0]}
                </td>
                <td className="px-4 py-3 text-gray-700">{row[1]}</td>
                <td className="px-4 py-3 text-gray-600">{row[2]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="prose prose-slate max-w-none">
        <h2>Packages, and where the plugins go</h2>
        <p>
          Dependencies live in <code>package.json</code>. The three Tailwind
          plugins live in the <code>plugins</code> array of{' '}
          <code>tailwind.config.js</code>: forms, typography, and aspect-ratio.
          PostCSS plugins live in <code>postcss.config.js</code>.
          Prettier&apos;s Tailwind plugin lives in <code>.prettierrc</code>.
        </p>
        <p>
          The dependency list here is the set the UI apps share: Next, React,
          Tailwind, Auth0, <code>pg</code>, Luxon, React Hook Form, React
          Select, React Dropzone, Phosphor icons, hot toast, the loader spinner,
          NProgress, and Vercel Analytics. builds imports Phosphor from{' '}
          <code>@phosphor-icons/react</code>. PAID and signup-connect still
          import <code>phosphor-react</code>. Mapbox, Excel, and the AWS SDK
          stay in the apps that draw maps or build files. They are not part of
          these lessons.
        </p>
        <p>
          Path aliases are declared once in <code>jsconfig.json</code> and then
          used as <code>@/components/Button</code>. builds also aliases{' '}
          <code>@/pages</code> because older screens still live there. This
          course has no pages alias.
        </p>
      </div>
    </LessonFrame>
  )
}
