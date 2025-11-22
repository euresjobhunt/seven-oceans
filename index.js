import Link from 'next/link'
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

export default function Home({ posts }) {
  return (
    <main className="max-w-4xl mx-auto p-6">
      <header className="mb-8">
        <h1 className="text-4xl font-bold">seven oceans</h1>
        <p className="text-gray-600">Study abroad consultancy services across the globe</p>
      </header>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold">Our Services</h2>
        <p className="text-gray-700">Country-specific consultancy, application guidance, visa assistance, scholarship help.</p>
        <Link href="/services"><a className="text-blue-600">Explore services →</a></Link>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Latest blog posts</h2>
        <ul>
          {posts.map(p => (
            <li key={p.slug} className="mb-2">
              <Link href={`/blog/${p.slug}`}><a className="text-blue-600">{p.title}</a></Link>
              <div className="text-sm text-gray-500">{p.excerpt}</div>
            </li>
          ))}
        </ul>
      </section>

      <footer className="mt-12 text-sm text-gray-500">
        <Link href="/contact"><a>Contact us</a></Link> • <Link href="/blog"><a>Blog</a></Link>
      </footer>
    </main>
  )
}

export async function getStaticProps() {
  const postsDir = path.join(process.cwd(), 'content', 'posts')
  let posts = []
  try {
    const files = fs.readdirSync(postsDir)
    posts = files.filter(f => f.endsWith('.md')).map(filename => {
      const full = path.join(postsDir, filename)
      const raw = fs.readFileSync(full, 'utf8')
      const { data, content } = matter(raw)
      return {
        slug: filename.replace(/\.md$/, ''),
        title: data.title || filename.replace(/\.md$/, ''),
        excerpt: data.excerpt || content.slice(0,140) + '...'
      }
    }).slice(0,5)
  } catch (e) {
    posts = []
  }
  return { props: { posts } }
}
