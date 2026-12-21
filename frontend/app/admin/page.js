'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import { ShieldCheck, Plus, Trash2, Users, KeyRound, Loader2, Stethoscope, HeartHandshake, UserCircle2 } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import PageBanner from '../components/PageBanner'

const ROLE = {
  admin: { label: 'Quản trị', cls: 'bg-purple-100 text-purple-700' },
  doctor: { label: 'Bác sĩ', cls: 'bg-sky-100 text-sky-700' },
  patient: { label: 'Bệnh nhân', cls: 'bg-slate-100 text-slate-700' },
}

const CODE_STATUS = {
  active: { label: 'Còn hiệu lực', cls: 'bg-emerald-100 text-emerald-700' },
  used: { label: 'Đã sử dụng', cls: 'bg-slate-100 text-slate-600' },
}

export default function AdminDashboard() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()
  const [codes, setCodes] = useState([])
  const [users, setUsers] = useState([])
  const [newCode, setNewCode] = useState('')

  const getConfig = () => {
    const token = localStorage.getItem('token')
    return { headers: { Authorization: `Bearer ${token}` } }
  }

  useEffect(() => {
    if (authLoading) return
    if (!user) router.push('/login')
    else if (user.role !== 'admin') router.push('/')
  }, [user, authLoading, router])

  const fetchAll = () => {
    axios.get('http://localhost:8000/api/admin/doctor-codes', getConfig()).then(r => setCodes(r.data))
    axios.get('http://localhost:8000/api/admin/users', getConfig()).then(r => setUsers(r.data))
  }

  useEffect(() => {
    if (!authLoading && user?.role === 'admin') fetchAll()
  }, [authLoading, user])

  if (authLoading || !user || user.role !== 'admin') {
    return <div className="flex justify-center p-20"><Loader2 className="w-8 h-8 animate-spin text-sky-600" /></div>
  }

  const handleCreateCode = async () => {
    try {
      await axios.post('http://localhost:8000/api/admin/doctor-codes',
        { code: newCode || null }, getConfig())
      setNewCode('')
      fetchAll()
    } catch (err) {
      alert(err.response?.data?.detail || 'Lỗi tạo mã')
    }
  }

  const handleRevoke = async (id) => {
    if (!confirm('Xóa hẳn mã này khỏi hệ thống? Hành động không thể hoàn tác.')) return
    await axios.delete(`http://localhost:8000/api/admin/doctor-codes/${id}`, getConfig())
    fetchAll()
  }

  const handleDeleteUser = async (id) => {
    if (!confirm('Xóa người dùng này?')) return
    try {
      await axios.delete(`http://localhost:8000/api/admin/users/${id}`, getConfig())
      fetchAll()
    } catch (err) {
      alert(err.response?.data?.detail || 'Lỗi xóa')
    }
  }

  const stats = [
    { label: 'Tổng người dùng', value: users.length, icon: Users, color: 'bg-sky-600' },
    { label: 'Bác sĩ', value: users.filter(u => u.role === 'doctor').length, icon: Stethoscope, color: 'bg-teal-500' },
    { label: 'Bệnh nhân', value: users.filter(u => u.role === 'patient').length, icon: HeartHandshake, color: 'bg-indigo-500' },
    { label: 'Mã bác sĩ còn hiệu lực', value: codes.filter(c => c.is_used === 'active').length, icon: KeyRound, color: 'bg-amber-500' },
  ]

  const th = 'p-4 font-semibold text-xs uppercase tracking-wider text-slate-500'

  return (
    <div>
      <PageBanner
        title="Trang quản trị"
        subtitle={`Quản lý tài khoản và mã cấp quyền bác sĩ · ${user.full_name}`}
        icon={ShieldCheck}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map(s => (
            <div key={s.label} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl ${s.color} text-white flex items-center justify-center shrink-0`}>
                <s.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-3xl font-extrabold text-slate-800">{s.value}</p>
                <p className="text-xs sm:text-sm text-slate-500">{s.label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          {/* Quản lý mã bác sĩ */}
          <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-5 border-b border-slate-100">
              <h2 className="font-bold text-lg flex items-center gap-2 text-slate-800">
                <KeyRound className="w-5 h-5 text-sky-600" /> Mã cấp quyền bác sĩ
              </h2>
              <p className="text-sm text-slate-500 mt-1">Bác sĩ cần mã này để đăng ký tài khoản.</p>
              <div className="flex gap-2 mt-4">
                <input
                  value={newCode}
                  onChange={e => setNewCode(e.target.value)}
                  placeholder="Mã tùy chỉnh (trống = tự động)"
                  className="flex-1 min-w-0 border border-slate-200 bg-slate-50 px-3 py-2 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
                <button onClick={handleCreateCode} className="bg-sky-600 text-white px-4 rounded-xl flex items-center gap-1 text-sm font-semibold hover:bg-sky-700 shrink-0">
                  <Plus className="w-4 h-4" /> Tạo mã
                </button>
              </div>
            </div>
            <div className="divide-y divide-slate-100 max-h-[480px] overflow-y-auto">
              {codes.map(c => {
                const st = CODE_STATUS[c.is_used] || { label: c.is_used, cls: 'bg-red-100 text-red-700' }
                return (
                  <div key={c.id} className="px-5 py-3 flex items-center justify-between gap-3 hover:bg-slate-50">
                    <div className="min-w-0">
                      <p className="font-mono font-bold text-slate-800 truncate">{c.code}</p>
                      <p className="text-xs text-slate-400">{new Date(c.created_at).toLocaleString('vi-VN')}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${st.cls}`}>{st.label}</span>
                      {c.is_used === 'active' && (
                        <button onClick={() => handleRevoke(c.id)} className="text-red-600 hover:bg-red-50 p-1.5 rounded-lg" title="Xóa mã">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                )
              })}
              {codes.length === 0 && <p className="p-8 text-center text-sm text-slate-400">Chưa có mã nào.</p>}
            </div>
          </div>

          {/* Quản lý người dùng */}
          <div className="lg:col-span-3 bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-5 border-b border-slate-100">
              <h2 className="font-bold text-lg flex items-center gap-2 text-slate-800">
                <Users className="w-5 h-5 text-sky-600" /> Người dùng ({users.length})
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[600px]">
                <thead className="bg-slate-50 text-left">
                  <tr>
                    <th className={th}>Người dùng</th>
                    <th className={th}>Vai trò</th>
                    <th className={th}>Ngày tạo</th>
                    <th className={th}></th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => {
                    const r = ROLE[u.role] || ROLE.patient
                    return (
                      <tr key={u.id} className="border-b border-slate-100 hover:bg-slate-50">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <UserCircle2 className="w-9 h-9 text-slate-300 shrink-0" />
                            <div className="min-w-0">
                              <p className="font-semibold text-slate-800 truncate">{u.full_name || '—'}</p>
                              <p className="text-xs text-slate-500 truncate">{u.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4"><span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${r.cls}`}>{r.label}</span></td>
                        <td className="p-4 text-slate-500 whitespace-nowrap">{new Date(u.created_at).toLocaleDateString('vi-VN')}</td>
                        <td className="p-4 text-right">
                          {u.role !== 'admin' && (
                            <button onClick={() => handleDeleteUser(u.id)} className="text-red-600 hover:bg-red-50 p-1.5 rounded-lg" title="Xóa người dùng">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
