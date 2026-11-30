import StepIndicator from '../../components/common/StepIndicator'
import { Package, Truck, UserRound } from 'lucide-react'
import { useShowcaseVariant } from '../../dev/useShowcaseVariant'
import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'

import Alert from '../../components/feedback/Alert'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Checkbox from '../../components/ui/Checkbox'
import Input from '../../components/ui/Input'
import PasswordInput from '../../components/ui/PasswordInput'
import RadioGroup from '../../components/ui/RadioGroup'
import TextLink from '../../components/ui/TextLink'
import {
  digitsOnly,
  initialPurposes,
  validateRegistrationChoices,
  validateRegistrationDetails,
} from '../../domain/userRegistration'
import type { RegistrationDetails, RegistrationErrors, RegistrationInput } from '../../domain/userRegistration'
import { registerUser } from '../../services/registerUser'

const emptyInput: RegistrationInput = {
  fullName: '',
  cpf: '',
  phone: '',
  email: '',
  password: '',
  passwordConfirmation: '',
  initialPurpose: '',
  acceptedTerms: false,
}

const detailFields = [
  { name: 'fullName', label: 'Nome completo', autoComplete: 'name' },
  { name: 'cpf', label: 'CPF', inputMode: 'numeric' },
  { name: 'phone', label: 'Telefone', type: 'tel', autoComplete: 'tel-national' },
  { name: 'email', label: 'E-mail', type: 'email', autoComplete: 'email' },
  { name: 'password', label: 'Senha', type: 'password', autoComplete: 'new-password', helperText: 'Pelo menos oito caracteres, com uma letra e um número.' },
  { name: 'passwordConfirmation', label: 'Confirmar senha', type: 'password', autoComplete: 'new-password' },
] as const

const purposeOptions = [
  {
    value: initialPurposes[0],
    icon: Package,
    label: 'Solicitar fretes',
    description: 'Encontrar prestadores e solicitar transporte de pessoas ou encomendas.',
  },
  {
    value: initialPurposes[1],
    icon: Truck,
    label: 'Oferecer serviços de frete',
    description: 'Iniciar futuramente o processo para atuar como autônomo, empresa ou cooperativa.',
  },
  {
    value: initialPurposes[2],
    icon: UserRound,
    label: 'Atuar como motorista vinculado',
    description: 'Participar futuramente de operações de transporte por meio de vínculos com empresas ou cooperativas.',
  },
]

function formatDetail(name: keyof RegistrationDetails, value: string) {
  const digits = digitsOnly(value)
  if (name === 'cpf' && /^[\d.\s-]+$/.test(value) && digits.length === 11) {
    return digits.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, '$1.$2.$3-$4')
  }
  if (name === 'phone' && /^[\d()\s-]+$/.test(value) && [10, 11].includes(digits.length)) {
    return digits.replace(/^(\d{2})(\d{4,5})(\d{4})$/, '($1) $2-$3')
  }
  return value
}

