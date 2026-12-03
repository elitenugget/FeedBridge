import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

function formatDateTime(dateTime) {
  if (!dateTime) {
    return '-'
  }

  return new Date(dateTime).toLocaleString('ko-KR')
}

function ShipmentDeletePage() {
  const { shipment_id } = useParams()
  const navigate = useNavigate()
  const [shipment, setShipment] = useState(null)
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    const fetchShipment = async () => {
      try {
        const response = await axios.get(
          `/api/shipments/${shipment_id}`,
          {
            signal: controller.signal,
          },
        )

        setShipment(response.data)
      } catch (requestError) {
        if (!axios.isCancel(requestError)) {
          setError(
            requestError.response?.status === 404
              ? '삭제할 출하 정보를 찾을 수 없습니다.'
              : '출하 정보를 불러오지 못했습니다.',
          )
        }
      } finally {
        setLoading(false)
      }
    }

    fetchShipment()

    return () => controller.abort()
  }, [shipment_id])

  const handleDelete = async () => {
    setDeleting(true)
    setError('')

    try {
      await axios.delete(`/api/shipments/${shipment_id}`)

      navigate('/shipments', {
        state: { successMessage: '출하가 삭제되었습니다.' },
      })
    } catch (requestError) {
      if (requestError.response?.status === 404) {
        setError('이미 삭제되었거나 존재하지 않는 출하 정보입니다.')
      } else {
        setError(
          requestError.response?.data?.message
          || '출하 정보를 삭제하지 못했습니다. 연결된 출하 품목이 있는지 확인해 주세요.',
        )
      }

      setDeleting(false)
    }
  }

  if (loading) {
    return <p className="text-center py-5">출하 정보를 불러오는 중입니다.</p>
  }

  return (
    <main className="container py-5">
      <div
        className="card border-danger shadow-sm mx-auto"
        style={{ maxWidth: '720px' }}
      >
        <div className="card-header bg-danger text-white">
          <h1 className="h4 mb-0">출하 삭제</h1>
        </div>

        <div className="card-body p-4">
          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          {shipment && (
            <>
              <p className="mb-4">
                다음 출하 정보를 삭제하시겠습니까? 삭제한 데이터는 복구할 수 없습니다.
              </p>

              <div className="table-responsive mb-4">
                <table className="table table-bordered align-middle mb-0">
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
                  {deleting ? '삭제 중...' : '출하 삭제'}
                </button>
              </div>
            </>
          )}

          {!shipment && (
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

export default ShipmentDeletePage
