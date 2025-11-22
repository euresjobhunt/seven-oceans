import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import remark from 'remark'
import html from 'remark-html'

export default function Post({ contentHtml, data }) {
  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-2">{data.title}</h1>
      <div className="text-gray-600 mb-6">{data.excerpt}</div>
      <article dangerouslySetInnerHTML={{ __html: contentHtml }} />
    </main>
  )
}

export async function getStaticPaths() {
  const postsDir = path.join(process.cwd(), 'content', 'posts')
  const files = fs.readdirSync(postsDir)
  const paths = files.filter(f => f.endsWith('.md')).map(filename => ({ params: { slug: filename.replace(/\.md$/, '') } }))
  return { paths, fallback: false }
}

export async function getStaticProps({ params }) {
  const full = path.join(process.cwd(), 'content', 'posts', params.slug + '.md')
  const raw = fs.readFileSync(full, 'utf8')
  const { data, content } = matter(raw)
  const processed = await remark().use(html).process(content)
  return { props: { contentHtml: processed.toString(), data } }
}
