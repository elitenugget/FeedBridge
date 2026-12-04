# FeedBridge

사료 상품, 거래 농장, 주문, 출하 및 로트별 재고 이동을 통합 관리하는 사료 공급 관리 시스템입니다.

## 1. 프로젝트 소개

FeedBridge는 사료 공급 과정에서 발생하는 상품·농장·주문·출하·재고 정보를 하나의 웹 애플리케이션에서 관리하기 위한 프로젝트입니다. React 화면에서 입력한 데이터를 Spring Boot REST API로 전달하고, Spring Data JPA를 통해 Oracle Database에 저장합니다.

현재 웹 화면과 REST API에서 직접 관리하는 핵심 영역은 다음 8개입니다.

- 상품(Product)
- 농장(Farm)
- 로트(Lot)
- 주문(Order)
- 주문 품목(OrderItem)
- 출하(Shipment)
- 출하 품목(ShipmentItem)
- 재고 이동(StockMovement)

## 2. 개발 목적

- 분산된 사료 공급 정보를 하나의 시스템에서 통합 관리
- 상품 등록부터 농장 주문, 출하, 재고 이동까지의 흐름 추적
- 로트 번호와 유통기한을 이용한 사료 이력 관리
- REST API 기반의 프론트엔드·백엔드 분리 구조 구현
- 데이터베이스 제약조건을 이용한 중복 데이터 및 잘못된 참조 방지
- 향후 수요 예측과 자동 발주 기능을 추가할 수 있는 기반 마련

## 3. 개발 배경 및 목표

사료 유통 업무에서는 상품별 공급 상태, 농장별 주문, 출하된 로트와 현재 재고를 함께 확인해야 합니다. 정보가 여러 문서나 프로그램에 분산되면 중복 입력, 재고 불일치 및 출하 이력 누락이 발생할 수 있습니다.

FeedBridge의 목표는 업무 데이터를 관계형 데이터베이스로 일관되게 관리하고, 사용자가 웹 화면에서 필요한 정보를 쉽게 조회·등록·수정·삭제할 수 있도록 하는 것입니다. 최종적으로는 누적된 주문 및 재고 데이터를 기반으로 사료 수요를 예측하고 공급 의사결정을 지원하는 시스템으로 확장하는 것을 목표로 합니다.

## 4. 개발 환경

| 구분 | 환경 |
|---|---|
| 운영체제 | Windows |
| IDE | IntelliJ IDEA |
| 터미널 | PowerShell |
| JDK | Java 21 |
| 빌드 도구 | Gradle Wrapper |
| 백엔드 서버 | Spring Boot 내장 Tomcat 또는 외부 Tomcat |
| 백엔드 포트 | `8088` |
| 프론트엔드 개발 서버 | Vite |
| 프론트엔드 개발 포트 | `5173` |
| 데이터베이스 | Oracle Database (`FREEPDB1`) |
| DB 개발 대체 환경 | H2 Database(Oracle 호환 모드) |

## 5. 기술 스택

### 5.1 Backend 기술

| 기술 | 버전·기준 | 용도 |
|---|---|---|
| Java | 21 | 백엔드 애플리케이션 개발 언어 |
| Spring Boot | 4.1.1 | 애플리케이션 실행 및 Spring 의존성 관리 |
| Spring Web MVC | Spring Boot 관리 버전 | REST API와 React 경로 연결 |
| Spring Data JPA | Spring Boot 관리 버전 | Repository 및 쿼리 메서드를 이용한 데이터 접근 |
| Hibernate | Spring Data JPA 포함 | Java Entity와 DB 테이블 매핑 |
| Lombok | Spring Boot 관리 버전 | 생성자 등 반복 Java 코드 축소 |
| Gradle | Wrapper 사용 | 의존성 관리, 테스트 및 WAR 빌드 |
| Tomcat | Spring Boot 관리 버전 | 내장 서버 및 외부 WAR 배포 |

### 5.2 Backend 등록 라이브러리

