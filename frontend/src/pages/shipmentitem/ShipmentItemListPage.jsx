import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useLocation, useNavigate } from 'react-router-dom'

function ShipmentItemListPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const [successMessage, setSuccessMessage] = useState(
    location.state?.successMessage || '',
  )
  const [shipmentItems, setShipmentItems] = useState([])
  const [filterType, setFilterType] = useState('shipment')
  const [filterId, setFilterId] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!successMessage) return undefined

    navigate(location.pathname, { replace: true, state: {} })
    const timer = window.setTimeout(() => setSuccessMessage(''), 3000)
    return () => window.clearTimeout(timer)
  }, [location.pathname, navigate, successMessage])

  const requestItems = async (url, params = {}) => {
    setLoading(true)
    setError('')

    try {
      const response = await axios.get(url, { params })
      setShipmentItems(response.data)
    } catch (requestError) {
      setError(
          requestError.response?.data?.message ||
          '출하 품목 목록을 불러오지 못했습니다.',
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const controller = new AbortController()

    const fetchItems = async () => {
      try {
        const response = await axios.get('/api/shipment-items', {
          signal: controller.signal,
        })
        setShipmentItems(response.data)
      } catch (requestError) {
        if (!axios.isCancel(requestError)) {
          setError('출하 품목 목록을 불러오지 못했습니다.')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchItems()
    return () => controller.abort()
  }, [])

  const handleSearch = async (event) => {
    event.preventDefault()

    if (!filterId) {
      setError('조회할 ID를 입력해 주세요.')
      return
    }

    const filters = {
      shipment: {
        url: '/api/shipment-items/by-shipment',
        params: { shipmentId: filterId },
      },
      orderItem: {
        url: '/api/shipment-items/by-order-item',
        params: { orderItemId: filterId },
      },
      lot: {
        url: '/api/shipment-items/by-lot',
        params: { lotId: filterId },
      },
    }

    const selectedFilter = filters[filterType]
    await requestItems(selectedFilter.url, selectedFilter.params)
  }

  const handleReset = async () => {
    setFilterType('shipment')
    setFilterId('')
    await requestItems('/api/shipment-items')
  }

  const filterLabel = {
    shipment: '출하 ID',
    orderItem: '주문 품목 ID',
    lot: '로트 ID',
  }[filterType]

  return (
      <main className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="mb-0">출하 품목 목록</h1>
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
            <h2 className="h5 mb-3">출하 품목 필터</h2>

            <form className="row g-2" onSubmit={handleSearch}>
              <div className="col-md-3">
                <label className="form-label" htmlFor="shipment-item-filter">
                  조회 기준
                </label>
                <select
                    className="form-select"
                    id="shipment-item-filter"
                    value={filterType}
                    onChange={(event) => {
                      setFilterType(event.target.value)
                      setFilterId('')
                    }}
                >
                  <option value="shipment">출하 ID</option>
                  <option value="orderItem">주문 품목 ID</option>
                  <option value="lot">로트 ID</option>
                </select>
              </div>

              <div className="col-md-5">
                <label className="form-label" htmlFor="shipment-item-id">
                  {filterLabel}
                </label>
                <input
                    className="form-control"
                    id="shipment-item-id"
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
              출하 품목 목록을 불러오는 중입니다.
            </p>
        ) : shipmentItems.length === 0 ? (
            <div className="alert alert-info">
              검색 조건에 해당하는 출하 품목이 없습니다.
            </div>
        ) : (
            <>
              <p className="text-secondary">
                조회 결과: {shipmentItems.length}건
              </p>
              <div className="table-responsive">
                <table className="table table-striped table-hover align-middle">
                  <thead>
                  <tr>
                    <th>출하 품목 ID</th>
                    <th>출하 ID</th>
                    <th>주문 품목 ID</th>
                    <th>로트 ID</th>
                    <th>출하 수량(kg)</th>
                    <th>재고 이동 ID</th>
                    <th>상세</th>
                  </tr>
                  </thead>
                  <tbody>
                  {shipmentItems.map((item) => (
                      <tr key={item.shipment_item_id}>
                        <td>{item.shipment_item_id}</td>
                        <td>{item.shipment_id}</td>
                        <td>{item.order_item_id}</td>
                        <td>{item.lot_id}</td>
                        <td>{item.shipped_qty_kg}</td>
                        <td>{item.movement_id ?? '-'}</td>
                        <td>
                          <Link
                              className="btn btn-sm btn-outline-primary"
                              to={`/shipment-items/${item.shipment_item_id}`}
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

export default ShipmentItemListPage
