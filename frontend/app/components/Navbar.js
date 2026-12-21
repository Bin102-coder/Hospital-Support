'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  HeartPulse, LogOut, Phone, Clock, Mail, Ambulance, Menu, X,
  UserCircle2, Stethoscope, ShieldCheck, LayoutDashboard,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const publicLinks = [
  { href: '/', label: 'Trang chủ' },
  { href: '/#gioi-thieu', label: 'Giới thiệu' },
  { href: '/#chuyen-khoa', label: 'Chuyên khoa' },
  { href: '/#quy-trinh', label: 'Quy trình khám' },
  { href: '/#bac-si', label: 'Đội ngũ bác sĩ' },
  { href: '/#tin-tuc', label: 'Tin tức' },
]

const roleInfo = {
  patient: { href: '/trieu-chung', label: 'Khai báo triệu chứng', icon: Stethoscope, prefix: '' },
  doctor: { href: '/doctor', label: 'Dashboard bác sĩ', icon: LayoutDashboard, prefix: 'BS. ' },
  admin: { href: '/admin', label: 'Trang quản trị', icon: ShieldCheck, prefix: 'Admin: ' },
}

export function Logo({ light = false }) {
  return (
    <Link href="/" className="flex items-center gap-3 shrink-0">
      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-sky-500 to-teal-500 flex items-center justify-center shadow-md shadow-sky-200">
        <HeartPulse className="w-6 h-6 text-white" />
      </div>
      <div className="leading-tight">
        <p className={`text-[11px] font-semibold uppercase tracking-wider ${light ? 'text-sky-200' : 'text-teal-600'}`}>
          Bệnh viện Đa khoa
        </p>
        <p className={`text-lg font-extrabold ${light ? 'text-white' : 'text-sky-800'}`}>
          HospitalSupport <span className={light ? 'text-teal-300' : 'text-teal-500'}>AI</span>
        </p>
      </div>
    </Link>
  )
}

export default function Navbar() {
  const { user, logout } = useAuth()
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const role = user ? roleInfo[user.role] : null

  const linkClass = (href) => {
    const active = href === pathname
    return `px-3 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition ${
      active ? 'text-sky-700 bg-sky-50' : 'text-slate-600 hover:text-sky-700 hover:bg-sky-50'
    }`
  }

  return (
    <header className="sticky top-0 z-40 shadow-sm">
      {/* Thanh thông tin trên cùng */}
      <div className="bg-sky-900 text-sky-100 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5">
            <span className="hidden sm:flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-teal-300" /> Thứ 2 – Chủ nhật: 7:00 – 20:00
            </span>
            <span className="hidden md:flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-teal-300" /> lienhe@hospitalsupport.vn
            </span>
            <span className="flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-teal-300" /> Tổng đài: <b className="text-white">1900 1234</b>
            </span>
          </div>
          <a href="tel:115" className="flex items-center gap-1.5 bg-red-600 hover:bg-red-700 text-white font-bold px-3 py-1 rounded-full">
            <Ambulance className="w-3.5 h-3.5" /> Cấp cứu 24/7: 115
          </a>
        </div>
      </div>

      {/* Header chính */}
      <nav className="bg-white/95 backdrop-blur border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <Logo />

          <div className="hidden xl:flex items-center gap-1">
            {publicLinks.map(l => (
              <Link key={l.href} href={l.href} className={linkClass(l.href)}>{l.label}</Link>
            ))}
          </div>

          <div className="hidden xl:flex items-center gap-3">
            {!user && (
              <>
                <Link href="/login" className="text-sm font-semibold text-slate-700 hover:text-sky-700 px-3 py-2 whitespace-nowrap">
                  Đăng nhập
                </Link>
                <Link href="/register" className="text-sm font-semibold bg-gradient-to-r from-sky-600 to-teal-500 text-white px-5 py-2.5 rounded-full shadow-md shadow-sky-200 hover:opacity-90 whitespace-nowrap">
                  Đăng ký tài khoản
                </Link>
              </>
            )}

            {role && (
              <>
                <Link href={role.href} className="flex items-center gap-2 text-sm font-semibold bg-sky-600 text-white px-4 py-2 rounded-full hover:bg-sky-700">
                  <role.icon className="w-4 h-4" /> {role.label}
                </Link>
                <div className="flex items-center gap-2 pl-3 border-l border-slate-200">
                  <UserCircle2 className="w-8 h-8 text-sky-600" />
                  <div className="leading-tight">
                    <p className="text-sm font-bold text-slate-800 max-w-[140px] truncate">{role.prefix}{user.full_name}</p>
                    <button onClick={logout} className="text-xs text-red-600 hover:underline flex items-center gap-1">
                      <LogOut className="w-3 h-3" /> Đăng xuất
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>

          <button className="xl:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100" onClick={() => setOpen(!open)} aria-label="Mở menu">
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Menu mobile */}
        {open && (
          <div className="xl:hidden border-t border-slate-100 px-4 pb-4 pt-2 space-y-1 bg-white" onClick={() => setOpen(false)}>
            {publicLinks.map(l => (
              <Link key={l.href} href={l.href} className={`block ${linkClass(l.href)}`}>{l.label}</Link>
            ))}
            <div className="pt-3 mt-2 border-t border-slate-100 flex flex-col gap-2">
              {!user && (
                <>
                  <Link href="/login" className="text-center font-semibold border border-sky-600 text-sky-700 py-2 rounded-full">Đăng nhập</Link>
                  <Link href="/register" className="text-center font-semibold bg-sky-600 text-white py-2 rounded-full">Đăng ký tài khoản</Link>
                </>
              )}
              {role && (
                <>
                  <Link href={role.href} className="text-center font-semibold bg-sky-600 text-white py-2 rounded-full">{role.label}</Link>
                  <button onClick={logout} className="text-center font-semibold text-red-600 py-2">Đăng xuất ({user.full_name})</button>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
