import EmptyState from '../components/ui/EmptyState'
import Button from '../components/ui/Button'
import { Compass } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20">
      <EmptyState
        icon={Compass}
        title="This page is not part of the demo"
        description="The route you opened does not exist in this frontend prototype. Return home or choose a demo role."
        action={
          <div className="flex flex-wrap justify-center gap-3">
            <Button to="/">Back to home</Button>
            <Button to="/demo" variant="secondary">
              Open demo
            </Button>
          </div>
        }
      />
    </div>
  )
}
