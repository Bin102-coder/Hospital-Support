'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import {
  AlertCircle, CheckCircle2, Loader2, Stethoscope, Lightbulb, Ambulance,
  ClipboardCheck, ShieldCheck, Clock, Thermometer,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { API_URL } from '../lib/api'
import PageBanner from '../components/PageBanner'

const urgencyStyle = {
  CRITICAL: { label: 'Nguy kịch', box: 'bg-red-50 text-red-700 border-red-500', badge: 'bg-red-600' },
  URGENT: { label: 'Khẩn cấp', box: 'bg-orange-50 text-orange-700 border-orange-500', badge: 'bg-orange-500' },
  MODERATE: { label: 'Trung bình', box: 'bg-amber-50 text-amber-700 border-amber-400', badge: 'bg-amber-500' },
  LOW: { label: 'Nhẹ', box: 'bg-emerald-50 text-emerald-700 border-emerald-500', badge: 'bg-emerald-500' },
}

const examples = [
  'Tôi bị đau ngực trái từ sáng, lan ra tay trái, khó thở, vã mồ hôi.',
  'Con tôi 3 tuổi sốt 39 độ từ tối qua, quấy khóc, ăn kém.',
  'Tôi bị đau đầu âm ỉ 3 ngày nay, kèm chóng mặt khi đứng dậy.',
]

