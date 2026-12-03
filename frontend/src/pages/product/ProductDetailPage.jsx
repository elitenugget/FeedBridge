import { useEffect, useState } from 'react'
import axios from 'axios'

function ProductDetailPage({ product_id: productIdProp }) {
  const product_id =
    productIdProp ?? window.location.pathname.split('/').filter(Boolean).at(-1)

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    const fetchProduct = async () => {
      try {
        const response = await axios.get(`/api/products/${product_id}`, {
          signal: controller.signal,
        })
        setProduct(response.data)
      } catch (requestError) {
        if (!axios.isCancel(requestError)) {
          if (requestError.response?.status === 404) {
            setError('상품을 찾을 수 없습니다.')
          } else {
            setError('상품 상세 정보를 불러오지 못했습니다.')
          }
        }
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()

    return () => controller.abort()
  }, [product_id])

  if (loading) {
    return <p className="text-center py-5">상품 정보를 불러오는 중입니다.</p>
  }

  if (error) {
    return (
      <main className="container py-4">
        <div className="alert alert-danger">{error}</div>
        <a className="btn btn-secondary" href="/products">
          상품 목록
        </a>
      </main>
    )
  }

  if (!product) {
    return null
  }

  return (
    <main className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>상품 상세 조회</h1>
        <div className="d-flex gap-2">
          <a className="btn btn-primary" href={`/products/${product.product_id}/edit`}>
            상품 수정
          </a>
          <a className="btn btn-danger" href={`/products/${product.product_id}/delete`}>
            상품 삭제
          </a>
          <a className="btn btn-secondary" href="/products">
            상품 목록
          </a>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-bordered">
          <tbody>
            <tr>
              <th>상품 ID</th>
              <td>{product.product_id}</td>
            </tr>
            <tr>
              <th>사업자 ID</th>
              <td>{product.business_id}</td>
            </tr>
            <tr>
              <th>상품 코드</th>
              <td>{product.product_code}</td>
            </tr>
            <tr>
              <th>상품명</th>
              <td>{product.product_name}</td>
            </tr>
            <tr>
              <th>축종</th>
              <td>{product.livestock_type}</td>
            </tr>
            <tr>
              <th>사육 단계</th>
              <td>{product.feeding_stage}</td>
            </tr>
            <tr>
              <th>포장 중량(kg)</th>
              <td>{product.package_weight_kg}</td>
            </tr>
            <tr>
              <th>안전 재고(kg)</th>
              <td>{product.safety_stock_kg}</td>
            </tr>
            <tr>
              <th>공급 상태</th>
              <td>{product.supply_status}</td>
            </tr>
            <tr>
              <th>공급 차단 사유</th>
              <td>{product.supply_block_reason || '-'}</td>
            </tr>
            <tr>
              <th>공급 상태 변경 시각</th>
              <td>{product.supply_status_changed_at}</td>
            </tr>
            <tr>
              <th>활성 여부</th>
              <td>{product.is_active}</td>
            </tr>
            <tr>
              <th>생성 시각</th>
              <td>{product.created_at}</td>
            </tr>
            <tr>
              <th>수정 시각</th>
              <td>{product.updated_at || '-'}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>
  )
}

export default ProductDetailPage