다음 항목은 `backend/build.gradle`에 실제로 등록된 의존성입니다. 별도 버전이 없는 항목은 Spring Boot 4.1.1의 의존성 관리 버전을 사용합니다.

| Gradle 설정 | 라이브러리 | 사용 목적 |
|---|---|---|
| `implementation` | `org.springframework.boot:spring-boot-starter-data-jpa` | JPA, Hibernate 및 Spring Data Repository 사용 |
| `implementation` | `org.springframework.boot:spring-boot-starter-webmvc` | REST Controller와 HTTP 요청·응답 처리 |
| `implementation` | `org.springframework.boot:spring-boot-starter-thymeleaf` | 서버 템플릿 기능 제공. 현재 주 화면은 React이므로 Thymeleaf 템플릿은 사용하지 않음 |
| `runtimeOnly` | `com.oracle.database.jdbc:ojdbc17` | Oracle Database JDBC 연결 |
| `runtimeOnly` | `com.h2database:h2` | 로컬 개발 및 Oracle 호환 모드 DB 실행 |
| `compileOnly` | `org.projectlombok:lombok` | 컴파일 시 Lombok 애너테이션 사용 |
| `annotationProcessor` | `org.projectlombok:lombok` | Lombok 코드 생성 처리 |
| `developmentOnly` | `org.springframework.boot:spring-boot-devtools` | 개발 중 자동 재시작 등 편의 기능 |
| `providedRuntime` | `org.springframework.boot:spring-boot-starter-tomcat-runtime` | WAR를 외부 Tomcat에 배포할 때 런타임 제공 |
| `testImplementation` | `org.springframework.boot:spring-boot-starter-webmvc-test` | Spring MVC 및 Controller 테스트 지원 |
| `testRuntimeOnly` | `org.junit.platform:junit-platform-launcher` | JUnit 테스트 실행 |
| `testCompileOnly`·`testAnnotationProcessor` | `org.projectlombok:lombok` | 테스트 코드의 Lombok 컴파일 및 코드 생성 |

### 5.3 Frontend 기술

| 기술 | 등록 패키지명 | 등록 버전 | 용도 |
|---|---|---|---|
| React | `react` | `^19.3.1` | 사용자 화면과 상태 관리 |
| React DOM | `react-dom` | `^19.3.1` | React 컴포넌트를 브라우저 DOM에 렌더링 |
| React Router DOM | `react-router-dom` | `^7.18.7` | 대시보드, 목록, 상세, 등록, 수정 및 삭제 화면 라우팅 |
| Axios | `axios` | `^1.21.1` | Spring REST API와 JSON 통신 및 공통 오류 처리 |
| Bootstrap | `bootstrap` | `^5.3.9` | 폼, 버튼, 테이블, 성공·오류 알림 UI |
| React Bootstrap | `react-bootstrap` | `^2.10.10` | Bootstrap 기반 React UI 컴포넌트 |
| Web Vitals | `web-vitals` | `^6.2.3` | 웹 화면 성능 지표 측정 지원 |
| Vite | `vite` | `^8.3.5` | React 개발 서버 및 프로덕션 번들 생성 |
| Oxlint | `oxlint` | `^1.95.0` | JavaScript와 JSX 정적 검사 |

### 5.4 Frontend 개발·테스트 라이브러리

다음 항목은 `frontend/package.json`의 `devDependencies`에 등록되어 있습니다.

| 라이브러리 | 등록 버전 | 사용 목적 |
|---|---|---|
| `@vitejs/plugin-react` | `^6.3.0` | Vite에서 React JSX 및 Fast Refresh 지원 |
| `@testing-library/react` | `^16.3.3` | React 컴포넌트 테스트 |
| `@testing-library/jest-dom` | `^8.0.0` | DOM 테스트용 matcher 제공 |
| `@testing-library/user-event` | `^14.6.13` | 클릭과 입력 등 사용자 동작 테스트 |
| `@types/react` | `^19.3.3` | React 타입 정의 |
| `@types/react-dom` | `^19.3.0` | React DOM 타입 정의 |
| `vite` | `^8.3.5` | 개발 서버와 빌드 도구 |
| `oxlint` | `^1.95.0` | 프론트엔드 코드 검사 |

