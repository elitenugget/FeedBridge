import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

const initialForm = {
  shipment_status: 'DRAFT',
  shipped_at: '',
  created_at: '',
}

function getCurrentLocalDateTime() {
  const now = new Date()
  const localTime = new Date(now.getTime() - now.getTimezoneOffset() * 60000)

  return localTime.toISOString().slice(0, 19)
}

function toDateTimeLocal(dateTime) {
  if (!dateTime) {
    return ''
  }

  return dateTime.slice(0, 16)
}

function ShipmentUpdatePage() {
  const { shipment_id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [shipmentLoaded, setShipmentLoaded] = useState(false)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    const fetchShipment = async () => {
      try {
        const response = await axios.get(
          `/api/shipments/${shipment_id}`,
          {
            signal: controller.signal,
          },
        )

        setForm({
          shipment_status: response.data.shipment_status,
          shipped_at: toDateTimeLocal(response.data.shipped_at),
          created_at: response.data.created_at,
        })
        setShipmentLoaded(true)
      } catch (requestError) {
        if (!axios.isCancel(requestError)) {
          setError(
            requestError.response?.status === 404
              ? '수정할 출하 정보를 찾을 수 없습니다.'
              : '출하 정보를 불러오지 못했습니다.',
          )
        }
      } finally {
        setLoading(false)
      }
    }

    fetchShipment()

    return () => controller.abort()
  }, [shipment_id])

  const handleChange = (event) => {
    const { name, value } = event.target

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (
      form.shipment_status === 'CONFIRMED'
      && !form.shipped_at
    ) {
      setError('출하 상태가 확정이면 출하 일시를 입력해야 합니다.')
      return
    }

    const shipmentData = {
      shipment_id: Number(shipment_id),
      shipment_status: form.shipment_status,
      shipped_at: form.shipped_at || null,
      created_at: form.created_at,
      updated_at: getCurrentLocalDateTime(),
    }

    try {
      setSubmitting(true)

      await axios.put(
          `/api/shipments/${shipment_id}`,
          shipmentData,
      )

      navigate('/shipments', {
        state: { successMessage: '출하 정보가 수정되었습니다.' },
      })
    } catch (requestError) {
      setError(
        requestError.response?.status === 404
          ? '수정할 출하 정보를 찾을 수 없습니다.'
          : requestError.response?.data?.message
            || '출하 정보를 수정하지 못했습니다. 입력 내용을 확인해 주세요.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <p className="text-center py-5">출하 정보를 불러오는 중입니다.</p>
  }

  return (
    <main className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">출하 수정</h1>

        <button
          className="btn btn-secondary"
          type="button"
          onClick={() => navigate('/')}
        >
          메인 대시보드
        </button>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {shipmentLoaded && (
        <form className="card shadow-sm" onSubmit={handleSubmit}>
          <div className="card-body p-4">
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label" htmlFor="shipment_status">
                  출하 상태
                </label>

                <select
                  className="form-select"
                  id="shipment_status"
                  name="shipment_status"
                  value={form.shipment_status}
                  onChange={handleChange}
                  required
                >
                  <option value="DRAFT">DRAFT</option>
                  <option value="CONFIRMED">CONFIRMED</option>
                  <option value="CANCELLED">CANCELLED</option>
                </select>
              </div>

              <div className="col-md-6">
                <label className="form-label" htmlFor="shipped_at">
                  출하 일시
                </label>

                <input
                  className="form-control"
                  id="shipped_at"
                  name="shipped_at"
                  type="datetime-local"
                  value={form.shipped_at}
                  onChange={handleChange}
                  required={form.shipment_status === 'CONFIRMED'}
                />

                <div className="form-text">
                  출하 상태가 CONFIRMED이면 반드시 입력해야 합니다.
                </div>
              </div>
            </div>

            <div className="d-flex justify-content-end gap-2 mt-4">
              <button
                className="btn btn-outline-secondary"
                type="button"
                onClick={() => navigate('/')}
                disabled={submitting}
              >
                취소
              </button>

              <button
                className="btn btn-primary"
                type="submit"
                disabled={submitting}
              >
                {submitting ? '수정 중...' : '출하 수정'}
              </button>
            </div>
          </div>
        </form>
      )}
    </main>
  )
}

export default ShipmentUpdatePage
