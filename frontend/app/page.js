'use client'
import Link from 'next/link'
import {
  Stethoscope, Ambulance, CalendarCheck, Clock, HeartPulse, Brain, Wind, Baby,
  Bone, Eye, Microscope, Pill, ShieldCheck, Bot, FileText, UserCheck, ClipboardList,
  ArrowRight, Award, Users, Building2, BedDouble, CheckCircle2, Sparkles, Newspaper,
} from 'lucide-react'
import { useAuth } from './context/AuthContext'

const specialties = [
  { icon: HeartPulse, name: 'Tim mạch', desc: 'Tăng huyết áp, bệnh mạch vành, rối loạn nhịp tim.' },
  { icon: Brain, name: 'Thần kinh', desc: 'Đau đầu, đột quỵ, động kinh, rối loạn giấc ngủ.' },
  { icon: Wind, name: 'Hô hấp', desc: 'Hen phế quản, COPD, viêm phổi, ho kéo dài.' },
  { icon: Baby, name: 'Nhi khoa', desc: 'Khám và điều trị cho trẻ từ sơ sinh đến 16 tuổi.' },
  { icon: Bone, name: 'Cơ xương khớp', desc: 'Thoái hóa khớp, gout, chấn thương thể thao.' },
  { icon: Eye, name: 'Mắt', desc: 'Khám khúc xạ, đục thủy tinh thể, glôcôm.' },
  { icon: Microscope, name: 'Xét nghiệm', desc: 'Huyết học, sinh hóa, vi sinh với hệ thống tự động.' },
  { icon: Pill, name: 'Nội tổng quát', desc: 'Khám sức khỏe định kỳ, tầm soát bệnh mạn tính.' },
]

const steps = [
  { icon: FileText, title: 'Khai báo triệu chứng', desc: 'Bệnh nhân mô tả tình trạng bằng ngôn ngữ tự nhiên, không cần thuật ngữ y khoa.' },
  { icon: Bot, title: 'AI phân tích & phân loại', desc: 'Hệ thống bóc tách triệu chứng, phát hiện dấu hiệu nguy hiểm và xếp mức độ ưu tiên.' },
  { icon: UserCheck, title: 'Bác sĩ xem xét', desc: 'Bác sĩ nhận hồ sơ tóm tắt, duyệt hoặc điều chỉnh kết luận của AI.' },
  { icon: ClipboardList, title: 'Nhận hướng dẫn', desc: 'Bệnh nhân nhận lời khuyên ban đầu và được hướng dẫn đến đúng chuyên khoa.' },
]

const urgencyLevels = [
  { code: 'CRITICAL', name: 'Nguy kịch', color: 'bg-red-500', ring: 'border-red-200 bg-red-50', text: 'text-red-700', desc: 'Cần cấp cứu ngay lập tức' },
  { code: 'URGENT', name: 'Khẩn cấp', color: 'bg-orange-500', ring: 'border-orange-200 bg-orange-50', text: 'text-orange-700', desc: 'Cần khám trong vài giờ' },
  { code: 'MODERATE', name: 'Trung bình', color: 'bg-amber-400', ring: 'border-amber-200 bg-amber-50', text: 'text-amber-700', desc: 'Nên khám trong 24–48 giờ' },
  { code: 'LOW', name: 'Nhẹ', color: 'bg-emerald-500', ring: 'border-emerald-200 bg-emerald-50', text: 'text-emerald-700', desc: 'Có thể theo dõi tại nhà' },
]

const doctors = [
  { name: 'PGS.TS.BS Trần Minh Khoa', dept: 'Trưởng khoa Tim mạch', exp: '25 năm kinh nghiệm', initials: 'MK', color: 'from-sky-500 to-sky-700' },
  { name: 'TS.BS Lê Thu Hà', dept: 'Trưởng khoa Nhi', exp: '18 năm kinh nghiệm', initials: 'TH', color: 'from-teal-500 to-teal-700' },
  { name: 'ThS.BS Phạm Quốc Bảo', dept: 'Khoa Thần kinh', exp: '12 năm kinh nghiệm', initials: 'QB', color: 'from-indigo-500 to-indigo-700' },
  { name: 'BSCKII Nguyễn Hoàng Anh', dept: 'Khoa Cấp cứu', exp: '15 năm kinh nghiệm', initials: 'HA', color: 'from-rose-500 to-rose-700' },
]

