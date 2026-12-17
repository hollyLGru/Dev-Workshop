import Link from 'next/link'

// const lessons = [
//   {
//     title: 'HTML',
//     detail:
//       'HTML and CSS are two languages that work together to create everything that you see when you look at something on the web. HTML is the raw data that a webpage is built out of. All the text, links, cards, lists, and buttons are created in HTML. CSS is what adds style to those plain elements. HTML puts information on a webpage, and CSS positions that information, gives it color, changes the font, and makes it look great! Many great resources out there keep referring to HTML and CSS as programming languages, but if you want to get technical, labeling them as such is not quite accurate, because they are only concerned with presenting information. They are not used to program any logic. JavaScript, which you will be learning later in the course, is a programming language because it’s used to make webpages do things.',
//     links: [
//       {
//         label: 'HTML and CSS Overview',
//         href: `https://www.youtube.com/watch?v=gT0Lh1eYk78`,
//       },
//       {
//         label: 'W3Schools HTML Tutorial',
//         href: `https://www.w3schools.com/html/default.asp`,
//       },
//       {
//         label: 'Complete HTML Introduction and Exercises',
//         href: `https://www.w3schools.com/html/html_intro.asp`,
//       },
//       {
//         label: 'HTML Basic Examples',
//         href: `https://www.w3schools.com/html/html_basic.asp`,
//       },
//     ],
//   },

//   {
//     title: 'Elements and Tags',
//     detail: `Almost all elements on an HTML page are pieces of content wrapped in opening and closing HTML tags.

// HTML tags are essential building blocks that define the structure and content of a webpage.

// Opening tags tell the browser that this is the start of an HTML element. They are comprised of a keyword enclosed in angle brackets. For example, an opening paragraph tag looks like this: <p>.

// Closing tags tell the browser where an element ends. They are almost the same as opening tags; the only difference is that they have a forward slash before the keyword. For example, a closing paragraph tag looks like this: </p>.

// You can think of elements as containers for content. The opening and closing tags tell the browser what content the element contains. The browser can then use that information to determine how it should interpret and format the content.

// HTML has a vast list of predefined tags that you can use to create all kinds of different elements. It is important to use the correct tags for content. Using the correct tags can have a big impact on how your sites are ranked in search engines and how accessible they are to users who rely on assistive technologies, like screen readers. Using the correct elements for content is called semantic HTML. We will explore this in much more depth later on in the curriculum.`,

//     links: [
//       {
//         label: 'HTML Elements HTML & CSS for Absolute Beginners: What is HTML?',
//         href: `https://www.youtube.com/watch?v=X4sClFRMJ00`,
//       },
//       {
//         label: 'W3Schools HTML Elements Tutorial',
//         href: `https://www.w3schools.com/html/html_elements.asp`,
//       },
//     ],
//   },
//   {
//     title: 'Working with Text',
//     detail:
//       'Paragraphs, headings, strong, and em work the same way. Utilities such as text-lg and font-semibold set size and weight.',
//     links: [
//       {
//         label: 'HTML Elements HTML & CSS for Absolute Beginners: What is HTML?',
//         href: `https://www.theodinproject.com/lessons/foundations-working-with-text`,
//       },
//       {
//         label: 'HTML Attributes W3Schools',
//         href: `https://www.w3schools.com/html/html_attributes.asp`,
//       },
//       {
//         label: 'HTML Headings W3Schools',
//         href: `https://www.w3schools.com/html/html_headings.asp`,
//       },
//       {
//         label: 'HTML Paragraphs W3Schools',
//         href: `https://www.w3schools.com/html/html_paragraphs.asp`,
//       },
//     ],
//   },
//   {
//     title: 'Important HTML Elements to know',
//     detail: 'Lists, Divs, Links, Images, Buttons',
//     links: [
//       {
//         label: 'The Odin Project: Lists',
//         href: `https://www.theodinproject.com/lessons/foundations-lists`,
//       },
//       {
//         label: 'HTML Lists W3Schools',
//         href: `https://www.w3schools.com/html/html_lists.asp`,
//       },
//       {
//         label: 'HTML Divs W3Schools',
//         href: `https://www.w3schools.com/html/html_div.asp`,
//       },
//       {
//         label: 'HTML Links W3Schools',
//         href: `https://www.w3schools.com/html/html_links.asp`,
//       },
//       {
//         label: 'HTML Images W3Schools',
//         href: `https://www.w3schools.com/html/html_images.asp`,
//       },
//       {
//         label: 'HTML Buttons W3Schools',
//         href: `https://www.w3schools.com/html/html_buttons.asp`,
//       },
//     ],
//   },
// ]

export default function ModuleOnePage() {
  // test
  return (
    <div>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900">
        Module 2 - CSS and Tailwind
      </h1>
      <Link
        href="https://play.tailwindcss.com/"
        className="mt-8 inline-block rounded-lg bg-gray-900 px-4 py-1.5 text-base font-semibold leading-7 text-white ring-1 ring-gray-900/10 hover:ring-gray-900/20"
      >
        Explore Tailwind
      </Link>
      {/* <ol className="mt-8 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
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
          Project: HTML Recipe
        </h2>
        <p className="mt-4 text-sm leading-6 text-gray-500">
          <span className="font-medium text-gray-900">Instructions: </span>
          Create a basic recipe page out of HTML elements. Use a combination of
          elements that you learned about to structure the page in a way that
          makes sense.
        </p>
        <p className="mt-4 text-sm leading-6 text-gray-500">
          See example:{' '}
          <Link
            href="/projects/Holly/recipe"
            className="font-medium text-blue-600 hover:text-blue-800 hover:underline"
          >
            http://localhost:3000/projects/Holly/recipe
          </Link>
        </p>
      </section> */}
    </div>
  )
}
