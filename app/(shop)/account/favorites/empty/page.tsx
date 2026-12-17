import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'

export default function EmptyFavoritesMockupPage() {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="text-2xl font-bold">Ulubione</h1>
        <Link href="/account/favorites" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
          ← Lista z produktami
        </Link>
      </div>
      <div className="text-center py-12 text-gray-500">
        <p className="mb-4">Nie masz jeszcze ulubionych produktów.</p>
        <Link href="/products" className="text-blue-600 hover:underline">
          Przejdź do sklepu →
        </Link>
      </div>
    </div>
  )
}
