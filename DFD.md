# FeedBridge 담당 테이블 데이터 흐름도(DFD)

## 1. 문서 목적과 적용 범위

이 문서는 현재 FeedBridge에서 React 화면과 Spring REST API가 직접 연결된 다음 8개 테이블의 실제 데이터 흐름을 정의합니다.

1. `products`
2. `farms`
3. `lots`
4. `orders`
5. `order_items`
6. `shipments`
7. `shipment_items`
8. `stock_movements`

Oracle 스키마에는 추가 테이블이 존재하지만, 이 문서는 현재 CRUD 화면과 REST Controller가 구현된 8개 영역만 다룹니다.

## 2. 현재 구현 기준

- React는 Axios를 사용하여 `/api/**` REST API와 JSON으로 통신합니다.
- REST Controller는 현재 DTO가 아닌 Entity를 요청·응답 객체로 직접 사용합니다.
- DTO 클래스는 패키지에 존재하지만 현재 Controller와 Service 흐름에는 연결되어 있지 않습니다.
- Service는 기본 CRUD 및 Repository 조회 메서드를 연결합니다.
- 조건 조회는 Spring Data JPA 쿼리 메서드를 사용합니다.
- 로트별 현재 재고 합계만 Repository의 `@Query` 조회를 사용합니다.
- DB의 PK, FK, UNIQUE, CHECK 제약조건이 최종 데이터 무결성을 보장합니다.
- Java 필드는 `camelCase`, JSON과 Oracle 컬럼은 `snake_case`를 사용하며 JPA/Jackson 매핑으로 연결합니다.
- 등록 시 기본키는 Oracle의 IDENTITY 방식으로 자동 생성됩니다.

## 3. 공통 시스템 데이터 흐름

```mermaid
flowchart LR
    U[사용자]
    RC[React 화면 진입 Controller]
    UI[React 화면]
    AX[Axios]
    C[REST Controller]
    S[Service]
    R[Spring Data JPA Repository]
    DB[(Oracle Database)]

    U -->|화면 요청| RC
    RC -->|index.html forward| UI
    U -->|조회·등록·수정·삭제 입력| UI
    UI -->|요청 데이터| AX
    AX -->|JSON REST 요청| C
    C -->|Entity 전달| S
    S -->|CRUD·조건 조회 호출| R
    R -->|SQL 실행| DB
    DB -->|조회·처리 결과| R
    R -->|Entity 또는 목록| S
    S -->|처리 결과| C
    C -->|JSON·HTTP 상태 코드| AX
    AX -->|성공 또는 오류 결과| UI
    UI -->|화면 표시| U
```

### HTTP 메서드별 흐름

| 기능 | HTTP | 공통 흐름 |
|---|---|---|
| 전체·상세 조회 | `GET` | React → Controller → Service → Repository → Oracle |
| 등록 | `POST` | React 입력 → JSON → Entity 저장 → 생성된 ID 반환 |
| 수정 | `PUT` | URL의 ID로 기존 Entity 조회 → 필드 변경 → 저장 |
| 삭제 | `DELETE` | URL의 ID로 기존 Entity 조회 → 물리 삭제 |

삭제하려는 데이터가 다른 테이블에서 참조되고 있으면 Oracle 외래키 제약조건에 의해 삭제가 거부될 수 있습니다.

## 4. React 성공·오류 처리 흐름

```mermaid
flowchart TD
    U[사용자 작업]
    A[Axios API 요청]
    Q{요청 성공 여부}
    L[해당 목록 화면으로 이동]
    M[초록색 성공 메시지 표시]
    T[3초 후 자동 닫기 또는 직접 닫기]
    E[Axios 공통 오류 처리]
    H[Oracle·SQL 원문 숨김]
    F[사용자용 오류 메시지 표시]

    U --> A --> Q
    Q -->|성공| L --> M --> T
    Q -->|실패| E --> H --> F
```

등록·수정·삭제 성공 시 별도의 완료 페이지는 사용하지 않습니다. 해당 목록으로 이동한 뒤 성공 메시지를 표시합니다.

## 5. `products` 데이터 흐름

```mermaid
flowchart LR
    U[사용자]
    UI[Product React 화면]
    C[ProductController]
    S[ProductService]
    R[ProductRepository]
    P[(products)]
    B[(businesses)]

    U -->|상품 CRUD·검색·필터| UI
    UI -->|/api/products| C
    C -->|Product Entity| S
    S -->|저장·조회 호출| R
    R -->|JPA SQL| P
    P -.->|business_id FK| B
    P -->|상품 데이터| R --> S --> C -->|JSON| UI --> U
```

### 조회 기능

