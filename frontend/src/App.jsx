import { useState } from 'react'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import FarmCreatePage from './pages/farm/FarmCreatePage'
import FarmDeletePage from './pages/farm/FarmDeletePage'
import FarmDetailPage from './pages/farm/FarmDetailPage'
import FarmListPage from './pages/farm/FarmListPage'
import FarmUpdatePage from './pages/farm/FarmUpdatePage'
import LotCreatePage from './pages/lot/LotCreatePage'
import LotDeletePage from './pages/lot/LotDeletePage'
import LotDetailPage from './pages/lot/LotDetailPage'
import LotListPage from './pages/lot/LotListPage'
import LotUpdatePage from './pages/lot/LotUpdatePage'
import OrderCreatePage from './pages/order/OrderCreatePage'
import OrderDeletePage from './pages/order/OrderDeletePage'
import OrderDetailPage from './pages/order/OrderDetailPage'
import OrderListPage from './pages/order/OrderListPage'
import OrderUpdatePage from './pages/order/OrderUpdatePage'
import OrderItemCreatePage from './pages/orderitem/OrderItemCreatePage'
import OrderItemDeletePage from './pages/orderitem/OrderItemDeletePage'
import OrderItemDetailPage from './pages/orderitem/OrderItemDetailPage'
import OrderItemListPage from './pages/orderitem/OrderItemListPage'
import OrderItemUpdatePage from './pages/orderitem/OrderItemUpdatePage'
import ProductCreatePage from './pages/product/ProductCreatePage'
import ProductDeletePage from './pages/product/ProductDeletePage'
import ProductDetailPage from './pages/product/ProductDetailPage'
import ProductListPage from './pages/product/ProductListPage'
import ProductUpdatePage from './pages/product/ProductUpdatePage'
import ShipmentCreatePage from './pages/shipment/ShipmentCreatePage'
import ShipmentDeletePage from './pages/shipment/ShipmentDeletePage'
import ShipmentDetailPage from './pages/shipment/ShipmentDetailPage'
import ShipmentListPage from './pages/shipment/ShipmentListPage'
import ShipmentUpdatePage from './pages/shipment/ShipmentUpdatePage'
import ShipmentItemCreatePage from './pages/shipmentitem/ShipmentItemCreatePage'
import ShipmentItemDeletePage from './pages/shipmentitem/ShipmentItemDeletePage'
import ShipmentItemDetailPage from './pages/shipmentitem/ShipmentItemDetailPage'
import ShipmentItemListPage from './pages/shipmentitem/ShipmentItemListPage'
import ShipmentItemUpdatePage from './pages/shipmentitem/ShipmentItemUpdatePage'
import StockMovementCreatePage from './pages/stockmovement/StockMovementCreatePage'
import StockMovementDeletePage from './pages/stockmovement/StockMovementDeletePage'
import StockMovementDetailPage from './pages/stockmovement/StockMovementDetailPage'
import StockMovementListPage from './pages/stockmovement/StockMovementListPage'
import StockMovementUpdatePage from './pages/stockmovement/StockMovementUpdatePage'

