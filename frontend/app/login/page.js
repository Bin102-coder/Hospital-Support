'use client'
import { useState } from 'react'
import Link from 'next/link'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import { useAuth } from '../context/AuthContext'
import { API_URL } from '../lib/api'
import { LogIn, Mail, Lock, Loader2, AlertCircle } from 'lucide-react'
import AuthShell, { inputClass } from '../components/AuthShell'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const router = useRouter()
  const { login } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      const res = await axios.post(`${API_URL}/api/auth/login`, { email, password })
      login(res.data.access_token, res.data.user)
      const role = res.data.user.role
      if (role === 'admin') router.push('/admin')
      else if (role === 'doctor') router.push('/doctor')
      else router.push('/trieu-chung')
    } catch (err) {
      setError(err.response ? (err.response.data?.detail || 'Đăng nhập thất bại') : 'Không kết nối được máy chủ. Vui lòng thử lại sau ít phút.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthShell title="Đăng nhập" subtitle="Chào mừng bạn quay lại với HospitalSupport AI.">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="text-sm font-semibold text-slate-700 mb-1.5 block">Email</label>
          <div className="relative">
            <Mail className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input type="email" placeholder="email@example.com" value={email} onChange={e => setEmail(e.target.value)}
              className={inputClass} required />
          </div>
        </div>
        <div>
          <label className="text-sm font-semibold text-slate-700 mb-1.5 block">Mật khẩu</label>
          <div className="relative">
            <Lock className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input type="password" placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)}
              className={inputClass} required />
          </div>
        </div>
        {error && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-xl p-3 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" /> {error}
          </p>
        )}
        <button type="submit" disabled={submitting} className="w-full bg-gradient-to-r from-sky-600 to-teal-500 text-white py-3.5 rounded-xl font-bold shadow-lg shadow-sky-200 hover:opacity-95 disabled:opacity-60 flex items-center justify-center gap-2">
          {submitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <LogIn className="w-5 h-5" />} Đăng nhập
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-500">
        Chưa có tài khoản? <Link href="/register" className="text-sky-600 font-semibold hover:underline">Đăng ký ngay</Link>
      </p>
    </AuthShell>
  )
}
