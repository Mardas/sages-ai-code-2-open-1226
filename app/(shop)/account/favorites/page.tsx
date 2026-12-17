import Image from 'next/image'
import Link from 'next/link'
import { Heart } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button, buttonVariants } from '@/components/ui/button'
import { formatPrice } from '@/lib/format'

const FAVORITES = [
  { name: 'Słuchawki bezprzewodowe', category: 'Elektronika', price: 24900, available: true },
  { name: 'Kubek ceramiczny 350 ml', category: 'Dom i ogród', price: 3900, available: true },
  { name: 'Plecak miejski 20 l', category: 'Sport', price: 15900, available: false },
  { name: 'Lampka biurkowa LED', category: 'Dom i ogród', price: 8900, available: true },
]

export default function FavoritesMockupPage() {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-bold">Ulubione</h1>
          <Badge variant="outline">Makieta</Badge>
        </div>
        <Link href="/account/favorites/empty" className={buttonVariants({ variant: 'outline', size: 'sm' })}>
          Pusta lista →
        </Link>
      </div>
      <p className="text-gray-500 mb-6">Liczba produktów: {FAVORITES.length}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {FAVORITES.map((product) => (
          <article
            key={product.name}
            className="relative rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden flex flex-col"
          >
            <Button
              variant="ghost"
              size="icon"
              aria-label="Usuń z ulubionych"
              className="absolute top-2 right-2 z-10 size-11 rounded-full bg-white shadow"
            >
              <Heart className="size-7 fill-red-600 text-red-600" />
            </Button>
            <div className="aspect-square bg-gray-100">
              <Image
                src="/images/product.svg"
                alt={product.name}
                width={600}
                height={600}
                unoptimized
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4 flex flex-col flex-1 gap-2">
              <div>
                <Badge variant="secondary" className="mb-1">
                  {product.category}
                </Badge>
                <h2 className="font-semibold text-gray-900 line-clamp-2">{product.name}</h2>
              </div>
              <p className="text-lg font-bold text-blue-600 mt-auto">{formatPrice(product.price)}</p>
              {product.available ? (
                <Button size="sm" className="w-full">
                  Dodaj do koszyka
                </Button>
              ) : (
                <Badge variant="destructive" className="self-start">
                  Niedostępny
                </Badge>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
