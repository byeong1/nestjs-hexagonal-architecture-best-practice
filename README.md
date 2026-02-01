# NestJS Hexagonal Architecture

NestJS 기반의 헥사고날 아키텍처(Ports & Adapters) 보일러플레이트입니다.

## 헥사고날 아키텍처란?

헥사고날 아키텍처(Hexagonal Architecture)는 2005년 Alistair Cockburn이 제안한 아키텍처 패턴으로, **Ports & Adapters 패턴**이라고도 합니다.

### 왜 "육각형"인가?

```
                    ┌─────────────┐
                    │   HTTP API  │
                    │  (Adapter)  │
                    └──────┬──────┘
                           │
        ┌──────────┐       ▼        ┌──────────┐
        │   CLI    │    ┌─────┐    │  Message │
        │(Adapter) ├───►│Port │◄───┤  Queue   │
        └──────────┘    └──┬──┘    │(Adapter) │
                           │       └──────────┘
                    ┌──────▼──────┐
                    │             │
                    │ Application │
                    │   (Core)    │
                    │             │
                    └──────┬──────┘
                           │
        ┌──────────┐    ┌──▼──┐    ┌──────────┐
        │ Database ├───►│Port │◄───┤ External │
        │(Adapter) │    └─────┘    │   API    │
        └──────────┘               │(Adapter) │
                                   └──────────┘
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
│                      Inbound Adapters                           │
│                    (Controllers, CLI)                           │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                       Inbound Ports                             │
│                      (Interfaces)                               │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                     Application Core                            │
│                   (Business Logic)                              │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                      Outbound Ports                             │
│                      (Interfaces)                               │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                     Outbound Adapters                           │
│                  (Repositories, APIs)                           │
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
- **Testability**: Port를 통한 의존성 주입으로 테스트 용이
- **Operation-Based Separation**: CRUD 작업별로 Application 분리 (단일 책임 원칙)

## 프로젝트 구조

```
src/
├── common/                              # 공통 모듈
│   ├── base/                            # 베이스 클래스
│   │   ├── adapter/
│   │   │   ├── base-inbound.adapter.ts  # Controller 베이스
│   │   │   └── base-outbound.adapter.ts # Repository 베이스
│   │   ├── application/
│   │   │   ├── base.application.ts      # Application 베이스
│   │   │   ├── base-find.application.ts
│   │   │   ├── base-create.application.ts
│   │   │   ├── base-update.application.ts
│   │   │   └── base-delete.application.ts
│   │   ├── port/
│   │   │   ├── base-inbound.port.ts     # Inbound Port 인터페이스
│   │   │   └── base-outbound.port.ts    # Outbound Port 인터페이스
│   │   ├── response/
│   │   │   ├── base.response.ts         # 응답 포맷팅
│   │   │   └── base-response.interface.ts
│   │   └── dto/                         # 공통 DTO
│   ├── exceptions/                      # 예외 처리
│   │   ├── filters/                     # 예외 필터
│   │   ├── base.exception.ts
│   │   └── exception.factory.ts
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
│           ├── post.module.ts
│           ├── post.response.ts
│           ├── constants/
│           │   └── post.constant.ts     # Symbol 상수
│           ├── domain/                  # Domain Model (Core)
│           │   └── post.model.ts
│           ├── adapter/
│           │   ├── inbound/             # Inbound Adapter (Controller)
│           │   │   ├── post.controller.ts
│           │   │   └── dto/
│           │   └── outbound/            # Outbound Adapter (Repository)
│           │       ├── post.repository.ts
│           │       └── post-outbound-adapter.module.ts
│           ├── application/             # Application (Business Logic)
│           │   ├── find-post.application.ts
│           │   ├── create-post.application.ts
│           │   ├── update-post.application.ts
│           │   ├── delete-post.application.ts
│           │   └── post-application.module.ts
│           └── port/                    # Ports (Interfaces)
│               ├── inbound/
│               │   ├── find-post.inbound-port.ts
│               │   ├── create-post.inbound-port.ts
│               │   ├── update-post.inbound-port.ts
│               │   └── delete-post.inbound-port.ts
│               └── outbound/
│                   ├── find-post.outbound-port.ts
│                   ├── create-post.outbound-port.ts
│                   ├── update-post.outbound-port.ts
│                   └── delete-post.outbound-port.ts
│
└── main.ts                              # 엔트리 포인트
```

## 레이어별 책임

| 레이어               | 책임                        | 예시                   |
| -------------------- | --------------------------- | ---------------------- |
| **Inbound Adapter**  | HTTP 요청 수신, 응답 포맷팅 | `PostController`       |
| **Inbound Port**     | Application 인터페이스 정의 | `FindPostInboundPort`  |
| **Application**      | 비즈니스 로직 처리          | `FindPostApplication`  |
| **Domain Model**     | 핵심 도메인 모델 정의       | `Post`                 |
| **Outbound Port**    | Repository 인터페이스 정의  | `FindPostOutboundPort` |
| **Outbound Adapter** | 데이터베이스 접근           | `PostRepository`       |

## 의존성 흐름

```
Controller → InboundPort(interface) ← Application → OutboundPort(interface) ← Repository
     │               │                     │                │                      │
     └───────────────┴─────────────────────┴────────────────┴──────────────────────┘
                                           ↓
                                    Domain Model (Core)
```

- 화살표 방향이 의존성 방향
- Application(비즈니스 로직)은 Port(인터페이스)에만 의존
- 구체적인 구현(Adapter)은 Port를 구현
- Domain Model은 모든 레이어에서 참조하는 핵심 모델 (의존성 없음)

## InboundPort 인터페이스

InboundPort는 Application이 외부에 제공하는 **계약(Contract)**을 정의합니다.

```typescript
// 입력(Input)과 출력(Domain)을 명시
export interface CreatePostInboundPort {
    create(input: CreatePostDto): Promise<Post>;
    //     ↑ 입력 타입           ↑ 출력 타입
}
```

| 구성 요소 | 설명                                    |
| --------- | --------------------------------------- |
| Input     | DTO - 외부에서 전달받는 데이터 형태     |
| Output    | Domain Model - Application이 반환하는 타입 |

```
[Controller]                    [Application]
     │                               │
     │  CreatePostDto (Input)        │
     ├──────────────────────────────►│
     │                               │
     │  Post (Output)                │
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
| Documentation | Swagger (OpenAPI)                  |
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
