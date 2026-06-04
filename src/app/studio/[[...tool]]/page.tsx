'use client'

// Studio Sanity — à activer après connexion via `sanity dev` sur port 3333
// import { NextStudio } from 'next-sanity/studio'
// import config from '@/sanity/sanity.config'

export default function StudioPage() {
  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>Studio Sanity</h1>
      <p>Lancez <code>sanity dev</code> dans le terminal pour accéder au studio sur <a href="http://localhost:3333">localhost:3333</a></p>
    </div>
  )
}