### 5.5 Database

| 기술 | 용도 |
|---|---|
| Oracle Database | 운영 데이터 저장소 |
| Oracle JDBC Driver | Spring Boot와 Oracle 연결 |
| H2 Database | 로컬 대체 DB 및 Oracle 호환 모드 |
| PK·FK·UNIQUE·CHECK | 데이터 관계와 무결성 보장 |
| Database View | 재고 합계와 수요·출하 분석 조회 |

> `^`가 붙은 Frontend 버전은 `package.json`에 선언된 허용 범위입니다. 실제 설치 버전은 `package-lock.json`에 고정됩니다.

## 6. 주요 기능

| 관리 영역 | 주요 기능 |
|---|---|
| 상품 | 상품 CRUD, 상품명·상품 코드 검색, 활성 상태 및 공급 상태 조회 |
| 농장 | 농장 CRUD, 농장명 검색, 사업자별·활성 상태별 조회 |
| 로트 | 로트 CRUD, 상품·품질 상태별 조회, 유통기한 범위 조회 |
| 주문 | 주문 CRUD, 농장·주문 상태·주문 기간별 조회 |
| 주문 품목 | 주문 품목 CRUD, 주문별·상품별 조회 |
| 출하 | 출하 CRUD, 출하 상태 및 최근 출하순 조회 |
| 출하 품목 | 출하 품목 CRUD, 출하·주문 품목·로트별 조회 |
| 재고 이동 | 재고 이동 CRUD, 로트별 이동 이력, 현재 재고 합계 및 최근 이동순 조회 |

추가 구현 사항:

- Spring Data JPA 쿼리 메서드를 이용한 조건 조회
- 로트별 재고 이동 합계를 계산하는 조회 쿼리
- React Router 기반 관리 화면 이동
- 8개 관리 영역의 등록·수정·삭제 완료 후 해당 목록 화면으로 자동 이동
- 목록 화면 상단에 작업 결과를 알려주는 Bootstrap 성공 알림 표시
- 성공 알림 직접 닫기 및 3초 후 자동 닫기 지원
- Axios 공통 오류 처리를 통한 Oracle·SQL 내부 오류 메시지 노출 방지
- 데이터베이스 `UNIQUE` 및 외래키 제약조건을 통한 데이터 무결성 보장
- 대시보드의 AI 에이전트 화면 연결 영역

### CRUD 화면 처리 흐름

등록·수정·삭제가 성공하면 별도의 완료 페이지를 생성하지 않고 해당 관리 영역의 목록으로 이동합니다. 목록 상단에는 작업 결과를 알려주는 초록색 성공 알림이 표시되며, 사용자가 직접 닫거나 3초가 지나면 자동으로 사라집니다.

```text
등록·수정·삭제 요청
  → Spring REST API 처리
  → 작업 성공
  → 해당 React 목록 화면으로 이동
  → 성공 메시지 표시
  → 사용자가 결과 데이터 확인
```

오류가 발생하면 현재 입력 화면을 유지하고 사용자용 오류 메시지를 표시합니다. Axios 공통 응답 처리기를 사용하여 Oracle 오류 코드와 SQL 문장이 화면에 그대로 노출되지 않도록 처리합니다.

## 7. 시스템 아키텍처

```mermaid
flowchart LR
    U[사용자] --> R[React UI]
    R -->|Axios / JSON| C[Spring REST Controller]
    C --> S[Service]
    S --> J[Spring Data JPA Repository]
    J --> O[(Oracle Database)]
    O --> J --> S --> C
    C -->|JSON 응답| R --> U
```

백엔드는 다음 계층으로 구성됩니다.

1. `Controller`: HTTP 요청 수신 및 REST 응답 반환
2. `Service`: 조회, 등록, 수정, 삭제 등 업무 처리
3. `Repository`: Spring Data JPA를 통한 데이터 접근
4. `Entity`: Java 필드와 데이터베이스 테이블 매핑

