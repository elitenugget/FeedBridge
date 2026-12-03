
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const initialForm = {
  order_id: '',
  product_id: '',
  ordered_qty_kg: '',
}

function OrderItemCreatePage() {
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

    const orderItem = {
      order_item_id: null,
      order_id: Number(form.order_id),
      product_id: Number(form.product_id),
      ordered_qty_kg: Number(form.ordered_qty_kg),
    }

    try {
      await axios.post('/api/order-items', orderItem)
      navigate('/order-items', {
        state: { successMessage: '주문 품목이 등록되었습니다.' },
      })
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          '주문 품목을 등록하지 못했습니다. 입력 내용을 확인해 주세요.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">주문 품목 등록</h1>
        <button className="btn btn-secondary" type="button" onClick={() => navigate('/')}>
          메인 대시보드
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <form className="row g-3" onSubmit={handleSubmit}>
        <div className="col-md-6">
          <label className="form-label" htmlFor="order_id">주문 ID</label>
          <input className="form-control" id="order_id" name="order_id" type="number" min="1" value={form.order_id} onChange={handleChange} required />
        </div>

        <div className="col-md-6">
          <label className="form-label" htmlFor="product_id">상품 ID</label>
          <input className="form-control" id="product_id" name="product_id" type="number" min="1" value={form.product_id} onChange={handleChange} required />
        </div>

        <div className="col-md-6">
          <label className="form-label" htmlFor="ordered_qty_kg">주문 수량(kg)</label>
          <input className="form-control" id="ordered_qty_kg" name="ordered_qty_kg" type="number" min="0.01" step="0.01" value={form.ordered_qty_kg} onChange={handleChange} required />
        </div>

        <div className="col-12 d-flex justify-content-end gap-2">
          <button className="btn btn-outline-secondary" type="button" onClick={() => navigate('/')} disabled={submitting}>
            취소
          </button>
          <button className="btn btn-primary" type="submit" disabled={submitting}>
            {submitting ? '등록 중...' : '주문 품목 등록'}
          </button>
        </div>
      </form>
    </main>
  )
}

export default OrderItemCreatePage
