import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

const initialForm = {
  order_id: '',
  product_id: '',
  ordered_qty_kg: '',
}

function OrderItemUpdatePage() {
  const { order_item_id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    const fetchOrderItem = async () => {
      try {
        const response = await axios.get(`/api/order-items/${order_item_id}`, {
          signal: controller.signal,
        })
        setForm({
          order_id: response.data.order_id,
          product_id: response.data.product_id,
          ordered_qty_kg: response.data.ordered_qty_kg,
        })
      } catch (requestError) {
        if (!axios.isCancel(requestError)) {
          setError(
            requestError.response?.status === 404
              ? '수정할 주문 품목을 찾을 수 없습니다.'
              : '주문 품목 정보를 불러오지 못했습니다.',
          )
        }
      } finally {
        setLoading(false)
      }
    }

    fetchOrderItem()
    return () => controller.abort()
  }, [order_item_id])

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
      order_item_id: Number(order_item_id),
      order_id: Number(form.order_id),
      product_id: Number(form.product_id),
      ordered_qty_kg: Number(form.ordered_qty_kg),
    }

    try {
      await axios.put(
          `/api/order-items/${order_item_id}`,
          orderItem,
      )
      navigate('/order-items', {
        state: { successMessage: '주문 품목이 수정되었습니다.' },
      })
    } catch (requestError) {
      setError(
        requestError.response?.status === 404
          ? '수정할 주문 품목을 찾을 수 없습니다.'
          : requestError.response?.data?.message ||
              '주문 품목을 수정하지 못했습니다. 입력 내용을 확인해 주세요.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <p className="text-center py-5">주문 품목 정보를 불러오는 중입니다.</p>
  }

  return (
    <main className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">주문 품목 수정</h1>
        <button className="btn btn-secondary" type="button" onClick={() => navigate('/')}>
          메인 대시보드
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {!error && (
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
              {submitting ? '수정 중...' : '주문 품목 수정'}
            </button>
          </div>
        </form>
      )}
    </main>
  )
}

export default OrderItemUpdatePage
