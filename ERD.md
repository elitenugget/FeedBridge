# AI 수요 예측 기반 배합사료 스마트 유통·재고관리 시스템 ERD

## 명명 규칙

- 테이블명은 첨부 설계서에 정의된 영문 복수형을 사용한다.
- DB 컬럼명은 첨부 설계서에 정의된 `snake_case`를 그대로 사용한다.
- React 폼 필드명, REST API 요청·응답 필드명, DTO의 JSON 필드명은 DB 컬럼명과 동일하게 통일한다.
- Java 내부 필드는 관례상 `camelCase`를 사용할 수 있지만, JSON 및 DB 매핑 결과는 원본 컬럼명과 일치시킨다.
- 이 문서에는 첨부 설계서의 22개 저장 테이블만 포함하며, 조회용 뷰는 저장 엔터티에서 제외한다.

## ERD

```mermaid
erDiagram
    businesses {
        NUMBER business_id PK "NUMBER(19)"
        VARCHAR2 business_number UK "VARCHAR2(20 CHAR), NN"
        VARCHAR2 business_name "VARCHAR2(100 CHAR), NN"
        VARCHAR2 contact_number "VARCHAR2(30 CHAR)"
        VARCHAR2 address "VARCHAR2(255 CHAR)"
        CHAR is_active "CHAR(1), NN, DEFAULT Y"
        TIMESTAMP created_at "TIMESTAMP(6), NN"
        TIMESTAMP updated_at "TIMESTAMP(6)"
    }

    accounts {
        NUMBER account_id PK "NUMBER(19)"
        NUMBER business_id FK "NUMBER(19), 선택"
        VARCHAR2 login_id UK "VARCHAR2(100 CHAR), NN"
        VARCHAR2 password_hash "VARCHAR2(255 CHAR), NN"
        VARCHAR2 role "VARCHAR2(20 CHAR), NN"
        CHAR is_active "CHAR(1), NN, DEFAULT Y"
        TIMESTAMP created_at "TIMESTAMP(6), NN"
        TIMESTAMP updated_at "TIMESTAMP(6)"
    }

    products {
        NUMBER product_id PK "NUMBER(19)"
        NUMBER business_id FK "NUMBER(19), NN"
        VARCHAR2 product_code "VARCHAR2(30 CHAR), NN, 복합 UK"
        VARCHAR2 product_name "VARCHAR2(100 CHAR), NN"
        VARCHAR2 livestock_type "VARCHAR2(30 CHAR), NN"
        VARCHAR2 feeding_stage "VARCHAR2(30 CHAR), NN"
        NUMBER package_weight_kg "NUMBER(10,2), NN"
        NUMBER safety_stock_kg "NUMBER(12,2), NN, DEFAULT 0"
        VARCHAR2 supply_status "VARCHAR2(20 CHAR), NN, DEFAULT AVAILABLE"
        VARCHAR2 supply_block_reason "VARCHAR2(255 CHAR)"
        TIMESTAMP supply_status_changed_at "TIMESTAMP(6), NN"
        CHAR is_active "CHAR(1), NN, DEFAULT Y"
        TIMESTAMP created_at "TIMESTAMP(6), NN"
        TIMESTAMP updated_at "TIMESTAMP(6)"
    }

    product_substitutes {
        NUMBER substitute_id PK "NUMBER(19)"
        NUMBER product_id FK "NUMBER(19), NN, 복합 UK"
        NUMBER substitute_product_id FK "NUMBER(19), NN, 복합 UK"
        CHAR is_active "CHAR(1), NN, DEFAULT Y"
        TIMESTAMP created_at "TIMESTAMP(6), NN"
        TIMESTAMP updated_at "TIMESTAMP(6)"
    }

    farms {
        NUMBER farm_id PK "NUMBER(19)"
        NUMBER business_id FK "NUMBER(19), NN"
        VARCHAR2 farm_name "VARCHAR2(100 CHAR), NN"
        VARCHAR2 contact_number "VARCHAR2(30 CHAR)"
        VARCHAR2 address "VARCHAR2(255 CHAR)"
        NUMBER delivery_lead_days "NUMBER(10), NN, DEFAULT 0"
        CHAR is_active "CHAR(1), NN, DEFAULT Y"
        TIMESTAMP created_at "TIMESTAMP(6), NN"
        TIMESTAMP updated_at "TIMESTAMP(6)"
    }

    farm_feed_profiles {
        NUMBER profile_id PK "NUMBER(19)"
        NUMBER farm_id FK "NUMBER(19), NN, 복합 UK"
        NUMBER product_id FK "NUMBER(19), NN, 복합 UK"
        NUMBER reported_stock_kg "NUMBER(12,2), NN"
        TIMESTAMP reported_at "TIMESTAMP(6), NN"
        VARCHAR2 data_source "VARCHAR2(20 CHAR), NN"
    }

    farm_daily_consumptions {
        NUMBER consumption_id PK "NUMBER(19)"
        NUMBER farm_id FK "NUMBER(19), NN, 복합 UK"
        NUMBER product_id FK "NUMBER(19), NN, 복합 UK"
        DATE usage_date "DATE, NN, 복합 UK"
        NUMBER consumed_kg "NUMBER(12,2), NN"
        VARCHAR2 data_source "VARCHAR2(20 CHAR), NN"
        TIMESTAMP created_at "TIMESTAMP(6), NN"
    }

    suppliers {
        NUMBER supplier_id PK "NUMBER(19)"
        NUMBER business_id FK "NUMBER(19), NN"
        VARCHAR2 supplier_name "VARCHAR2(100 CHAR), NN"
        VARCHAR2 contact_number "VARCHAR2(30 CHAR)"
        VARCHAR2 address "VARCHAR2(255 CHAR)"
        CHAR is_active "CHAR(1), NN, DEFAULT Y"
        TIMESTAMP created_at "TIMESTAMP(6), NN"
        TIMESTAMP updated_at "TIMESTAMP(6)"
    }

    supplier_products {
        NUMBER supplier_product_id PK "NUMBER(19)"
        NUMBER supplier_id FK "NUMBER(19), NN, 복합 UK"
        NUMBER product_id FK "NUMBER(19), NN, 복합 UK"
        NUMBER lead_time_days "NUMBER(10), NN"
        CHAR is_active "CHAR(1), NN, DEFAULT Y"
        TIMESTAMP created_at "TIMESTAMP(6), NN"
        TIMESTAMP updated_at "TIMESTAMP(6)"
    }

    purchase_orders {
        NUMBER purchase_order_id PK "NUMBER(19)"
        TIMESTAMP ordered_at "TIMESTAMP(6)"
        VARCHAR2 purchase_order_status "VARCHAR2(20 CHAR), NN"
        TIMESTAMP created_at "TIMESTAMP(6), NN"
        TIMESTAMP updated_at "TIMESTAMP(6)"
    }

    purchase_order_items {
        NUMBER purchase_order_item_id PK "NUMBER(19)"
        NUMBER purchase_order_id FK "NUMBER(19), NN"
        NUMBER supplier_product_id FK "NUMBER(19), NN"
        NUMBER ordered_qty_kg "NUMBER(12,2), NN"
        DATE expected_receipt_date "DATE, NN"
    }

    receipts {
        NUMBER receipt_id PK "NUMBER(19)"
        VARCHAR2 receipt_status "VARCHAR2(20 CHAR), NN"
        TIMESTAMP received_at "TIMESTAMP(6)"
        TIMESTAMP created_at "TIMESTAMP(6), NN"
        TIMESTAMP updated_at "TIMESTAMP(6)"
    }

    receipt_items {
        NUMBER receipt_item_id PK "NUMBER(19)"
        NUMBER receipt_id FK "NUMBER(19), NN"
        NUMBER purchase_order_item_id FK "NUMBER(19), NN"
        NUMBER lot_id FK "NUMBER(19), NN"
        NUMBER received_qty_kg "NUMBER(12,2), NN"
        NUMBER movement_id FK,UK "NUMBER(19), 선택"
    }

    lots {
        NUMBER lot_id PK "NUMBER(19)"
        NUMBER product_id FK "NUMBER(19), NN, 복합 UK"
        VARCHAR2 lot_number "VARCHAR2(50 CHAR), NN, 복합 UK"
        DATE manufactured_on "DATE"
        DATE expires_on "DATE, NN"
        VARCHAR2 quality_status "VARCHAR2(20 CHAR), NN"
        VARCHAR2 block_reason "VARCHAR2(255 CHAR)"
        TIMESTAMP quality_status_changed_at "TIMESTAMP(6), NN"
        TIMESTAMP created_at "TIMESTAMP(6), NN"
        TIMESTAMP updated_at "TIMESTAMP(6)"
    }

    stock_movements {
        NUMBER movement_id PK "NUMBER(19)"
        NUMBER lot_id FK "NUMBER(19), NN"
        NUMBER quantity_delta_kg "NUMBER(12,2), NN"
        VARCHAR2 idempotency_key UK "VARCHAR2(100 CHAR), NN"
        VARCHAR2 reason "VARCHAR2(255 CHAR)"
        TIMESTAMP occurred_at "TIMESTAMP(6), NN"
    }

    orders {
        NUMBER order_id PK "NUMBER(19)"
        NUMBER farm_id FK "NUMBER(19), NN"
        TIMESTAMP ordered_at "TIMESTAMP(6)"
        DATE expected_delivery_date "DATE, NN"
        VARCHAR2 order_status "VARCHAR2(20 CHAR), NN"
        VARCHAR2 data_source "VARCHAR2(20 CHAR), NN"
        TIMESTAMP created_at "TIMESTAMP(6), NN"
        TIMESTAMP updated_at "TIMESTAMP(6)"
    }

    order_items {
        NUMBER order_item_id PK "NUMBER(19)"
        NUMBER order_id FK "NUMBER(19), NN, 복합 UK"
        NUMBER product_id FK "NUMBER(19), NN, 복합 UK"
        NUMBER ordered_qty_kg "NUMBER(12,2), NN"
    }

    shipments {
        NUMBER shipment_id PK "NUMBER(19)"
        VARCHAR2 shipment_status "VARCHAR2(20 CHAR), NN"
        TIMESTAMP shipped_at "TIMESTAMP(6)"
        TIMESTAMP created_at "TIMESTAMP(6), NN"
        TIMESTAMP updated_at "TIMESTAMP(6)"
    }

    shipment_items {
        NUMBER shipment_item_id PK "NUMBER(19)"
        NUMBER shipment_id FK "NUMBER(19), NN"
        NUMBER order_item_id FK "NUMBER(19), NN"
        NUMBER lot_id FK "NUMBER(19), NN"
        NUMBER shipped_qty_kg "NUMBER(12,2), NN"
        NUMBER movement_id FK,UK "NUMBER(19), 선택"
    }

    forecast_configs {
        NUMBER config_id PK "NUMBER(19)"
        NUMBER product_id FK "NUMBER(19), NN, 복합 UK"
        VARCHAR2 model_code "VARCHAR2(30 CHAR), NN, 복합 UK"
        NUMBER horizon_days "NUMBER(10), NN, DEFAULT 7"
        CHAR is_active "CHAR(1), NN, DEFAULT Y"
        TIMESTAMP created_at "TIMESTAMP(6), NN"
        TIMESTAMP updated_at "TIMESTAMP(6)"
    }

    forecast_runs {
        NUMBER run_id PK "NUMBER(19)"
        NUMBER config_id FK "NUMBER(19), NN"
        DATE forecast_base_date "DATE, NN"
        VARCHAR2 applied_model_version "VARCHAR2(100 CHAR), NN"
        NUMBER applied_horizon_days "NUMBER(10), NN"
        DATE training_from "DATE, NN"
        DATE training_to "DATE, NN"
        DATE evaluation_from "DATE"
        DATE evaluation_to "DATE"
        VARCHAR2 training_data_source "VARCHAR2(20 CHAR), NN"
        VARCHAR2 run_status "VARCHAR2(20 CHAR), NN"
        NUMBER evaluation_mae_kg "NUMBER(12,4)"
        NUMBER evaluation_rmse_kg "NUMBER(12,4)"
        TIMESTAMP started_at "TIMESTAMP(6), NN"
        TIMESTAMP completed_at "TIMESTAMP(6)"
        VARCHAR2 error_message "VARCHAR2(1000 CHAR)"
    }

    forecast_results {
        NUMBER forecast_id PK "NUMBER(19)"
        NUMBER run_id FK "NUMBER(19), NN, 복합 UK"
        DATE forecast_date "DATE, NN, 복합 UK"
        NUMBER predicted_demand_kg "NUMBER(12,2), NN"
    }

    businesses o|--o{ accounts : "business_id"
    businesses ||--o{ products : "business_id"
    businesses ||--o{ farms : "business_id"
    businesses ||--o{ suppliers : "business_id"

    products ||--o{ product_substitutes : "product_id"
    products ||--o{ product_substitutes : "substitute_product_id"
    products ||--o{ farm_feed_profiles : "product_id"
    products ||--o{ farm_daily_consumptions : "product_id"
    products ||--o{ supplier_products : "product_id"
    products ||--o{ lots : "product_id"
    products ||--o{ order_items : "product_id"
    products ||--o{ forecast_configs : "product_id"

    farms ||--o{ farm_feed_profiles : "farm_id"
    farms ||--o{ farm_daily_consumptions : "farm_id"
    farms ||--o{ orders : "farm_id"

    suppliers ||--o{ supplier_products : "supplier_id"
    supplier_products ||--o{ purchase_order_items : "supplier_product_id"
    purchase_orders ||--o{ purchase_order_items : "purchase_order_id"
    purchase_order_items ||--o{ receipt_items : "purchase_order_item_id"
    receipts ||--o{ receipt_items : "receipt_id"

    lots ||--o{ receipt_items : "lot_id"
    lots ||--o{ stock_movements : "lot_id"
    lots ||--o{ shipment_items : "lot_id"
    stock_movements o|--o| receipt_items : "movement_id"
    stock_movements o|--o| shipment_items : "movement_id"

    orders ||--o{ order_items : "order_id"
    order_items ||--o{ shipment_items : "order_item_id"
    shipments ||--o{ shipment_items : "shipment_id"

    forecast_configs ||--o{ forecast_runs : "config_id"
    forecast_runs ||--o{ forecast_results : "run_id"
```

