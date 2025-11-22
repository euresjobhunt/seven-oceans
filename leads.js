import { promises as fs } from 'fs'
import path from 'path'
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()
  const body = req.body || JSON.parse(req.body || '{}')
  const required = ['full_name','email']
  for (const r of required) {
    if (!body[r]) return res.status(400).json({ error: r + ' is required' })
  }
  // simple storage to a JSON file (local dev). Replace with DB in production.
  const dbPath = path.join(process.cwd(), 'data', 'leads.json')
  await fs.mkdir(path.dirname(dbPath), { recursive: true })
  let leads = []
  try { leads = JSON.parse(await fs.readFile(dbPath, 'utf8')) } catch(e) { leads = [] }
  const id = (leads.length ? leads[leads.length-1].id + 1 : 1)
  const record = { id, created_at: new Date().toISOString(), ...body }
  leads.push(record)
  await fs.writeFile(dbPath, JSON.stringify(leads, null, 2), 'utf8')
  return res.status(201).json({ id, status: 'stored' })
}
