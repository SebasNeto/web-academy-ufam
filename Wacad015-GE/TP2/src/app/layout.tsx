import type { Metadata } from 'next'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'react-toastify/dist/ReactToastify.css'
import './globals.css'
import { ToastContainer } from 'react-toastify'
import BootstrapClient from '@/app/components/BootstrapClient'
import Navbar from '@/app/components/Navbar/Navbar'
import ReactQueryClientProvider from '@/app/components/ReactQueryClient'
import { AuthProvider } from '@/app/context/Auth/AuthProvider'
import { FavoritesProvider } from '@/app/context/Favorites/FavoritesProvider'

export const metadata: Metadata = {
  title: 'WA Loja',
  description: 'Trabalho prático de React com Next.js',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='pt-BR'>
      <body>
        <ReactQueryClientProvider>
          <AuthProvider>
            <FavoritesProvider>
              <Navbar />
              <main>{children}</main>
              <ToastContainer position='top-right' autoClose={3000} />
              <BootstrapClient />
            </FavoritesProvider>
          </AuthProvider>
        </ReactQueryClientProvider>
      </body>
    </html>
  )
}
