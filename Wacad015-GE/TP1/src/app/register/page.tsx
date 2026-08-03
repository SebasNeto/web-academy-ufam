'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useForm } from 'react-hook-form'

interface RegisterFormData {
  name: string
  email: string
  confirmEmail: string
  password: string
}

export default function RegisterPage() {
  const router = useRouter()
  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors },
  } = useForm<RegisterFormData>()

  const submitRegister = (data: RegisterFormData): void => {
    console.log('Dados do cadastro:', data)
    router.push('/')
  }

  return (
    <div className='container-fluid d-flex min-vh-100'>
      <div className='row min-vw-100'>
        <div className='col-12 col-md-4 bg-light d-flex justify-content-center align-items-center p-4'>
          <h2>Bem-vindo à WA Loja!</h2>
        </div>
        <div className='col-12 col-md-8 d-flex justify-content-center align-items-center p-4'>
          <form className='auth-form' onSubmit={handleSubmit(submitRegister)}>
            <div className='mb-3'>
              <label htmlFor='name' className='form-label'>
                Nome
              </label>
              <input
                type='text'
                className={`form-control form-control-lg ${errors.name ? 'is-invalid' : ''}`}
                id='name'
                {...register('name', { required: 'Informe o nome.' })}
              />
              {errors.name && (
                <span className='invalid-feedback'>{errors.name.message}</span>
              )}
            </div>
            <div className='mb-3'>
              <label htmlFor='email' className='form-label'>
                Email
              </label>
              <input
                type='email'
                className={`form-control form-control-lg ${errors.email ? 'is-invalid' : ''}`}
                id='email'
                {...register('email', { required: 'Informe o email.' })}
              />
              {errors.email && (
                <span className='invalid-feedback'>{errors.email.message}</span>
              )}
            </div>
            <div className='mb-3'>
              <label htmlFor='confirmEmail' className='form-label'>
                Confirmar email
              </label>
              <input
                type='email'
                className={`form-control form-control-lg ${errors.confirmEmail ? 'is-invalid' : ''}`}
                id='confirmEmail'
                {...register('confirmEmail', {
                  required: 'Confirme o email.',
                  validate: (value) =>
                    value === getValues('email') || 'Os emails devem ser iguais.',
                })}
              />
              {errors.confirmEmail && (
                <span className='invalid-feedback'>
                  {errors.confirmEmail.message}
                </span>
              )}
            </div>
            <div className='mb-3'>
              <label htmlFor='password' className='form-label'>
                Senha
              </label>
              <input
                type='password'
                className={`form-control form-control-lg ${errors.password ? 'is-invalid' : ''}`}
                id='password'
                {...register('password', {
                  required: 'Informe a senha.',
                  minLength: {
                    value: 6,
                    message: 'A senha deve possuir pelo menos 6 caracteres.',
                  },
                })}
              />
              {errors.password && (
                <span className='invalid-feedback'>
                  {errors.password.message}
                </span>
              )}
            </div>
            <div className='d-grid'>
              <button type='submit' className='btn btn-success'>
                Confirmar cadastro
              </button>
            </div>
            <div className='text-center mt-3'>
              <Link href='/login' className='btn btn-link'>
                já possuo cadastro
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

