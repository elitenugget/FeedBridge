# 담당 테이블 데이터 흐름도(DFD)

## 적용 범위

이 문서는 담당 테이블 8개의 React 화면부터 Oracle Database까지의 데이터 흐름을 정의한다.

1. `products`
2. `farms`
3. `lots`
4. `stock_movements`
5. `orders`
6. `order_items`
7. `shipments`
8. `shipment_items`

각 기능은 화면 진입용 `ReactController`, REST API용 `Controller`, `Service`, `Repository`, `Entity`, 단일 `Dto`로 구성한다. React 폼, JSON 및 DB 컬럼명은 동일한 `snake_case`를 사용한다. Java 필드는 `camelCase`를 사용하고 JPA/Jackson 매핑으로 원래 이름을 유지한다.

## 공통 데이터 흐름

```mermaid
flowchart LR
    U[사용자]
    RC[React 화면 진입 Controller]
    UI[React 화면]
    AC[REST Controller]
    S[Service]
    R[Repository]
    DB[(Oracle Database)]

    U -->|화면 요청| RC
    RC -->|React 진입점| UI
    U -->|조회·등록·수정·삭제| UI
    UI -->|JSON REST 요청| AC
    AC -->|Dto| S
    S -->|Entity 처리| R
    R -->|JPA SQL| DB
    DB -->|조회 결과| R
    R -->|Entity| S
    S -->|Dto| AC
    AC -->|JSON 응답| UI
    UI -->|결과 표시| U
```

## TABLE 03 `products` DFD

```mermaid
flowchart LR
    U[사용자]
    RC[ProductReactController]
    UI[Product 화면<br/>ProductForm · ProductTable]
    C[ProductController<br/>/api/products]
    S[ProductService]
    R[ProductRepository]
    D[(products)]
    B[(businesses)]

    U -->|/products 화면 요청| RC
    RC -->|React 진입점| UI
    U -->|상품 CRUD 입력| UI
    UI -->|product JSON| C
    C -->|ProductDto| S
    S -->|사업자 및 상품 규칙 검증| B
    S -->|Product Entity| R
    R -->|등록·조회·수정·비활성화| D
    D -->|상품 데이터| R
    R -->|Product Entity| S
    S -->|ProductDto| C
    C -->|JSON 응답| UI
    UI -->|처리 결과| U
```

주요 데이터는 `product_id`, `business_id`, `product_code`, `product_name`, `livestock_type`, `feeding_stage`, `package_weight_kg`, `safety_stock_kg`, `supply_status`, `supply_block_reason`, `supply_status_changed_at`, `is_active`, `created_at`, `updated_at`이다.

## TABLE 05 `farms` DFD

```mermaid
flowchart LR
    U[사용자]
    RC[FarmReactController]
    UI[Farm 화면<br/>FarmForm · FarmTable]
    C[FarmController<br/>/api/farms]
    S[FarmService]
    R[FarmRepository]
    D[(farms)]
    B[(businesses)]

    U -->|/farms 화면 요청| RC
    RC -->|React 진입점| UI
    U -->|농가 CRUD 입력| UI
    UI -->|farm JSON| C
    C -->|FarmDto| S
    S -->|사업자 및 납품 소요일 검증| B
    S -->|Farm Entity| R
    R -->|등록·조회·수정·비활성화| D
    D -->|농가 데이터| R
    R -->|Farm Entity| S
    S -->|FarmDto| C
    C -->|JSON 응답| UI
    UI -->|처리 결과| U
```

주요 데이터는 `farm_id`, `business_id`, `farm_name`, `contact_number`, `address`, `delivery_lead_days`, `is_active`, `created_at`, `updated_at`이다.

## TABLE 14 `lots` DFD

```mermaid
flowchart LR
    U[사용자]
    RC[LotReactController]
    UI[Lot 화면<br/>LotForm · LotTable]
    C[LotController<br/>/api/lots]
    S[LotService]
    R[LotRepository]
    D[(lots)]
    P[(products)]

    U -->|/lots 화면 요청| RC
    RC -->|React 진입점| UI
    U -->|LOT CRUD 입력| UI
    UI -->|lot JSON| C
    C -->|LotDto| S
    S -->|상품·날짜·품질 상태 검증| P
    S -->|Lot Entity| R
    R -->|등록·조회·수정| D
    D -->|LOT 데이터| R
    R -->|Lot Entity| S
    S -->|LotDto| C
    C -->|JSON 응답| UI
    UI -->|처리 결과| U
```

