
import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useParams } from 'react-router-dom'

function LotDetailPage() {
  const { lot_id } = useParams()
  const [lot, setLot] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    const fetchLot = async () => {
      try {
        const response = await axios.get(`/api/lots/${lot_id}`, {
          signal: controller.signal,
        })
        setLot(response.data)
      } catch (requestError) {
        if (!axios.isCancel(requestError)) {
          setError(
            requestError.response?.status === 404
              ? '로트를 찾을 수 없습니다.'
              : '로트 상세 정보를 불러오지 못했습니다.',
          )
        }
      } finally {
        setLoading(false)
      }
    }

    fetchLot()
    return () => controller.abort()
  }, [lot_id])

  if (loading) {
    return <p className="text-center py-5">로트 정보를 불러오는 중입니다.</p>
  }

  return (
    <main className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">로트 상세 조회</h1>
        <div className="d-flex gap-2">
          {lot && (
            <Link className="btn btn-primary" to={`/lots/${lot.lot_id}/edit`}>
              로트 수정
            </Link>
          )}
          {lot && (
            <Link className="btn btn-danger" to={`/lots/${lot.lot_id}/delete`}>
              로트 삭제
            </Link>
          )}
          <Link className="btn btn-outline-secondary" to="/lots">
            로트 목록
          </Link>
          <Link className="btn btn-secondary" to="/">
            메인 대시보드
          </Link>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {lot && (
        <div className="table-responsive">
          <table className="table table-bordered align-middle">
            <tbody>
              <tr><th className="table-light">로트 ID</th><td>{lot.lot_id}</td></tr>
              <tr><th className="table-light">상품 ID</th><td>{lot.product_id}</td></tr>
              <tr><th className="table-light">로트 번호</th><td>{lot.lot_number}</td></tr>
              <tr><th className="table-light">제조일</th><td>{lot.manufactured_on || '-'}</td></tr>
              <tr><th className="table-light">유통기한</th><td>{lot.expires_on}</td></tr>
              <tr><th className="table-light">품질 상태</th><td>{lot.quality_status}</td></tr>
              <tr><th className="table-light">품질 차단 사유</th><td>{lot.block_reason || '-'}</td></tr>
              <tr><th className="table-light">품질 상태 변경 시각</th><td>{lot.quality_status_changed_at}</td></tr>
              <tr><th className="table-light">생성 시각</th><td>{lot.created_at}</td></tr>
              <tr><th className="table-light">수정 시각</th><td>{lot.updated_at || '-'}</td></tr>
            </tbody>
          </table>
        </div>
      )}
    </main>
  )
}

export default LotDetailPage
