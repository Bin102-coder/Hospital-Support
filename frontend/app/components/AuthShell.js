import { HeartPulse, ShieldCheck, Bot, Clock } from 'lucide-react'

// Khung chung cho trang Đăng nhập / Đăng ký: bên trái giới thiệu, bên phải form
export default function AuthShell({ title, subtitle, children }) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <div className="grid lg:grid-cols-2 bg-white rounded-3xl shadow-xl shadow-slate-200/70 border border-slate-100 overflow-hidden">
        <div className="relative hidden lg:flex flex-col justify-between bg-gradient-to-br from-sky-800 via-sky-700 to-teal-600 text-white p-10">
          <div className="absolute inset-0 bg-dots" />
          <div className="relative">
            <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center mb-6">
              <HeartPulse className="w-7 h-7" />
            </div>
            <h2 className="text-3xl font-extrabold leading-tight">Cổng thông tin<br />bệnh nhân & bác sĩ</h2>
            <p className="mt-3 text-sky-100">Truy cập hồ sơ, khai báo triệu chứng và theo dõi kết quả phân loại mọi lúc, mọi nơi.</p>
          </div>
          <ul className="relative space-y-4 mt-10">
            {[
              { icon: Bot, t: 'AI hỗ trợ phân loại mức độ khẩn cấp' },
              { icon: ShieldCheck, t: 'Thông tin cá nhân được bảo mật' },
              { icon: Clock, t: 'Bác sĩ tiếp nhận hồ sơ 24/7' },
            ].map(x => (
              <li key={x.t} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center"><x.icon className="w-5 h-5" /></div>
                <span className="font-medium">{x.t}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-8 sm:p-12">
          <h1 className="text-3xl font-extrabold text-slate-800">{title}</h1>
          {subtitle && <p className="text-slate-500 mt-2 mb-8">{subtitle}</p>}
          {children}
        </div>
      </div>
    </div>
  )
}

export const inputClass =
  'w-full pl-11 pr-4 py-3 border border-slate-200 bg-slate-50 rounded-xl focus:ring-2 focus:ring-sky-500 focus:bg-white focus:outline-none transition'
