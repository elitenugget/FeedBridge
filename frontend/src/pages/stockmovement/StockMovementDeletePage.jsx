import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

function formatDateTime(dateTime) {
  if (!dateTime) {
    return '-'
  }

  return new Date(dateTime).toLocaleString('ko-KR')
}

function StockMovementDeletePage() {
  const { movement_id } = useParams()
  const navigate = useNavigate()
  const [stockMovement, setStockMovement] = useState(null)
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(false)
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
              ? '삭제할 재고 이동 정보를 찾을 수 없습니다.'
              : '재고 이동 정보를 불러오지 못했습니다.',
          )
        }
      } finally {
        setLoading(false)
      }
    }

    fetchStockMovement()

    return () => controller.abort()
  }, [movement_id])

  const handleDelete = async () => {
    setDeleting(true)
    setError('')

    try {
      await axios.delete(
          `/api/stock-movements/${movement_id}`,
      )

      navigate('/stock-movements', {
        state: { successMessage: '재고 이동이 삭제되었습니다.' },
      })
    } catch (requestError) {
      setError(
        requestError.response?.status === 404
          ? '이미 삭제되었거나 존재하지 않는 재고 이동 정보입니다.'
          : requestError.response?.data?.message
            || '재고 이동 정보를 삭제하지 못했습니다.',
      )
      setDeleting(false)
    }
  }

  if (loading) {
    return (
      <p className="text-center py-5">
        재고 이동 정보를 불러오는 중입니다.
      </p>
    )
  }

  return (
    <main className="container py-5">
      <div
        className="card border-danger shadow-sm mx-auto"
        style={{ maxWidth: '720px' }}
      >
        <div className="card-header bg-danger text-white">
          <h1 className="h4 mb-0">재고 이동 삭제</h1>
        </div>

        <div className="card-body p-4">
          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          {stockMovement && (
            <>
              <div className="alert alert-warning">
                재고 이동 내역을 삭제하면 재고 계산 결과에 영향을 줄 수 있습니다.
              </div>

              <p className="mb-4">
                다음 재고 이동 정보를 삭제하시겠습니까? 삭제한 데이터는 복구할 수 없습니다.
              </p>

              <div className="table-responsive mb-4">
                <table className="table table-bordered align-middle mb-0">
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
                      <th className="table-light">재고 변경 사유</th>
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

              <div className="d-flex justify-content-end gap-2">
                <button
                  className="btn btn-outline-secondary"
                  type="button"
                  onClick={() => navigate('/')}
                  disabled={deleting}
                >
                  취소
                </button>

                <button
                  className="btn btn-danger"
                  type="button"
                  onClick={handleDelete}
                  disabled={deleting}
                >
                  {deleting ? '삭제 중...' : '재고 이동 삭제'}
                </button>
              </div>
            </>
          )}

          {!stockMovement && (
            <button
              className="btn btn-secondary"
              type="button"
              onClick={() => navigate('/')}
            >
              메인 대시보드
            </button>
          )}
        </div>
      </div>
    </main>
  )
}

export default StockMovementDeletePage
