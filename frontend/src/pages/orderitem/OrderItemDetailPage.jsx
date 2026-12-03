
import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useParams } from 'react-router-dom'

function OrderItemDetailPage() {
  const { order_item_id } = useParams()
  const [orderItem, setOrderItem] = useState(null)
  const [loading, setLoading] = useState(true)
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
              ? '주문 품목을 찾을 수 없습니다.'
              : '주문 품목 상세 정보를 불러오지 못했습니다.',
          )
        }
      } finally {
        setLoading(false)
      }
    }

    fetchOrderItem()
    return () => controller.abort()
  }, [order_item_id])

  if (loading) {
    return <p className="text-center py-5">주문 품목 정보를 불러오는 중입니다.</p>
  }

  return (
    <main className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">주문 품목 상세 조회</h1>
        <div className="d-flex gap-2">
          {orderItem && (
            <Link
              className="btn btn-primary"
              to={`/order-items/${orderItem.order_item_id}/edit`}
            >
              주문 품목 수정
            </Link>
          )}
          {orderItem && (
            <Link
              className="btn btn-danger"
              to={`/order-items/${orderItem.order_item_id}/delete`}
            >
              주문 품목 삭제
            </Link>
          )}
          <Link className="btn btn-outline-secondary" to="/order-items">
            주문 품목 목록
          </Link>
          <Link className="btn btn-secondary" to="/">
            메인 대시보드
          </Link>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {orderItem && (
        <div className="table-responsive">
          <table className="table table-bordered align-middle">
            <tbody>
              <tr><th className="table-light">주문 품목 ID</th><td>{orderItem.order_item_id}</td></tr>
              <tr><th className="table-light">주문 ID</th><td>{orderItem.order_id}</td></tr>
              <tr><th className="table-light">상품 ID</th><td>{orderItem.product_id}</td></tr>
              <tr><th className="table-light">주문 수량(kg)</th><td>{orderItem.ordered_qty_kg}</td></tr>
            </tbody>
          </table>
        </div>
      )}
    </main>
  )
}

export default OrderItemDetailPage
