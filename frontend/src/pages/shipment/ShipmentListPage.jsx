import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useLocation, useNavigate } from 'react-router-dom'

function ShipmentListPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const [successMessage, setSuccessMessage] = useState(
    location.state?.successMessage || '',
  )
  const [shipments, setShipments] = useState([])
  const [shipmentStatus, setShipmentStatus] = useState('')
  const [newestFirst, setNewestFirst] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!successMessage) return undefined

    navigate(location.pathname, { replace: true, state: {} })
    const timer = window.setTimeout(() => setSuccessMessage(''), 3000)
    return () => window.clearTimeout(timer)
  }, [location.pathname, navigate, successMessage])

  const requestShipments = async (url, params = {}) => {
    setLoading(true)
    setError('')

    try {
      const response = await axios.get(url, { params })
      setShipments(response.data)
    } catch (requestError) {
      setError(
          requestError.response?.data?.message ||
          '출하 목록을 불러오지 못했습니다.',
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const controller = new AbortController()

    const fetchShipments = async () => {
      try {
        const response = await axios.get('/api/shipments', {
          signal: controller.signal,
        })
        setShipments(response.data)
      } catch (requestError) {
        if (!axios.isCancel(requestError)) {
          setError('출하 목록을 불러오지 못했습니다.')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchShipments()
    return () => controller.abort()
  }, [])

  const handleStatusFilter = async (event) => {
    const status = event.target.value
    setShipmentStatus(status)
    setNewestFirst(false)

    if (!status) {
      await requestShipments('/api/shipments')
      return
    }

    await requestShipments('/api/shipments/by-status', {
      status,
    })
  }

  const handleNewest = async () => {
    setShipmentStatus('')
    setNewestFirst(true)
    await requestShipments('/api/shipments/newest')
  }

  const handleReset = async () => {
    setShipmentStatus('')
    setNewestFirst(false)
    await requestShipments('/api/shipments')
  }

  const formatDateTime = (value) => {
    if (!value) return '-'
    return new Date(value).toLocaleString('ko-KR')
  }

  return (
      <main className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="mb-0">출하 목록</h1>
          <Link className="btn btn-secondary" to="/">
            메인 대시보드
          </Link>
        </div>

        {successMessage && (
          <div className="alert alert-success alert-dismissible" role="alert">
            <strong>✓</strong> {successMessage}
            <button type="button" className="btn-close" aria-label="알림 닫기" onClick={() => setSuccessMessage('')} />
          </div>
        )}

        <section className="card shadow-sm mb-4">
          <div className="card-body">
            <h2 className="h5 mb-3">출하 필터</h2>

            <div className="row g-2">
              <div className="col-md-6">
                <label className="form-label" htmlFor="shipment-status">
                  출하 상태
                </label>
                <select
                    className="form-select"
                    id="shipment-status"
                    value={shipmentStatus}
                    onChange={handleStatusFilter}
                    disabled={loading}
                >
                  <option value="">전체</option>
                  <option value="DRAFT">작성 중</option>
                  <option value="CONFIRMED">확정</option>
                  <option value="CANCELLED">취소</option>
                </select>
              </div>

              <div className="col-md-3 d-flex align-items-end">
                <button
                    className={
                      newestFirst
                          ? 'btn btn-primary w-100'
                          : 'btn btn-outline-primary w-100'
                    }
                    type="button"
                    onClick={handleNewest}
                    disabled={loading}
                >
                  최신순 조회
                </button>
              </div>

              <div className="col-md-3 d-flex align-items-end">
                <button
                    className="btn btn-outline-secondary w-100"
                    type="button"
                    onClick={handleReset}
                    disabled={loading}
                >
                  초기화
                </button>
              </div>
            </div>
          </div>
        </section>

        {error && <div className="alert alert-danger">{error}</div>}

        {loading ? (
            <p className="text-center py-5">출하 목록을 불러오는 중입니다.</p>
        ) : shipments.length === 0 ? (
            <div className="alert alert-info">
              검색 조건에 해당하는 출하 정보가 없습니다.
            </div>
        ) : (
            <>
              <p className="text-secondary">
                조회 결과: {shipments.length}건
              </p>
              <div className="table-responsive">
                <table className="table table-striped table-hover align-middle">
                  <thead>
                  <tr>
                    <th>출하 ID</th>
                    <th>출하 상태</th>
                    <th>출하 일시</th>
                    <th>생성 일시</th>
                    <th>수정 일시</th>
                    <th>상세</th>
                  </tr>
                  </thead>
                  <tbody>
                  {shipments.map((shipment) => (
                      <tr key={shipment.shipment_id}>
                        <td>{shipment.shipment_id}</td>
                        <td>{shipment.shipment_status}</td>
                        <td>{formatDateTime(shipment.shipped_at)}</td>
                        <td>{formatDateTime(shipment.created_at)}</td>
                        <td>{formatDateTime(shipment.updated_at)}</td>
                        <td>
                          <Link
                              className="btn btn-sm btn-outline-primary"
                              to={`/shipments/${shipment.shipment_id}`}
                          >
                            상세 조회
                          </Link>
                        </td>
                      </tr>
                  ))}
                  </tbody>
                </table>
              </div>
            </>
        )}
      </main>
  )
}

export default ShipmentListPage
