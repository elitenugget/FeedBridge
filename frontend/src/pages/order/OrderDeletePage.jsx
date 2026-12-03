import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

function OrderDeletePage() {
  const { order_id } = useParams()
  const navigate = useNavigate()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(false)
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
              ? '삭제할 주문을 찾을 수 없습니다.'
              : '주문 정보를 불러오지 못했습니다.',
          )
        }
      } finally {
        setLoading(false)
      }
    }

    fetchOrder()
    return () => controller.abort()
  }, [order_id])

  const handleDelete = async () => {
    setDeleting(true)
    setError('')

    try {
      await axios.delete(`/api/orders/${order_id}`)
      navigate('/orders', {
        state: { successMessage: '주문이 삭제되었습니다.' },
      })
    } catch (requestError) {
      setError(
        requestError.response?.status === 404
          ? '이미 삭제되었거나 존재하지 않는 주문입니다.'
          : '주문을 삭제하지 못했습니다.',
      )
      setDeleting(false)
    }
  }

  if (loading) {
    return <p className="text-center py-5">주문 정보를 불러오는 중입니다.</p>
  }

  return (
    <main className="container py-5">
      <div
        className="card border-danger shadow-sm mx-auto"
        style={{ maxWidth: '720px' }}
      >
        <div className="card-header bg-danger text-white">
          <h1 className="h4 mb-0">주문 삭제</h1>
        </div>

        <div className="card-body p-4">
          {error && <div className="alert alert-danger">{error}</div>}

          {order && (
            <>
              <p className="mb-4">
                다음 주문을 삭제하시겠습니까? 삭제한 데이터는 복구할 수 없습니다.
              </p>

              <dl className="row mb-4">
                <dt className="col-sm-4">주문 ID</dt>
                <dd className="col-sm-8">{order.order_id}</dd>

                <dt className="col-sm-4">농장 ID</dt>
                <dd className="col-sm-8">{order.farm_id}</dd>

                <dt className="col-sm-4">주문 시각</dt>
                <dd className="col-sm-8">{order.ordered_at || '-'}</dd>

                <dt className="col-sm-4">예상 배송일</dt>
                <dd className="col-sm-8">{order.expected_delivery_date}</dd>

                <dt className="col-sm-4">주문 상태</dt>
                <dd className="col-sm-8">{order.order_status}</dd>

                <dt className="col-sm-4">데이터 출처</dt>
                <dd className="col-sm-8">{order.data_source}</dd>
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
                  {deleting ? '삭제 중...' : '주문 삭제'}
                </button>
              </div>
            </>
          )}

          {!order && (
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

export default OrderDeletePage
