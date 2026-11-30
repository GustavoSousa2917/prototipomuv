import { Building2, CarFront, ContactRound, Handshake, ShieldCheck, Truck } from 'lucide-react'
import type { ActingContext } from '../../domain/accountAccess'

export const actingContextIcons = {
  client: ContactRound,
  autonomous: Truck,
  company: Building2,
  cooperative: Handshake,
  linkedDriver: CarFront,
  admin: ShieldCheck,
} satisfies Record<ActingContext['kind'], typeof Truck>
