/**
 * Seed script (requires prisma client). This is a template.
 * Run: DATABASE_URL="file:./dev.db" node prisma/seed.js
 */
const { PrismaClient } = require('@prisma/client')
const prisma = new PrismaClient()

async function main(){
  await prisma.blogPost.createMany({
    data: [
      { slug: 'welcome', title: 'Welcome to seven oceans', excerpt: 'Intro to our consultancy', content: 'Welcome content', published: true, author: 'Team' },
      { slug: 'application-tips', title: 'Top application tips', excerpt: 'How to prepare strong applications', content: 'Tips content', published: true, author: 'Advisor' }
    ],
    skipDuplicates: true
  })
  console.log('Seeded.')
}

main()
  .catch(e => { console.error(e); process.exit(1) })
  .finally(async () => { await prisma.$disconnect() })
