import Image from 'next/image'
import Link from 'next/link'

export default function PakMailPartner() {
  return (
    <div className="py-8 border-t-2 border-grey-200">
      <div className="bg-white border-2 border-grey-900 rounded-2xl shadow-[4px_4px_0_0_#111827] p-6 md:p-8 grid md:grid-cols-12 gap-6 md:gap-8 items-center">
        <div className="md:col-span-4">
          <Image
            src="/pakmail-logo-black.png"
            alt="Pak Mail"
            width={1933}
            height={445}
            className="h-auto w-56 md:w-full max-w-xs"
          />
        </div>
        <div className="md:col-span-8">
          <p className="text-xs font-semibold text-emerald uppercase tracking-[0.2em] mb-2">Austin Crate a Pak Mail Company</p>
          <p className="font-serif text-xl md:text-2xl font-bold text-grey-900 leading-snug">
            Austin Crate &amp; Freight is owned and operated by Pak Mail Austin.
          </p>
          <p className="text-sm text-grey-600 leading-relaxed mt-3 max-w-2xl">
            Custom crating and freight for fine art, designer furniture, medical equipment, and heavy items, backed by Pak Mail&apos;s trusted shipping network. Visit us at 3112 Windsor Rd, Austin, TX 78703.
          </p>
          <Link href="/about-us" className="inline-flex items-center gap-2 mt-4 text-sm font-bold text-grey-900 hover:text-emerald transition">
            Learn about our partnership
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