- 전체 및 ID 상세 조회
- 상품명 또는 상품 코드 검색
- 활성 여부별 조회
- 공급 상태별 조회

`product_id`는 Oracle이 자동 생성하는 내부 PK입니다. `business_id`는 여러 상품에서 반복될 수 있으며, `(business_id, product_code)` 조합은 UNIQUE 제약조건으로 관리됩니다.

## 6. `farms` 데이터 흐름

```mermaid
flowchart LR
    U[사용자]
    UI[Farm React 화면]
    C[FarmController]
    S[FarmService]
    R[FarmRepository]
    F[(farms)]
    B[(businesses)]

    U -->|농장 CRUD·검색·필터| UI
    UI -->|/api/farms| C
    C -->|Farm Entity| S
    S --> R
    R --> F
    F -.->|business_id FK| B
    F --> R --> S --> C -->|JSON| UI --> U
```

### 조회 기능

- 전체 및 ID 상세 조회
- 농장명 검색
- 사업자 ID별 조회
- 활성 농장 조회

## 7. `lots` 데이터 흐름

```mermaid
flowchart LR
    U[사용자]
    UI[Lot React 화면]
    C[LotController]
    S[LotService]
    R[LotRepository]
    L[(lots)]
    P[(products)]

    U -->|로트 CRUD·검색·필터| UI
    UI -->|/api/lots| C
    C -->|Lot Entity| S
    S --> R
    R --> L
    L -.->|product_id FK| P
    L --> R --> S --> C -->|JSON| UI --> U
```

### 조회 기능

- 전체 및 ID 상세 조회
- 상품 ID별 조회
- 품질 상태별 조회
- 유통기한 시작일·종료일 범위 조회

같은 상품의 동일 로트 번호는 `(product_id, lot_number)` UNIQUE 제약조건으로 중복 저장을 방지합니다.

## 8. `orders` 데이터 흐름

```mermaid
flowchart LR
    U[사용자]
    UI[Order React 화면]
    C[OrderController]
    S[OrderService]
    R[OrderRepository]
    O[(orders)]
    F[(farms)]

    U -->|주문 CRUD·검색·필터| UI
    UI -->|/api/orders| C
    C -->|Order Entity| S
    S --> R
    R --> O
    O -.->|farm_id FK| F
    O --> R --> S --> C -->|JSON| UI --> U
```

### 조회 기능

- 전체 및 ID 상세 조회
- 농장 ID별 조회
- 주문 상태별 조회
- 주문 일시 범위 조회

## 9. `order_items` 데이터 흐름

```mermaid
flowchart LR
    U[사용자]
    UI[OrderItem React 화면]
    C[OrderItemController]
    S[OrderItemService]
    R[OrderItemRepository]
    OI[(order_items)]
    O[(orders)]
    P[(products)]

    U -->|주문 품목 CRUD·검색| UI
    UI -->|/api/order-items| C
    C -->|OrderItem Entity| S
    S --> R
    R --> OI
    OI -.->|order_id FK| O
    OI -.->|product_id FK| P
    OI --> R --> S --> C -->|JSON| UI --> U
```

### 조회 기능

- 전체 및 ID 상세 조회
- 주문 ID별 조회
- 상품 ID별 조회

동일 주문의 같은 상품은 `(order_id, product_id)` UNIQUE 제약조건으로 중복 저장을 방지합니다.

## 10. `shipments` 데이터 흐름

```mermaid
flowchart LR
    U[사용자]
    UI[Shipment React 화면]
    C[ShipmentController]
    S[ShipmentService]
    R[ShipmentRepository]
    SH[(shipments)]

    U -->|출하 CRUD·필터| UI
    UI -->|/api/shipments| C
    C -->|Shipment Entity| S
    S --> R
    R --> SH
    SH --> R --> S --> C -->|JSON| UI --> U
```

### 조회 기능

- 전체 및 ID 상세 조회
- 출하 상태별 조회
- 최근 출하순 조회

## 11. `shipment_items` 데이터 흐름

```mermaid
flowchart LR
    U[사용자]
    UI[ShipmentItem React 화면]
    C[ShipmentItemController]
    S[ShipmentItemService]
    R[ShipmentItemRepository]
    SI[(shipment_items)]
    SH[(shipments)]
    OI[(order_items)]
    L[(lots)]
    SM[(stock_movements)]

    U -->|출하 품목 CRUD·검색| UI
    UI -->|/api/shipment-items| C
    C -->|ShipmentItem Entity| S
    S --> R
    R --> SI
    SI -.->|shipment_id FK| SH
    SI -.->|order_item_id FK| OI
    SI -.->|lot_id FK| L
    SI -.->|movement_id FK| SM
    SI --> R --> S --> C -->|JSON| UI --> U
```

