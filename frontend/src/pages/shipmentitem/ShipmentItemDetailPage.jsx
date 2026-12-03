import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useParams } from 'react-router-dom'

function ShipmentItemDetailPage() {
  const { shipment_item_id } = useParams()
  const [shipmentItem, setShipmentItem] = useState(null)
  const [loading, setLoading] = useState(true)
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
              ? '출하 품목을 찾을 수 없습니다.'
              : '출하 품목 상세 정보를 불러오지 못했습니다.',
          )
        }
      } finally {
        setLoading(false)
      }
    }

    fetchShipmentItem()

    return () => controller.abort()
  }, [shipment_item_id])

  if (loading) {
    return (
      <p className="text-center py-5">
        출하 품목 정보를 불러오는 중입니다.
      </p>
    )
  }

  return (
    <main className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">출하 품목 상세 조회</h1>

        <div className="d-flex gap-2">
          {shipmentItem && (
            <Link
              className="btn btn-primary"
              to={`/shipment-items/${shipmentItem.shipment_item_id}/edit`}
            >
              출하 품목 수정
            </Link>
          )}

          {shipmentItem && (
            <Link
              className="btn btn-danger"
              to={`/shipment-items/${shipmentItem.shipment_item_id}/delete`}
            >
              출하 품목 삭제
            </Link>
          )}

          <Link
            className="btn btn-outline-secondary"
            to="/shipment-items"
          >
            출하 품목 목록
          </Link>

          <Link className="btn btn-secondary" to="/">
            메인 대시보드
          </Link>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {shipmentItem && (
        <div className="table-responsive">
          <table className="table table-bordered align-middle">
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
      )}
    </main>
  )
}

export default ShipmentItemDetailPage
