import Link from 'next/link'

const lessons = [
  {
    title: 'What CSS is',
    detail: `CSS is the part of a webpage that controls how things look. HTML puts the heading, the paragraph, and the list on the page. CSS sets the color, the size, the space around each piece, and where those pieces sit next to each other.

In this course you write that CSS with Tailwind. Tailwind gives you a small class name for each style. You add those names on an element with className, separated by spaces. className is the JSX name for the HTML class attribute. text-gray-900 sets the text color. bg-white sets the background. text-3xl sets the size. The browser still applies normal CSS. Tailwind creates that CSS from the class names you chose.

Read a className from left to right. Each word is one decision about how the element looks.`,
    links: [
      {
        label: 'Tailwind CSS: Utility-First Fundamentals',
        href: 'https://v3.tailwindcss.com/docs/utility-first',
      },
    ],
  },
  {
    title: 'Color and text',
    detail: `Color and type are the first CSS decisions on a page. text-gray-900 is a near-black text color. text-gray-500 is a softer gray for supporting copy. text-blue-600 is a link color. bg-white paints the background white. bg-gray-50 is the light gray behind this page.

Size and weight work the same way. text-sm is small text. text-base is the normal size. text-3xl is a page title. font-medium is a little heavier than normal. font-semibold is heavier still. leading-6 sets the line height, which is the vertical space between lines. tracking-tight pulls the letters slightly closer together.

The title on this page is className="mt-3 text-3xl font-semibold tracking-tight text-gray-900". The paragraph under a lesson title is className="mt-4 text-sm leading-6 text-gray-500".`,
    links: [
      {
        label: 'Tailwind CSS: Text Color',
        href: 'https://v3.tailwindcss.com/docs/text-color',
      },
      {
        label: 'Tailwind CSS: Background Color',
        href: 'https://v3.tailwindcss.com/docs/background-color',
      },
      {
        label: 'Tailwind CSS: Font Size',
        href: 'https://v3.tailwindcss.com/docs/font-size',
      },
      {
        label: 'Tailwind CSS: Font Weight',
        href: 'https://v3.tailwindcss.com/docs/font-weight',
      },
      {
        label: 'Tailwind CSS: Line Height',
        href: 'https://v3.tailwindcss.com/docs/line-height',
      },
      {
        label: 'Tailwind CSS: Letter Spacing',
        href: 'https://v3.tailwindcss.com/docs/letter-spacing',
      },
    ],
  },
  {
    title: 'Spacing and the box',
    detail: `Every element is a box. Padding is the space inside the box, between the words and the edge. Margin is the space outside the box, between this element and its neighbors. A border is the line on the edge. A radius rounds the corners.

p-4 adds padding on every side. px-5 adds padding on the left and right. py-4 adds padding on the top and bottom. mt-8 adds margin on the top only. The number is a step on Tailwind's spacing scale, and each step is 4 pixels. p-4 is 16 pixels of padding. mt-8 is 32 pixels of margin. space-y-2 adds an even gap between stacked children.

border draws a border. border-gray-200 colors it. rounded-2xl rounds the corners. shadow-sm adds a small shadow. The lesson list on this page uses className="mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm".

Tailwind also clears the browser's built-in styles, so a heading will not look large and a list will not show markers until you add classes. list-decimal pl-5 puts the numbers back on an ordered list and makes room for them. list-disc pl-5 does the same for bullets.`,
    links: [
      {
        label: 'Tailwind CSS: Padding',
        href: 'https://v3.tailwindcss.com/docs/padding',
      },
      {
        label: 'Tailwind CSS: Margin',
        href: 'https://v3.tailwindcss.com/docs/margin',
      },
      {
        label: 'Tailwind CSS: Space Between',
        href: 'https://v3.tailwindcss.com/docs/space',
      },
      {
        label: 'Tailwind CSS: Border Width',
        href: 'https://v3.tailwindcss.com/docs/border-width',
      },
      {
        label: 'Tailwind CSS: Border Radius',
        href: 'https://v3.tailwindcss.com/docs/border-radius',
      },
      {
        label: 'Tailwind CSS: Box Shadow',
        href: 'https://v3.tailwindcss.com/docs/box-shadow',
      },
      {
        label: 'Tailwind CSS: List Style Type',
        href: 'https://v3.tailwindcss.com/docs/list-style-type',
      },
    ],
  },
  {
    title: 'Layout',
    detail: `Layout is the CSS that decides whether elements stack or sit in a row, and how they line up. flex lays the children out in a row. flex-col stacks them. items-center lines them up through the middle of the row. items-start lines them up at the top. justify-between pushes the first child to the left and the last child to the right. gap-4 is the space between those children.

The bar at the top of this site is a row with the two links at opposite ends: className="flex items-center justify-between". Each lesson row is className="flex items-start gap-4", so the number sits beside the writing instead of above it.`,
    links: [
      {
        label: 'Tailwind CSS: Flex',
        href: 'https://v3.tailwindcss.com/docs/flex',
      },
      {
        label: 'Tailwind CSS: Flex Direction',
        href: 'https://v3.tailwindcss.com/docs/flex-direction',
      },
      {
        label: 'Tailwind CSS: Justify Content',
        href: 'https://v3.tailwindcss.com/docs/justify-content',
      },
      {
        label: 'Tailwind CSS: Align Items',
        href: 'https://v3.tailwindcss.com/docs/align-items',
      },
      {
        label: 'Tailwind CSS: Gap',
        href: 'https://v3.tailwindcss.com/docs/gap',
      },
    ],
  },
  {
    title: 'Hover and screen size',
    detail: `CSS can apply a style only in a certain situation. Tailwind does that with a prefix on the class name. hover:bg-gray-50 changes the background only while the pointer is over the element. hover:underline underlines text only on hover. hover:text-blue-800 darkens a link on hover. The resource links on this page use className="text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline".

Screen width works the same way. A class with no prefix applies at every size. A prefixed class applies from that width up. md:text-4xl makes the type larger only on medium screens and wider. Write the small-screen classes first, then add the larger-screen prefixes.`,
    links: [
      {
        label: 'Tailwind CSS: Hover, Focus, and Other States',
        href: 'https://v3.tailwindcss.com/docs/hover-focus-and-other-states',
      },
      {
        label: 'Tailwind CSS: Responsive Design',
        href: 'https://v3.tailwindcss.com/docs/responsive-design',
      },
    ],
  },
  {
    title: 'Tailwind Play',
    detail: `Try out Tailwind CSS in your browser with the interactive playground. Change some different styles to how it changes the each html element.`,
    links: [
      {
        label: 'Tailwind CSS Play',
        href: 'https://play.tailwindcss.com/',
      },
    ],
  },
]

