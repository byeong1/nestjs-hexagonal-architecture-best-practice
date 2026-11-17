# NestJS Hexagonal Architecture

NestJS 기반의 헥사고날 아키텍처(Ports & Adapters) 보일러플레이트입니다.

## 헥사고날 아키텍처란?

헥사고날 아키텍처(Hexagonal Architecture)는 2005년 Alistair Cockburn이 제안한 아키텍처 패턴으로, **Ports & Adapters 패턴**이라고도 합니다.

### 왜 "육각형"인가?

```
                    ┌─────────────────┐
                    │    HTTP API     │
                    │ PostController  │
                    │(Inbound Adapter)│
                    └────────┬────────┘
                             │
                      ┌──────▼──────┐
                      │ Inbound Port│
                      │ (interface) │
                      └──────┬──────┘
                             │
                    ┌────────▼────────┐
                    │   Application   │
                    │   + Domain      │
                    │     (Core)      │
                    └────────┬────────┘
                             │
                      ┌──────▼──────┐
                      │Outbound Port│
                      │ (interface) │
                      └──────┬──────┘
                             │
                    ┌────────▼────────┐
                    │ TypeORM + MySQL │
                    │Outbound Adapter │
                    └─────────────────┘
```

- 중심에 **Application Core**(비즈니스 로직)가 위치
- 여러 방향에서 **Port**(인터페이스)를 통해 외부와 연결
- 각 Port에 **Adapter**(구현체)가 연결되어 실제 외부 시스템과 통신
- 육각형은 "여러 방향에서 접근 가능"함을 시각적으로 표현 (꼭 6개일 필요는 없음)

### 핵심 원칙

**애플리케이션의 핵심 비즈니스 로직을 외부 시스템으로부터 격리**

```
┌─────────────────────────────────────────────────────────────────┐
│                        External World                           │
│  (HTTP, Database, External APIs, Message Queues, etc.)          │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      Inbound Adapter                            │
│     (PostController, PostRequestMapper, 요청 DTO)               │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                        Inbound Port                             │
│      (use-case 인터페이스, Command/Query, PostResult)           │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                         Application                             │
│        (순수 TS use-case 구현, port/domain/상수만 의존)         │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                           Domain                                │
│     (Post, PostNotFoundError, InvalidPostError, PostSort)       │
└─────────────────────────────────────────────────────────────────┘
                              ▲
                              │ (Application이 Outbound Port 호출)
┌─────────────────────────────────────────────────────────────────┐
│                        Outbound Port                            │
│                (PostRepositoryPort 인터페이스)                  │
└─────────────────────────────────────────────────────────────────┘
                              ▲
                              │ (구현)
┌─────────────────────────────────────────────────────────────────┐
│                       Outbound Adapter                          │
│  (TypeOrmPostRepository, PostOrmEntity, PostMapper)             │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                        External World                           │
│                  (Database, External Services)                  │
└─────────────────────────────────────────────────────────────────┘
```

### 핵심 특징

- **Ports & Adapters**: 인터페이스(Port)를 통해 외부 의존성과 분리
- **Dependency Inversion**: 비즈니스 로직이 외부 시스템에 의존하지 않음
- **Framework-free Core**: domain, port, application은 TypeORM, HTTP, NestJS, adapter를 import하지 않음
- **Operation-Based Separation**: CRUD 작업별로 Application 분리 (단일 책임 원칙)

## 프로젝트 구조

