import { createFileRoute } from '@tanstack/react-router'
import { ApiDemo } from '@/features/api-demo'

export const Route = createFileRoute('/_authenticated/api-demo/')({
  component: ApiDemo,
})
