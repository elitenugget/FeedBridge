
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const initialForm = {
  farm_id: '',
  ordered_at: '',
  expected_delivery_date: '',
  order_status: 'DRAFT',
  data_source: 'ACTUAL',
}

function getLocalDateTime() {
  const now = new Date()
  const localTime = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
  return localTime.toISOString().slice(0, 19)
}

function OrderCreatePage() {
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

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

    const order = {
      order_id: null,
      farm_id: Number(form.farm_id),
      ordered_at: form.ordered_at || null,
      expected_delivery_date: form.expected_delivery_date,
      order_status: form.order_status,
      data_source: form.data_source,
      created_at: getLocalDateTime(),
      updated_at: null,
    }

    try {
      await axios.post('/api/orders', order)
      navigate('/orders', {
        state: { successMessage: '주문이 등록되었습니다.' },
      })
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          '주문을 등록하지 못했습니다. 입력 내용을 확인해 주세요.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">주문 등록</h1>
        <button className="btn btn-secondary" type="button" onClick={() => navigate('/')}>
          메인 대시보드
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <form className="row g-3" onSubmit={handleSubmit}>
        <div className="col-md-6">
          <label className="form-label" htmlFor="farm_id">농장 ID</label>
          <input className="form-control" id="farm_id" name="farm_id" type="number" min="1" value={form.farm_id} onChange={handleChange} required />
        </div>

        <div className="col-md-6">
          <label className="form-label" htmlFor="expected_delivery_date">예상 배송일</label>
          <input className="form-control" id="expected_delivery_date" name="expected_delivery_date" type="date" value={form.expected_delivery_date} onChange={handleChange} required />
        </div>

        <div className="col-md-6">
          <label className="form-label" htmlFor="order_status">주문 상태</label>
          <select className="form-select" id="order_status" name="order_status" value={form.order_status} onChange={handleChange} required>
            <option value="DRAFT">DRAFT</option>
            <option value="CONFIRMED">CONFIRMED</option>
            <option value="CANCELLED">CANCELLED</option>
          </select>
        </div>

        <div className="col-md-6">
          <label className="form-label" htmlFor="data_source">데이터 출처</label>
          <select className="form-select" id="data_source" name="data_source" value={form.data_source} onChange={handleChange} required>
            <option value="ACTUAL">ACTUAL</option>
            <option value="SIMULATED">SIMULATED</option>
          </select>
        </div>

        <div className="col-md-6">
          <label className="form-label" htmlFor="ordered_at">주문 시각</label>
          <input
            className="form-control"
            id="ordered_at"
            name="ordered_at"
            type="datetime-local"
            value={form.ordered_at}
            onChange={handleChange}
            required={form.order_status === 'CONFIRMED'}
          />
          <div className="form-text">
            CONFIRMED 상태에서는 주문 시각이 필수입니다.
          </div>
        </div>

        <div className="col-12 d-flex justify-content-end gap-2">
          <button className="btn btn-outline-secondary" type="button" onClick={() => navigate('/')} disabled={submitting}>
            취소
          </button>
          <button className="btn btn-primary" type="submit" disabled={submitting}>
            {submitting ? '등록 중...' : '주문 등록'}
          </button>
        </div>
      </form>
    </main>
  )
}

export default OrderCreatePage
