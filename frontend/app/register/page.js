'use client'
import { useState } from 'react'
import Link from 'next/link'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import { useAuth } from '../context/AuthContext'
import { API_URL } from '../lib/api'
import { UserPlus, KeyRound, User, Mail, Lock, Loader2, AlertCircle, Stethoscope, HeartHandshake } from 'lucide-react'
import AuthShell, { inputClass } from '../components/AuthShell'

export default function RegisterPage() {
  const [form, setForm] = useState({
    email: '',
    password: '',
    full_name: '',
    role: 'patient',
    doctor_code: ''
  })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const router = useRouter()
  const { login } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const res = await axios.post(`${API_URL}/api/auth/register`, form)
      login(res.data.access_token, res.data.user)
      router.push(res.data.user.role === 'doctor' ? '/doctor' : '/trieu-chung')
    } catch (err) {
      setError(err.response ? (err.response.data?.detail || 'Đăng ký thất bại') : 'Không kết nối được máy chủ. Vui lòng thử lại sau ít phút.')
    } finally {
      setSubmitting(false)
    }
  }

  const roleBtn = (value, Icon, label) => (
    <button
      type="button"
      onClick={() => setForm({ ...form, role: value, doctor_code: '' })}
      className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border-2 font-semibold transition ${
        form.role === value ? 'border-sky-600 bg-sky-50 text-sky-700' : 'border-slate-200 text-slate-500 hover:border-slate-300'
      }`}
    >
      <Icon className="w-5 h-5" /> {label}
    </button>
  )

  return (
    <AuthShell title="Đăng ký tài khoản" subtitle="Tạo tài khoản để khai báo triệu chứng và nhận tư vấn.">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm font-semibold text-slate-700 mb-1.5 block">Bạn là</label>
          <div className="flex gap-3">
            {roleBtn('patient', HeartHandshake, 'Bệnh nhân')}
            {roleBtn('doctor', Stethoscope, 'Bác sĩ')}
          </div>
        </div>

        <div className="relative">
          <User className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input placeholder="Họ và tên" value={form.full_name}
            onChange={e => setForm({ ...form, full_name: e.target.value })}
            className={inputClass} required />
        </div>

        <div className="relative">
          <Mail className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input type="email" placeholder="Email" value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            className={inputClass} required />
        </div>

        <div className="relative">
          <Lock className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input type="password" placeholder="Mật khẩu (ít nhất 6 ký tự)" value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
            className={inputClass} required minLength={6} />
        </div>

        {/* Ô nhập mã bác sĩ, chỉ hiện khi chọn role doctor */}
        {form.role === 'doctor' && (
          <div className="bg-sky-50 p-4 rounded-xl border border-sky-200 fade-up">
            <label className="text-sm font-semibold text-sky-700 flex items-center gap-2 mb-2">
              <KeyRound className="w-4 h-4" /> Mã bác sĩ
            </label>
            <input
              placeholder="Nhập mã bác sĩ được cấp"
              value={form.doctor_code}
              onChange={e => setForm({ ...form, doctor_code: e.target.value })}
              className="w-full px-4 py-3 border border-sky-200 bg-white rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none font-mono"
              required
            />
            <p className="text-xs text-sky-600 mt-2">Mã này được cấp bởi quản trị viên bệnh viện.</p>
          </div>
        )}

        {error && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl p-3 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" /> {error}
          </p>
        )}

        <button type="submit" disabled={submitting} className="w-full bg-gradient-to-r from-sky-600 to-teal-500 text-white py-3.5 rounded-xl font-bold shadow-lg shadow-sky-200 hover:opacity-95 disabled:opacity-60 flex items-center justify-center gap-2">
          {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <UserPlus className="w-5 h-5" />} Đăng ký
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-500">
        Đã có tài khoản? <Link href="/login" className="text-sky-600 font-semibold hover:underline">Đăng nhập</Link>
      </p>
    </AuthShell>
  )
}