```
src/
├── common/                              # 공통 모듈
│   ├── base/
│   │   ├── dto/                         # HTTP 요청 공통 DTO (페이지네이션/정렬/날짜/삭제 포함 여부)
│   │   └── response/
│   │       ├── response.constants.ts
│   │       └── response-message.decorator.ts  # @ResponseMessage
│   ├── domain/
│   │   └── domain.error.ts              # DomainError (kind, code)
│   ├── exceptions/                      # 예외 처리
│   │   ├── constants/
│   │   │   └── exception.constants.ts   # DOMAIN_ERROR_STATUS
│   │   ├── filters/
│   │   │   ├── http-exception.filter.ts # DomainError → HTTP 상태 코드
│   │   │   └── typeorm-exception.filter.ts
│   │   ├── base.exception.ts
│   │   └── exception.factory.ts
│   ├── interceptors/
│   │   ├── transform.interceptor.ts     # 응답 envelope 래핑
│   │   └── logging.interceptor.ts
│   ├── persistence/
│   │   └── base.orm.entity.ts           # TypeORM 공통 컬럼 (outbound adapter 전용)
│   ├── bootstrap/                       # 프로세스 핸들러
│   ├── middlewares/
│   └── logger/                          # 커스텀 로거
│
├── modules/
│   ├── app.module.ts                    # 루트 모듈
│   ├── config/                          # 설정 관리
│   ├── database/                        # 데이터베이스
│   ├── health/                          # 헬스 체크
│   ├── telemetry/                       # OpenTelemetry
│   └── routes/                          # 기능 모듈
│       └── posts/                       # Posts 예시 모듈
│           ├── post.module.ts           # Composition Root (useFactory로 Application 조립)
│           ├── constants/
│           │   └── post.constant.ts     # DI 토큰(Symbol), 목록 조회 기본값/정렬 허용 필드
│           ├── middlewares/
│           │   └── post.middleware.ts
│           ├── domain/                  # Domain (Core)
│           │   ├── post.ts              # Post 엔티티 (create/restore/update, 검증)
│           │   ├── post.errors.ts       # PostNotFoundError, InvalidPostError
│           │   └── post-sort.ts         # PostSortField, SortDirection, PostSort
│           ├── port/                    # Ports (Interfaces)
│           │   ├── inbound/
│           │   │   ├── find-post.inbound-port.ts
│           │   │   ├── create-post.inbound-port.ts
│           │   │   ├── update-post.inbound-port.ts
│           │   │   ├── delete-post.inbound-port.ts
│           │   │   └── post.result.ts   # PostResult, PostSummaryResult, PostListResult
│           │   └── outbound/
│           │       └── post.repository.port.ts  # PostRepositoryPort
│           ├── application/             # Application (순수 TS use-case)
│           │   ├── find-post.application.ts
│           │   ├── create-post.application.ts
│           │   ├── update-post.application.ts
│           │   ├── delete-post.application.ts
│           │   └── post-result.mapper.ts  # Post → PostResult
│           └── adapter/
│               ├── inbound/             # Inbound Adapter (HTTP)
│               │   ├── post.controller.ts
│               │   ├── post-request.mapper.ts  # 요청 DTO → Command/Query
│               │   └── dto/
│               │       ├── create-post.dto.ts
│               │       ├── update-post.dto.ts
│               │       └── find-posts.dto.ts
│               └── outbound/            # Outbound Adapter (TypeORM)
│                   ├── typeorm-post.repository.ts
│                   ├── post.orm.entity.ts
│                   ├── post.mapper.ts   # ORM ↔ Domain
│                   └── post-outbound-adapter.module.ts
│
└── main.ts                              # 엔트리 포인트
```

## 레이어별 책임

| 레이어               | 책임                                              | 예시                                         |
| -------------------- | ------------------------------------------------- | -------------------------------------------- |
| **Inbound Adapter**  | HTTP 수신, DTO 검증, 요청을 Command/Query로 변환  | `PostController`, `PostRequestMapper`        |
| **Inbound Port**     | use-case 인터페이스, Command/Query, 출력 모델     | `FindPostInboundPort`, `PostResult`          |
| **Application**      | use-case 구현 (순수 TS, port/domain/상수만 의존)  | `FindPostApplication`                        |
| **Domain**           | 엔티티, 검증, 도메인 오류, 정렬 타입              | `Post`, `PostNotFoundError`, `PostSort`      |
| **Outbound Port**    | 영속성 계약 정의                                  | `PostRepositoryPort`                         |
| **Outbound Adapter** | Outbound Port의 TypeORM 구현, ORM ↔ 도메인 변환  | `TypeOrmPostRepository`, `PostMapper`        |
| **Composition Root** | 토큰에 구현체 연결, `useFactory`로 Application 생성 | `PostModule`                               |

