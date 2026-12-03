import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useLocation, useNavigate } from 'react-router-dom'

function LotListPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const [successMessage, setSuccessMessage] = useState(
    location.state?.successMessage || '',
  )
  const [lots, setLots] = useState([])
  const [productId, setProductId] = useState('')
  const [qualityStatus, setQualityStatus] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!successMessage) return undefined

    navigate(location.pathname, { replace: true, state: {} })
    const timer = window.setTimeout(() => setSuccessMessage(''), 3000)
    return () => window.clearTimeout(timer)
  }, [location.pathname, navigate, successMessage])

  const requestLots = async (url, params = {}) => {
    setLoading(true)
    setError('')

    try {
      const response = await axios.get(url, { params })
      setLots(response.data)
    } catch (requestError) {
      setError(
          requestError.response?.data?.message ||
          '로트 목록을 불러오지 못했습니다.',
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const controller = new AbortController()

    const fetchLots = async () => {
      try {
        const response = await axios.get('/api/lots', {
          signal: controller.signal,
        })
        setLots(response.data)
      } catch (requestError) {
        if (!axios.isCancel(requestError)) {
          setError('로트 목록을 불러오지 못했습니다.')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchLots()
    return () => controller.abort()
  }, [])

  const handleProductSearch = async (event) => {
    event.preventDefault()

    if (!productId) {
      setError('상품 ID를 입력해 주세요.')
      return
    }

    setQualityStatus('')
    setStartDate('')
    setEndDate('')

    await requestLots('/api/lots/by-product', {
      productId,
    })
  }

  const handleQualityFilter = async (event) => {
    const status = event.target.value
    setQualityStatus(status)
    setProductId('')
    setStartDate('')
    setEndDate('')

    if (!status) {
      await requestLots('/api/lots')
      return
    }

    await requestLots('/api/lots/by-quality-status', {
      status,
    })
  }

  const handleDateSearch = async (event) => {
    event.preventDefault()

    if (!startDate || !endDate) {
      setError('시작일과 종료일을 모두 입력해 주세요.')
      return
    }

    if (startDate > endDate) {
      setError('시작일은 종료일보다 늦을 수 없습니다.')
      return
    }

    setProductId('')
    setQualityStatus('')

    await requestLots('/api/lots/expiring', {
      startDate,
      endDate,
    })
  }

  const handleReset = async () => {
    setProductId('')
    setQualityStatus('')
    setStartDate('')
    setEndDate('')
    await requestLots('/api/lots')
  }

  return (
      <main className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="mb-0">로트 목록</h1>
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
            <h2 className="h5 mb-3">로트 검색 및 필터</h2>

            <form className="row g-2 mb-3" onSubmit={handleProductSearch}>
              <div className="col-md-8">
                <label className="form-label" htmlFor="lot-product-id">
                  상품 ID
                </label>
                <input
                    className="form-control"
                    id="lot-product-id"
                    type="number"
                    min="1"
                    value={productId}
                    onChange={(event) => setProductId(event.target.value)}
                />
              </div>
              <div className="col-md-4 d-flex align-items-end">
                <button
                    className="btn btn-primary w-100"
                    type="submit"
                    disabled={loading}
                >
                  상품별 조회
                </button>
              </div>
            </form>

            <div className="mb-3">
              <label className="form-label" htmlFor="lot-quality-status">
                품질 상태
              </label>
              <select
                  className="form-select"
                  id="lot-quality-status"
                  value={qualityStatus}
                  onChange={handleQualityFilter}
                  disabled={loading}
              >
                <option value="">전체</option>
                <option value="AVAILABLE">사용 가능</option>
                <option value="BLOCKED">차단</option>
              </select>
            </div>

            <form className="row g-2" onSubmit={handleDateSearch}>
              <div className="col-md-4">
                <label className="form-label" htmlFor="lot-start-date">
                  만료 시작일
                </label>
                <input
                    className="form-control"
                    id="lot-start-date"
                    type="date"
                    value={startDate}
                    onChange={(event) => setStartDate(event.target.value)}
                />
              </div>
              <div className="col-md-4">
                <label className="form-label" htmlFor="lot-end-date">
                  만료 종료일
                </label>
                <input
                    className="form-control"
                    id="lot-end-date"
                    type="date"
                    value={endDate}
                    onChange={(event) => setEndDate(event.target.value)}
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
            <p className="text-center py-5">로트 목록을 불러오는 중입니다.</p>
        ) : lots.length === 0 ? (
            <div className="alert alert-info">
              검색 조건에 해당하는 로트가 없습니다.
            </div>
        ) : (
            <>
              <p className="text-secondary">조회 결과: {lots.length}건</p>
              <div className="table-responsive">
                <table className="table table-striped table-hover align-middle">
                  <thead>
                  <tr>
                    <th>로트 ID</th>
                    <th>상품 ID</th>
                    <th>로트 번호</th>
                    <th>제조일</th>
                    <th>유통기한</th>
                    <th>품질 상태</th>
                    <th>차단 사유</th>
                    <th>관리</th>
                  </tr>
                  </thead>
                  <tbody>
                  {lots.map((lot) => (
                      <tr key={lot.lot_id}>
                        <td>{lot.lot_id}</td>
                        <td>{lot.product_id}</td>
                        <td>{lot.lot_number}</td>
                        <td>{lot.manufactured_on || '-'}</td>
                        <td>{lot.expires_on}</td>
                        <td>{lot.quality_status}</td>
                        <td>{lot.block_reason || '-'}</td>
                        <td>
                          <div className="d-flex flex-wrap gap-1">
                            <Link
                                className="btn btn-sm btn-outline-primary"
                                to={`/lots/${lot.lot_id}`}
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

export default LotListPage
