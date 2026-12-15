import { ServicePage, serviceMetadata } from '@/components/service-page'

export const metadata = serviceMetadata('paginas-web')

export default function Page() {
  return <ServicePage slug="paginas-web" />
}
