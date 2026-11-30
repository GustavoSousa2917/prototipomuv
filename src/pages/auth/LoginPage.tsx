import PageHeader from '../../components/common/PageHeader'
import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { useLocation, useNavigate } from 'react-router'

import Alert from '../../components/feedback/Alert'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import PasswordInput from '../../components/ui/PasswordInput'
import Input from '../../components/ui/Input'
import TextLink from '../../components/ui/TextLink'
import { protectedReturn } from '../../constants/environmentRoutes'
import { useAuth } from '../../contexts/authContext'

const errorMessages = {
  invalidCredentials: 'E-mail ou senha inválidos.',
  storageError: 'Não foi possível acessar ou gravar a sessão neste navegador. Tente novamente.',
  cryptoError: 'Não foi possível verificar a senha. Abra o protótipo em HTTPS ou localhost e tente novamente.',
}

export default function LoginPage() {
  const { initializing, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [processing, setProcessing] = useState(false)
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})
  const [message, setMessage] = useState('')
  const submitting = useRef(false)
  const focusRequested = useRef(false)
  const formRef = useRef<HTMLFormElement>(null)
  const alertRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!focusRequested.current) return
    focusRequested.current = false
    const invalid = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')
    const target = invalid ?? alertRef.current
    target?.focus()
  }, [errors, message, processing])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (initializing || submitting.current) return

    submitting.current = true
    setProcessing(true)
    setErrors({})
    setMessage('')
    const result = await login({ email, password })
    submitting.current = false
    setProcessing(false)

    if (result.kind === 'authenticated') {
      const destination = result.initialGuidance ? result.destination : protectedReturn(location.state?.returnTo) ?? result.destination
      navigate(destination, { replace: true, state: { initialGuidance: result.initialGuidance } })
      return
    }

    focusRequested.current = true
    if (result.kind === 'invalidFields') setErrors(result.errors)
    else setMessage(errorMessages[result.kind])
  }

  return (
    <div className="space-y-5">
      <PageHeader title="Entrar no MUV"
        description="Ambiente demonstrativo. Utilize somente dados fictícios." />

      <Card>
        <form ref={formRef} noValidate onSubmit={handleSubmit} aria-busy={processing} className="space-y-4">
          {message && (
            <div ref={alertRef} tabIndex={-1}>
              <Alert variant="danger" role="alert">{message}</Alert>
            </div>
          )}
          <Input
            name="email"
            label="E-mail"
            type="email"
            autoComplete="username"
            required
            disabled={processing}
            value={email}
            error={errors.email}
            onChange={(event) => {
              setEmail(event.target.value)
              setErrors((previous) => ({ ...previous, email: undefined }))
              setMessage('')
            }}
          />
          <PasswordInput
            id="login-password"
            name="password"
            label="Senha"
            autoComplete="current-password"
            required
            disabled={processing}
            value={password}
            error={errors.password}
            onChange={(event) => {
              setPassword(event.target.value)
              setErrors((previous) => ({ ...previous, password: undefined }))
              setMessage('')
            }}
          />
          <TextLink to="/recuperar-senha" className="min-h-11">
            Esqueci minha senha
          </TextLink>
          {processing && <p role="status" className="text-muv-small text-muted">Entrando…</p>}
          <Button type="submit" fullWidth loading={processing} disabled={initializing}>Entrar</Button>
        </form>
      </Card>

      <p className="text-center text-muted">
        Ainda não tem conta?{' '}
        <TextLink to="/cadastro">
          Criar conta
        </TextLink>
      </p>
    </div>
  )
}