주요 데이터는 `lot_id`, `product_id`, `lot_number`, `manufactured_on`, `expires_on`, `quality_status`, `block_reason`, `quality_status_changed_at`, `created_at`, `updated_at`이다.

## TABLE 15 `stock_movements` DFD

```mermaid
flowchart LR
    U[사용자 또는 입출고 업무]
    RC[StockMovementReactController]
    UI[StockMovement 화면<br/>StockMovementForm · StockMovementTable]
    C[StockMovementController<br/>/api/stock-movements]
    S[StockMovementService]
    R[StockMovementRepository]
    D[(stock_movements)]
    L[(lots)]

    U -->|/stock-movements 화면 요청| RC
    RC -->|React 진입점| UI
    U -->|조회 또는 재고 조정 요청| UI
    UI -->|stock_movement JSON| C
    C -->|StockMovementDto| S
    S -->|LOT 잠금·재고 합계·중복 키 검증| L
    S -->|StockMovement Entity| R
    R -->|원장 생성 또는 조회| D
    D -->|재고 원장 데이터| R
    R -->|StockMovement Entity| S
    S -->|StockMovementDto| C
    C -->|JSON 응답| UI
    UI -->|처리 결과| U
```

주요 데이터는 `movement_id`, `lot_id`, `quantity_delta_kg`, `idempotency_key`, `reason`, `occurred_at`이다. 재고 원장은 일반 수정·삭제를 허용하지 않으며, 잘못된 변경은 후속 보정 원장으로 처리한다.

## TABLE 16 `orders` DFD

```mermaid
flowchart LR
    U[사용자]
    RC[OrderReactController]
    UI[Order 화면<br/>OrderForm · OrderTable]
    C[OrderController<br/>/api/orders]
    S[OrderService]
    R[OrderRepository]
    D[(orders)]
    F[(farms)]

    U -->|/orders 화면 요청| RC
    RC -->|React 진입점| UI
    U -->|주문 CRUD·확정 요청| UI
    UI -->|order JSON| C
    C -->|OrderDto| S
    S -->|농가·상태·납품일 검증| F
    S -->|Order Entity| R
    R -->|등록·조회·수정·취소| D
    D -->|주문 데이터| R
    R -->|Order Entity| S
    S -->|OrderDto| C
    C -->|JSON 응답| UI
    UI -->|처리 결과| U
```

주요 데이터는 `order_id`, `farm_id`, `ordered_at`, `expected_delivery_date`, `order_status`, `data_source`, `created_at`, `updated_at`이다. 상세 수정·삭제는 미확정 주문에만 허용한다.

## TABLE 17 `order_items` DFD

```mermaid
flowchart LR
    U[사용자]
    RC[OrderItemReactController]
    UI[OrderItem 화면<br/>OrderItemForm · OrderItemTable]
    C[OrderItemController<br/>/api/order-items]
    S[OrderItemService]
    R[OrderItemRepository]
    D[(order_items)]
    O[(orders)]
    P[(products)]

    U -->|/order-items 화면 요청| RC
    RC -->|React 진입점| UI
    U -->|주문 품목 CRUD 입력| UI
    UI -->|order_item JSON| C
    C -->|OrderItemDto| S
    S -->|주문 상태·상품·사업자·수량 검증| O
    S -->|상품 조회| P
    S -->|OrderItem Entity| R
    R -->|등록·조회·수정·삭제| D
    D -->|주문 품목 데이터| R
    R -->|OrderItem Entity| S
    S -->|OrderItemDto| C
    C -->|JSON 응답| UI
    UI -->|처리 결과| U
```

주요 데이터는 `order_item_id`, `order_id`, `product_id`, `ordered_qty_kg`이다. 동일 주문에서 같은 상품은 한 행만 허용하며, 수정·삭제는 미확정 주문에만 허용한다.

## TABLE 18 `shipments` DFD

