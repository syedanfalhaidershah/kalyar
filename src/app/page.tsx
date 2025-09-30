import React from 'react'

export default function Page() {
  return (
    <main className="min-h-screen bg-blue-50">
      <nav className="flex items-center justify-between max-w-6xl mx-auto p-4">
        <div className="text-xl font-bold text-blue-700">Project 4</div>
        <div className="space-x-4">
          <a className="text-blue-600">Home</a>
          <a className="text-blue-600">Services</a>
        </div>
      </nav>

      <section className="max-w-6xl mx-auto p-6 grid md:grid-cols-3 gap-6">
        <div className="col-span-2">
          <h1 className="text-3xl font-bold text-blue-800">Three Column Intro</h1>
          <p className="mt-3 text-gray-700">Left content with two small cards on the right.</p>
        </div>

        <div className="space-y-4">
          <div className="p-4 bg-white rounded shadow">Card A</div>
          <div className="p-4 bg-white rounded shadow">Card B</div>
        </div>
      </section>
    </main>
  )
}
