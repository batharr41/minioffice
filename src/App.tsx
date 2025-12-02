import { useState } from 'react'
import { Sidebar } from './Sidebar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="flex h-screen w-full bg-slate-100 font-sans text-slate-900 overflow-hidden selection:bg-blue-200 selection:text-blue-900">
      <Sidebar />
      App
    </div>
  )
}

export default App