```mermaid
flowchart LR
    U[사용자]
    RC[ShipmentReactController]
    UI[Shipment 화면<br/>ShipmentForm · ShipmentTable]
    C[ShipmentController<br/>/api/shipments]
    S[ShipmentService]
    R[ShipmentRepository]
    D[(shipments)]
    SI[(shipment_items)]

    U -->|/shipments 화면 요청| RC
    RC -->|React 진입점| UI
    U -->|출고 CRUD·확정 요청| UI
    UI -->|shipment JSON| C
    C -->|ShipmentDto| S
    S -->|상태 및 단일 주문 소속 검증| SI
    S -->|Shipment Entity| R
    R -->|등록·조회·수정·취소| D
    D -->|출고 데이터| R
    R -->|Shipment Entity| S
    S -->|ShipmentDto| C
    C -->|JSON 응답| UI
    UI -->|처리 결과| U
```

주요 데이터는 `shipment_id`, `shipment_status`, `shipped_at`, `created_at`, `updated_at`이다. 상세 수정·삭제와 취소는 미확정 출고에만 허용한다.

## TABLE 19 `shipment_items` DFD

```mermaid
flowchart LR
    U[사용자]
    RC[ShipmentItemReactController]
    UI[ShipmentItem 화면<br/>ShipmentItemForm · ShipmentItemTable]
    C[ShipmentItemController<br/>/api/shipment-items]
    S[ShipmentItemService]
    R[ShipmentItemRepository]
    D[(shipment_items)]
    SH[(shipments)]
    OI[(order_items)]
    L[(lots)]
    SM[(stock_movements)]

    U -->|/shipment-items 화면 요청| RC
    RC -->|React 진입점| UI
    U -->|출고 상세 CRUD·확정 요청| UI
    UI -->|shipment_item JSON| C
    C -->|ShipmentItemDto| S
    S -->|출고 상태 확인| SH
    S -->|주문 잔량·상품 확인| OI
    S -->|LOT 상태·만료·가용 재고 확인| L
    S -->|음수 재고 원장 생성| SM
    S -->|ShipmentItem Entity| R
    R -->|등록·조회·수정·삭제| D
    D -->|출고 상세 데이터| R
    R -->|ShipmentItem Entity| S
    S -->|ShipmentItemDto| C
    C -->|JSON 응답| UI
    UI -->|처리 결과| U
```

주요 데이터는 `shipment_item_id`, `shipment_id`, `order_item_id`, `lot_id`, `shipped_qty_kg`, `movement_id`이다. 출고 확정 시 `shipment_items` 저장과 음수 `stock_movements` 생성·연결을 하나의 트랜잭션으로 처리한다.

## CRUD 및 상태 제약

| 테이블 | Create | Read | Update | Delete |
|---|---|---|---|---|
| `products` | 허용 | 허용 | 허용 | 거래 이력 존재 시 비활성화 |
| `farms` | 허용 | 허용 | 허용 | 거래 이력 존재 시 비활성화 |
| `lots` | 허용 | 허용 | 업무 규칙 내 허용 | 참조 이력 존재 시 제한 |
| `stock_movements` | 허용 | 허용 | 일반 수정 금지 | 삭제 금지 |
| `orders` | 허용 | 허용 | 미확정 상태만 허용 | 미확정 상태만 허용 |
| `order_items` | 허용 | 허용 | 미확정 주문만 허용 | 미확정 주문만 허용 |
| `shipments` | 허용 | 허용 | 미확정 상태만 허용 | 미확정 상태만 허용 |
| `shipment_items` | 허용 | 허용 | 미확정 출고만 허용 | 미확정 출고만 허용 |

## Controller 구성

| 테이블 | React 화면 진입 Controller | REST Controller |
|---|---|---|
| `products` | `ProductReactController` | `ProductController` |
| `farms` | `FarmReactController` | `FarmController` |
| `lots` | `LotReactController` | `LotController` |
| `stock_movements` | `StockMovementReactController` | `StockMovementController` |
| `orders` | `OrderReactController` | `OrderController` |
| `order_items` | `OrderItemReactController` | `OrderItemController` |
| `shipments` | `ShipmentReactController` | `ShipmentController` |
| `shipment_items` | `ShipmentItemReactController` | `ShipmentItemController` |
