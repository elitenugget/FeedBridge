import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useLocation, useNavigate } from 'react-router-dom'

function ProductListPage() {
  const location = useLocation()
  const navigate = useNavigate()
  const [successMessage, setSuccessMessage] = useState(
    location.state?.successMessage || '',
  )
  const [products, setProducts] = useState([])
  const [keyword, setKeyword] = useState('')
  const [isActive, setIsActive] = useState('')
  const [supplyStatus, setSupplyStatus] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!successMessage) return undefined

    navigate(location.pathname, { replace: true, state: {} })
    const timer = window.setTimeout(() => setSuccessMessage(''), 3000)
    return () => window.clearTimeout(timer)
  }, [location.pathname, navigate, successMessage])

  const requestProducts = async (url, params = {}) => {
    setLoading(true)
    setError('')

    try {
      const response = await axios.get(url, { params })
      setProducts(response.data)
    } catch (requestError) {
      setError(
          requestError.response?.data?.message ||
          '상품 목록을 불러오지 못했습니다.',
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const controller = new AbortController()

    const fetchProducts = async () => {
      try {
        const response = await axios.get('/api/products', {
          signal: controller.signal,
        })

        setProducts(response.data)
      } catch (requestError) {
        if (!axios.isCancel(requestError)) {
          setError('상품 목록을 불러오지 못했습니다.')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()

    return () => controller.abort()
  }, [])

  const handleKeywordSearch = async (event) => {
    event.preventDefault()

    const trimmedKeyword = keyword.trim()

    if (!trimmedKeyword) {
      setError('검색어를 입력해 주세요.')
      return
    }

    await requestProducts('/api/products/search', {
      keyword: trimmedKeyword,
    })
  }

  const handleActiveFilter = async (event) => {
    const value = event.target.value

    setIsActive(value)
    setSupplyStatus('')

    if (!value) {
      await requestProducts('/api/products')
      return
    }

    await requestProducts('/api/products/active', {
      isActive: value,
    })
  }

  const handleSupplyStatusFilter = async (event) => {
    const value = event.target.value

    setSupplyStatus(value)
    setIsActive('')

    if (!value) {
      await requestProducts('/api/products')
      return
    }

    await requestProducts('/api/products/supply-status', {
      status: value,
    })
  }

  const handleReset = async () => {
    setKeyword('')
    setIsActive('')
    setSupplyStatus('')

    await requestProducts('/api/products')
  }

  return (
      <main className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1 className="mb-0">상품 목록</h1>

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
            <h2 className="h5 mb-3">상품 검색 및 필터</h2>

            <form
                className="row g-2 mb-3"
                onSubmit={handleKeywordSearch}
            >
              <div className="col-md-8">
                <label
                    className="form-label"
                    htmlFor="product-keyword"
                >
                  상품명 또는 상품 코드
                </label>

                <input
                    className="form-control"
                    id="product-keyword"
                    type="search"
                    value={keyword}
                    onChange={(event) =>
                        setKeyword(event.target.value)
                    }
                    placeholder="상품명 또는 상품 코드"
                />
              </div>

              <div className="col-md-4 d-flex align-items-end">
                <button
                    className="btn btn-primary w-100"
                    type="submit"
                    disabled={loading}
                >
                  검색
                </button>
              </div>
            </form>

            <div className="row g-2">
              <div className="col-md-4">
                <label
                    className="form-label"
                    htmlFor="active-filter"
                >
                  활성 여부
                </label>

                <select
                    className="form-select"
                    id="active-filter"
                    value={isActive}
                    onChange={handleActiveFilter}
                    disabled={loading}
                >
                  <option value="">전체</option>
                  <option value="Y">활성</option>
                  <option value="N">비활성</option>
                </select>
              </div>

              <div className="col-md-4">
                <label
                    className="form-label"
                    htmlFor="supply-filter"
                >
                  공급 상태
                </label>

                <select
                    className="form-select"
                    id="supply-filter"
                    value={supplyStatus}
                    onChange={handleSupplyStatusFilter}
                    disabled={loading}
                >
                  <option value="">전체</option>
                  <option value="AVAILABLE">공급 가능</option>
                  <option value="BLOCKED">공급 차단</option>
                </select>
              </div>

              <div className="col-md-4 d-flex align-items-end">
                <button
                    className="btn btn-outline-secondary w-100"
                    type="button"
                    onClick={handleReset}
                    disabled={loading}
                >
                  검색 조건 초기화
                </button>
              </div>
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
              상품 목록을 불러오는 중입니다.
            </p>
        ) : products.length === 0 ? (
            <div className="alert alert-info">
              검색 조건에 해당하는 상품이 없습니다.
            </div>
        ) : (
            <>
              <p className="text-secondary">
                조회 결과: {products.length}건
              </p>

              <div className="table-responsive">
                <table className="table table-striped table-hover align-middle">
                  <thead>
                  <tr>
                    <th>상품 ID</th>
                    <th>상품 코드</th>
                    <th>상품명</th>
                    <th>축종</th>
                    <th>사육 단계</th>
                    <th>포장 중량(kg)</th>
                    <th>안전 재고(kg)</th>
                    <th>공급 상태</th>
                    <th>활성 여부</th>
                    <th>상세</th>
                  </tr>
                  </thead>

                  <tbody>
                  {products.map((product) => (
                      <tr key={product.product_id}>
                        <td>{product.product_id}</td>
                        <td>{product.product_code}</td>
                        <td>{product.product_name}</td>
                        <td>{product.livestock_type}</td>
                        <td>{product.feeding_stage}</td>
                        <td>{product.package_weight_kg}</td>
                        <td>{product.safety_stock_kg}</td>
                        <td>{product.supply_status}</td>
                        <td>{product.is_active}</td>
                        <td>
                          <Link
                              className="btn btn-sm btn-outline-primary"
                              to={`/products/${product.product_id}`}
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

export default ProductListPage
