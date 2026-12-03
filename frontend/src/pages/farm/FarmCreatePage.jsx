
import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const initialForm = {
  business_id: '',
  farm_name: '',
  contact_number: '',
  address: '',
  delivery_lead_days: '0',
  is_active: 'Y',
}

function getLocalDateTime() {
  const now = new Date()
  const localTime = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
  return localTime.toISOString().slice(0, 19)
}

function FarmCreatePage() {
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    setError('')

    const farm = {
      farm_id: null,
      business_id: Number(form.business_id),
      farm_name: form.farm_name,
      contact_number: form.contact_number || null,
      address: form.address || null,
      delivery_lead_days: Number(form.delivery_lead_days),
      is_active: form.is_active,
      created_at: getLocalDateTime(),
      updated_at: null,
    }

    try {
      await axios.post('/api/farms', farm)
      navigate('/farms', {
        state: { successMessage: '농장이 등록되었습니다.' },
      })
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          '농장을 등록하지 못했습니다. 입력 내용을 확인해 주세요.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="mb-0">농장 등록</h1>
        <button
          className="btn btn-secondary"
          type="button"
          onClick={() => navigate('/')}
        >
          메인 대시보드
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <form className="row g-3" onSubmit={handleSubmit}>
        <div className="col-md-6">
          <label className="form-label" htmlFor="business_id">
            사업자 ID
          </label>
          <input
            className="form-control"
            id="business_id"
            name="business_id"
            type="number"
            min="1"
            value={form.business_id}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-6">
          <label className="form-label" htmlFor="farm_name">
            농장명
          </label>
          <input
            className="form-control"
            id="farm_name"
            name="farm_name"
            type="text"
            maxLength="100"
            value={form.farm_name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-md-6">
          <label className="form-label" htmlFor="contact_number">
            연락처
          </label>
          <input
            className="form-control"
            id="contact_number"
            name="contact_number"
            type="text"
            maxLength="30"
            value={form.contact_number}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-6">
          <label className="form-label" htmlFor="delivery_lead_days">
            배송 소요일
          </label>
          <input
            className="form-control"
            id="delivery_lead_days"
            name="delivery_lead_days"
            type="number"
            min="0"
            step="1"
            value={form.delivery_lead_days}
            onChange={handleChange}
            required
          />
        </div>

        <div className="col-12">
          <label className="form-label" htmlFor="address">
            주소
          </label>
          <input
            className="form-control"
            id="address"
            name="address"
            type="text"
            maxLength="255"
            value={form.address}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-6">
          <label className="form-label" htmlFor="is_active">
            활성 여부
          </label>
          <select
            className="form-select"
            id="is_active"
            name="is_active"
            value={form.is_active}
            onChange={handleChange}
            required
          >
            <option value="Y">Y</option>
            <option value="N">N</option>
          </select>
        </div>

        <div className="col-12 d-flex justify-content-end gap-2">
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
            {submitting ? '등록 중...' : '농장 등록'}
          </button>
        </div>
      </form>
    </main>
  )
}

export default FarmCreatePage
