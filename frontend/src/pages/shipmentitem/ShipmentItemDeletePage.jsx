import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

function ShipmentItemDeletePage() {
  const { shipment_item_id } = useParams()
  const navigate = useNavigate()
  const [shipmentItem, setShipmentItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    const fetchShipmentItem = async () => {
      try {
        const response = await axios.get(
          `/api/shipment-items/${shipment_item_id}`,
          {
            signal: controller.signal,
          },
        )

        setShipmentItem(response.data)
      } catch (requestError) {
        if (!axios.isCancel(requestError)) {
          setError(
            requestError.response?.status === 404
              ? '삭제할 출하 품목을 찾을 수 없습니다.'
              : '출하 품목 정보를 불러오지 못했습니다.',
          )
        }
      } finally {
        setLoading(false)
      }
    }

    fetchShipmentItem()

    return () => controller.abort()
  }, [shipment_item_id])

  const handleDelete = async () => {
    setDeleting(true)
    setError('')

    try {
      await axios.delete(
          `/api/shipment-items/${shipment_item_id}`,
      )

      navigate('/shipment-items', {
        state: { successMessage: '출하 품목이 삭제되었습니다.' },
      })
    } catch (requestError) {
      setError(
        requestError.response?.status === 404
          ? '이미 삭제되었거나 존재하지 않는 출하 품목입니다.'
          : requestError.response?.data?.message
            || '출하 품목을 삭제하지 못했습니다.',
      )
      setDeleting(false)
    }
  }

  if (loading) {
    return (
      <p className="text-center py-5">
        출하 품목 정보를 불러오는 중입니다.
      </p>
    )
  }

  return (
    <main className="container py-5">
      <div
        className="card border-danger shadow-sm mx-auto"
        style={{ maxWidth: '720px' }}
      >
        <div className="card-header bg-danger text-white">
          <h1 className="h4 mb-0">출하 품목 삭제</h1>
        </div>

        <div className="card-body p-4">
          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          {shipmentItem && (
            <>
              <div className="alert alert-warning">
                출하 품목을 삭제하면 출하 내역과 재고 추적 정보에 영향을 줄 수 있습니다.
              </div>

              <p className="mb-4">
                다음 출하 품목을 삭제하시겠습니까? 삭제한 데이터는 복구할 수 없습니다.
              </p>

              <div className="table-responsive mb-4">
                <table className="table table-bordered align-middle mb-0">
                  <tbody>
                    <tr>
                      <th className="table-light">출하 품목 ID</th>
                      <td>{shipmentItem.shipment_item_id}</td>
                    </tr>
                    <tr>
                      <th className="table-light">출하 ID</th>
                      <td>{shipmentItem.shipment_id}</td>
                    </tr>
                    <tr>
                      <th className="table-light">주문 품목 ID</th>
                      <td>{shipmentItem.order_item_id}</td>
                    </tr>
                    <tr>
                      <th className="table-light">로트 ID</th>
                      <td>{shipmentItem.lot_id}</td>
                    </tr>
                    <tr>
                      <th className="table-light">출하 수량(kg)</th>
                      <td>{shipmentItem.shipped_qty_kg}</td>
                    </tr>
                    <tr>
                      <th className="table-light">재고 이동 ID</th>
                      <td>{shipmentItem.movement_id ?? '-'}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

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
                  {deleting ? '삭제 중...' : '출하 품목 삭제'}
                </button>
              </div>
            </>
          )}

          {!shipmentItem && (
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

export default ShipmentItemDeletePage
