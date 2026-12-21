'use client'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import {
  ClipboardList, AlertTriangle, ShieldCheck,
  Trash2, Edit, X, Loader2, FileText,
  Activity, AlertCircle, HelpCircle, Search, Siren, Users, CheckCircle2, RefreshCw,
  Thermometer, HeartPulse, Gauge, Droplets,
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import PageBanner from '../components/PageBanner'

const URGENCY = {
  CRITICAL: { label: 'Nguy kịch', badge: 'bg-red-100 text-red-700 ring-red-200', dot: 'bg-red-500', row: 'border-l-red-500' },
  URGENT: { label: 'Khẩn cấp', badge: 'bg-orange-100 text-orange-700 ring-orange-200', dot: 'bg-orange-500', row: 'border-l-orange-500' },
  MODERATE: { label: 'Trung bình', badge: 'bg-amber-100 text-amber-700 ring-amber-200', dot: 'bg-amber-400', row: 'border-l-amber-400' },
  LOW: { label: 'Nhẹ', badge: 'bg-emerald-100 text-emerald-700 ring-emerald-200', dot: 'bg-emerald-500', row: 'border-l-emerald-500' },
}

const SEVERITY_VI = { mild: 'nhẹ', moderate: 'vừa', severe: 'nặng' }

export default function DoctorDashboard() {
  const { user, loading: authLoading } = useAuth()
  const router = useRouter()

  const [reports, setReports] = useState([])
  const [fetching, setFetching] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [viewingReport, setViewingReport] = useState(null) // Modal xem chi tiết
  const [editUrgency, setEditUrgency] = useState('')
  const [editNote, setEditNote] = useState('')
  const [filter, setFilter] = useState('ALL')
  const [search, setSearch] = useState('')

  useEffect(() => {
    if (authLoading) return
    if (!user) router.push('/login')
    else if (user.role !== 'doctor') router.push('/')
  }, [user, authLoading, router])

  const getConfig = () => {
    const token = localStorage.getItem('token')
    return { headers: { Authorization: `Bearer ${token}` } }
  }

  const fetchReports = () => {
    setFetching(true)
    axios.get('http://localhost:8000/api/reports/', getConfig())
      .then(res => setReports(res.data))
      .catch(err => {
        if (err.response?.status === 401 || err.response?.status === 403) {
          alert('Phiên đăng nhập hết hạn hoặc không có quyền truy cập.')
          router.push('/login')
        }
        console.warn(err.message)
      })
      .finally(() => setFetching(false))
  }

  useEffect(() => {
    if (authLoading || !user || user.role !== 'doctor') return
    fetchReports()
  }, [authLoading, user])

  if (authLoading || !user || user.role !== 'doctor') {
    return (
      <div className="flex justify-center items-center p-20">
        <Loader2 className="w-8 h-8 animate-spin text-sky-600" />
      </div>
    )
  }

  const handleConfirm = async (e, id) => {
    e.stopPropagation() // Ngăn sự kiện click lan ra dòng
    try {
      await axios.post(`http://localhost:8000/api/reports/${id}/confirm`, {
        doctor_note: "Bác sĩ đã xem xét và xác nhận.",
      }, getConfig())
      fetchReports()
    } catch (err) {
      alert('Lỗi khi xác nhận')
    }
  }

  const handleDelete = async (e, id) => {
    e.stopPropagation()
    if (confirm('Bạn có chắc chắn muốn xóa ca bệnh này không?')) {
      try {
        await axios.delete(`http://localhost:8000/api/reports/${id}`, getConfig())
        fetchReports()
      } catch (err) {
        alert('Lỗi khi xóa')
      }
    }
  }

  const handleEditClick = (e, report) => {
    e.stopPropagation()
    setEditingId(report.id)
    setEditUrgency(report.urgency)
    setEditNote(report.doctor_note || '')
  }

  const handleSaveEdit = async () => {
    try {
      await axios.put(`http://localhost:8000/api/reports/${editingId}`, {
        override_urgency: editUrgency,
        doctor_note: editNote
      }, getConfig())
      setEditingId(null)
      fetchReports()
    } catch (err) {
      alert('Lỗi khi cập nhật')
    }
  }

  // Thống kê
  const total = reports.length
  const pending = reports.filter(r => r.doctor_confirmed === 'pending').length
  const critical = reports.filter(r => r.urgency === 'CRITICAL' || r.urgency === 'URGENT').length
  const done = total - pending

  const countBy = (u) => reports.filter(r => r.urgency === u).length
  const visible = reports
    .map((r, i) => ({ ...r, stt: i + 1 }))
    .filter(r => filter === 'ALL' || r.urgency === filter)
    .filter(r => !search.trim() || r.raw_input.toLowerCase().includes(search.trim().toLowerCase()))

  const stats = [
    { label: 'Tổng ca tiếp nhận', value: total, icon: Users, color: 'bg-sky-600' },
    { label: 'Đang chờ duyệt', value: pending, icon: AlertTriangle, color: 'bg-amber-500' },
    { label: 'Nguy kịch / Khẩn cấp', value: critical, icon: Siren, color: 'bg-red-500' },
    { label: 'Đã xử lý', value: done, icon: CheckCircle2, color: 'bg-emerald-500' },
  ]

  const viewingIndex = viewingReport ? reports.findIndex(r => r.id === viewingReport.id) + 1 : 0

  return (
    <div>
      <PageBanner
        title="Dashboard Bác sĩ"
        crumb="Dashboard bác sĩ"
        subtitle={`Xin chào BS. ${user.full_name} – danh sách ca bệnh do AI tiếp nhận và phân loại.`}
        icon={ClipboardList}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Thẻ thống kê */}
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

        {/* Bảng ca bệnh */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-5 border-b border-slate-100 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {[['ALL', 'Tất cả', total], ...Object.entries(URGENCY).map(([k, v]) => [k, v.label, countBy(k)])].map(([k, label, n]) => (
                <button
                  key={k}
                  onClick={() => setFilter(k)}
                  className={`px-3.5 py-1.5 rounded-full text-sm font-semibold flex items-center gap-2 transition ${
                    filter === k ? 'bg-sky-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {k !== 'ALL' && <span className={`w-2 h-2 rounded-full ${URGENCY[k].dot}`} />}
                  {label}
                  <span className={`text-xs px-1.5 rounded-full ${filter === k ? 'bg-white/25' : 'bg-white'}`}>{n}</span>
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <div className="relative flex-1 lg:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Tìm theo triệu chứng..."
                  className="w-full pl-9 pr-3 py-2 border border-slate-200 bg-slate-50 rounded-xl text-sm focus:ring-2 focus:ring-sky-500 focus:outline-none"
                />
              </div>
              <button onClick={fetchReports} title="Tải lại" className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50">
                <RefreshCw className={`w-4 h-4 ${fetching ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[860px]">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                  <th className="p-4 font-semibold w-16">STT</th>
                  <th className="p-4 font-semibold">Thời gian</th>
                  <th className="p-4 font-semibold">Mức độ</th>
                  <th className="p-4 font-semibold">Triệu chứng khai báo</th>
                  <th className="p-4 font-semibold">Trạng thái</th>
                  <th className="p-4 font-semibold text-right">Hành động</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((report) => {
                  const u = URGENCY[report.urgency] || URGENCY.LOW
                  return (
                    <tr
                      key={report.id}
                      onClick={() => setViewingReport(report)}
                      className={`border-b border-slate-100 border-l-4 ${u.row} hover:bg-sky-50/60 cursor-pointer transition`}
                    >
                      <td className="p-4 text-sm font-bold text-slate-700">#{report.stt}</td>
                      <td className="p-4 text-sm text-slate-500 whitespace-nowrap">
                        {new Date(report.created_at).toLocaleString('vi-VN')}
                      </td>
                      <td className="p-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ring-1 whitespace-nowrap ${u.badge}`}>
                          {u.label}
                        </span>
                      </td>
                      <td className="p-4 text-sm text-slate-700 max-w-xs truncate">{report.raw_input}</td>
                      <td className="p-4">
                        {report.doctor_confirmed === 'pending' ? (
                          <span className="text-amber-600 bg-amber-50 px-2.5 py-1 rounded-lg text-xs font-semibold inline-flex items-center gap-1">
                            <AlertTriangle className="w-3.5 h-3.5" /> Chờ duyệt
                          </span>
                        ) : (
                          <span className="text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg text-xs font-semibold inline-flex items-center gap-1">
                            <ShieldCheck className="w-3.5 h-3.5" /> {report.doctor_confirmed === 'overridden' ? 'Đã điều chỉnh' : 'Đã duyệt'}
                          </span>
                        )}
                      </td>
                      <td className="p-4">
                        <div className="flex gap-2 justify-end">
                          {report.doctor_confirmed === 'pending' && (
                            <button onClick={(e) => handleConfirm(e, report.id)} className="bg-sky-600 text-white px-3 py-1.5 rounded-lg text-sm font-semibold hover:bg-sky-700">
                              Duyệt
                            </button>
                          )}
                          <button onClick={(e) => handleEditClick(e, report)} className="bg-slate-100 text-slate-700 p-2 rounded-lg hover:bg-slate-200" title="Sửa kết luận">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button onClick={(e) => handleDelete(e, report.id)} className="bg-red-50 text-red-600 p-2 rounded-lg hover:bg-red-100" title="Xóa ca bệnh">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
                {visible.length === 0 && (
                  <tr>
                    <td colSpan="6" className="p-12 text-center text-slate-400">
                      <ClipboardList className="w-10 h-10 mx-auto mb-2 text-slate-300" />
                      {reports.length === 0 ? 'Chưa có báo cáo nào.' : 'Không có ca bệnh phù hợp bộ lọc.'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="px-5 py-3 text-xs text-slate-400 bg-slate-50">Bấm vào từng dòng để xem chi tiết hồ sơ do AI tổng hợp.</p>
        </div>
      </div>

      {/* MODAL XEM CHI TIẾT TỔNG HỢP CỦA AI */}
      {viewingReport && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setViewingReport(null)}>
          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto relative fade-up shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="sticky top-0 bg-gradient-to-r from-sky-700 to-teal-600 text-white px-6 py-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="w-6 h-6" />
                <div>
                  <h2 className="text-lg font-bold">Hồ sơ tổng hợp AI · Ca #{viewingIndex}</h2>
                  <p className="text-xs text-sky-100">{new Date(viewingReport.created_at).toLocaleString('vi-VN')}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full text-xs font-bold ring-1 ${(URGENCY[viewingReport.urgency] || URGENCY.LOW).badge}`}>
                  {(URGENCY[viewingReport.urgency] || URGENCY.LOW).label}
                </span>
                <button onClick={() => setViewingReport(null)} className="bg-white/20 hover:bg-white/30 p-1.5 rounded-full">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="bg-slate-50 p-4 rounded-2xl mb-5 border border-slate-100">
                <p className="text-xs font-bold text-slate-500 uppercase mb-1">Bệnh nhân khai báo</p>
                <p className="text-slate-800 font-medium italic">“{viewingReport.raw_input}”</p>
              </div>

              {viewingReport.extracted_json && (
                <div className="space-y-4 mb-6">
                  <div>
                    <h3 className="text-sm font-bold text-slate-700 flex items-center gap-1.5 mb-2">
                      <Activity className="w-4 h-4 text-sky-500" /> Triệu chứng bóc tách
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {viewingReport.extracted_json.symptoms?.map((s, i) => (
                        <span key={i} className="bg-sky-50 text-sky-700 px-3 py-1 rounded-lg text-sm border border-sky-100">
                          {s.name}{s.severity ? ` (${SEVERITY_VI[s.severity] || s.severity})` : ''} · {s.duration || 'N/A'}
                        </span>
                      ))}
                    </div>
                  </div>

                  {viewingReport.extracted_json.vital_signs_mentioned && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[
                        { icon: Thermometer, label: 'Nhiệt độ', v: viewingReport.extracted_json.vital_signs_mentioned.temperature },
                        { icon: Gauge, label: 'Huyết áp', v: viewingReport.extracted_json.vital_signs_mentioned.blood_pressure },
                        { icon: HeartPulse, label: 'Nhịp tim', v: viewingReport.extracted_json.vital_signs_mentioned.heart_rate },
                        { icon: Droplets, label: 'SpO2', v: viewingReport.extracted_json.vital_signs_mentioned.spo2 },
                      ].map(x => (
                        <div key={x.label} className="bg-white border border-slate-100 rounded-xl p-3 text-center shadow-sm">
                          <x.icon className="w-5 h-5 mx-auto text-teal-500" />
                          <p className="text-xs text-slate-400 mt-1">{x.label}</p>
                          <p className="font-bold text-slate-800 text-sm">{x.v || '—'}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  {viewingReport.extracted_json.red_flags?.length > 0 && (
                    <div className="bg-red-50 p-4 rounded-2xl border border-red-100">
                      <h3 className="text-sm font-bold text-red-700 flex items-center gap-1.5 mb-2">
                        <AlertCircle className="w-4 h-4" /> Dấu hiệu nguy hiểm (Red flags)
                      </h3>
                      <ul className="list-disc pl-5 text-sm text-red-600 space-y-1">
                        {viewingReport.extracted_json.red_flags.map((rf, i) => <li key={i}>{rf}</li>)}
                      </ul>
                    </div>
                  )}

                  {viewingReport.extracted_json.missing_info?.length > 0 && (
                    <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100">
                      <h3 className="text-sm font-bold text-amber-700 flex items-center gap-1.5 mb-2">
                        <HelpCircle className="w-4 h-4" /> Thông tin còn thiếu (nên hỏi thêm)
                      </h3>
                      <ul className="list-disc pl-5 text-sm text-amber-700 space-y-1">
                        {viewingReport.extracted_json.missing_info.map((mi, i) => <li key={i}>{mi}</li>)}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              <div>
                <h3 className="text-sm font-bold text-slate-700 mb-2">Báo cáo tóm tắt của AI</h3>
                <div className="whitespace-pre-wrap text-slate-700 bg-sky-50/60 p-4 rounded-2xl border-l-4 border-sky-500 text-sm leading-relaxed">
                  {viewingReport.summary_text}
                </div>
              </div>

              {viewingReport.doctor_note && (
                <div className="mt-4 p-4 bg-emerald-50 rounded-2xl border border-emerald-200">
                  <p className="text-sm font-bold text-emerald-800 mb-1">Ghi chú của bác sĩ</p>
                  <p className="text-sm text-emerald-700">{viewingReport.doctor_note}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* MODAL SỬA KẾT LUẬN */}
      {editingId && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setEditingId(null)}>
          <div className="bg-white p-6 rounded-3xl w-full max-w-md relative fade-up shadow-2xl" onClick={e => e.stopPropagation()}>
            <button onClick={() => setEditingId(null)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-800 bg-slate-100 p-1.5 rounded-full">
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-bold mb-1 text-slate-800">Sửa kết luận bác sĩ</h2>
            <p className="text-sm text-slate-500 mb-5">Kết luận của bác sĩ sẽ ghi đè đánh giá của AI.</p>

            <label className="block text-sm font-semibold text-slate-700 mb-2">Mức độ khẩn cấp</label>
            <div className="grid grid-cols-2 gap-2 mb-5">
              {Object.entries(URGENCY).map(([k, v]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setEditUrgency(k)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border-2 text-sm font-semibold transition ${
                    editUrgency === k ? 'border-sky-600 bg-sky-50 text-sky-800' : 'border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  <span className={`w-2.5 h-2.5 rounded-full ${v.dot}`} /> {v.label}
                </button>
              ))}
            </div>

            <label className="block text-sm font-semibold text-slate-700 mb-2">Ghi chú của bác sĩ</label>
            <textarea
              value={editNote}
              onChange={(e) => setEditNote(e.target.value)}
              className="w-full border border-slate-200 bg-slate-50 p-3 rounded-xl mb-5 h-28 resize-none focus:ring-2 focus:ring-sky-500 focus:outline-none"
              placeholder="Nhập chỉ định hoặc lưu ý..."
            />

            <button onClick={handleSaveEdit} className="w-full bg-gradient-to-r from-sky-600 to-teal-500 text-white py-3 rounded-xl font-bold hover:opacity-95">
              Lưu thay đổi
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
