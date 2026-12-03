import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useLocation, useNavigate } from 'react-router-dom'

function OrderItemListPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const [successMessage, setSuccessMessage] = useState(
    location.state?.successMessage || '',
  )
  const [orderItems, setOrderItems] = useState([])
  const [filterType, setFilterType] = useState('order')
  const [filterId, setFilterId] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!successMessage) return undefined

    navigate(location.pathname, { replace: true, state: {} })
    const timer = window.setTimeout(() => setSuccessMessage(''), 3000)
    return () => window.clearTimeout(timer)
  }, [location.pathname, navigate, successMessage])

  const requestOrderItems = async (url, params = {}) => {
    setLoading(true)
    setError('')

    try {
      const response = await axios.get(url, { params })
      setOrderItems(response.data)
    } catch (requestError) {
      setError(
          requestError.response?.data?.message ||
          '주문 품목 목록을 불러오지 못했습니다.',
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const controller = new AbortController()

    const fetchOrderItems = async () => {
      try {
        const response = await axios.get('/api/order-items', {
          signal: controller.signal,
        })
        setOrderItems(response.data)
      } catch (requestError) {
        if (!axios.isCancel(requestError)) {
          setError('주문 품목 목록을 불러오지 못했습니다.')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchOrderItems()
    return () => controller.abort()
  }, [])

  const handleSearch = async (event) => {
    event.preventDefault()

    if (!filterId) {
      setError('조회할 ID를 입력해 주세요.')
      return
    }

    if (filterType === 'order') {
      await requestOrderItems('/api/order-items/by-order', {
        orderId: filterId,
      })
      return
    }

    await requestOrderItems('/api/order-items/by-product', {
      productId: filterId,
    })
  }

  const handleReset = async () => {
    setFilterType('order')
    setFilterId('')
    await requestOrderItems('/api/order-items')
  }

  return (
      <main className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="mb-0">주문 품목 목록</h1>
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
            <h2 className="h5 mb-3">주문 품목 필터</h2>

            <form className="row g-2" onSubmit={handleSearch}>
              <div className="col-md-3">
                <label className="form-label" htmlFor="order-item-filter">
                  조회 기준
                </label>
                <select
                    className="form-select"
                    id="order-item-filter"
                    value={filterType}
                    onChange={(event) => {
                      setFilterType(event.target.value)
                      setFilterId('')
                    }}
                >
                  <option value="order">주문 ID</option>
                  <option value="product">상품 ID</option>
                </select>
              </div>

              <div className="col-md-5">
                <label className="form-label" htmlFor="order-item-filter-id">
                  {filterType === 'order' ? '주문 ID' : '상품 ID'}
                </label>
                <input
                    className="form-control"
                    id="order-item-filter-id"
                    type="number"
                    min="1"
                    value={filterId}
                    onChange={(event) => setFilterId(event.target.value)}
                />
              </div>

              <div className="col-md-2 d-flex align-items-end">
                <button
                    className="btn btn-primary w-100"
                    type="submit"
                    disabled={loading}
                >
                  조회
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
            <p className="text-center py-5">
              주문 품목 목록을 불러오는 중입니다.
            </p>
        ) : orderItems.length === 0 ? (
            <div className="alert alert-info">
              검색 조건에 해당하는 주문 품목이 없습니다.
            </div>
        ) : (
            <>
              <p className="text-secondary">
                조회 결과: {orderItems.length}건
              </p>
              <div className="table-responsive">
                <table className="table table-striped table-hover align-middle">
                  <thead>
                  <tr>
                    <th>주문 품목 ID</th>
                    <th>주문 ID</th>
                    <th>상품 ID</th>
                    <th>주문 수량(kg)</th>
                    <th>상세</th>
                  </tr>
                  </thead>
                  <tbody>
                  {orderItems.map((orderItem) => (
                      <tr key={orderItem.order_item_id}>
                        <td>{orderItem.order_item_id}</td>
                        <td>{orderItem.order_id}</td>
                        <td>{orderItem.product_id}</td>
                        <td>{orderItem.ordered_qty_kg}</td>
                        <td>
                          <Link
                              className="btn btn-sm btn-outline-primary"
                              to={`/order-items/${orderItem.order_item_id}`}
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

export default OrderItemListPage
