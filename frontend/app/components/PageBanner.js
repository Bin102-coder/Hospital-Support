import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

// Banner đầu trang dùng cho các trang con (giống trang bệnh viện thật)
export default function PageBanner({ title, subtitle, crumb, icon: Icon }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-r from-sky-800 via-sky-700 to-teal-600">
      <div className="absolute inset-0 bg-dots" />
      <div className="absolute -right-16 -top-16 w-72 h-72 rounded-full bg-white/10" />
      <div className="absolute right-40 -bottom-24 w-56 h-56 rounded-full bg-teal-300/20" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-10 text-white">
        <nav className="flex items-center gap-1 text-sm text-sky-100 mb-3">
          <Link href="/" className="hover:text-white">Trang chủ</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-white font-semibold">{crumb || title}</span>
        </nav>
        <div className="flex items-center gap-4">
          {Icon && (
            <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur flex items-center justify-center">
              <Icon className="w-7 h-7" />
            </div>
          )}
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold">{title}</h1>
            {subtitle && <p className="text-sky-100 mt-1">{subtitle}</p>}
          </div>
        </div>
      </div>
    </section>
  )
}
