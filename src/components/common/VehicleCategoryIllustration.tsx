import cargoTruck from '../../assets/vehicle-categories/cargo-truck.webp'
import passengerVan from '../../assets/vehicle-categories/passenger-van.webp'
import type { VehicleType } from '../../domain/vehicle'

const images = { VAN: passengerVan, TRUCK: cargoTruck }

export default function VehicleCategoryIllustration({ category, caption = true, className = '' }: {
  category: VehicleType
  caption?: boolean
  className?: string
}) {
  if (category !== 'VAN' && category !== 'TRUCK') return null

  const image = <img className="block h-auto w-full rounded-muv-button" src={images[category]}
    alt="" width={720} height={240} loading="lazy" />

  return caption ? <figure className={`min-w-0 ${className}`}>
    {image}
    <figcaption className="mt-1 text-muv-small text-muted">Ilustração da categoria</figcaption>
  </figure> : <span className="block min-w-0">{image}</span>
}