export default function SymptomPage() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()

  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  // Chặn route: chưa login -> /login, không phải bệnh nhân -> trang của vai trò đó
  useEffect(() => {
    if (authLoading) return
    if (!user) router.push('/login')
    else if (user.role === 'doctor') router.push('/doctor')
    else if (user.role === 'admin') router.push('/admin')
  }, [user, authLoading, router])

  if (authLoading || !user || user.role !== 'patient') {
    return (
      <div className="flex justify-center items-center p-20">
        <Loader2 className="w-8 h-8 animate-spin text-sky-600" />
      </div>
    )
  }

  const handleAnalyze = async () => {
    if (!input.trim()) return
    setLoading(true)
    setError('')
    setResult(null)

    try {
      const token = localStorage.getItem('token')
      const res = await axios.post(
        `${API_URL}/api/analyze`,
        { raw_input: input },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      setResult(res.data)
    } catch (err) {
      const status = err.response?.status
      const detail = err.response?.data?.detail
      if (status === 401 || status === 403) {
        setError('Phiên đăng nhập hết hạn hoặc không có quyền. Vui lòng đăng nhập lại.')
      } else if (status === 503 || status === 502) {
        setError(typeof detail === 'string' ? detail : 'Hệ thống AI đang quá tải, vui lòng thử lại sau ít phút.')
      } else if (status === 422) {
        setError('Mô tả quá ngắn hoặc không hợp lệ. Vui lòng mô tả chi tiết hơn (ít nhất 5 ký tự).')
      } else if (!err.response) {
        setError('Không kết nối được máy chủ. Vui lòng thử lại sau ít phút.')
      } else {
        setError(typeof detail === 'string' ? detail : 'Có lỗi xảy ra khi phân tích. Vui lòng thử lại.')
      }
      // Dùng warn thay vì error để Next.js không bật bảng lỗi đỏ khi lỗi đã được xử lý
      console.warn('Phân tích thất bại:', status, detail || err.message)
    } finally {
      setLoading(false)
    }
  }

  const u = result ? (urgencyStyle[result.triage.urgency] || urgencyStyle.LOW) : null

  return (
    <div>
      <PageBanner
        title="Khai báo triệu chứng"
        subtitle={`Xin chào ${user.full_name}, hãy mô tả chi tiết tình trạng của bạn để AI hỗ trợ phân loại.`}
        icon={Stethoscope}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 grid lg:grid-cols-3 gap-8">
        {/* Cột chính */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-slate-100">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-600 flex items-center justify-center">
                <ClipboardCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-bold text-lg text-slate-800">Phiếu khai báo</h2>
                <p className="text-sm text-slate-500">Càng chi tiết (thời gian, mức độ, nhiệt độ, huyết áp…) kết quả càng chính xác.</p>
              </div>
            </div>

            <textarea
              className="w-full h-40 p-4 border border-slate-200 bg-slate-50 rounded-2xl focus:ring-2 focus:ring-sky-500 focus:bg-white focus:outline-none resize-none transition"
              placeholder="VD: Tôi bị đau ngực trái từ sáng, lan ra tay trái, khó thở, vã mồ hôi..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />

            <div className="mt-3 flex flex-wrap gap-2">
              <span className="text-xs text-slate-400 self-center">Gợi ý:</span>
              {examples.map(ex => (
                <button key={ex} onClick={() => setInput(ex)} className="text-xs bg-sky-50 text-sky-700 border border-sky-100 px-3 py-1.5 rounded-full hover:bg-sky-100 text-left">
                  {ex.length > 42 ? ex.slice(0, 42) + '…' : ex}
                </button>
              ))}
            </div>

            <button
              onClick={handleAnalyze}
              disabled={loading || !input.trim()}
              className="mt-6 w-full bg-gradient-to-r from-sky-600 to-teal-500 text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-sky-200 hover:opacity-95 disabled:opacity-50 disabled:shadow-none flex items-center justify-center gap-2 transition"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Stethoscope className="w-5 h-5" />}
              {loading ? 'AI đang phân tích...' : 'Gửi & phân tích ngay'}
            </button>
            {error && (
              <p className="mt-3 text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl p-3 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" /> {error}
              </p>
            )}
          </div>

          {result && (
            <div className="space-y-6 fade-up">
              <div className={`p-6 rounded-3xl border-l-8 shadow-sm ${u.box}`}>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-6 h-6" />
                    <h2 className="text-xl font-bold">Mức độ ưu tiên</h2>
                  </div>
                  <span className={`${u.badge} text-white px-4 py-1.5 rounded-full text-sm font-bold`}>
                    {u.label} · {result.triage.urgency}
                  </span>
                </div>
                <p className="font-medium mb-4">{result.triage.urgency_reason}</p>
                <div className="bg-white/90 p-4 rounded-2xl border border-white">
                  <p className="text-sm font-bold text-slate-800 mb-1 flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-amber-500" /> Lời khuyên dành cho bạn
                  </p>
                  <p className="text-slate-700">{result.triage.advice_for_patient}</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                <h3 className="font-bold text-lg mb-3 flex items-center gap-2 text-slate-800">
                  <CheckCircle2 className="w-5 h-5 text-sky-500" />
                  Báo cáo tóm tắt (hồ sơ gửi bác sĩ)
                </h3>
                <div className="whitespace-pre-wrap text-slate-700 bg-slate-50 p-4 rounded-2xl border-l-4 border-sky-500 text-sm leading-relaxed">
                  {result.summary}
                </div>
                <div className="mt-4 text-sm text-red-600 font-semibold flex items-center gap-2 bg-red-50 p-3 rounded-xl border border-red-100">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  Lưu ý: Đây là báo cáo do AI tổng hợp. Bạn cần thăm khám trực tiếp để có kết luận cuối cùng.
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Cột bên */}
        <aside className="space-y-6">
          <div className="bg-gradient-to-br from-red-600 to-rose-500 text-white rounded-3xl p-6 shadow-lg">
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center pulse-ring mb-4">
              <Ambulance className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg">Dấu hiệu cần cấp cứu ngay</h3>
            <ul className="mt-3 space-y-1.5 text-sm text-red-50 list-disc pl-5">
              <li>Đau ngực dữ dội, lan ra tay/hàm</li>
              <li>Khó thở, tím tái</li>
              <li>Yếu liệt nửa người, méo miệng</li>
              <li>Co giật, lơ mơ, ngất</li>
              <li>Chảy máu không cầm được</li>
            </ul>
            <a href="tel:115" className="mt-5 block text-center bg-white text-red-600 font-extrabold py-3 rounded-full">Gọi 115 ngay</a>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-4">Mẹo khai báo chính xác</h3>
            <ul className="space-y-4 text-sm text-slate-600">
              {[
                { icon: Clock, t: 'Thời gian', d: 'Triệu chứng bắt đầu từ khi nào, kéo dài bao lâu.' },
                { icon: Thermometer, t: 'Chỉ số đo được', d: 'Nhiệt độ, huyết áp, nhịp tim, SpO2 nếu có.' },
                { icon: ShieldCheck, t: 'Tiền sử', d: 'Bệnh nền, thuốc đang dùng, dị ứng.' },
              ].map(x => (
                <li key={x.t} className="flex gap-3">
                  <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center shrink-0"><x.icon className="w-4 h-4" /></div>
                  <div><p className="font-semibold text-slate-800">{x.t}</p><p>{x.d}</p></div>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}
