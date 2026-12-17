import Link from 'next/link'

const lessons = [
  {
    title: 'HTML',
    detail:
      'HTML and CSS are two languages that work together to create everything that you see when you look at something on the web. HTML is the raw data that a webpage is built out of. All the text, links, cards, lists, and buttons are created in HTML. CSS is what adds style to those plain elements. HTML puts information on a webpage, and CSS positions that information, gives it color, changes the font, and makes it look great! Many great resources out there keep referring to HTML and CSS as programming languages, but if you want to get technical, labeling them as such is not quite accurate, because they are only concerned with presenting information. They are not used to program any logic. JavaScript, which you will be learning later in the course, is a programming language because it’s used to make webpages do things.',
    links: [
      {
        label: 'HTML and CSS Overview',
        href: `https://www.youtube.com/watch?v=gT0Lh1eYk78`,
      },
      {
        label: 'W3Schools HTML Tutorial',
        href: `https://www.w3schools.com/html/default.asp`,
      },
      {
        label: 'Complete HTML Introduction and Exercises',
        href: `https://www.w3schools.com/html/html_intro.asp`,
      },
      {
        label: 'HTML Basic Examples',
        href: `https://www.w3schools.com/html/html_basic.asp`,
      },
    ],
  },
  {
    title: 'Elements and Tags',
    detail:
      'You still use HTML elements. In JSX the class attribute is className, and every tag closes.',
  },
  {
    title: 'Working with Text',
    detail:
      'Paragraphs, headings, strong, and em work the same way. Utilities such as text-lg and font-semibold set size and weight.',
  },
  {
    title: 'Lists',
    detail:
      'ul, ol, and li still mark up lists. Utilities such as space-y-2 space the items.',
  },
  {
    title: 'Links and Images',
    detail:
      'Link from next/link moves between pages in the app. Tailwind sets the size and placement of images.',
  },
  {
    title: 'Project: Recipes',
    detail:
      'Build the recipe pages as Next.js pages and style them with Tailwind.',
  },
]

export default function ModuleOnePage() {
  // test
  return (
    <div>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900">
        Module 1 - HTML and Tailwind Foundations
      </h1>
      <ol className="mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        {lessons.map((lesson, index) => (
          <li
            key={lesson.title}
            className="flex items-start gap-4 border-b border-gray-200 px-5 py-4 last:border-b-0"
          >
            <span className="w-6 shrink-0 pt-0.5 text-sm tabular-nums text-gray-400">
              {index + 1}
            </span>
            <div className="min-w-0">
              <h2 className="text-base font-medium text-gray-900">
                {lesson.title}
              </h2>
              <p className="mt-4 text-sm leading-6 text-gray-500">
                {lesson.detail}
              </p>
              <h2 className="text-base font-medium text-gray-900">
                Literature and Resources:
              </h2>
              <p className="mt-1 text-sm leading-6 text-gray-500">
                {lesson.links?.map((link, index) => (
                  <span key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm font-medium text-gray-500 hover:text-gray-900"
                    >
                      {link.label}
                    </Link>
                    {index < lesson.links.length - 1 && ', '}
                  </span>
                ))}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
