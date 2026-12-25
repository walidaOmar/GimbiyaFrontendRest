import { REGIONS } from '../../config/regions.js'

/**
 * One line telling visitors which cities Gimbiya Mall serves.
 * This is the ONLY customer-facing place where state names appear; region cards and menus show region names only.
 */
export default function CityPresenceLine() {
  const cities = REGIONS.map((region) => region.state)
  // "Kano, Abuja and Kaduna"
  const text = `${cities.slice(0, -1).join(', ')} and ${cities[cities.length - 1]}`
  return (
    <p className="text-center font-mono text-xs text-text-m -mt-6 mb-10">
      Serving customers across {text}
    </p>
  )
}
