import { useState } from 'react'

export default function Contact() {
  const [state, setState] = useState({name:'', email:'', phone:'', country:'', message:''})
  const [status, setStatus] = useState(null)

  async function submit(e) {
    e.preventDefault()
    const res = await fetch('/api/leads', {
      method: 'POST',
      headers: {'Content-Type':'application/json'},
      body: JSON.stringify({
        full_name: state.name,
        email: state.email,
        phone: state.phone,
        country_of_interest: state.country,
        message: state.message,
        source: 'contact-page'
      })
    })
    if (res.ok) setStatus('submitted')
    else setStatus('error')
  }

  return (
    <main className="max-w-2xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Request a consultation</h1>
      <form onSubmit={submit} className="space-y-4">
        <input required placeholder="Full name" value={state.name} onChange={e=>setState({...state, name:e.target.value})} className="w-full border p-2"/>
        <input required type="email" placeholder="Email" value={state.email} onChange={e=>setState({...state, email:e.target.value})} className="w-full border p-2"/>
        <input placeholder="Phone" value={state.phone} onChange={e=>setState({...state, phone:e.target.value})} className="w-full border p-2"/>
        <input placeholder="Country of interest" value={state.country} onChange={e=>setState({...state, country:e.target.value})} className="w-full border p-2"/>
        <textarea placeholder="Message" value={state.message} onChange={e=>setState({...state, message:e.target.value})} className="w-full border p-2"/>
        <button className="px-4 py-2 bg-blue-600 text-white">Submit</button>
      </form>
      {status === 'submitted' && <div className="mt-4 text-green-600">Thanks — we received your request.</div>}
      {status === 'error' && <div className="mt-4 text-red-600">There was an error.</div>}
    </main>
  )
}
