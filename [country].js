import { useRouter } from 'next/router'
import Link from 'next/link'

export default function CountryService() {
  const router = useRouter()
  const { country } = router.query
  if (!country) return <div>Loading...</div>
  return (
    <main className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold">{country.toUpperCase()}</h1>
      <p className="mt-4">Country-specific guidance content for {country} (placeholder)</p>
      <Link href="/contact"><a className="text-blue-600">Request a consultation</a></Link>
    </main>
  )
}