export default function ModuleTwoPage() {
  return (
    <div>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900">
        Module 2 - CSS and Tailwind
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
              {lesson.detail.split('\n\n').map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-4 text-sm leading-6 text-gray-500"
                >
                  {paragraph}
                </p>
              ))}
              {lesson.links?.length > 0 && (
                <div className="mt-4">
                  <h3 className="text-base font-medium text-gray-900">
                    Resources, Exercises and Code Challenges:
                  </h3>
                  <ul className="mt-2 list-disc space-y-2 pl-5">
                    {lesson.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-medium text-blue-600 hover:text-blue-800 hover:underline"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>

      <section className="mt-8 rounded-2xl border border-gray-200 bg-white px-5 py-4 shadow-sm">
        <h2 className="text-base font-medium text-gray-900">
          Project: Style your recipe
        </h2>
        <p className="mt-4 text-sm leading-6 text-gray-500">
          <span className="font-medium text-gray-900">Instructions: </span>
          Open the recipe page you built and style it with Tailwind classes.
          Give the title a size, weight, and color. Make the description smaller
          and gray. Add margin between the sections. Put the ingredients and
          steps in a white card with a border and rounded corners. Use list-disc
          or list-decimal plus left padding so the lists show bullets or
          numbers.
        </p>
      </section>
    </div>
  )
}