const dashboardMenus = [
  {
    title: '상품 관리',
    description: '사료 상품과 공급 상태, 안전 재고 기준을 관리합니다.',
    icon: '▣',
    tone: 'blue',
    listPath: '/products',
    createPath: '/products/new',
    listLabel: '상품 조회',
    createLabel: '상품 등록',
  },
  {
    title: '농장 관리',
    description: '거래 농장의 기본 정보와 배송 조건을 확인합니다.',
    icon: '⌂',
    tone: 'green',
    listPath: '/farms',
    createPath: '/farms/new',
    listLabel: '농장 조회',
    createLabel: '농장 등록',
  },
  {
    title: '주문 관리',
    description: '농장별 주문 상태와 예상 배송 일정을 관리합니다.',
    icon: '≡',
    tone: 'purple',
    listPath: '/orders',
    createPath: '/orders/new',
    listLabel: '주문 조회',
    createLabel: '주문 등록',
  },
  {
    title: '주문 품목 관리',
    description: '주문에 포함된 상품과 주문 수량을 관리합니다.',
    icon: '✓',
    tone: 'violet',
    listPath: '/order-items',
    createPath: '/order-items/new',
    listLabel: '주문 품목 조회',
    createLabel: '품목 등록',
  },
  {
    title: '로트 관리',
    description: '제조일, 유통기한과 로트 품질 상태를 추적합니다.',
    icon: '◈',
    tone: 'orange',
    listPath: '/lots',
    createPath: '/lots/new',
    listLabel: '로트 조회',
    createLabel: '로트 등록',
  },
  {
    title: '출하 관리',
    description: '출하 진행 상태와 출하 완료 시각을 관리합니다.',
    icon: '▶',
    tone: 'cyan',
    listPath: '/shipments',
    createPath: '/shipments/new',
    listLabel: '출하 조회',
    createLabel: '출하 등록',
  },
  {
    title: '출하 품목 관리',
    description: '출하된 주문 품목과 사용 로트, 수량을 확인합니다.',
    icon: '⇄',
    tone: 'teal',
    listPath: '/shipment-items',
    createPath: '/shipment-items/new',
    listLabel: '출하 품목 조회',
    createLabel: '품목 등록',
  },
  {
    title: '재고 이동 관리',
    description: '로트별 입출고 내역과 현재 재고 흐름을 추적합니다.',
    icon: '±',
    tone: 'red',
    listPath: '/stock-movements',
    createPath: '/stock-movements/new',
    listLabel: '재고 이동 조회',
    createLabel: '이동 등록',
  },
]

function FloatingChat() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <section
        className={`floating-chat-panel${isOpen ? ' is-open' : ''}`}
        aria-hidden={!isOpen}
      >
        <header className="floating-chat-header">
          <strong>AI 에이전트</strong>
          <button
            type="button"
            className="floating-chat-close"
            onClick={() => setIsOpen(false)}
            aria-label="채팅창 닫기"
          >
            ×
          </button>
        </header>
        <iframe
          className="floating-chat-frame"
          src="http://localhost:8000/chat-test"
          title="사료 공급망 AI 에이전트"
        />
      </section>

      <button
        type="button"
        className="floating-chat-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? '채팅창 닫기' : 'AI 에이전트 열기'}
        aria-expanded={isOpen}
      >
        {isOpen ? '×' : 'AI'}
      </button>
    </>
  )
}

