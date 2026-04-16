'use client'

import { useRouter } from 'next/navigation'
import HomeView from '@/components/views/HomeView'
import type { NavPage } from '@/lib/types'

const ROUTE_MAP: Record<NavPage, string> = {
  home: '/',
  dashboard: '/dashboard',
  demo: '/demo',
  assist: '/commonplace',
  procedures: '/procedures',
  walkthrough: '/walkthrough',
  policies: '/policies',
  forms: '/commonplace',
  training: '/training',
  documents: '/documents',
  incident_center: '/',
  eldermark_agent: '/eldermark',
  settings: '/commonplace',
}

export default function CommonplaceIntroView() {
  const router = useRouter()

  const handleNav = (page: NavPage) => {
    router.push(ROUTE_MAP[page] ?? '/')
  }

  return <HomeView onNav={handleNav} />
}