const news = [
  { tag: 'Sức khỏe', title: '5 dấu hiệu đau ngực cần đến bệnh viện ngay', date: '18/12/2026', color: 'from-red-400 to-rose-500', icon: HeartPulse },
  { tag: 'Công nghệ', title: 'Ứng dụng AI rút ngắn thời gian tiếp nhận bệnh nhân', date: '12/12/2026', color: 'from-sky-400 to-indigo-500', icon: Bot },
  { tag: 'Cẩm nang', title: 'Chăm sóc trẻ sốt cao mùa lạnh: những điều cha mẹ cần biết', date: '05/12/2026', color: 'from-teal-400 to-emerald-500', icon: Baby },
]

export default function Home() {
  const { user } = useAuth()

  // Nút CTA chính tùy theo vai trò
  const cta = !user
    ? { href: '/login', label: 'Khai báo triệu chứng ngay' }
    : user.role === 'patient'
      ? { href: '/trieu-chung', label: 'Khai báo triệu chứng ngay' }
      : user.role === 'doctor'
        ? { href: '/doctor', label: 'Vào Dashboard bác sĩ' }
        : { href: '/admin', label: 'Vào trang quản trị' }

  return (
    <div>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-sky-900 via-sky-700 to-teal-600 text-white">
        <div className="absolute inset-0 bg-dots" />
        <div className="absolute -left-24 top-20 w-96 h-96 rounded-full bg-teal-400/20 blur-3xl" />
        <div className="absolute right-0 -top-20 w-[28rem] h-[28rem] rounded-full bg-sky-300/20 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-32 grid lg:grid-cols-2 gap-12 items-center">
          <div className="fade-up">
            <span className="inline-flex items-center gap-2 bg-white/15 border border-white/20 px-4 py-1.5 rounded-full text-sm font-semibold">
              <Sparkles className="w-4 h-4 text-amber-300" /> Ứng dụng trí tuệ nhân tạo trong y tế
            </span>
            <h1 className="mt-6 text-4xl sm:text-5xl font-extrabold leading-tight">
              Chăm sóc sức khỏe <br />
              <span className="text-teal-300">tận tâm & thông minh</span>
            </h1>
            <p className="mt-5 text-lg text-sky-100 max-w-xl leading-relaxed">
              Mô tả triệu chứng của bạn, hệ thống AI sẽ phân tích, đánh giá mức độ khẩn cấp và chuyển hồ sơ tóm tắt
              đến bác sĩ chuyên khoa chỉ trong vài giây.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href={cta.href} className="inline-flex items-center gap-2 bg-white text-sky-800 font-bold px-7 py-3.5 rounded-full shadow-xl hover:bg-sky-50 transition">
                <Stethoscope className="w-5 h-5" /> {cta.label}
              </Link>
              <a href="#quy-trinh" className="inline-flex items-center gap-2 border-2 border-white/60 font-bold px-7 py-3.5 rounded-full hover:bg-white/10 transition">
                Tìm hiểu quy trình <ArrowRight className="w-5 h-5" />
              </a>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 text-sm text-sky-100">
              {['Bảo mật hồ sơ bệnh án', 'Bác sĩ duyệt 100% ca', 'Phản hồi trong vài giây'].map(t => (
                <span key={t} className="flex items-center gap-2"><CheckCircle2 className="w-5 h-5 text-teal-300" /> {t}</span>
              ))}
            </div>
          </div>

          {/* Thẻ minh họa kết quả AI */}
          <div className="relative hidden lg:block fade-up" style={{ animationDelay: '0.15s' }}>
            <div className="bg-white text-slate-800 rounded-3xl shadow-2xl p-6 max-w-md ml-auto">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-xl bg-sky-100 flex items-center justify-center"><Bot className="w-5 h-5 text-sky-600" /></div>
                  <div>
                    <p className="font-bold">Kết quả phân loại AI</p>
                    <p className="text-xs text-slate-400">Hồ sơ #0247 · vừa xong</p>
                  </div>
                </div>
                <span className="text-xs font-bold bg-orange-100 text-orange-700 px-3 py-1 rounded-full">KHẨN CẤP</span>
              </div>
              <div className="bg-slate-50 rounded-xl p-3 text-sm text-slate-600 italic mb-4">
                “Tôi sốt 39 độ 2 ngày nay, ho có đờm, thấy khó thở khi leo cầu thang…”
              </div>
              <p className="text-xs font-bold text-slate-500 uppercase mb-2">Triệu chứng bóc tách</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {['Sốt cao · 2 ngày', 'Ho có đờm', 'Khó thở khi gắng sức'].map(s => (
                  <span key={s} className="text-xs bg-sky-50 text-sky-700 border border-sky-100 px-2.5 py-1 rounded-lg">{s}</span>
                ))}
              </div>
              <div className="flex items-center gap-3 bg-teal-50 border border-teal-100 rounded-xl p-3">
                <UserCheck className="w-5 h-5 text-teal-600" />
                <p className="text-sm text-teal-800 font-medium">Đã chuyển đến khoa Hô hấp – chờ bác sĩ duyệt</p>
              </div>
            </div>
            <div className="absolute -left-4 bottom-6 bg-white text-slate-800 rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center"><ShieldCheck className="w-5 h-5 text-emerald-600" /></div>
              <div>
                <p className="text-xs text-slate-400">Độ tin cậy</p>
                <p className="font-extrabold text-emerald-600">92%</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ THẺ TRUY CẬP NHANH ============ */}
      <section className="relative -mt-20 z-10 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Ambulance, title: 'Cấp cứu 24/7', desc: 'Gọi 115 hoặc đến trực tiếp khoa Cấp cứu', href: 'tel:115', accent: 'bg-red-500' },
            { icon: Stethoscope, title: 'Khai báo triệu chứng', desc: 'AI phân loại mức độ khẩn cấp', href: cta.href, accent: 'bg-sky-600' },
            { icon: CalendarCheck, title: 'Đặt lịch khám', desc: 'Tổng đài 1900 1234 hỗ trợ đặt lịch', href: 'tel:19001234', accent: 'bg-teal-500' },
            { icon: Clock, title: 'Giờ làm việc', desc: 'Thứ 2 – CN: 7:00 – 20:00', href: '#lien-he', accent: 'bg-indigo-500' },
          ].map(c => (
            <a key={c.title} href={c.href} className="group bg-white rounded-2xl p-5 shadow-lg shadow-slate-200/60 border border-slate-100 flex items-start gap-4 hover:-translate-y-1 transition">
              <div className={`w-12 h-12 rounded-xl ${c.accent} text-white flex items-center justify-center shrink-0`}>
                <c.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-slate-800 group-hover:text-sky-700">{c.title}</p>
                <p className="text-sm text-slate-500 mt-0.5">{c.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ============ GIỚI THIỆU + SỐ LIỆU ============ */}
      <section id="gioi-thieu" className="scroll-mt-32 max-w-7xl mx-auto px-4 sm:px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
        <div className="grid grid-cols-2 gap-4">
          {[
            { icon: Award, num: '20+', label: 'Năm hoạt động' },
            { icon: Users, num: '150+', label: 'Bác sĩ & chuyên gia' },
            { icon: Building2, num: '25', label: 'Chuyên khoa' },
            { icon: BedDouble, num: '500', label: 'Giường bệnh' },
          ].map((s, i) => (
            <div key={s.label} className={`rounded-2xl p-6 ${i % 3 === 0 ? 'bg-sky-700 text-white' : 'bg-white border border-slate-100 shadow-sm'}`}>
              <s.icon className={`w-8 h-8 mb-3 ${i % 3 === 0 ? 'text-teal-300' : 'text-sky-600'}`} />
              <p className="text-4xl font-extrabold">{s.num}</p>
              <p className={`text-sm mt-1 ${i % 3 === 0 ? 'text-sky-100' : 'text-slate-500'}`}>{s.label}</p>
            </div>
          ))}
        </div>
        <div>
          <SectionTag>Về chúng tôi</SectionTag>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mt-3 leading-tight">
            Bệnh viện đa khoa ứng dụng <span className="text-sky-600">công nghệ AI</span> trong tiếp nhận bệnh nhân
          </h2>
          <p className="mt-5 text-slate-600 leading-relaxed">
            HospitalSupport AI là hệ thống hỗ trợ bác sĩ trong khâu tiếp nhận ban đầu. Thay vì xếp hàng chờ khai thác bệnh sử,
            bệnh nhân có thể mô tả triệu chứng trực tuyến. Mô hình ngôn ngữ lớn sẽ bóc tách thông tin, phát hiện các
            <b> dấu hiệu nguy hiểm (red flags)</b> và đề xuất mức độ ưu tiên để bác sĩ xử lý kịp thời.
          </p>
          <ul className="mt-6 space-y-3">
            {[
              'Phân loại 4 mức độ ưu tiên theo nguyên tắc triage',
              'Gợi ý thông tin còn thiếu để bác sĩ hỏi thêm',
              'Bác sĩ luôn là người ra quyết định cuối cùng',
            ].map(t => (
              <li key={t} className="flex items-center gap-3 text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-teal-500 shrink-0" /> {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ CHUYÊN KHOA ============ */}
      <section id="chuyen-khoa" className="scroll-mt-32 bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <SectionTag>Chuyên khoa</SectionTag>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mt-3">Các chuyên khoa mũi nhọn</h2>
            <p className="text-slate-500 mt-3">Đội ngũ chuyên gia giàu kinh nghiệm cùng trang thiết bị hiện đại.</p>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {specialties.map(s => (
              <div key={s.name} className="group rounded-2xl border border-slate-100 p-6 hover:border-sky-200 hover:shadow-xl hover:shadow-sky-100 transition bg-gradient-to-b from-white to-slate-50">
                <div className="w-14 h-14 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center group-hover:bg-sky-600 group-hover:text-white transition">
                  <s.icon className="w-7 h-7" />
                </div>
                <h3 className="mt-4 font-bold text-lg text-slate-800">{s.name}</h3>
                <p className="mt-1 text-sm text-slate-500 leading-relaxed">{s.desc}</p>
                <p className="mt-4 text-sm font-semibold text-sky-600 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                  Xem chi tiết <ArrowRight className="w-4 h-4" />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ QUY TRÌNH ============ */}
      <section id="quy-trinh" className="scroll-mt-32 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <SectionTag>Quy trình</SectionTag>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mt-3">Tiếp nhận thông minh trong 4 bước</h2>
          </div>
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            <div className="hidden lg:block absolute top-10 left-[12%] right-[12%] border-t-2 border-dashed border-sky-200" />
            {steps.map((s, i) => (
              <div key={s.title} className="relative text-center">
                <div className="relative mx-auto w-20 h-20 rounded-full bg-white border-4 border-sky-100 shadow-lg flex items-center justify-center">
                  <s.icon className="w-8 h-8 text-sky-600" />
                  <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-teal-500 text-white text-sm font-bold flex items-center justify-center">{i + 1}</span>
                </div>
                <h3 className="mt-5 font-bold text-lg text-slate-800">{s.title}</h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed px-2">{s.desc}</p>
              </div>
            ))}
          </div>

          {/* Bảng mức độ ưu tiên */}
          <div className="mt-16 bg-white rounded-3xl border border-slate-100 shadow-sm p-6 sm:p-8">
            <h3 className="font-bold text-xl text-slate-800 mb-1">Thang phân loại mức độ ưu tiên</h3>
            <p className="text-sm text-slate-500 mb-6">AI sẽ xếp mỗi ca bệnh vào một trong bốn mức sau để bác sĩ ưu tiên xử lý.</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {urgencyLevels.map(u => (
                <div key={u.code} className={`rounded-2xl border p-5 ${u.ring}`}>
                  <div className="flex items-center gap-2">
                    <span className={`w-3 h-3 rounded-full ${u.color}`} />
                    <span className={`text-xs font-bold tracking-wider ${u.text}`}>{u.code}</span>
                  </div>
                  <p className={`mt-2 text-xl font-extrabold ${u.text}`}>{u.name}</p>
                  <p className="text-sm text-slate-600 mt-1">{u.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ BÁC SĨ ============ */}
      <section id="bac-si" className="scroll-mt-32 bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <SectionTag>Đội ngũ</SectionTag>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mt-3">Bác sĩ đầu ngành</h2>
            </div>
            <p className="text-slate-500 max-w-md">Mọi kết quả AI đều được bác sĩ có chuyên môn xem xét trước khi đưa ra kết luận.</p>
          </div>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {doctors.map(d => (
              <div key={d.name} className="rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition bg-white">
                <div className={`h-44 bg-gradient-to-br ${d.color} flex items-center justify-center relative`}>
                  <div className="absolute inset-0 bg-dots" />
                  <div className="relative w-24 h-24 rounded-full bg-white/20 border-4 border-white/50 flex items-center justify-center text-3xl font-extrabold text-white">
                    {d.initials}
                  </div>
                </div>
                <div className="p-5">
                  <p className="font-bold text-slate-800">{d.name}</p>
                  <p className="text-sm text-sky-600 font-semibold mt-1">{d.dept}</p>
                  <p className="text-xs text-slate-400 mt-1">{d.exp}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-slate-400 mt-4 text-center">* Thông tin bác sĩ mang tính minh họa cho đồ án.</p>
        </div>
      </section>

      {/* ============ TIN TỨC ============ */}
      <section id="tin-tuc" className="scroll-mt-32 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <SectionTag>Tin tức</SectionTag>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-800 mt-3">Tin tức & cẩm nang sức khỏe</h2>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {news.map(n => (
              <article key={n.title} className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition">
                <div className={`h-44 bg-gradient-to-br ${n.color} flex items-center justify-center relative`}>
                  <div className="absolute inset-0 bg-dots" />
                  <n.icon className="relative w-16 h-16 text-white/90 group-hover:scale-110 transition" />
                  <span className="absolute top-4 left-4 bg-white text-slate-700 text-xs font-bold px-3 py-1 rounded-full">{n.tag}</span>
                </div>
                <div className="p-5">
                  <p className="text-xs text-slate-400 flex items-center gap-1"><Newspaper className="w-3.5 h-3.5" /> {n.date}</p>
                  <h3 className="mt-2 font-bold text-slate-800 leading-snug group-hover:text-sky-700">{n.title}</h3>
                  <p className="mt-3 text-sm font-semibold text-sky-600 flex items-center gap-1">Đọc thêm <ArrowRight className="w-4 h-4" /></p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section id="lien-he" className="scroll-mt-32 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-sky-700 to-teal-500 text-white p-10 sm:p-14 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="absolute inset-0 bg-dots" />
          <div className="relative">
            <h2 className="text-3xl font-extrabold">Bạn đang có triệu chứng bất thường?</h2>
            <p className="mt-2 text-sky-100 max-w-xl">Khai báo ngay để được AI đánh giá sơ bộ và bác sĩ tư vấn hướng xử lý phù hợp.</p>
          </div>
          <Link href={cta.href} className="relative shrink-0 inline-flex items-center gap-2 bg-white text-sky-800 font-bold px-8 py-4 rounded-full shadow-xl hover:bg-sky-50">
            <Stethoscope className="w-5 h-5" /> {cta.label}
          </Link>
        </div>
      </section>
    </div>
  )
}

function SectionTag({ children }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-teal-600">
      <span className="w-8 h-0.5 bg-teal-500" /> {children}
    </span>
  )
}