## 의존성 흐름

```
Controller → InboundPort(interface) ← Application → OutboundPort(interface) ← TypeOrmPostRepository
     │               │                    │                │                         │
     └───────────────┴────────────────────┴────────────────┴─────────────────────────┘
                                          ↓
                                    Domain (Core)
```

- 의존성 방향: adapter → port/application → domain
- domain, port, application은 TypeORM, HTTP, NestJS, adapter를 import하지 않음
- `post.module.ts`가 Composition Root: inbound port 토큰마다 `useFactory`로 Application을 생성하고 outbound port 토큰(`POST_REPOSITORY_OUTBOUND_PORT`)을 주입
- Outbound Adapter(`TypeOrmPostRepository`)는 `PostRepositoryPort`를 구현하고, `PostOutboundAdapterModule`이 토큰에 연결

### 요청/응답/오류 흐름

```
HTTP → Controller(DTO 검증) → PostRequestMapper → InboundPort(토큰)
     → Application → OutboundPort(토큰) → TypeOrmPostRepository → MySQL
```

- 응답: Application이 `PostResult`를 반환 → Controller가 그대로 return → `TransformInterceptor`가 `@ResponseMessage`가 있는 핸들러 응답을 `{ success, statusCode, message, data }`로 감쌈
- 오류: Application/Domain이 `DomainError`(`PostNotFoundError`, `InvalidPostError`)를 throw → `HttpExceptionFilter`가 `DOMAIN_ERROR_STATUS` 기준으로 HTTP 상태 코드로 변환

## InboundPort 인터페이스

InboundPort는 Application이 외부에 제공하는 **계약(Contract)**을 정의합니다.

```typescript
// 입력(Command)과 출력(Result)을 port에 정의
export interface CreatePostInboundPort {
    create(command: CreatePostCommand): Promise<PostResult>;
    //     ↑ 입력 타입                    ↑ 출력 타입
}
```

| 구성 요소 | 설명                                                              |
| --------- | ----------------------------------------------------------------- |
| Input     | Command / Query - port에 정의한 입력 타입 (HTTP 요청 DTO와 무관)  |
| Output    | Result - Application이 반환하는 일반 객체 (도메인 객체를 내보내지 않음) |

Controller는 HTTP 요청 DTO(`CreatePostDto`)를 `PostRequestMapper`로 Command로 바꿔 전달하고, Application이 돌려준 Result를 그대로 반환합니다.

```
[Controller]                    [Application]
     │                               │
     │  CreatePostCommand (Input)    │
     ├──────────────────────────────►│
     │                               │
     │  PostResult (Output)          │
     │◄──────────────────────────────┤
     │                               │
     └── InboundPort가 이 계약을 정의 ──┘
```

## 기술 스택

| 카테고리      | 기술                               |
| ------------- | ---------------------------------- |
| Framework     | NestJS 11                          |
| Language      | TypeScript 5                       |
| Database      | MySQL + TypeORM                    |
| Validation    | class-validator, class-transformer |
| Monitoring    | OpenTelemetry, Prometheus, Grafana |
| Health Check  | @nestjs/terminus                   |

## 시작하기

### 설치

```bash
yarn install
```

### 개발 서버 실행

```bash
yarn start:dev
```

### 타입 체크

```bash
yarn typecheck
```

### Docker 환경 실행

```bash
yarn docker:up
```

## 스크립트

| 명령어             | 설명                 |
| ------------------ | -------------------- |
| `yarn typecheck`   | TypeScript 타입 체크 |
| `yarn build`       | 프로덕션 빌드        |
| `yarn start:local` | 로컬 환경 실행       |
| `yarn start:dev`   | 개발 환경 실행       |
| `yarn start:prod`  | 프로덕션 환경 실행   |
| `yarn docker:up`   | Docker Compose 실행  |
| `yarn docker:down` | Docker Compose 종료  |
