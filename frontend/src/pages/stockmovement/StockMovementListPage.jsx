import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useLocation, useNavigate } from 'react-router-dom'

function StockMovementListPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const [successMessage, setSuccessMessage] = useState(
    location.state?.successMessage || '',
  )
  const [stockMovements, setStockMovements] = useState([])
  const [lotId, setLotId] = useState('')
  const [currentStock, setCurrentStock] = useState(null)
  const [newestFirst, setNewestFirst] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!successMessage) return undefined

    navigate(location.pathname, { replace: true, state: {} })
    const timer = window.setTimeout(() => setSuccessMessage(''), 3000)
    return () => window.clearTimeout(timer)
  }, [location.pathname, navigate, successMessage])

  const requestMovements = async (url, params = {}) => {
    setLoading(true)
    setError('')

    try {
      const response = await axios.get(url, { params })
      setStockMovements(response.data)
    } catch (requestError) {
      setError(
          requestError.response?.data?.message ||
          '재고 이동 목록을 불러오지 못했습니다.',
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const controller = new AbortController()

    const fetchMovements = async () => {
      try {
        const response = await axios.get('/api/stock-movements', {
          signal: controller.signal,
        })
        setStockMovements(response.data)
      } catch (requestError) {
        if (!axios.isCancel(requestError)) {
          setError('재고 이동 목록을 불러오지 못했습니다.')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchMovements()
    return () => controller.abort()
  }, [])

  const handleLotSearch = async (event) => {
    event.preventDefault()

    if (!lotId) {
      setError('로트 ID를 입력해 주세요.')
      return
    }

    setLoading(true)
    setError('')
    setNewestFirst(false)

    try {
      const [movementResponse, stockResponse] = await Promise.all([
        axios.get('/api/stock-movements/by-lot', {
          params: { lotId },
        }),
        axios.get('/api/stock-movements/current-stock', {
          params: { lotId },
        }),
      ])

      setStockMovements(movementResponse.data)
      setCurrentStock(stockResponse.data)
    } catch (requestError) {
      setError(
          requestError.response?.data?.message ||
          '로트 재고 정보를 불러오지 못했습니다.',
      )
    } finally {
      setLoading(false)
    }
  }

  const handleNewest = async () => {
    setLotId('')
    setCurrentStock(null)
    setNewestFirst(true)
    await requestMovements('/api/stock-movements/newest')
  }

  const handleReset = async () => {
    setLotId('')
    setCurrentStock(null)
    setNewestFirst(false)
    await requestMovements('/api/stock-movements')
  }

  const formatDateTime = (value) => {
    if (!value) return '-'
    return new Date(value).toLocaleString('ko-KR')
  }

  return (
      <main className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="mb-0">재고 이동 목록</h1>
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
            <h2 className="h5 mb-3">재고 이동 검색</h2>

            <form className="row g-2" onSubmit={handleLotSearch}>
              <div className="col-md-6">
                <label className="form-label" htmlFor="movement-lot-id">
                  로트 ID
                </label>
                <input
                    className="form-control"
                    id="movement-lot-id"
                    type="number"
                    min="1"
                    value={lotId}
                    onChange={(event) => setLotId(event.target.value)}
                />
              </div>

              <div className="col-md-2 d-flex align-items-end">
                <button
                    className="btn btn-primary w-100"
                    type="submit"
                    disabled={loading}
                >
                  로트 조회
                </button>
              </div>

              <div className="col-md-2 d-flex align-items-end">
                <button
                    className={
                      newestFirst
                          ? 'btn btn-outline-primary w-100 active'
                          : 'btn btn-outline-primary w-100'
                    }
                    type="button"
                    onClick={handleNewest}
                    disabled={loading}
                >
                  최신순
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

        {currentStock !== null && (
            <div className="alert alert-primary">
              로트 {lotId}의 현재 재고:{' '}
              <strong>{currentStock}kg</strong>
            </div>
        )}

        {error && <div className="alert alert-danger">{error}</div>}

        {loading ? (
            <p className="text-center py-5">
              재고 이동 목록을 불러오는 중입니다.
            </p>
        ) : stockMovements.length === 0 ? (
            <div className="alert alert-info">
              검색 조건에 해당하는 재고 이동이 없습니다.
            </div>
        ) : (
            <>
              <p className="text-secondary">
                조회 결과: {stockMovements.length}건
              </p>
              <div className="table-responsive">
                <table className="table table-striped table-hover align-middle">
                  <thead>
                  <tr>
                    <th>재고 이동 ID</th>
                    <th>로트 ID</th>
                    <th>재고 증감 수량(kg)</th>
                    <th>중복 처리 방지 키</th>
                    <th>변경 사유</th>
                    <th>발생 일시</th>
                    <th>상세</th>
                  </tr>
                  </thead>
                  <tbody>
                  {stockMovements.map((movement) => (
                      <tr key={movement.movement_id}>
                        <td>{movement.movement_id}</td>
                        <td>{movement.lot_id}</td>
                        <td>{movement.quantity_delta_kg}</td>
                        <td>{movement.idempotency_key}</td>
                        <td>{movement.reason || '-'}</td>
                        <td>{formatDateTime(movement.occurred_at)}</td>
                        <td>
                          <Link
                              className="btn btn-sm btn-outline-primary"
                              to={`/stock-movements/${movement.movement_id}`}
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

export default StockMovementListPage
