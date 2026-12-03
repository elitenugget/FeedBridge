import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useLocation, useNavigate } from 'react-router-dom'

function OrderListPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const [successMessage, setSuccessMessage] = useState(
    location.state?.successMessage || '',
  )
  const [orders, setOrders] = useState([])
  const [farmId, setFarmId] = useState('')
  const [orderStatus, setOrderStatus] = useState('')
  const [startAt, setStartAt] = useState('')
  const [endAt, setEndAt] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!successMessage) return undefined

    navigate(location.pathname, { replace: true, state: {} })
    const timer = window.setTimeout(() => setSuccessMessage(''), 3000)
    return () => window.clearTimeout(timer)
  }, [location.pathname, navigate, successMessage])

  const requestOrders = async (url, params = {}) => {
    setLoading(true)
    setError('')

    try {
      const response = await axios.get(url, { params })
      setOrders(response.data)
    } catch (requestError) {
      setError(
          requestError.response?.data?.message ||
          '주문 목록을 불러오지 못했습니다.',
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const controller = new AbortController()

    const fetchOrders = async () => {
      try {
        const response = await axios.get('/api/orders', {
          signal: controller.signal,
        })
        setOrders(response.data)
      } catch (requestError) {
        if (!axios.isCancel(requestError)) {
          setError('주문 목록을 불러오지 못했습니다.')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchOrders()
    return () => controller.abort()
  }, [])

  const handleFarmSearch = async (event) => {
    event.preventDefault()

    if (!farmId) {
      setError('농장 ID를 입력해 주세요.')
      return
    }

    setOrderStatus('')
    setStartAt('')
    setEndAt('')

    await requestOrders('/api/orders/by-farm', { farmId })
  }

  const handleStatusFilter = async (event) => {
    const status = event.target.value
    setOrderStatus(status)
    setFarmId('')
    setStartAt('')
    setEndAt('')

    if (!status) {
      await requestOrders('/api/orders')
      return
    }

    await requestOrders('/api/orders/by-status', { status })
  }

  const handlePeriodSearch = async (event) => {
    event.preventDefault()

    if (!startAt || !endAt) {
      setError('시작 시각과 종료 시각을 모두 입력해 주세요.')
      return
    }

    if (startAt > endAt) {
      setError('시작 시각은 종료 시각보다 늦을 수 없습니다.')
      return
    }

    setFarmId('')
    setOrderStatus('')

    await requestOrders('/api/orders/by-period', {
      startAt,
      endAt,
    })
  }

  const handleReset = async () => {
    setFarmId('')
    setOrderStatus('')
    setStartAt('')
    setEndAt('')
    await requestOrders('/api/orders')
  }

  return (
      <main className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="mb-0">주문 목록</h1>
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
            <h2 className="h5 mb-3">주문 검색 및 필터</h2>

            <form className="row g-2 mb-3" onSubmit={handleFarmSearch}>
              <div className="col-md-8">
                <label className="form-label" htmlFor="order-farm-id">
                  농장 ID
                </label>
                <input
                    className="form-control"
                    id="order-farm-id"
                    type="number"
                    min="1"
                    value={farmId}
                    onChange={(event) => setFarmId(event.target.value)}
                />
              </div>
              <div className="col-md-4 d-flex align-items-end">
                <button
                    className="btn btn-primary w-100"
                    type="submit"
                    disabled={loading}
                >
                  농장별 조회
                </button>
              </div>
            </form>

            <div className="mb-3">
              <label className="form-label" htmlFor="order-status">
                주문 상태
              </label>
              <select
                  className="form-select"
                  id="order-status"
                  value={orderStatus}
                  onChange={handleStatusFilter}
                  disabled={loading}
              >
                <option value="">전체</option>
                <option value="DRAFT">작성 중</option>
                <option value="CONFIRMED">확정</option>
                <option value="CANCELLED">취소</option>
              </select>
            </div>

            <form className="row g-2" onSubmit={handlePeriodSearch}>
              <div className="col-md-4">
                <label className="form-label" htmlFor="order-start-at">
                  주문 시작 시각
                </label>
                <input
                    className="form-control"
                    id="order-start-at"
                    type="datetime-local"
                    value={startAt}
                    onChange={(event) => setStartAt(event.target.value)}
                />
              </div>
              <div className="col-md-4">
                <label className="form-label" htmlFor="order-end-at">
                  주문 종료 시각
                </label>
                <input
                    className="form-control"
                    id="order-end-at"
                    type="datetime-local"
                    value={endAt}
                    onChange={(event) => setEndAt(event.target.value)}
                />
              </div>
              <div className="col-md-2 d-flex align-items-end">
                <button
                    className="btn btn-outline-primary w-100"
                    type="submit"
                    disabled={loading}
                >
                  기간 조회
                </button>
              </div>
              <div className="col-md-2 d-flex align-items-end">
                <button
                    className="btn btn-outline-secondary w-100"
                    type="button"
                    onClick={handleReset}
                    disabled={loading}
                >
                  초기화
                </button>
              </div>
            </form>
          </div>
        </section>

        {error && <div className="alert alert-danger">{error}</div>}

        {loading ? (
            <p className="text-center py-5">주문 목록을 불러오는 중입니다.</p>
        ) : orders.length === 0 ? (
            <div className="alert alert-info">
              검색 조건에 해당하는 주문이 없습니다.
            </div>
        ) : (
            <>
              <p className="text-secondary">조회 결과: {orders.length}건</p>
              <div className="table-responsive">
                <table className="table table-striped table-hover align-middle">
                  <thead>
                  <tr>
                    <th>주문 ID</th>
                    <th>농장 ID</th>
                    <th>주문 시각</th>
                    <th>예상 배송일</th>
                    <th>주문 상태</th>
                    <th>데이터 출처</th>
                    <th>관리</th>
                  </tr>
                  </thead>
                  <tbody>
                  {orders.map((order) => (
                      <tr key={order.order_id}>
                        <td>{order.order_id}</td>
                        <td>{order.farm_id}</td>
                        <td>{order.ordered_at || '-'}</td>
                        <td>{order.expected_delivery_date}</td>
                        <td>{order.order_status}</td>
                        <td>{order.data_source}</td>
                        <td>
                          <div className="d-flex flex-wrap gap-1">
                            <Link
                                className="btn btn-sm btn-outline-primary"
                                to={`/orders/${order.order_id}`}
                            >
                              상세조회
                            </Link>
                          </div>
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

export default OrderListPage
