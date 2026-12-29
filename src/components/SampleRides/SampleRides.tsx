import { sampleRides } from '@/data/sampleRides'
import styles from './SampleRides.module.scss'

// PLACEHOLDER: shows the invented rides from src/data/sampleRides.ts. For real data, follow HealthStatus instead.
export function SampleRides() {
  return (
    <section>
      <h2>Rides this weekend</h2>
      <p className={styles.note}>Sample rides with invented drivers</p>

      <ul className={styles.list}>
        {sampleRides.map(ride => (
          <li key={ride.id} className={styles.ride}>
            <div>
              <strong>
                {ride.from} → {ride.to}
              </strong>
              <p className={styles.details}>{ride.leaves}</p>
              <p className={styles.details}>
                {ride.driver} · {ride.rating.toFixed(1)} ★
              </p>
            </div>
            <span className={styles.seats}>
              {ride.seatsLeft === 0
                 ? 'Full'
                 : ride.seatsLeft === 1
                  ? '1 seat available'
                  : `${ride.seatsLeft} seats available`}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
