'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useAuthContext } from '@/app/context/Auth/AuthProvider'

export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const { email, logout } = useAuthContext()

  if (['/login', '/register', '/cadastro'].includes(pathname)) {
    return null
  }

  const handleAuthAction = (): void => {
    if (email) {
      logout()
    }
    router.push('/login')
  }

  return (
    <nav className='navbar navbar-expand-md bg-light border-bottom border-body sticky-top'>
      <div className='container-fluid'>
        <Link className='navbar-brand' href='/'>
          WA Loja
        </Link>
        <button
          className='navbar-toggler'
          type='button'
          data-bs-toggle='collapse'
          data-bs-target='#navbarCollapse'
          aria-controls='navbarCollapse'
          aria-expanded='false'
          aria-label='Abrir menu'
        >
          <span className='navbar-toggler-icon'></span>
        </button>
        <div className='collapse navbar-collapse' id='navbarCollapse'>
          <ul className='navbar-nav me-auto mb-2 mb-md-0'>
            <li className='nav-item'>
              <Link className='nav-link' href='/'>
                Início
              </Link>
            </li>
            <li className='nav-item'>
              <Link className='nav-link' href='/cart'>
                Carrinho
              </Link>
            </li>
            <li className='nav-item'>
              <Link className='nav-link' href='/favorites'>
                Favoritos
              </Link>
            </li>
          </ul>
          {email && <span className='navbar-text me-3'>{email}</span>}
          <button
            className='btn btn-dark'
            type='button'
            onClick={handleAuthAction}
          >
            {email ? 'Sair' : 'Entrar'}
          </button>
        </div>
      </div>
    </nav>
  )
}
