'use client'

import { NextStudio } from 'next-sanity/studio'
// next-sanity v7: NextStudio est dans next-sanity/studio
import config from '@/sanity/sanity.config'

export default function StudioPage() {
  return <NextStudio config={config} />
}
