import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useLocation, useNavigate } from 'react-router-dom'

function FarmListPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const [successMessage, setSuccessMessage] = useState(
    location.state?.successMessage || '',
  )
  const [farms, setFarms] = useState([])
  const [keyword, setKeyword] = useState('')
  const [businessId, setBusinessId] = useState('')
  const [activeOnly, setActiveOnly] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!successMessage) return undefined

    navigate(location.pathname, { replace: true, state: {} })
    const timer = window.setTimeout(() => setSuccessMessage(''), 3000)
    return () => window.clearTimeout(timer)
  }, [location.pathname, navigate, successMessage])

  const requestFarms = async (url, params = {}) => {
    setLoading(true)
    setError('')

    try {
      const response = await axios.get(url, { params })
      setFarms(response.data)
    } catch (requestError) {
      setError(
          requestError.response?.data?.message ||
          '농장 목록을 불러오지 못했습니다.',
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const controller = new AbortController()

    const fetchFarms = async () => {
      try {
        const response = await axios.get('/api/farms', {
          signal: controller.signal,
        })

        setFarms(response.data)
      } catch (requestError) {
        if (!axios.isCancel(requestError)) {
          setError('농장 목록을 불러오지 못했습니다.')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchFarms()

    return () => controller.abort()
  }, [])

  const handleKeywordSearch = async (event) => {
    event.preventDefault()

    const trimmedKeyword = keyword.trim()

    if (!trimmedKeyword) {
      setError('농장명을 입력해 주세요.')
      return
    }

    setBusinessId('')
    setActiveOnly(false)

    await requestFarms('/api/farms/search', {
      keyword: trimmedKeyword,
    })
  }

  const handleBusinessSearch = async (event) => {
    event.preventDefault()

    if (!businessId) {
      setError('사업자 ID를 입력해 주세요.')
      return
    }

    setKeyword('')
    setActiveOnly(false)

    await requestFarms('/api/farms/by-business', {
      businessId,
    })
  }

  const handleActiveFilter = async () => {
    setKeyword('')
    setBusinessId('')
    setActiveOnly(true)

    await requestFarms('/api/farms/active')
  }

  const handleReset = async () => {
    setKeyword('')
    setBusinessId('')
    setActiveOnly(false)

    await requestFarms('/api/farms')
  }

  return (
      <main className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="mb-0">농장 목록</h1>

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
            <h2 className="h5 mb-3">농장 검색 및 필터</h2>

            <form
                className="row g-2 mb-3"
                onSubmit={handleKeywordSearch}
            >
              <div className="col-md-8">
                <label
                    className="form-label"
                    htmlFor="farm-keyword"
                >
                  농장명
                </label>

                <input
                    className="form-control"
                    id="farm-keyword"
                    type="search"
                    value={keyword}
                    onChange={(event) =>
                        setKeyword(event.target.value)
                    }
                    placeholder="농장명을 입력하세요."
                />
              </div>

              <div className="col-md-4 d-flex align-items-end">
                <button
                    className="btn btn-primary w-100"
                    type="submit"
                    disabled={loading}
                >
                  농장명 검색
                </button>
              </div>
            </form>

            <form
                className="row g-2 mb-3"
                onSubmit={handleBusinessSearch}
            >
              <div className="col-md-8">
                <label
                    className="form-label"
                    htmlFor="business-id"
                >
                  사업자 ID
                </label>

                <input
                    className="form-control"
                    id="business-id"
                    type="number"
                    min="1"
                    value={businessId}
                    onChange={(event) =>
                        setBusinessId(event.target.value)
                    }
                    placeholder="사업자 ID"
                />
              </div>

              <div className="col-md-4 d-flex align-items-end">
                <button
                    className="btn btn-outline-primary w-100"
                    type="submit"
                    disabled={loading}
                >
                  사업자별 조회
                </button>
              </div>
            </form>

            <div className="d-flex flex-wrap gap-2">
              <button
                  className={
                    activeOnly
                        ? 'btn btn-success'
                        : 'btn btn-outline-success'
                  }
                  type="button"
                  onClick={handleActiveFilter}
                  disabled={loading}
              >
                활성 농장만 조회
              </button>

              <button
                  className="btn btn-outline-secondary"
                  type="button"
                  onClick={handleReset}
                  disabled={loading}
              >
                검색 조건 초기화
              </button>
            </div>
          </div>
        </section>

        {error && (
            <div className="alert alert-danger">
              {error}
            </div>
        )}

        {loading ? (
            <p className="text-center py-5">
              농장 목록을 불러오는 중입니다.
            </p>
        ) : farms.length === 0 ? (
            <div className="alert alert-info">
              검색 조건에 해당하는 농장이 없습니다.
            </div>
        ) : (
            <>
              <p className="text-secondary">
                조회 결과: {farms.length}건
              </p>

              <div className="table-responsive">
                <table className="table table-striped table-hover align-middle">
                  <thead>
                  <tr>
                    <th>농장 ID</th>
                    <th>사업자 ID</th>
                    <th>농장명</th>
                    <th>연락처</th>
                    <th>주소</th>
                    <th>배송 소요일</th>
                    <th>활성 여부</th>
                    <th>상세</th>
                  </tr>
                  </thead>

                  <tbody>
                  {farms.map((farm) => (
                      <tr key={farm.farm_id}>
                        <td>{farm.farm_id}</td>
                        <td>{farm.business_id}</td>
                        <td>{farm.farm_name}</td>
                        <td>{farm.contact_number || '-'}</td>
                        <td>{farm.address || '-'}</td>
                        <td>{farm.delivery_lead_days}</td>
                        <td>{farm.is_active}</td>
                        <td>
                          <Link
                              className="btn btn-sm btn-outline-primary"
                              to={`/farms/${farm.farm_id}`}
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

export default FarmListPage
