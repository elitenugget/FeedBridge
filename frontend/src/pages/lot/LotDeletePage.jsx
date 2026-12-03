import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

function LotDeletePage() {
  const { lot_id } = useParams()
  const navigate = useNavigate()
  const [lot, setLot] = useState(null)
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState(false)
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
              ? '삭제할 로트를 찾을 수 없습니다.'
              : '로트 정보를 불러오지 못했습니다.',
          )
        }
      } finally {
        setLoading(false)
      }
    }

    fetchLot()
    return () => controller.abort()
  }, [lot_id])

  const handleDelete = async () => {
    setDeleting(true)
    setError('')

    try {
      await axios.delete(`/api/lots/${lot_id}`)
      navigate('/lots', {
        state: { successMessage: '로트가 삭제되었습니다.' },
      })
    } catch (requestError) {
      setError(
        requestError.response?.status === 404
          ? '이미 삭제되었거나 존재하지 않는 로트입니다.'
          : '로트를 삭제하지 못했습니다.',
      )
      setDeleting(false)
    }
  }

  if (loading) {
    return <p className="text-center py-5">로트 정보를 불러오는 중입니다.</p>
  }

  return (
    <main className="container py-5">
      <div
        className="card border-danger shadow-sm mx-auto"
        style={{ maxWidth: '720px' }}
      >
        <div className="card-header bg-danger text-white">
          <h1 className="h4 mb-0">로트 삭제</h1>
        </div>

        <div className="card-body p-4">
          {error && <div className="alert alert-danger">{error}</div>}

          {lot && (
            <>
              <p className="mb-4">
                다음 로트를 삭제하시겠습니까? 삭제한 데이터는 복구할 수 없습니다.
              </p>

              <dl className="row mb-4">
                <dt className="col-sm-4">로트 ID</dt>
                <dd className="col-sm-8">{lot.lot_id}</dd>

                <dt className="col-sm-4">상품 ID</dt>
                <dd className="col-sm-8">{lot.product_id}</dd>

                <dt className="col-sm-4">로트 번호</dt>
                <dd className="col-sm-8">{lot.lot_number}</dd>

                <dt className="col-sm-4">제조일</dt>
                <dd className="col-sm-8">{lot.manufactured_on || '-'}</dd>

                <dt className="col-sm-4">유통기한</dt>
                <dd className="col-sm-8">{lot.expires_on}</dd>

                <dt className="col-sm-4">품질 상태</dt>
                <dd className="col-sm-8">{lot.quality_status}</dd>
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
                  {deleting ? '삭제 중...' : '로트 삭제'}
                </button>
              </div>
            </>
          )}

          {!lot && (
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

export default LotDeletePage
