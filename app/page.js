import values from '../generated/all'

export default function Page() {
  return <p>{values.join(', ')}</p>
}