function Dashboard() {
  return (
    <main className="dashboard-shell">
      <section className="dashboard-hero">
        <div>
          <span className="dashboard-eyebrow">FEED MANAGEMENT</span>
          <h1>사료 관리 시스템</h1>
          <p>
            상품부터 주문, 출하, 재고까지 필요한 업무를 한곳에서
            관리하세요.
          </p>
        </div>
        <div className="dashboard-summary" aria-label="관리 현황 요약">
          <strong>8</strong>
          <span>관리 메뉴</span>
        </div>
      </section>

      <div className="dashboard-section-heading">
        <div>
          <h2>업무 바로가기</h2>
          <p>원하는 관리 영역을 선택해 바로 시작할 수 있습니다.</p>
        </div>
        <span className="dashboard-status">
          <span className="dashboard-status-dot" /> 시스템 정상
        </span>
      </div>

      <section className="dashboard-grid" aria-label="관리 메뉴">
        {dashboardMenus.map((menu) => (
          <article
            className={`dashboard-card dashboard-card--${menu.tone}`}
            key={menu.title}
          >
            <div className="dashboard-card-top">
              <span className="dashboard-icon" aria-hidden="true">
                {menu.icon}
              </span>
              <span className="dashboard-card-badge">관리</span>
            </div>
            <h3>{menu.title}</h3>
            <p>{menu.description}</p>
            <div className="dashboard-card-actions">
              <Link className="dashboard-primary-link" to={menu.listPath}>
                {menu.listLabel}
              </Link>
              <Link className="dashboard-secondary-link" to={menu.createPath}>
                {menu.createLabel}
              </Link>
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/products" element={<ProductListPage />} />
        <Route path="/farms" element={<FarmListPage />} />
        <Route path="/farms/new" element={<FarmCreatePage />} />
        <Route
          path="/farms/:farm_id/delete"
          element={<FarmDeletePage />}
        />
        <Route
          path="/farms/:farm_id/edit"
          element={<FarmUpdatePage />}
        />
        <Route path="/farms/:farm_id" element={<FarmDetailPage />} />
        <Route path="/lots" element={<LotListPage />} />
        <Route path="/lots/new" element={<LotCreatePage />} />
        <Route
          path="/lots/:lot_id/delete"
          element={<LotDeletePage />}
        />
        <Route
          path="/lots/:lot_id/edit"
          element={<LotUpdatePage />}
        />
        <Route path="/lots/:lot_id" element={<LotDetailPage />} />
        <Route path="/orders" element={<OrderListPage />} />
        <Route path="/orders/new" element={<OrderCreatePage />} />
        <Route
          path="/orders/:order_id/delete"
          element={<OrderDeletePage />}
        />
        <Route
          path="/orders/:order_id/edit"
          element={<OrderUpdatePage />}
        />
        <Route path="/orders/:order_id" element={<OrderDetailPage />} />
        <Route path="/order-items" element={<OrderItemListPage />} />
        <Route
          path="/order-items/new"
          element={<OrderItemCreatePage />}
        />
        <Route
          path="/order-items/:order_item_id/delete"
          element={<OrderItemDeletePage />}
        />
        <Route
          path="/order-items/:order_item_id/edit"
          element={<OrderItemUpdatePage />}
        />
        <Route
          path="/order-items/:order_item_id"
          element={<OrderItemDetailPage />}
        />
        <Route path="/products/new" element={<ProductCreatePage />} />
        <Route
          path="/products/:product_id/delete"
          element={<ProductDeletePage />}
        />
        <Route
          path="/products/:product_id/edit"
          element={<ProductUpdatePage />}
        />
        <Route
          path="/products/:product_id"
          element={<ProductDetailPage />}
        />
        <Route path="/shipments" element={<ShipmentListPage />} />
        <Route
          path="/shipments/new"
          element={<ShipmentCreatePage />}
        />
        <Route
          path="/shipments/:shipment_id/delete"
          element={<ShipmentDeletePage />}
        />
        <Route
          path="/shipments/:shipment_id/edit"
          element={<ShipmentUpdatePage />}
        />
        <Route
          path="/shipments/:shipment_id"
          element={<ShipmentDetailPage />}
        />
        <Route
          path="/stock-movements"
          element={<StockMovementListPage />}
        />
        <Route
          path="/stock-movements/new"
          element={<StockMovementCreatePage />}
        />
        <Route
          path="/stock-movements/:movement_id/delete"
          element={<StockMovementDeletePage />}
        />
        <Route
          path="/stock-movements/:movement_id/edit"
          element={<StockMovementUpdatePage />}
        />
        <Route
          path="/stock-movements/:movement_id"
          element={<StockMovementDetailPage />}
        />
        <Route
          path="/shipment-items"
          element={<ShipmentItemListPage />}
        />
        <Route
          path="/shipment-items/new"
          element={<ShipmentItemCreatePage />}
        />
        <Route
          path="/shipment-items/:shipment_item_id/delete"
          element={<ShipmentItemDeletePage />}
        />
        <Route
          path="/shipment-items/:shipment_item_id/edit"
          element={<ShipmentItemUpdatePage />}
        />
        <Route
          path="/shipment-items/:shipment_item_id"
          element={<ShipmentItemDetailPage />}
        />
      </Routes>
      <FloatingChat />
    </BrowserRouter>
  )
}

export default App
