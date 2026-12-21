import Link from 'next/link'
import { MapPin, Phone, Mail, Clock, Ambulance, ChevronRight } from 'lucide-react'
import { Logo } from './Navbar'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 mt-16">
      {/* Dải cấp cứu */}
      <div className="bg-gradient-to-r from-red-600 to-rose-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-4 text-white">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center pulse-ring">
              <Ambulance className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold text-lg">Trường hợp khẩn cấp?</p>
              <p className="text-sm text-red-100">Đội ngũ cấp cứu trực 24/7, kể cả ngày lễ, Tết.</p>
            </div>
          </div>
          <a href="tel:115" className="bg-white text-red-600 font-extrabold text-xl px-8 py-3 rounded-full shadow-lg hover:scale-105 transition">
            Gọi ngay 115
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo light />
          <p className="text-sm leading-relaxed text-slate-400">
            Ứng dụng trí tuệ nhân tạo vào khâu tiếp nhận và phân loại bệnh nhân, giúp bác sĩ nắm bắt tình trạng nhanh hơn và ưu tiên đúng ca cần cấp cứu.
          </p>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4">Liên hệ</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex gap-2"><MapPin className="w-4 h-4 mt-0.5 text-teal-400 shrink-0" /> Số 1 Đường Sức Khỏe, Quận Trung Tâm, TP. Demo</li>
            <li className="flex gap-2"><Phone className="w-4 h-4 mt-0.5 text-teal-400 shrink-0" /> Tổng đài: 1900 1234</li>
            <li className="flex gap-2"><Mail className="w-4 h-4 mt-0.5 text-teal-400 shrink-0" /> lienhe@hospitalsupport.vn</li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4">Giờ làm việc</h4>
          <ul className="space-y-2 text-sm">
            {[
              ['Thứ 2 – Thứ 6', '7:00 – 20:00'],
              ['Thứ 7', '7:00 – 17:00'],
              ['Chủ nhật', '7:30 – 12:00'],
              ['Cấp cứu', '24/7'],
            ].map(([d, h]) => (
              <li key={d} className="flex justify-between border-b border-slate-800 pb-2">
                <span className="flex items-center gap-2"><Clock className="w-3.5 h-3.5 text-teal-400" />{d}</span>
                <span className="text-white font-semibold">{h}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4">Liên kết nhanh</h4>
          <ul className="space-y-2 text-sm">
            {[
              ['/trieu-chung', 'Khai báo triệu chứng AI'],
              ['/#chuyen-khoa', 'Các chuyên khoa'],
              ['/#quy-trinh', 'Quy trình khám bệnh'],
              ['/#bac-si', 'Đội ngũ bác sĩ'],
              ['/register', 'Đăng ký tài khoản'],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="flex items-center gap-1 hover:text-teal-300">
                  <ChevronRight className="w-4 h-4" /> {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

    </footer>
  )
}