## 8. 시스템 연동 구조

### 개발 환경

```text
브라우저
  → React/Vite (localhost:5173)
  → /api 요청을 localhost:8088로 프록시
  → Spring Boot REST API
  → Spring Data JPA
  → Oracle Database
```

### 통합 배포 환경

```text
브라우저
  → Tomcat/Spring Boot (localhost:8088)
  → resources/static의 React 빌드 파일 제공
  → /api REST 요청 처리
  → Oracle Database 연동
```

React의 JSON 필드는 `snake_case`, Java 내부 필드는 `camelCase`, Oracle 컬럼은 `snake_case`를 사용합니다. Jackson의 `@JsonProperty`와 JPA의 `@Column`을 통해 이름을 연결합니다.

## 9. 프로젝트 구조

```text
fianl_project/
├─ backend/
│  ├─ build.gradle
│  ├─ settings.gradle
│  ├─ gradlew
│  ├─ gradlew.bat
│  └─ src/
│     ├─ main/
│     │  ├─ java/min/feedmanagement/
│     │  │  ├─ ReactApplication.java
│     │  │  ├─ ServletInitializer.java
│     │  │  ├─ product/
│     │  │  ├─ farm/
│     │  │  ├─ lot/
│     │  │  ├─ order/
│     │  │  ├─ orderitem/
│     │  │  ├─ shipment/
│     │  │  ├─ shipmentitem/
│     │  │  └─ stockmovement/
│     │  └─ resources/
│     │     ├─ application.properties
│     │     ├─ application-oracle.yml
│     │     ├─ application-h2.yml
│     │     ├─ schema.sql
│     │     ├─ data.sql
│     │     └─ static/
│     └─ test/
├─ frontend/
│  ├─ package.json
│  ├─ vite.config.js
│  └─ src/
│     ├─ api/
│     ├─ pages/
│     │  ├─ product/
│     │  ├─ farm/
│     │  ├─ lot/
│     │  ├─ order/
│     │  ├─ orderitem/
│     │  ├─ shipment/
│     │  ├─ shipmentitem/
│     │  └─ stockmovement/
│     ├─ styles/
│     ├─ App.jsx
│     └─ main.jsx
├─ DFD.md
├─ ERD.md
└─ README.md
```

각 백엔드 기능 패키지는 일반적으로 다음 구조를 가집니다.

```text
기능명/
├─ controller/
├─ entity/
├─ repository/
└─ service/
```

## 10. 데이터베이스 설계

데이터베이스 전체 설계는 22개 저장 테이블과 재고·수요 분석용 View로 구성됩니다. 현재 웹 CRUD가 직접 연결된 핵심 테이블은 `products`, `farms`, `lots`, `orders`, `order_items`, `shipments`, `shipment_items`, `stock_movements`입니다.

### 전체 테이블

| 구분 | 테이블 |
|---|---|
| 사용자·사업자 | `businesses`, `accounts` |
| 상품 | `products`, `product_substitutes` |
| 농장 | `farms`, `farm_feed_profiles`, `farm_daily_consumptions` |
| 공급사·구매 | `suppliers`, `supplier_products`, `purchase_orders`, `purchase_order_items` |
| 입고·로트·재고 | `receipts`, `receipt_items`, `lots`, `stock_movements` |
| 주문·출하 | `orders`, `order_items`, `shipments`, `shipment_items` |
| 수요 예측 | `forecast_configs`, `forecast_runs`, `forecast_results` |

### 핵심 데이터 흐름

```mermaid
flowchart LR
    P[products] --> L[lots]
    F[farms] --> O[orders]
    O --> OI[order_items]
    P --> OI
    S[shipments] --> SI[shipment_items]
    OI --> SI
    L --> SI
    L --> SM[stock_movements]
```

- 상품과 로트: 하나의 상품은 여러 로트를 가질 수 있습니다.
- 농장과 주문: 하나의 농장은 여러 주문을 가질 수 있습니다.
- 주문과 주문 품목: 주문 하나에 여러 상품 품목을 등록할 수 있습니다.
- 출하와 출하 품목: 출하 품목은 주문 품목과 실제 사용 로트를 연결합니다.
- 재고: 현재 재고는 `stock_movements.quantity_delta_kg`의 합계로 계산합니다.

