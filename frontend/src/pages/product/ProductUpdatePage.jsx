import { useEffect, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'

const initialForm = {
  business_id: '',
  product_code: '',
  product_name: '',
  livestock_type: '',
  feeding_stage: '',
  package_weight_kg: '',
  safety_stock_kg: '',
  supply_status: 'AVAILABLE',
  supply_block_reason: '',
  is_active: 'Y',
  created_at: '',
}

function getLocalDateTime() {
  const now = new Date()
  const localTime = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
  return localTime.toISOString().slice(0, 19)
}

function ProductUpdatePage() {
  const { product_id } = useParams()
  const navigate = useNavigate()
  const [form, setForm] = useState(initialForm)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    const fetchProduct = async () => {
      try {
        const response = await axios.get(`/api/products/${product_id}`, {
          signal: controller.signal,
        })
        setForm({
          business_id: response.data.business_id,
          product_code: response.data.product_code,
          product_name: response.data.product_name,
          livestock_type: response.data.livestock_type,
          feeding_stage: response.data.feeding_stage,
          package_weight_kg: response.data.package_weight_kg,
          safety_stock_kg: response.data.safety_stock_kg,
          supply_status: response.data.supply_status,
          supply_block_reason: response.data.supply_block_reason ?? '',
          is_active: response.data.is_active,
          created_at: response.data.created_at,
        })
      } catch (requestError) {
        if (!axios.isCancel(requestError)) {
          setError(
            requestError.response?.status === 404
              ? '수정할 상품을 찾을 수 없습니다.'
              : '상품 정보를 불러오지 못했습니다.',
          )
        }
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
    return () => controller.abort()
  }, [product_id])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((previousForm) => ({ ...previousForm, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    setError('')

    const currentTime = getLocalDateTime()
    const product = {
      product_id: Number(product_id),
      business_id: Number(form.business_id),
      product_code: form.product_code,
      product_name: form.product_name,
      livestock_type: form.livestock_type,
      feeding_stage: form.feeding_stage,
      package_weight_kg: Number(form.package_weight_kg),
      safety_stock_kg: Number(form.safety_stock_kg),
      supply_status: form.supply_status,
      supply_block_reason:
        form.supply_status === 'BLOCKED' ? form.supply_block_reason : null,
      supply_status_changed_at: currentTime,
      is_active: form.is_active,
      created_at: form.created_at,
      updated_at: currentTime,
    }

    try {
      await axios.put(`/api/products/${product_id}`, product)
      navigate('/products', {
        state: { successMessage: '상품 정보가 수정되었습니다.' },
      })
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          '상품을 수정하지 못했습니다. 입력 내용을 확인해 주세요.',
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <p className="text-center py-5">상품 정보를 불러오는 중입니다.</p>
  }

  return (
    <main className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>상품 수정</h1>
        <button className="btn btn-secondary" type="button" onClick={() => navigate('/')}>
          메인 페이지
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {!error && (
        <form className="row g-3" onSubmit={handleSubmit}>
          <div className="col-md-6">
            <label className="form-label" htmlFor="business_id">사업자 ID</label>
            <input className="form-control" id="business_id" name="business_id" type="number" min="1" value={form.business_id} onChange={handleChange} required />
          </div>
          <div className="col-md-6">
            <label className="form-label" htmlFor="product_code">상품 코드</label>
            <input className="form-control" id="product_code" name="product_code" maxLength="30" value={form.product_code} onChange={handleChange} required />
          </div>
          <div className="col-12">
            <label className="form-label" htmlFor="product_name">상품명</label>
            <input className="form-control" id="product_name" name="product_name" maxLength="100" value={form.product_name} onChange={handleChange} required />
          </div>
          <div className="col-md-6">
            <label className="form-label" htmlFor="livestock_type">축종</label>
            <input className="form-control" id="livestock_type" name="livestock_type" maxLength="30" value={form.livestock_type} onChange={handleChange} required />
          </div>
          <div className="col-md-6">
            <label className="form-label" htmlFor="feeding_stage">사육 단계</label>
            <input className="form-control" id="feeding_stage" name="feeding_stage" maxLength="30" value={form.feeding_stage} onChange={handleChange} required />
          </div>
          <div className="col-md-6">
            <label className="form-label" htmlFor="package_weight_kg">포장 중량(kg)</label>
            <input className="form-control" id="package_weight_kg" name="package_weight_kg" type="number" min="0.01" step="0.01" value={form.package_weight_kg} onChange={handleChange} required />
          </div>
          <div className="col-md-6">
            <label className="form-label" htmlFor="safety_stock_kg">안전 재고(kg)</label>
            <input className="form-control" id="safety_stock_kg" name="safety_stock_kg" type="number" min="0" step="0.01" value={form.safety_stock_kg} onChange={handleChange} required />
          </div>
          <div className="col-md-6">
            <label className="form-label" htmlFor="supply_status">공급 상태</label>
            <select className="form-select" id="supply_status" name="supply_status" value={form.supply_status} onChange={handleChange} required>
              <option value="AVAILABLE">AVAILABLE</option>
              <option value="BLOCKED">BLOCKED</option>
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label" htmlFor="is_active">활성 여부</label>
            <select className="form-select" id="is_active" name="is_active" value={form.is_active} onChange={handleChange} required>
              <option value="Y">Y</option>
              <option value="N">N</option>
            </select>
          </div>

          {form.supply_status === 'BLOCKED' && (
            <div className="col-12">
              <label className="form-label" htmlFor="supply_block_reason">공급 차단 사유</label>
              <textarea className="form-control" id="supply_block_reason" name="supply_block_reason" maxLength="255" rows="3" value={form.supply_block_reason} onChange={handleChange} required />
            </div>
          )}

          <div className="col-12 d-flex justify-content-end gap-2">
            <button className="btn btn-outline-secondary" type="button" onClick={() => navigate('/')} disabled={submitting}>취소</button>
            <button className="btn btn-primary" type="submit" disabled={submitting}>
              {submitting ? '수정 중...' : '상품 수정'}
            </button>
          </div>
        </form>
      )}
    </main>
  )
}

export default ProductUpdatePage
