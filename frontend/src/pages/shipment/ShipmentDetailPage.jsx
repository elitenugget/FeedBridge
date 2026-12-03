import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useParams } from 'react-router-dom'

function ShipmentDetailPage() {
  const { shipment_id } = useParams()
  const [shipment, setShipment] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    const fetchShipment = async () => {
      try {
        const response = await axios.get(`/api/shipments/${shipment_id}`, {
          signal: controller.signal,
        })

        setShipment(response.data)
      } catch (requestError) {
        if (!axios.isCancel(requestError)) {
          setError(
            requestError.response?.status === 404
              ? '출하 정보를 찾을 수 없습니다.'
              : '출하 상세 정보를 불러오지 못했습니다.',
          )
        }
      } finally {
        setLoading(false)
      }
    }

    fetchShipment()

    return () => controller.abort()
  }, [shipment_id])

  const formatDateTime = (dateTime) => {
    if (!dateTime) {
      return '-'
    }

    return new Date(dateTime).toLocaleString('ko-KR')
  }

  if (loading) {
    return <p className="text-center py-5">출하 정보를 불러오는 중입니다.</p>
  }

  return (
    <main className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">출하 상세 조회</h1>

        <div className="d-flex gap-2">
          {shipment && (
            <Link
              className="btn btn-primary"
              to={`/shipments/${shipment.shipment_id}/edit`}
            >
              출하 수정
            </Link>
          )}

          {shipment && (
            <Link
              className="btn btn-danger"
              to={`/shipments/${shipment.shipment_id}/delete`}
            >
              출하 삭제
            </Link>
          )}

          <Link className="btn btn-outline-secondary" to="/shipments">
            출하 목록
          </Link>

          <Link className="btn btn-secondary" to="/">
            메인 대시보드
          </Link>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {shipment && (
        <div className="table-responsive">
          <table className="table table-bordered align-middle">
            <tbody>
              <tr>
                <th className="table-light">출하 ID</th>
                <td>{shipment.shipment_id}</td>
              </tr>
              <tr>
                <th className="table-light">출하 상태</th>
                <td>{shipment.shipment_status}</td>
              </tr>
              <tr>
                <th className="table-light">출하 일시</th>
                <td>{formatDateTime(shipment.shipped_at)}</td>
              </tr>
              <tr>
                <th className="table-light">생성 일시</th>
                <td>{formatDateTime(shipment.created_at)}</td>
              </tr>
              <tr>
                <th className="table-light">수정 일시</th>
                <td>{formatDateTime(shipment.updated_at)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </main>
  )
}

export default ShipmentDetailPage
