import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { useLocation } from 'react-router'

import Alert from '../../components/feedback/Alert'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import PasswordInput from '../../components/ui/PasswordInput'
import TextLink from '../../components/ui/TextLink'
import { useAuth } from '../../contexts/authContext'
import { checkRecoveryToken, resetPassword } from '../../services/passwordRecovery'

export default function ResetPasswordPage() {
  const { hash } = useLocation()
  const token = new URLSearchParams(hash.slice(1)).get('token') ?? ''
  return <ResetPasswordForm key={token} token={token} />
}

function ResetPasswordForm({ token }: { token: string }) {
  const { refreshSession } = useAuth()
  const [status, setStatus] = useState<'checking' | Awaited<ReturnType<typeof checkRecoveryToken>>['kind']>('checking')
  const [result, setResult] = useState<Awaited<ReturnType<typeof resetPassword>> | null>(null)
  const [password, setPassword] = useState('')
  const [confirmation, setConfirmation] = useState('')
  const [processing, setProcessing] = useState(false)
  const submitting = useRef(false)
  const formRef = useRef<HTMLFormElement>(null)
  const feedbackRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    let active = true
    void checkRecoveryToken(token).then((response) => {
      if (active) setStatus(response.kind)
    })
    return () => { active = false }
  }, [token])

  useEffect(() => {
    if (!result) return
    const invalid = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')
    const target = invalid ?? feedbackRef.current ?? titleRef.current
    target?.focus()
  }, [result])

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status !== 'valid' || submitting.current) return
    submitting.current = true
    setProcessing(true)
    setResult(null)
    const response = await resetPassword(token, password, confirmation)
    if (response.kind === 'reset' || response.kind === 'partialFailure') {
      refreshSession()
      setPassword('')
      setConfirmation('')
    }
    setResult(response)
    setProcessing(false)
    submitting.current = false
  }

  const errors = result?.kind === 'invalidFields' ? result.errors : {}
  const invalid = status === 'invalidToken' || result?.kind === 'invalidToken'
  const partial = result?.kind === 'partialFailure'
  const success = result?.kind === 'reset'
  const canSubmit = status === 'valid' && !invalid && !partial && !success
  const technicalError = result?.kind === 'storageError' || status === 'storageError'
    ? 'Não foi possível acessar ou gravar os dados de recuperação neste navegador. Tente novamente.'
    : result?.kind === 'cryptoError' || status === 'cryptoError'
      ? 'Não foi possível verificar o link ou proteger a senha. Abra o protótipo em HTTPS ou localhost.'
      : ''

  return (
    <div className="space-y-5">
      <div>
        <h1 ref={titleRef} tabIndex={-1} className="text-muv-h2 font-bold sm:text-muv-h1">Redefinir senha</h1>
        <p className="mt-2 text-muted">Crie uma nova senha para a sua conta demonstrativa.</p>
      </div>

      <Card className="space-y-4">
        {status === 'checking' && <p role="status" className="text-muted">Verificando o link…</p>}
        {(invalid || partial || success || technicalError) && (
          <div ref={feedbackRef} tabIndex={-1}>
            {success ? (
              <Alert variant="success" role="status">Senha redefinida. Use a nova senha para entrar.</Alert>
            ) : invalid ? (
              <Alert role="status">O link está ausente, inválido, expirado ou já foi utilizado. Solicite uma nova recuperação.</Alert>
            ) : (
              <Alert variant="danger" role="alert">
                {partial
                  ? 'A redefinição não foi concluída. O link foi consumido e a sessão pode ter sido encerrada. Solicite um novo link.'
                  : technicalError}
              </Alert>
            )}
          </div>
        )}
        {canSubmit && (
          <form ref={formRef} noValidate onSubmit={handleSubmit} aria-busy={processing} className="space-y-4">
            <PasswordInput
              id="reset-password"
              name="password"
              label="Nova senha"
              autoComplete="new-password"
              required
              disabled={processing}
              value={password}
              error={errors.password}
              helperText="Pelo menos oito caracteres, com uma letra e um número."
              onChange={(event) => { setPassword(event.target.value); setResult(null) }}
            />
            <PasswordInput
              id="reset-confirmation"
              name="passwordConfirmation"
              label="Confirmar nova senha"
              autoComplete="new-password"
              required
              disabled={processing}
              value={confirmation}
              error={errors.passwordConfirmation}
              onChange={(event) => { setConfirmation(event.target.value); setResult(null) }}
            />
            {processing && <p role="status" className="text-muv-small text-muted">Redefinindo senha…</p>}
            <Button type="submit" fullWidth loading={processing}>Redefinir senha</Button>
          </form>
        )}
        {success && <TextLink replace to="/login">Acessar a página de login</TextLink>}
        {(!canSubmit && status !== 'checking' && !success) && (
          <TextLink to="/recuperar-senha">Solicitar nova recuperação</TextLink>
        )}
      </Card>
    </div>
  )
}
