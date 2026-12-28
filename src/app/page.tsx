import { HealthStatus } from '@/components/HealthStatus/HealthStatus'
import { SampleRides } from '@/components/SampleRides/SampleRides'

// The home page: http://localhost:3000
export default function HomePage() {
  return (
    <main>
      <h1>RideAlong</h1>
      <p>Going to another city? Find a driver with a free seat, or share your car and split the costs.</p>
      <SampleRides />
      <HealthStatus />
    </main>
  )
}
