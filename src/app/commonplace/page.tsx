import CommonplaceAppView from '@/components/views/CommonplaceAppView'
import CommonplaceIntroView from '@/components/views/CommonplaceIntroView'

export default async function CommonplacePage({
  searchParams,
}: {
  searchParams: Promise<{ intro?: string }>
}) {
  const params = await searchParams

  if (params.intro === '1') {
    return <CommonplaceIntroView />
  }

  return <CommonplaceAppView />
}
