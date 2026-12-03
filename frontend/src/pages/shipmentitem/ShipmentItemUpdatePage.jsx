import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

const initialForm = {
  shipment_id: '',
  order_item_id: '',
  lot_id: '',
  shipped_qty_kg: '',
  movement_id: '',
}

function ShipmentItemUpdatePage() {
  const { shipment_item_id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [shipmentItemLoaded, setShipmentItemLoaded] = useState(false)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    const fetchShipmentItem = async () => {
      try {
        const response = await axios.get(
          `/api/shipment-items/${shipment_item_id}`,
          {
            signal: controller.signal,
          },
        )

        setForm({
          shipment_id: response.data.shipment_id,
          order_item_id: response.data.order_item_id,
          lot_id: response.data.lot_id,
          shipped_qty_kg: response.data.shipped_qty_kg,
          movement_id: response.data.movement_id ?? '',
        })
        setShipmentItemLoaded(true)
      } catch (requestError) {
        if (!axios.isCancel(requestError)) {
          setError(
            requestError.response?.status === 404
              ? '수정할 출하 품목을 찾을 수 없습니다.'
              : '출하 품목 정보를 불러오지 못했습니다.',
          )
        }
      } finally {
        setLoading(false)
      }
    }

    fetchShipmentItem()

    return () => controller.abort()
  }, [shipment_item_id])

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

    const shippedQuantity = Number(form.shipped_qty_kg)

    if (shippedQuantity <= 0) {
      setError('출하 수량은 0보다 커야 합니다.')
      return
    }

    const shipmentItemData = {
      shipment_item_id: Number(shipment_item_id),
      shipment_id: Number(form.shipment_id),
      order_item_id: Number(form.order_item_id),
      lot_id: Number(form.lot_id),
      shipped_qty_kg: shippedQuantity,
      movement_id: form.movement_id
        ? Number(form.movement_id)
        : null,
    }

    try {
      setSubmitting(true)

      await axios.put(
          `/api/shipment-items/${shipment_item_id}`,
          shipmentItemData,
      )

      navigate('/shipment-items', {
        state: { successMessage: '출하 품목이 수정되었습니다.' },
      })
    } catch (requestError) {
      setError(
        requestError.response?.status === 404
          ? '수정할 출하 품목을 찾을 수 없습니다.'
          : requestError.response?.data?.message
            || '출하 품목을 수정하지 못했습니다. 참조 ID와 입력 내용을 확인해 주세요.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <p className="text-center py-5">
        출하 품목 정보를 불러오는 중입니다.
      </p>
    )
  }

  return (
    <main className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">출하 품목 수정</h1>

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

      {shipmentItemLoaded && (
        <form className="card shadow-sm" onSubmit={handleSubmit}>
          <div className="card-body p-4">
            <div className="row g-3">
              <div className="col-md-6">
                <label className="form-label" htmlFor="shipment_id">
                  출하 ID
                </label>

                <input
                  className="form-control"
                  id="shipment_id"
                  name="shipment_id"
                  type="number"
                  min="1"
                  step="1"
                  value={form.shipment_id}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label
                  className="form-label"
                  htmlFor="order_item_id"
                >
                  주문 품목 ID
                </label>

                <input
                  className="form-control"
                  id="order_item_id"
                  name="order_item_id"
                  type="number"
                  min="1"
                  step="1"
                  value={form.order_item_id}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label" htmlFor="lot_id">
                  로트 ID
                </label>

                <input
                  className="form-control"
                  id="lot_id"
                  name="lot_id"
                  type="number"
                  min="1"
                  step="1"
                  value={form.lot_id}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label
                  className="form-label"
                  htmlFor="shipped_qty_kg"
                >
                  출하 수량(kg)
                </label>

                <input
                  className="form-control"
                  id="shipped_qty_kg"
                  name="shipped_qty_kg"
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={form.shipped_qty_kg}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <label className="form-label" htmlFor="movement_id">
                  재고 이동 ID
                </label>

                <input
                  className="form-control"
                  id="movement_id"
                  name="movement_id"
                  type="number"
                  min="1"
                  step="1"
                  value={form.movement_id}
                  onChange={handleChange}
                />

                <div className="form-text">
                  연결된 재고 이동이 없다면 비워둘 수 있습니다.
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
                {submitting ? '수정 중...' : '출하 품목 수정'}
              </button>
            </div>
          </div>
        </form>
      )}
    </main>
  )
}

export default ShipmentItemUpdatePage
