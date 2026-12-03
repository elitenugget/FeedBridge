
import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useParams } from 'react-router-dom'

function OrderDetailPage() {
  const { order_id } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    const fetchOrder = async () => {
      try {
        const response = await axios.get(`/api/orders/${order_id}`, {
          signal: controller.signal,
        })
        setOrder(response.data)
      } catch (requestError) {
        if (!axios.isCancel(requestError)) {
          setError(
            requestError.response?.status === 404
              ? '주문을 찾을 수 없습니다.'
              : '주문 상세 정보를 불러오지 못했습니다.',
          )
        }
      } finally {
        setLoading(false)
      }
    }

    fetchOrder()
    return () => controller.abort()
  }, [order_id])

  if (loading) {
    return <p className="text-center py-5">주문 정보를 불러오는 중입니다.</p>
  }

  return (
    <main className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">주문 상세 조회</h1>
        <div className="d-flex gap-2">
          {order && (
            <Link className="btn btn-primary" to={`/orders/${order.order_id}/edit`}>
              주문 수정
            </Link>
          )}
          {order && (
            <Link className="btn btn-danger" to={`/orders/${order.order_id}/delete`}>
              주문 삭제
            </Link>
          )}
          <Link className="btn btn-outline-secondary" to="/orders">
            주문 목록
          </Link>
          <Link className="btn btn-secondary" to="/">
            메인 대시보드
          </Link>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {order && (
        <div className="table-responsive">
          <table className="table table-bordered align-middle">
            <tbody>
              <tr><th className="table-light">주문 ID</th><td>{order.order_id}</td></tr>
              <tr><th className="table-light">농장 ID</th><td>{order.farm_id}</td></tr>
              <tr><th className="table-light">주문 시각</th><td>{order.ordered_at || '-'}</td></tr>
              <tr><th className="table-light">예상 배송일</th><td>{order.expected_delivery_date}</td></tr>
              <tr><th className="table-light">주문 상태</th><td>{order.order_status}</td></tr>
              <tr><th className="table-light">데이터 출처</th><td>{order.data_source}</td></tr>
              <tr><th className="table-light">생성 시각</th><td>{order.created_at}</td></tr>
              <tr><th className="table-light">수정 시각</th><td>{order.updated_at || '-'}</td></tr>
            </tbody>
          </table>
        </div>
      )}
    </main>
  )
}

export default OrderDetailPage
