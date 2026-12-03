import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function getCurrentLocalDateTime() {
  const now = new Date()
  const localTime = new Date(now.getTime() - now.getTimezoneOffset() * 60000)

  return localTime.toISOString().slice(0, 16)
}

const initialForm = {
  lot_id: '',
  quantity_delta_kg: '',
  idempotency_key: '',
  reason: '',
  occurred_at: getCurrentLocalDateTime(),
}

function StockMovementCreatePage() {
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
    setError('')

    const quantity = Number(form.quantity_delta_kg)

    if (quantity === 0) {
      setError('재고 증감 수량은 0이 될 수 없습니다.')
      return
    }

    const stockMovementData = {
      movement_id: null,
      lot_id: Number(form.lot_id),
      quantity_delta_kg: quantity,
      idempotency_key: form.idempotency_key.trim(),
      reason: form.reason.trim(),
      occurred_at: form.occurred_at,
    }

    try {
      setSubmitting(true)

      await axios.post(
          '/api/stock-movements',
          stockMovementData,
      )

      navigate('/stock-movements', {
        state: { successMessage: '재고 이동이 등록되었습니다.' },
      })
    } catch (requestError) {
      setError(
        requestError.response?.data?.message
        || '재고 이동 정보를 등록하지 못했습니다. 로트 ID와 중복 처리 방지 키를 확인해 주세요.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">재고 이동 등록</h1>

        <button
          className="btn btn-secondary"
          type="button"
          onClick={() => navigate('/')}
        >
          메인 대시보드
        </button>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <form className="card shadow-sm" onSubmit={handleSubmit}>
        <div className="card-body p-4">
          <div className="row g-3">
            <div className="col-md-6">
              <label className="form-label" htmlFor="lot_id">
                로트 ID
              </label>

              <input
                className="form-control"
                id="lot_id"
                name="lot_id"
                type="number"
                min="1"
                step="1"
                value={form.lot_id}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <label
                className="form-label"
                htmlFor="quantity_delta_kg"
              >
                재고 증감 수량(kg)
              </label>

              <input
                className="form-control"
                id="quantity_delta_kg"
                name="quantity_delta_kg"
                type="number"
                step="0.01"
                value={form.quantity_delta_kg}
                onChange={handleChange}
                required
              />

              <div className="form-text">
                입고는 양수, 출고는 음수로 입력하며 0은 입력할 수 없습니다.
              </div>
            </div>

            <div className="col-md-6">
              <label
                className="form-label"
                htmlFor="idempotency_key"
              >
                중복 처리 방지 키
              </label>

              <input
                className="form-control"
                id="idempotency_key"
                name="idempotency_key"
                type="text"
                maxLength="100"
                value={form.idempotency_key}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label" htmlFor="occurred_at">
                발생 일시
              </label>

              <input
                className="form-control"
                id="occurred_at"
                name="occurred_at"
                type="datetime-local"
                value={form.occurred_at}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-12">
              <label className="form-label" htmlFor="reason">
                재고 변경 사유
              </label>

              <textarea
                className="form-control"
                id="reason"
                name="reason"
                rows="3"
                maxLength="255"
                value={form.reason}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="d-flex justify-content-end gap-2 mt-4">
            <button
              className="btn btn-outline-secondary"
              type="button"
              onClick={() => navigate('/')}
              disabled={submitting}
            >
              취소
            </button>

            <button
              className="btn btn-primary"
              type="submit"
              disabled={submitting}
            >
              {submitting ? '등록 중...' : '재고 이동 등록'}
            </button>
          </div>
        </div>
      </form>
    </main>
  )
}

export default StockMovementCreatePage
