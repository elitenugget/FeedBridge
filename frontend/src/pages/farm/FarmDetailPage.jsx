
import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useParams } from 'react-router-dom'

function FarmDetailPage() {
  const { farm_id } = useParams()
  const [farm, setFarm] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    const fetchFarm = async () => {
      try {
        const response = await axios.get(`/api/farms/${farm_id}`, {
          signal: controller.signal,
        })
        setFarm(response.data)
      } catch (requestError) {
        if (!axios.isCancel(requestError)) {
          setError(
            requestError.response?.status === 404
              ? '농장을 찾을 수 없습니다.'
              : '농장 상세 정보를 불러오지 못했습니다.',
          )
        }
      } finally {
        setLoading(false)
      }
    }

    fetchFarm()
    return () => controller.abort()
  }, [farm_id])

  if (loading) {
    return <p className="text-center py-5">농장 정보를 불러오는 중입니다.</p>
  }

  return (
    <main className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">농장 상세 조회</h1>
        <div className="d-flex gap-2">
          {farm && (
            <Link className="btn btn-primary" to={`/farms/${farm.farm_id}/edit`}>
              농장 수정
            </Link>
          )}
          {farm && (
            <Link className="btn btn-danger" to={`/farms/${farm.farm_id}/delete`}>
              농장 삭제
            </Link>
          )}
          <Link className="btn btn-outline-secondary" to="/farms">
            농장 목록
          </Link>
          <Link className="btn btn-secondary" to="/">
            메인 대시보드
          </Link>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {farm && (
        <div className="table-responsive">
          <table className="table table-bordered align-middle">
            <tbody>
              <tr><th className="table-light">농장 ID</th><td>{farm.farm_id}</td></tr>
              <tr><th className="table-light">사업자 ID</th><td>{farm.business_id}</td></tr>
              <tr><th className="table-light">농장명</th><td>{farm.farm_name}</td></tr>
              <tr><th className="table-light">연락처</th><td>{farm.contact_number || '-'}</td></tr>
              <tr><th className="table-light">주소</th><td>{farm.address || '-'}</td></tr>
              <tr><th className="table-light">배송 소요일</th><td>{farm.delivery_lead_days}</td></tr>
              <tr><th className="table-light">활성 여부</th><td>{farm.is_active}</td></tr>
              <tr><th className="table-light">생성 시각</th><td>{farm.created_at}</td></tr>
              <tr><th className="table-light">수정 시각</th><td>{farm.updated_at || '-'}</td></tr>
            </tbody>
          </table>
        </div>
      )}
    </main>
  )
}

export default FarmDetailPage
