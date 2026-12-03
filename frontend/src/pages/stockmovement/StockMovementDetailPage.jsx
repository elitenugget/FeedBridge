import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useParams } from 'react-router-dom'

function StockMovementDetailPage() {
  const { movement_id } = useParams()
  const [stockMovement, setStockMovement] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    const fetchStockMovement = async () => {
      try {
        const response = await axios.get(
          `/api/stock-movements/${movement_id}`,
          {
            signal: controller.signal,
          },
        )

        setStockMovement(response.data)
      } catch (requestError) {
        if (!axios.isCancel(requestError)) {
          setError(
            requestError.response?.status === 404
              ? '재고 이동 정보를 찾을 수 없습니다.'
              : '재고 이동 상세 정보를 불러오지 못했습니다.',
          )
        }
      } finally {
        setLoading(false)
      }
    }

    fetchStockMovement()

    return () => controller.abort()
  }, [movement_id])

  const formatDateTime = (dateTime) => {
    if (!dateTime) {
      return '-'
    }

    return new Date(dateTime).toLocaleString('ko-KR')
  }

  if (loading) {
    return (
      <p className="text-center py-5">
        재고 이동 정보를 불러오는 중입니다.
      </p>
    )
  }

  return (
    <main className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">재고 이동 상세 조회</h1>

        <div className="d-flex gap-2">
          {stockMovement && (
            <Link
              className="btn btn-primary"
              to={`/stock-movements/${stockMovement.movement_id}/edit`}
            >
              재고 이동 수정
            </Link>
          )}

          {stockMovement && (
            <Link
              className="btn btn-danger"
              to={`/stock-movements/${stockMovement.movement_id}/delete`}
            >
              재고 이동 삭제
            </Link>
          )}

          <Link
            className="btn btn-outline-secondary"
            to="/stock-movements"
          >
            재고 이동 목록
          </Link>

          <Link className="btn btn-secondary" to="/">
            메인 대시보드
          </Link>
        </div>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {stockMovement && (
        <div className="table-responsive">
          <table className="table table-bordered align-middle">
            <tbody>
              <tr>
                <th className="table-light">재고 이동 ID</th>
                <td>{stockMovement.movement_id}</td>
              </tr>
              <tr>
                <th className="table-light">로트 ID</th>
                <td>{stockMovement.lot_id}</td>
              </tr>
              <tr>
                <th className="table-light">재고 증감 수량(kg)</th>
                <td>{stockMovement.quantity_delta_kg}</td>
              </tr>
              <tr>
                <th className="table-light">중복 처리 방지 키</th>
                <td>{stockMovement.idempotency_key}</td>
              </tr>
              <tr>
                <th className="table-light">변경 사유</th>
                <td>{stockMovement.reason || '-'}</td>
              </tr>
              <tr>
                <th className="table-light">발생 일시</th>
                <td>
                  {formatDateTime(stockMovement.occurred_at)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </main>
  )
}

export default StockMovementDetailPage
