import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'

import Input from './Input'
import type { InputProps } from './Input'

export default function PasswordInput(props: Omit<InputProps, 'endAction'>) {
  const [visible, setVisible] = useState(false)
  const Icon = visible ? EyeOff : Eye

  return (
    <Input
      {...props}
      type={visible ? 'text' : 'password'}
      endAction={(id) => (
        <button
          type="button"
          aria-controls={id}
          aria-label={`${visible ? 'Ocultar' : 'Mostrar'} ${props.label.toLocaleLowerCase('pt-BR')}`}
          disabled={props.disabled}
          onClick={() => setVisible(!visible)}
          className="absolute inset-y-0 right-0 my-auto grid size-11 place-items-center
            rounded-muv-button text-primary hover:bg-primary-light
            focus-visible:outline-offset-[-3px] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Icon size={20} aria-hidden="true" />
        </button>
      )}
    />
  )
}