export default function RegisterPage() {
  const showPurpose = useShowcaseVariant() === 'purpose'
  const [step, setStep] = useState<1 | 2>(showPurpose ? 2 : 1)
  const [input, setInput] = useState(() => showPurpose ? {
    ...emptyInput, fullName: 'Pessoa Fictícia', email: 'cadastro@demo.muv.invalid',
    cpf: '70000000159', phone: '85900000000', password: 'MuvDemo2026', passwordConfirmation: 'MuvDemo2026',
  } : emptyInput)
  const [errors, setErrors] = useState<RegistrationErrors>({})
  const [processing, setProcessing] = useState(false)
  const [registered, setRegistered] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const submitting = useRef(false)
  const focusRequested = useRef(false)
  const formRef = useRef<HTMLFormElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const feedbackRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!focusRequested.current) return
    focusRequested.current = false
    const invalid = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')
    const target = invalid ?? (submitError ? feedbackRef.current : headingRef.current)
    target?.focus()
  }, [step, errors, registered, submitError, processing])

  function updateField<Key extends keyof RegistrationInput>(name: Key, value: RegistrationInput[Key]) {
    setInput((previous) => ({ ...previous, [name]: value }))
    setErrors((previous) => ({ ...previous, [name]: undefined }))
    setSubmitError('')
  }

  function showErrors(nextErrors: RegistrationErrors) {
    focusRequested.current = true
    setErrors(nextErrors)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting.current) return

    if (step === 1) {
      const nextErrors = validateRegistrationDetails(input)
      showErrors(nextErrors)
      if (!Object.keys(nextErrors).length) {
        setStep(2)
      }
      return
    }

    const nextErrors = validateRegistrationChoices(input)
    if (Object.keys(nextErrors).length) {
      showErrors(nextErrors)
      return
    }

    submitting.current = true
    setProcessing(true)
    setSubmitError('')
    const result = await registerUser(input)
    submitting.current = false
    focusRequested.current = true
    setProcessing(false)

    if (result.kind === 'registered') {
      setInput(emptyInput)
      setRegistered(true)
    } else if (result.kind === 'invalid') {
      if (detailFields.some(({ name }) => result.errors[name])) setStep(1)
      setErrors(result.errors)
    } else {
      setSubmitError(result.kind === 'storageError'
        ? 'Não foi possível acessar ou gravar o cadastro neste navegador. Confira o armazenamento e tente novamente.'
        : 'Não foi possível proteger a senha neste navegador. Abra o protótipo em HTTPS ou localhost e tente novamente.')
    }
  }

  return (
    <div className="space-y-5">
      <div>
        <h1
          ref={registered ? headingRef : undefined}
          tabIndex={registered ? -1 : undefined}
          className="text-muv-h2 font-bold sm:text-muv-h1"
        >
          {registered ? 'Cadastro realizado' : 'Criar sua conta'}
        </h1>
        <p className="mt-2 text-muted">Ambiente demonstrativo. Utilize somente dados fictícios.</p>
      </div>

      {registered ? (
        <Card className="space-y-4">
          <Alert variant="success" role="status">Sua conta foi cadastrada neste navegador.</Alert>
          <TextLink to="/login">Acessar a página de login</TextLink>
        </Card>
      ) : (
        <>
          <Card>
            <StepIndicator current={step} labels={['Seus dados', 'Finalidade da conta']} />
            <h2 ref={headingRef} tabIndex={-1} className="mt-5 text-muv-h3 font-semibold">
              {step === 1 ? 'Seus dados' : 'Como você deseja utilizar o MUV?'}
            </h2>
            <form ref={formRef} noValidate onSubmit={handleSubmit} aria-busy={processing} className="mt-5 space-y-4">
              {step === 1 ? (
                <>
                  <div className="grid items-start gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,12rem),1fr))]">
                    {detailFields.map((field) => {
                      const type = 'type' in field ? field.type : 'text'
                      const Field = type === 'password' ? PasswordInput : Input
                      return (
                        <div className={field.name === 'fullName' || field.name === 'email' ? 'col-span-full' : 'min-w-0'} key={field.name}>
                          <Field
                            id={`register-${field.name}`}
                            name={field.name}
                            label={field.label}
                            required
                            type={type}
                            autoComplete={'autoComplete' in field ? field.autoComplete : undefined}
                            inputMode={'inputMode' in field ? field.inputMode : undefined}
                            value={input[field.name]}
                            helperText={'helperText' in field ? field.helperText : undefined}
                            error={errors[field.name]}
                            onChange={(event) => updateField(field.name, event.target.value)}
                            onBlur={(event) => {
                              const value = formatDetail(field.name, event.target.value)
                              if (value !== input[field.name]) {
                                setInput((previous) => ({ ...previous, [field.name]: value }))
                              }
                            }}
                          />
                        </div>
                      )
                    })}
                  </div>
                  <Button type="submit" fullWidth>Continuar</Button>
                </>
              ) : (
                <>
                  <RadioGroup
                    name="initialPurpose"
                    label="Finalidade inicial"
                    options={purposeOptions}
                    value={input.initialPurpose}
                    variant="card"
                    required
                    disabled={processing}
                    error={errors.initialPurpose}
                    onChange={(value) => updateField('initialPurpose', value)}
                  />
                  <Checkbox
                    name="acceptedTerms"
                    label="Aceito os termos de uso e a política de privacidade."
                    aria-describedby="registration-legal-links"
                    required
                    disabled={processing}
                    checked={input.acceptedTerms}
                    error={errors.acceptedTerms}
                    onChange={(event) => updateField('acceptedTerms', event.target.checked)}
                  />
                  <p id="registration-legal-links" className="text-muv-small text-muted">
                    Consulte os <TextLink to="/termos-de-uso" target="_blank" rel="noopener">termos de uso</TextLink> e a{' '}
                    <TextLink to="/privacidade" target="_blank" rel="noopener">política de privacidade</TextLink> em outra aba.
                  </p>
                  {submitError && (
                    <div ref={feedbackRef} tabIndex={-1}>
                      <Alert variant="danger" role="alert">{submitError}</Alert>
                    </div>
                  )}
                  {processing && <p role="status" className="text-muv-small text-muted">Criando conta…</p>}
                  <div className="flex flex-wrap gap-3">
                    <Button
                      variant="outline"
                      disabled={processing}
                      onClick={() => {
                        focusRequested.current = true
                        setErrors({})
                        setSubmitError('')
                        setStep(1)
                      }}
                    >
                      Voltar
                    </Button>
                    <Button type="submit" loading={processing} className="min-w-0 flex-1 basis-36">Criar conta</Button>
                  </div>
                </>
              )}
            </form>
          </Card>
          <p className="text-center text-muted">
            Já possui uma conta? <TextLink to="/login">Entrar</TextLink>
          </p>
        </>
      )}
    </div>
  )
}