전체 컬럼, 키 및 관계는 [ERD.md](./ERD.md), 업무 데이터 흐름은 [DFD.md](./DFD.md)를 참고하세요.

## 11. 실행 방법

### 11.1 사전 준비

다음 프로그램이 필요합니다.

- JDK 21
- Node.js 및 npm
- Oracle Database
- IntelliJ IDEA 또는 Java 개발 IDE
- 선택 사항: 외부 Tomcat

### 11.2 Oracle Database 준비

1. Oracle Database와 `FREEPDB1` 서비스를 실행합니다.
2. 프로젝트에서 사용할 Oracle 계정을 준비합니다.
3. 해당 계정으로 `backend/src/main/resources/schema.sql`을 실행합니다.
4. 예제 데이터가 필요한 경우 새 스키마에 한해 `data.sql`을 한 번 실행합니다.
5. 개인 DB 접속 정보는 공개 저장소에 올리지 말고 로컬 설정으로 관리합니다.

로컬 전용 설정 예시:

```properties
# backend/src/main/resources/application-local.properties
spring.datasource.url=jdbc:oracle:thin:@//localhost:1521/FREEPDB1
spring.datasource.username=사용자명
spring.datasource.password=비밀번호
```

`application-local.properties`는 개인 환경에만 보관하고 Git에 커밋하지 않습니다.

### 11.3 백엔드 실행

PowerShell에서 다음 명령을 실행합니다.

```powershell
cd C:\PythonStudy\fianl_project\backend
.\gradlew.bat clean build
.\gradlew.bat bootRun
```

실행 후 다음 주소에서 서버를 확인합니다.

```text
http://localhost:8088
```

### 11.4 React 개발 서버 실행

새 PowerShell 창에서 실행합니다.

```powershell
cd C:\PythonStudy\fianl_project\frontend
npm.cmd install
npm.cmd run dev
```

개발 화면 주소:

```text
http://localhost:5173
```

Vite는 `/api` 요청을 `http://localhost:8088`로 전달하므로 백엔드를 먼저 실행해야 합니다.

### 11.5 React 프로덕션 빌드

CSS 또는 React 코드를 수정한 뒤 다음 명령을 실행합니다.

```powershell
cd C:\PythonStudy\fianl_project\frontend
npm.cmd run lint
npm.cmd run build
```

생성된 `frontend/dist`의 파일을 `backend/src/main/resources/static`에 반영한 후 백엔드를 다시 빌드합니다.

```powershell
cd C:\PythonStudy\fianl_project\backend
.\gradlew.bat clean build
```

### 11.6 외부 Tomcat 실행

1. 백엔드 빌드로 생성된 WAR 파일을 확인합니다.
2. WAR 파일을 Tomcat의 `webapps` 디렉터리에 배포합니다.
3. Tomcat을 실행하거나 재시작합니다.
4. `http://localhost:8088`에 접속합니다.

Tomcat 포트와 애플리케이션 컨텍스트 경로는 로컬 Tomcat 설정에 따라 달라질 수 있습니다.

## 12. 빌드 확인

```powershell
# Frontend 검사 및 빌드
cd C:\PythonStudy\fianl_project\frontend
npm.cmd run lint
npm.cmd run build

# Backend 테스트 및 빌드
cd C:\PythonStudy\fianl_project\backend
.\gradlew.bat clean build
```

## 13. 참고 사항

- DB 테이블은 SQL 스크립트가 관리하므로 JPA의 `ddl-auto`는 `none`입니다.
- Oracle 프로필이 기본 활성화되어 있습니다.
- React 빌드 결과가 변경되면 백엔드 정적 파일에 반영하고 Tomcat을 다시 배포해야 합니다.
- DB 접속 비밀번호와 개인 설정 파일은 저장소에 포함하지 않는 것을 권장합니다.
