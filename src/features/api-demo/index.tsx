import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { ConfigDrawer } from '@/components/config-drawer'
import { Header } from '@/components/layout/header'
import { Main } from '@/components/layout/main'
import { ProfileDropdown } from '@/components/profile-dropdown'
import { Search } from '@/components/search'
import { ThemeSwitch } from '@/components/theme-switch'
import { apiClient } from '@/lib/api'

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'

export function ApiDemo() {
  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)

  const sendRequest = async () => {
    setLoading(true)
    try {
      const { data, status } = await apiClient.get('/get', {
        params: { from: 'shadcn-admin' },
      })
      setResult(JSON.stringify({ status, data }, null, 2))
    } catch (error) {
      setResult(error instanceof Error ? error.message : String(error))
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Header>
        <Search />
        <div className='ms-auto flex items-center gap-4'>
          <ThemeSwitch />
          <ConfigDrawer />
          <ProfileDropdown />
        </div>
      </Header>

      <Main>
        <div className='mb-6'>
          <h1 className='text-2xl font-bold tracking-tight'>API Demo</h1>
          <p className='text-muted-foreground'>
            Send a request through the shared axios client.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>GET {API_BASE_URL}/get</CardTitle>
            <CardDescription>
              The base URL is configured by VITE_API_BASE_URL.
            </CardDescription>
          </CardHeader>
          <CardContent className='space-y-4'>
            <Button onClick={sendRequest} disabled={loading}>
              {loading ? 'Sending...' : 'Send request'}
            </Button>
            {result && (
              <pre className='max-h-[60vh] overflow-auto rounded-md bg-muted p-4 text-sm'>
                {result}
              </pre>
            )}
          </CardContent>
        </Card>
      </Main>
    </>
  )
}