## 복합 UNIQUE 제약조건

- `products`: (`business_id`, `product_code`)
- `product_substitutes`: (`product_id`, `substitute_product_id`)
- `farm_feed_profiles`: (`farm_id`, `product_id`)
- `farm_daily_consumptions`: (`farm_id`, `product_id`, `usage_date`)
- `supplier_products`: (`supplier_id`, `product_id`)
- `lots`: (`product_id`, `lot_number`)
- `order_items`: (`order_id`, `product_id`)
- `forecast_configs`: (`product_id`, `model_code`)
- `forecast_results`: (`run_id`, `forecast_date`)

## 담당 테이블 개별 ERD

담당 범위인 TABLE 03, 05, 14, 15, 16, 17, 18, 19만 분리한 ERD다. 각 테이블의 컬럼명과 관계는 전체 ERD와 동일하다.

```mermaid
erDiagram
    products {
        NUMBER product_id PK "NUMBER(19)"
        NUMBER business_id FK "NUMBER(19), NN"
        VARCHAR2 product_code "VARCHAR2(30 CHAR), NN, 복합 UK"
        VARCHAR2 product_name "VARCHAR2(100 CHAR), NN"
        VARCHAR2 livestock_type "VARCHAR2(30 CHAR), NN"
        VARCHAR2 feeding_stage "VARCHAR2(30 CHAR), NN"
        NUMBER package_weight_kg "NUMBER(10,2), NN"
        NUMBER safety_stock_kg "NUMBER(12,2), NN, DEFAULT 0"
        VARCHAR2 supply_status "VARCHAR2(20 CHAR), NN, DEFAULT AVAILABLE"
        VARCHAR2 supply_block_reason "VARCHAR2(255 CHAR)"
        TIMESTAMP supply_status_changed_at "TIMESTAMP(6), NN"
        CHAR is_active "CHAR(1), NN, DEFAULT Y"
        TIMESTAMP created_at "TIMESTAMP(6), NN"
        TIMESTAMP updated_at "TIMESTAMP(6)"
    }

    farms {
        NUMBER farm_id PK "NUMBER(19)"
        NUMBER business_id FK "NUMBER(19), NN"
        VARCHAR2 farm_name "VARCHAR2(100 CHAR), NN"
        VARCHAR2 contact_number "VARCHAR2(30 CHAR)"
        VARCHAR2 address "VARCHAR2(255 CHAR)"
        NUMBER delivery_lead_days "NUMBER(10), NN, DEFAULT 0"
        CHAR is_active "CHAR(1), NN, DEFAULT Y"
        TIMESTAMP created_at "TIMESTAMP(6), NN"
        TIMESTAMP updated_at "TIMESTAMP(6)"
    }

    lots {
        NUMBER lot_id PK "NUMBER(19)"
        NUMBER product_id FK "NUMBER(19), NN, 복합 UK"
        VARCHAR2 lot_number "VARCHAR2(50 CHAR), NN, 복합 UK"
        DATE manufactured_on "DATE"
        DATE expires_on "DATE, NN"
        VARCHAR2 quality_status "VARCHAR2(20 CHAR), NN"
        VARCHAR2 block_reason "VARCHAR2(255 CHAR)"
        TIMESTAMP quality_status_changed_at "TIMESTAMP(6), NN"
        TIMESTAMP created_at "TIMESTAMP(6), NN"
        TIMESTAMP updated_at "TIMESTAMP(6)"
    }

    stock_movements {
        NUMBER movement_id PK "NUMBER(19)"
        NUMBER lot_id FK "NUMBER(19), NN"
        NUMBER quantity_delta_kg "NUMBER(12,2), NN"
        VARCHAR2 idempotency_key UK "VARCHAR2(100 CHAR), NN"
        VARCHAR2 reason "VARCHAR2(255 CHAR)"
        TIMESTAMP occurred_at "TIMESTAMP(6), NN"
    }

    orders {
        NUMBER order_id PK "NUMBER(19)"
        NUMBER farm_id FK "NUMBER(19), NN"
        TIMESTAMP ordered_at "TIMESTAMP(6)"
        DATE expected_delivery_date "DATE, NN"
        VARCHAR2 order_status "VARCHAR2(20 CHAR), NN"
        VARCHAR2 data_source "VARCHAR2(20 CHAR), NN"
        TIMESTAMP created_at "TIMESTAMP(6), NN"
        TIMESTAMP updated_at "TIMESTAMP(6)"
    }

    order_items {
        NUMBER order_item_id PK "NUMBER(19)"
        NUMBER order_id FK "NUMBER(19), NN, 복합 UK"
        NUMBER product_id FK "NUMBER(19), NN, 복합 UK"
        NUMBER ordered_qty_kg "NUMBER(12,2), NN"
    }

    shipments {
        NUMBER shipment_id PK "NUMBER(19)"
        VARCHAR2 shipment_status "VARCHAR2(20 CHAR), NN"
        TIMESTAMP shipped_at "TIMESTAMP(6)"
        TIMESTAMP created_at "TIMESTAMP(6), NN"
        TIMESTAMP updated_at "TIMESTAMP(6)"
    }

    shipment_items {
        NUMBER shipment_item_id PK "NUMBER(19)"
        NUMBER shipment_id FK "NUMBER(19), NN"
        NUMBER order_item_id FK "NUMBER(19), NN"
        NUMBER lot_id FK "NUMBER(19), NN"
        NUMBER shipped_qty_kg "NUMBER(12,2), NN"
        NUMBER movement_id FK,UK "NUMBER(19), 선택"
    }

    products ||--o{ lots : "product_id"
    products ||--o{ order_items : "product_id"
    farms ||--o{ orders : "farm_id"
    lots ||--o{ stock_movements : "lot_id"
    lots ||--o{ shipment_items : "lot_id"
    orders ||--o{ order_items : "order_id"
    order_items ||--o{ shipment_items : "order_item_id"
    shipments ||--o{ shipment_items : "shipment_id"
    stock_movements o|--o| shipment_items : "movement_id"
```

