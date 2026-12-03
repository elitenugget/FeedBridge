import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

function OrderItemDeletePage() {
  const { order_item_id } = useParams()
  const navigate = useNavigate()
  const [orderItem, setOrderItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    const fetchOrderItem = async () => {
      try {
        const response = await axios.get(`/api/order-items/${order_item_id}`, {
          signal: controller.signal,
        })
        setOrderItem(response.data)
      } catch (requestError) {
        if (!axios.isCancel(requestError)) {
          setError(
            requestError.response?.status === 404
              ? '삭제할 주문 품목을 찾을 수 없습니다.'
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

  const handleDelete = async () => {
    setDeleting(true)
    setError('')

    try {
      await axios.delete(`/api/order-items/${order_item_id}`)
      navigate('/order-items', {
        state: { successMessage: '주문 품목이 삭제되었습니다.' },
      })
    } catch (requestError) {
      setError(
        requestError.response?.status === 404
          ? '이미 삭제되었거나 존재하지 않는 주문 품목입니다.'
          : '주문 품목을 삭제하지 못했습니다.',
      )
      setDeleting(false)
    }
  }

  if (loading) {
    return <p className="text-center py-5">주문 품목 정보를 불러오는 중입니다.</p>
  }

  return (
    <main className="container py-5">
      <div
        className="card border-danger shadow-sm mx-auto"
        style={{ maxWidth: '720px' }}
      >
        <div className="card-header bg-danger text-white">
          <h1 className="h4 mb-0">주문 품목 삭제</h1>
        </div>

        <div className="card-body p-4">
          {error && <div className="alert alert-danger">{error}</div>}

          {orderItem && (
            <>
              <p className="mb-4">
                다음 주문 품목을 삭제하시겠습니까? 삭제한 데이터는 복구할 수 없습니다.
              </p>

              <dl className="row mb-4">
                <dt className="col-sm-4">주문 품목 ID</dt>
                <dd className="col-sm-8">{orderItem.order_item_id}</dd>

                <dt className="col-sm-4">주문 ID</dt>
                <dd className="col-sm-8">{orderItem.order_id}</dd>

                <dt className="col-sm-4">상품 ID</dt>
                <dd className="col-sm-8">{orderItem.product_id}</dd>

                <dt className="col-sm-4">주문 수량(kg)</dt>
                <dd className="col-sm-8">{orderItem.ordered_qty_kg}</dd>
              </dl>

              <div className="d-flex justify-content-end gap-2">
                <button
                  className="btn btn-outline-secondary"
                  type="button"
                  onClick={() => navigate('/')}
                  disabled={deleting}
                >
                  취소
                </button>
                <button
                  className="btn btn-danger"
                  type="button"
                  onClick={handleDelete}
                  disabled={deleting}
                >
                  {deleting ? '삭제 중...' : '주문 품목 삭제'}
                </button>
              </div>
            </>
          )}

          {!orderItem && (
            <button
              className="btn btn-secondary"
              type="button"
              onClick={() => navigate('/')}
            >
              메인 대시보드
            </button>
          )}
        </div>
      </div>
    </main>
  )
}

export default OrderItemDeletePage
