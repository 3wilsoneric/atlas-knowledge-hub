'use client'

import { useRouter } from 'next/navigation'
import DemoView from '@/components/views/DemoView'

export default function DemoPage() {
    const router = useRouter()

    return <DemoView onExit={() => router.push('/')} />
}