### 담당 테이블의 외부 참조

- `products.business_id` → TABLE 01 `businesses.business_id`
- `farms.business_id` → TABLE 01 `businesses.business_id`
- `shipment_items.movement_id`는 선택 FK이자 UK이며, 출고 확정 시 `stock_movements.movement_id`와 연결한다.
- `stock_movements`는 TABLE 13 `receipt_items`에서도 선택적으로 참조하지만, 하나의 원장을 입고와 출고 양쪽에서 동시에 연결할 수 없다.

## 조회용 뷰

다음 항목은 저장 테이블이 아니므로 ERD 엔터티에는 포함하지 않는다.

- `v_stock_balances`
- `v_available_stock`
- `v_purchase_order_remaining`
- `v_order_remaining`
- `v_daily_product_demand`
- `v_daily_product_shipments`

## 폼·API·DB 컬럼명 통일 예시

| React 폼 필드명 | REST API JSON 필드명 | DB 컬럼명 |
|---|---|---|
| `business_name` | `business_name` | `business_name` |
| `product_code` | `product_code` | `product_code` |
| `ordered_qty_kg` | `ordered_qty_kg` | `ordered_qty_kg` |
| `expected_receipt_date` | `expected_receipt_date` | `expected_receipt_date` |
| `predicted_demand_kg` | `predicted_demand_kg` | `predicted_demand_kg` |
