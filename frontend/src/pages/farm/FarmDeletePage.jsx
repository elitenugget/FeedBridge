import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

function FarmDeletePage() {
  const { farm_id } = useParams()
  const navigate = useNavigate()
  const [farm, setFarm] = useState(null)
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(false)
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
              ? '삭제할 농장을 찾을 수 없습니다.'
              : '농장 정보를 불러오지 못했습니다.',
          )
        }
      } finally {
        setLoading(false)
      }
    }

    fetchFarm()
    return () => controller.abort()
  }, [farm_id])

  const handleDelete = async () => {
    setDeleting(true)
    setError('')

    try {
      await axios.delete(`/api/farms/${farm_id}`)
      navigate('/farms', {
        state: { successMessage: '농장이 삭제되었습니다.' },
      })
    } catch (requestError) {
      setError(
        requestError.response?.status === 404
          ? '이미 삭제되었거나 존재하지 않는 농장입니다.'
          : '농장을 삭제하지 못했습니다.',
      )
      setDeleting(false)
    }
  }

  if (loading) {
    return <p className="text-center py-5">농장 정보를 불러오는 중입니다.</p>
  }

  return (
    <main className="container py-5">
      <div
        className="card border-danger shadow-sm mx-auto"
        style={{ maxWidth: '720px' }}
      >
        <div className="card-header bg-danger text-white">
          <h1 className="h4 mb-0">농장 삭제</h1>
        </div>

        <div className="card-body p-4">
          {error && <div className="alert alert-danger">{error}</div>}

          {farm && (
            <>
              <p className="mb-4">
                다음 농장을 삭제하시겠습니까? 삭제한 데이터는 복구할 수 없습니다.
              </p>

              <dl className="row mb-4">
                <dt className="col-sm-4">농장 ID</dt>
                <dd className="col-sm-8">{farm.farm_id}</dd>

                <dt className="col-sm-4">사업자 ID</dt>
                <dd className="col-sm-8">{farm.business_id}</dd>

                <dt className="col-sm-4">농장명</dt>
                <dd className="col-sm-8">{farm.farm_name}</dd>

                <dt className="col-sm-4">연락처</dt>
                <dd className="col-sm-8">{farm.contact_number || '-'}</dd>

                <dt className="col-sm-4">주소</dt>
                <dd className="col-sm-8">{farm.address || '-'}</dd>

                <dt className="col-sm-4">활성 여부</dt>
                <dd className="col-sm-8">{farm.is_active}</dd>
              </dl>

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
                  {deleting ? '삭제 중...' : '농장 삭제'}
                </button>
              </div>
            </>
          )}

          {!farm && (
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

export default FarmDeletePage
