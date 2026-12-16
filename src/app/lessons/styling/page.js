import lessons from '@/content/course'
import LessonFrame from '@/components/LessonFrame'

const lesson = lessons.find((item) => item.slug === 'styling')

export const metadata = { title: 'Tailwind and CSS' }

export default function StylingLesson() {
  return (
    <LessonFrame
      lesson={lesson}
      files={[
        'src/css/styles.css',
        'tailwind.config.js',
        'postcss.config.js',
        '.prettierrc',
      ]}
    >
      <div className="prose prose-slate max-w-none">
        <p>
          <code>src/app/layout.js</code> imports <code>src/css/styles.css</code>{' '}
          once. That file pulls in Inter, then the three Tailwind layers,
          through <code>postcss-import</code>. Do not add a second global
          stylesheet. Shared rules, such as the NProgress bar and the{' '}
          <code>no-arrows</code> class on number inputs, go at the bottom of
          this file. builds keeps its map CSS in the same place.
        </p>
        <p>
          Classes are Tailwind utilities on the element. Prettier sorts them
          because <code>.prettierrc</code> loads{' '}
          <code>prettier-plugin-tailwindcss</code>. The font stack is Inter var,
          set in <code>tailwind.config.js</code>, which is also where the three
          plugins are registered.
        </p>
        <h2>The three plugins</h2>
        <p>
          <code>@tailwindcss/forms</code> restyles inputs. The fields on the
          signup lab use it. <code>@tailwindcss/typography</code> is the{' '}
          <code>prose</code> class around the paragraphs on these lessons.{' '}
          <code>@tailwindcss/aspect-ratio</code> is the padding box below.
          Tailwind also has <code>aspect-video</code> now. The plugin stays
          because builds, PAID, and signup-connect still load it.
        </p>
        <p>
          Click any link in the header. The blue line at the top of the window
          is the NProgress rule in <code>styles.css</code>, started by{' '}
          <code>RouteProgress</code>.
        </p>
      </div>

      <div className="aspect-h-9 aspect-w-16 overflow-hidden rounded-lg bg-blue-700">
        <div className="flex items-end p-6">
          <p className="text-lg font-medium text-white">
            aspect-w-16 aspect-h-9
          </p>
        </div>
      </div>
    </LessonFrame>
  )
}
