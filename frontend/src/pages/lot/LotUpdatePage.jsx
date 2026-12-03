import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

const initialForm = {
  product_id: '',
  lot_number: '',
  manufactured_on: '',
  expires_on: '',
  quality_status: 'AVAILABLE',
  block_reason: '',
  created_at: '',
}

function getLocalDateTime() {
  const now = new Date()
  const localTime = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
  return localTime.toISOString().slice(0, 19)
}

function LotUpdatePage() {
  const { lot_id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    const fetchLot = async () => {
      try {
        const response = await axios.get(`/api/lots/${lot_id}`, {
          signal: controller.signal,
        })
        setForm({
          product_id: response.data.product_id,
          lot_number: response.data.lot_number,
          manufactured_on: response.data.manufactured_on ?? '',
          expires_on: response.data.expires_on,
          quality_status: response.data.quality_status,
          block_reason: response.data.block_reason ?? '',
          created_at: response.data.created_at,
        })
      } catch (requestError) {
        if (!axios.isCancel(requestError)) {
          setError(
            requestError.response?.status === 404
              ? '수정할 로트를 찾을 수 없습니다.'
              : '로트 정보를 불러오지 못했습니다.',
          )
        }
      } finally {
        setLoading(false)
      }
    }

    fetchLot()
    return () => controller.abort()
  }, [lot_id])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    setError('')

    const currentTime = getLocalDateTime()
    const lot = {
      lot_id: Number(lot_id),
      product_id: Number(form.product_id),
      lot_number: form.lot_number,
      manufactured_on: form.manufactured_on || null,
      expires_on: form.expires_on,
      quality_status: form.quality_status,
      block_reason:
        form.quality_status === 'BLOCKED' ? form.block_reason : null,
      quality_status_changed_at: currentTime,
      created_at: form.created_at,
      updated_at: currentTime,
    }

    try {
      await axios.put(`/api/lots/${lot_id}`, lot)
      navigate('/lots', {
        state: { successMessage: '로트 정보가 수정되었습니다.' },
      })
    } catch (requestError) {
      setError(
        requestError.response?.status === 404
          ? '수정할 로트를 찾을 수 없습니다.'
          : requestError.response?.data?.message ||
              '로트를 수정하지 못했습니다. 입력 내용을 확인해 주세요.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <p className="text-center py-5">로트 정보를 불러오는 중입니다.</p>
  }

  return (
    <main className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">로트 수정</h1>
        <button className="btn btn-secondary" type="button" onClick={() => navigate('/')}>
          메인 대시보드
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {!error && (
        <form className="row g-3" onSubmit={handleSubmit}>
          <div className="col-md-6">
            <label className="form-label" htmlFor="product_id">상품 ID</label>
            <input className="form-control" id="product_id" name="product_id" type="number" min="1" value={form.product_id} onChange={handleChange} required />
          </div>

          <div className="col-md-6">
            <label className="form-label" htmlFor="lot_number">로트 번호</label>
            <input className="form-control" id="lot_number" name="lot_number" type="text" maxLength="50" value={form.lot_number} onChange={handleChange} required />
          </div>

          <div className="col-md-6">
            <label className="form-label" htmlFor="manufactured_on">제조일</label>
            <input className="form-control" id="manufactured_on" name="manufactured_on" type="date" value={form.manufactured_on} onChange={handleChange} />
          </div>

          <div className="col-md-6">
            <label className="form-label" htmlFor="expires_on">유통기한</label>
            <input className="form-control" id="expires_on" name="expires_on" type="date" min={form.manufactured_on || undefined} value={form.expires_on} onChange={handleChange} required />
          </div>

          <div className="col-md-6">
            <label className="form-label" htmlFor="quality_status">품질 상태</label>
            <select className="form-select" id="quality_status" name="quality_status" value={form.quality_status} onChange={handleChange} required>
              <option value="AVAILABLE">AVAILABLE</option>
              <option value="BLOCKED">BLOCKED</option>
            </select>
          </div>

          {form.quality_status === 'BLOCKED' && (
            <div className="col-12">
              <label className="form-label" htmlFor="block_reason">품질 차단 사유</label>
              <textarea className="form-control" id="block_reason" name="block_reason" maxLength="255" rows="3" value={form.block_reason} onChange={handleChange} required />
            </div>
          )}

          <div className="col-12 d-flex justify-content-end gap-2">
            <button className="btn btn-outline-secondary" type="button" onClick={() => navigate('/')} disabled={submitting}>
              취소
            </button>
            <button className="btn btn-primary" type="submit" disabled={submitting}>
              {submitting ? '수정 중...' : '로트 수정'}
            </button>
          </div>
        </form>
      )}
    </main>
  )
}

export default LotUpdatePage