### 조회 기능

- 전체 및 ID 상세 조회
- 출하 ID별 조회
- 주문 품목 ID별 조회
- 로트 ID별 조회

## 12. `stock_movements` 데이터 흐름

### 등록 흐름

```mermaid
flowchart TD
    U[사용자]
    UI[StockMovementCreatePage]
    K[React에서 UUID 키 1회 자동 생성]
    C[StockMovementController]
    S[StockMovementService]
    R[StockMovementRepository]
    SM[(stock_movements)]
    L[(lots)]

    U -->|로트·수량·사유·발생 일시 입력| UI
    UI --> K
    K -->|idempotency_key 내부 추가| C
    C -->|StockMovement Entity| S
    S --> R
    R -->|INSERT| SM
    SM -.->|lot_id FK| L
    SM --> R --> S --> C -->|201 Created| UI
```

`idempotency_key`는 일반 사용자 화면에 표시하지 않습니다. 등록 페이지가 `crypto.randomUUID()`로 한 번 생성하여 JSON 요청에 내부적으로 포함합니다.

### 조회·수정·삭제 흐름

```mermaid
flowchart LR
    UI[StockMovement React 화면]
    C[StockMovementController]
    S[StockMovementService]
    R[StockMovementRepository]
    SM[(stock_movements)]

    UI -->|GET·PUT·DELETE| C
    C --> S --> R --> SM
    SM --> R --> S --> C -->|JSON·상태 코드| UI
```

수정 화면은 기존 `idempotency_key`를 API 응답에서 받아 내부 상태로 유지하며, 사용자가 보거나 변경할 수 있는 입력란은 제공하지 않습니다. 목록·상세·삭제 화면에서도 키를 표시하지 않습니다.

### 조회 기능

- 전체 및 ID 상세 조회
- 로트 ID별 이동 이력 조회
- 로트별 현재 재고 합계 조회
- 최근 재고 이동순 조회

현재 재고는 특정 로트의 `quantity_delta_kg` 합계로 계산합니다.

```text
현재 재고 = SUM(stock_movements.quantity_delta_kg)
```

## 13. 현재 CRUD 지원 범위

| 테이블 | Create | Read | Update | Delete |
|---|---|---|---|---|
| `products` | 허용 | 허용 | 허용 | 허용 |
| `farms` | 허용 | 허용 | 허용 | 허용 |
| `lots` | 허용 | 허용 | 허용 | 허용 |
| `orders` | 허용 | 허용 | 허용 | 허용 |
| `order_items` | 허용 | 허용 | 허용 | 허용 |
| `shipments` | 허용 | 허용 | 허용 | 허용 |
| `shipment_items` | 허용 | 허용 | 허용 | 허용 |
| `stock_movements` | 허용 | 허용 | 허용 | 허용 |

이 표는 현재 Controller와 Service에 구현된 API 기준입니다. 참조 데이터가 존재하는 경우 실제 삭제는 Oracle FK 제약조건으로 거부될 수 있습니다.

## 14. Controller와 API 구성

| 테이블 | 화면 진입 Controller | REST Controller | 기본 API |
|---|---|---|---|
| `products` | `ProductReactController` | `ProductController` | `/api/products` |
| `farms` | `FarmReactController` | `FarmController` | `/api/farms` |
| `lots` | `LotReactController` | `LotController` | `/api/lots` |
| `orders` | `OrderReactController` | `OrderController` | `/api/orders` |
| `order_items` | `OrderItemReactController` | `OrderItemController` | `/api/order-items` |
| `shipments` | `ShipmentReactController` | `ShipmentController` | `/api/shipments` |
| `shipment_items` | `ShipmentItemReactController` | `ShipmentItemController` | `/api/shipment-items` |
| `stock_movements` | `StockMovementReactController` | `StockMovementController` | `/api/stock-movements` |

## 15. 현재 구현과 향후 업무 규칙 구분

현재 구현은 8개 테이블의 CRUD와 조건 조회에 중점을 둡니다. 다음 항목은 데이터베이스 제약조건만으로 완전히 처리되지 않으므로 향후 Service 업무 규칙으로 추가할 수 있습니다.

- 확정된 주문과 출하의 수정·삭제 제한
- 거래 이력이 있는 상품과 농장의 물리 삭제 제한 및 비활성화 처리
- 출하 수량과 주문 잔량 비교
- 출하 시 로트별 가용 재고 확인
- 재고 이동 원장의 수정·삭제 제한 및 보정 원장 처리
- 로그인한 사업자를 기준으로 한 사업자 간 데이터 접근 제한

향후 위 기능을 구현하면 DFD의 Service 검증 흐름도 함께 갱신해야 합니다.
