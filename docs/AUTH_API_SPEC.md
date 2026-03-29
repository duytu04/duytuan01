# 🔒 Tài liệu Bảo mật API Xác thực — VHR-UAV Platform
## Security-First Auth API Specification (v2.0)

> **Phiên bản**: 2.0.0 — **Classified: OPERATOR USE ONLY**  
> **Cập nhật**: 2026-02-26  
> **Backend**: Java 21 / Spring Boot 4 / Spring Security 7  
> **Database**: Oracle XEPDB1 | **Cache**: Redis

---

## 🛡️ Nguyên tắc Bảo mật (Security Principles)

| Nguyên tắc                       | Áp dụng                                                    |
|----------------------------------|------------------------------------------------------------|
| **Least Privilege**              | Role-based: ADMIN > OPERATOR > VIEWER                      |
| **Zero Trust**                   | Mọi request đều validate token, kể cả internal calls       |
| **Defense in Depth**             | Nhiều lớp: Rate Limit → Auth Filter → RBAC → Input Valid   |
| **Fail Secure**                  | Mọi exception → 401/403, không leak thông tin nội bộ       |
| **Audit Everything**             | Mọi login/logout/fail đều log vào `audit-log-service`      |

---

## 🔑 1. JWT Strategy — RS256 Asymmetric (Production-grade)

### Tại sao dùng RS256 thay vì HS256?

| Tiêu chí                | HS256 (❌ Kém an toàn hơn)       | RS256 ✅ (Khuyến nghị)            |
|------------------------|----------------------------------|----------------------------------|
| Thuật toán             | Symmetric (1 key)                | Asymmetric (private + public key)|
| Nếu key lộ            | Toàn bộ hệ thống bị compromise  | Chỉ bị sign giả nếu lộ private  |
| Verify ở microservice  | Cần chia sẻ secret key 🚫        | Chỉ cần public key ✅            |
| Độ phức tạp bruteforce | Thấp hơn                         | Cao hơn đáng kể                 |

### Token Lifetimes

| Token         | Thời hạn     | Storage                        | Mục đích                              |
|--------------|-------------|--------------------------------|---------------------------------------|
| Access Token  | **15 phút** | Memory (JS var) — KHÔNG localStorage | Gọi API được bảo vệ               |
| Refresh Token | **7 ngày**  | **HttpOnly Cookie** (Secure)   | Lấy access token mới                 |
| CSRF Token    | Per session | `localStorage` / `meta tag`   | Bảo vệ khỏi CSRF khi dùng cookie    |

> ⚠️ **Tuyệt đối KHÔNG lưu accessToken vào localStorage** — Dễ bị XSS đánh cắp.  
> ✅ Lưu accessToken trong **React state / in-memory** (biến JS). Khi refresh trang → dùng refreshToken cookie để lấy lại.

---

## 🗄️ 2. Database Schema (Hardened)

### Bảng `USERS`

```sql
CREATE TABLE USERS (
    id                   NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    username             VARCHAR2(100)  NOT NULL UNIQUE,
    email                VARCHAR2(255)  NOT NULL UNIQUE,
    password_hash        VARCHAR2(255)  NOT NULL,  -- BCrypt cost=12
    role                 VARCHAR2(50)   DEFAULT 'VIEWER'
                         CHECK (role IN ('ADMIN','OPERATOR','VIEWER')),
    is_active            NUMBER(1)      DEFAULT 1 CHECK (is_active IN (0,1)),
    is_locked            NUMBER(1)      DEFAULT 0 CHECK (is_locked IN (0,1)),
    failed_attempts      NUMBER(3)      DEFAULT 0,
    locked_until         TIMESTAMP      NULL,       -- tạm khóa 30 phút sau 5 lần sai
    mfa_enabled          NUMBER(1)      DEFAULT 0,
    mfa_secret           VARCHAR2(255)  NULL,       -- TOTP secret (tương lai)
    last_login_at        TIMESTAMP      NULL,
    last_login_ip        VARCHAR2(45)   NULL,       -- IPv6 compatible
    password_changed_at  TIMESTAMP      DEFAULT CURRENT_TIMESTAMP,
    created_at           TIMESTAMP      DEFAULT CURRENT_TIMESTAMP,
    updated_at           TIMESTAMP      DEFAULT CURRENT_TIMESTAMP
);

-- Index để tìm nhanh
CREATE INDEX IDX_USERS_USERNAME ON USERS(username);
CREATE INDEX IDX_USERS_EMAIL ON USERS(email);
```

### Bảng `REFRESH_TOKENS`

```sql
CREATE TABLE REFRESH_TOKENS (
    id           NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id      NUMBER         NOT NULL REFERENCES USERS(id) ON DELETE CASCADE,
    token_hash   VARCHAR2(255)  NOT NULL UNIQUE, -- SHA-256 hash của token thật
    family_id    VARCHAR2(36)   NOT NULL,         -- UUID — phát hiện token reuse
    device_info  VARCHAR2(500)  NULL,             -- User-Agent để phát hiện bất thường
    ip_address   VARCHAR2(45)   NULL,
    expires_at   TIMESTAMP      NOT NULL,
    revoked      NUMBER(1)      DEFAULT 0,
    revoked_at   TIMESTAMP      NULL,
    created_at   TIMESTAMP      DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IDX_RT_USER_ID ON REFRESH_TOKENS(user_id);
CREATE INDEX IDX_RT_FAMILY_ID ON REFRESH_TOKENS(family_id);
```

### Bảng `LOGIN_AUDIT`

```sql
CREATE TABLE LOGIN_AUDIT (
    id           NUMBER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id      NUMBER         NULL,              -- NULL nếu username không tồn tại
    username     VARCHAR2(100)  NOT NULL,
    event_type   VARCHAR2(50)   NOT NULL,          -- LOGIN_SUCCESS, LOGIN_FAIL, LOGOUT, TOKEN_REFRESH, ACCOUNT_LOCKED
    ip_address   VARCHAR2(45)   NULL,
    user_agent   VARCHAR2(500)  NULL,
    details      VARCHAR2(1000) NULL,
    created_at   TIMESTAMP      DEFAULT CURRENT_TIMESTAMP
);
```

---

## 📦 3. Dependencies cần thêm vào `pom.xml` (auth-service)

```xml
<!-- JWT RS256 -->
<dependency>
    <groupId>io.jsonwebtoken</groupId>
    <artifactId>jjwt-api</artifactId>
    <version>0.12.6</version>
</dependency>
<dependency>
    <groupId>io.jsonwebtoken</groupId>
    <artifactId>jjwt-impl</artifactId>
    <version>0.12.6</version>
    <scope>runtime</scope>
</dependency>
<dependency>
    <groupId>io.jsonwebtoken</groupId>
    <artifactId>jjwt-jackson</artifactId>
    <version>0.12.6</version>
    <scope>runtime</scope>
</dependency>

<!-- Validation -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-validation</artifactId>
</dependency>

<!-- Lombok -->
<dependency>
    <groupId>org.projectlombok</groupId>
    <artifactId>lombok</artifactId>
    <optional>true</optional>
</dependency>

<!-- Redis (Rate Limiting + Token Blacklist) -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-data-redis</artifactId>
</dependency>

<!-- Rate Limiting (Bucket4j) -->
<dependency>
    <groupId>com.bucket4j</groupId>
    <artifactId>bucket4j-core</artifactId>
    <version>8.10.1</version>
</dependency>
<dependency>
    <groupId>com.bucket4j</groupId>
    <artifactId>bucket4j-redis</artifactId>
    <version>8.10.1</version>
</dependency>

<!-- AOP (cho @AuditLog annotation) -->
<dependency>
    <groupId>org.springframework.boot</groupId>
    <artifactId>spring-boot-starter-aop</artifactId>
</dependency>
```

---

## ⚙️ 4. `application.yml` hoàn chỉnh (auth-service)

```yaml
server:
  port: 8081
  # Bật HTTPS trong production
  ssl:
    enabled: false   # → true khi deploy với cert
  # Ẩn thông tin server
  server-header: ""
  error:
    include-message: never          # Không trả message lỗi chi tiết
    include-stacktrace: never
    include-binding-errors: never

spring:
  application:
    name: auth-service

  datasource:
    url: ${DATABASE_URL:jdbc:oracle:thin:@//192.168.2.10:1521/XEPDB1}
    username: ${DATABASE_USERNAME:system}
    password: ${DATABASE_PASSWORD}    # ← Luôn từ env var, KHÔNG hardcode
    driver-class-name: oracle.jdbc.OracleDriver
    hikari:
      maximum-pool-size: 10
      minimum-idle: 2
      connection-timeout: 30000
      idle-timeout: 600000
      max-lifetime: 1800000

  jpa:
    hibernate:
      ddl-auto: update
    show-sql: false                   # false trong production
    properties:
      hibernate:
        format_sql: false

  data:
    redis:
      host: ${REDIS_HOST:localhost}
      port: ${REDIS_PORT:6379}
      password: ${REDIS_PASSWORD:}
      timeout: 3000ms
      lettuce:
        pool:
          max-active: 10

app:
  jwt:
    # RS256: dùng private key để sign, public key để verify
    private-key-path: classpath:keys/private_key.pem
    public-key-path: classpath:keys/public_key.pem
    access-token-expiration: 900000       # 15 phút
    refresh-token-expiration: 604800000   # 7 ngày

  security:
    max-failed-attempts: 5              # Khóa tài khoản sau 5 lần sai
    lockout-duration-minutes: 30        # Khóa 30 phút
    bcrypt-strength: 12                 # BCrypt cost factor

  rate-limit:
    login:
      capacity: 5                       # Tối đa 5 lần login
      refill-tokens: 5
      refill-duration-minutes: 15       # Mỗi 15 phút refill lại 5 lần
    register:
      capacity: 3
      refill-tokens: 3
      refill-duration-minutes: 60

  cors:
    allowed-origins:
      - "http://localhost:5173"
      - "${FRONTEND_URL:https://vhr-uav.example.vn}"

management:
  endpoints:
    web:
      exposure:
        include: health,info
  endpoint:
    health:
      show-details: never               # Không lộ chi tiết health check
```

---

## 📡 5. API Endpoints (Security-Hardened)

### 5.1 POST `/api/auth/register`

**Headers bắt buộc**: `Content-Type: application/json`

**Request:**
```json
{
  "username": "operator_01",
  "email": "operator01@vhr-uav.vn",
  "password": "S3cure@Pass!2026",
  "confirmPassword": "S3cure@Pass!2026"
}
```

**Validation rules (server-side, KHÔNG chỉ dựa frontend):**
```
username → @Size(min=3, max=50) + @Pattern([a-zA-Z0-9_]+) + unique check
email    → @Email + unique check
password → min 10 ký tự, ≥1 chữ HOA, ≥1 chữ thường, ≥1 số, ≥1 ký tự đặc biệt
         → KHÔNG chứa username trong password
         → Kiểm tra với danh sách "top 10000 common passwords"
```

**Response 201:**
```json
{
  "success": true,
  "message": "Tài khoản đã được tạo. Chờ quản trị viên kích hoạt.",
  "data": {
    "username": "operator_01",
    "role": "VIEWER"
  }
}
```
> 🔒 Không trả về `id`, `email` hay bất kỳ thông tin nhạy cảm nào khác.

**Responses lỗi — Intentionally Vague (tránh user enumeration):**
```json
// 409 — KHÔNG phân biệt username hay email bị trùng để tránh enumeration attack
{
  "success": false,
  "error": "REGISTRATION_FAILED",
  "message": "Thông tin đăng ký không hợp lệ hoặc đã tồn tại"
}

// 429 — Rate limit
{
  "success": false,
  "error": "TOO_MANY_REQUESTS",
  "message": "Quá nhiều yêu cầu. Vui lòng thử lại sau 60 phút."
}
```

---

### 5.2 POST `/api/auth/login`

**Request:**
```json
{
  "username": "operator_01",
  "password": "S3cure@Pass!2026"
}
```

**Response 200 OK:**
```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...",
    "tokenType": "Bearer",
    "expiresIn": 900,
    "user": {
      "username": "operator_01",
      "role": "OPERATOR"
    }
  }
}
```

> 🔒 **Refresh Token** được set trong **HttpOnly, Secure, SameSite=Strict Cookie** — KHÔNG trả về trong JSON body:
```
Set-Cookie: refreshToken=<value>; HttpOnly; Secure; SameSite=Strict; Path=/api/auth; Max-Age=604800
```
> 🔒 Không trả về `id`, `email`, `lastLoginIp`.

**Response lỗi — Generic (tránh phân biệt "username không tồn tại" vs "sai password"):**
```json
// 401
{
  "success": false,
  "error": "AUTHENTICATION_FAILED",
  "message": "Thông tin xác thực không chính xác"
}

// 403 — Tài khoản bị khóa tạm thời
{
  "success": false,
  "error": "ACCOUNT_LOCKED",
  "message": "Tài khoản tạm thời bị khóa. Thử lại sau 30 phút.",
  "retryAfter": 1800
}

// 429 — Rate limit (5 lần/15 phút/IP)
{
  "success": false,
  "error": "TOO_MANY_REQUESTS",
  "retryAfter": 900
}
```

---

### 5.3 POST `/api/auth/refresh`

> Cookie `refreshToken` được tự động gửi bởi browser.  
> Request body rỗng (chỉ cần cookie).

**Request:** _(không có body — dùng cookie)_

**Response 200:**
```json
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": 900
  }
}
```
> 🔒 **Token Rotation**: Mỗi lần refresh, refresh token cũ bị revoke và token mới được set vào cookie.  
> 🔒 **Refresh Token Family**: Nếu phát hiện token đã bị revoke được dùng lại → revoke **toàn bộ family** → buộc đăng nhập lại (phòng refresh token theft).

---

### 5.4 POST `/api/auth/logout`

**Headers**: `Authorization: Bearer <accessToken>`

**Response 200:**
```json
{
  "success": true,
  "message": "Đã ngắt kết nối"
}
```
> 🔒 Server revoke refresh token + thêm accessToken vào **Redis blacklist** cho đến khi hết hạn.  
> 🔒 Clear cookie phía client.

---

## 🏗️ 6. Cấu trúc Backend (auth-service) — Đầy đủ

```
src/main/java/vn/uav/authservice/
│
├── config/
│   ├── SecurityConfig.java          ← JWT filter, CORS, Security headers
│   ├── JwtConfig.java               ← Load RSA keys từ PEM files
│   ├── RateLimitConfig.java         ← Bucket4j configuration
│   ├── CacheConfig.java             ← Redis configuration
│   └── OpenApiConfig.java
│
├── controller/
│   └── AuthController.java          ← POST /api/auth/{login,register,refresh,logout}
│
├── dto/
│   ├── request/
│   │   ├── LoginRequest.java        ← @Valid, @NotBlank, custom sanitize
│   │   └── RegisterRequest.java     ← @PasswordStrength, @PasswordMatch custom constraint
│   └── response/
│       ├── AuthResponse.java
│       └── ApiResponse.java         ← Wrapper chuẩn {success, data, error, message}
│
├── entity/
│   ├── User.java                    ← @Entity, @Table("USERS")
│   └── RefreshToken.java            ← @Entity, @Table("REFRESH_TOKENS")
│
├── repository/
│   ├── UserRepository.java
│   └── RefreshTokenRepository.java
│
├── service/
│   ├── AuthService.java             ← Interface
│   └── impl/
│       ├── AuthServiceImpl.java     ← Business logic (login, register, refresh, logout)
│       └── TokenBlacklistService.java ← Redis blacklist
│
├── security/
│   ├── JwtTokenProvider.java        ← Generate/parse/validate RS256 JWT
│   ├── JwtAuthenticationFilter.java ← OncePerRequestFilter
│   ├── UserDetailsServiceImpl.java  ← Load user từ DB
│   └── RateLimitFilter.java         ← IP-based rate limit (Servlet Filter)
│
├── validator/
│   ├── PasswordStrengthValidator.java
│   └── PasswordMatchValidator.java
│
├── audit/
│   └── AuthAuditService.java        ← Ghi LoginAudit + gọi audit-log-service
│
└── exception/
    ├── GlobalExceptionHandler.java  ← @RestControllerAdvice
    ├── AuthException.java
    └── RateLimitException.java
```

---

## 🖥️ 7. Frontend Security Implementation

### 7.1 Token Storage Strategy

```
❌ KHÔNG làm:
  localStorage.setItem('accessToken', token) → Dễ bị XSS đọc

✅ LÀM:
  - accessToken: lưu trong React state (in-memory)
  - refreshToken: HttpOnly Cookie (server set, JS không đọc được)
  - Khi reload trang: tự động gọi /api/auth/refresh để lấy accessToken mới
```

### 7.2 `src/services/api/apiClient.ts` (Bảo mật cao)

```typescript
import axios, { AxiosInstance } from 'axios';

// Token chỉ sống trong memory của JS process
let inMemoryAccessToken: string | null = null;

export const setAccessToken = (token: string | null) => {
  inMemoryAccessToken = token;
};

export const getAccessToken = () => inMemoryAccessToken;

const apiClient: AxiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080',
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true,   // ← BẮT BUỘC: gửi HttpOnly cookie theo request
  timeout: 10000,
});

// Đính kèm accessToken vào mọi request
apiClient.interceptors.request.use((config) => {
  if (inMemoryAccessToken) {
    config.headers.Authorization = `Bearer ${inMemoryAccessToken}`;
  }
  return config;
});

// Tự động refresh khi access token hết hạn
let isRefreshing = false;
let failedQueue: Array<{ resolve: Function; reject: Function }> = [];

const processQueue = (error: any, token: string | null) => {
  failedQueue.forEach((prom) => (error ? prom.reject(error) : prom.resolve(token)));
  failedQueue = [];
};

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        }).then((token) => {
          originalRequest.headers.Authorization = `Bearer ${token}`;
          return apiClient(originalRequest);
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        // Dùng refreshToken cookie (withCredentials: true tự gửi)
        const { data } = await axios.post(
          `${import.meta.env.VITE_API_URL}/api/auth/refresh`,
          {},
          { withCredentials: true }
        );
        const newToken = data.data.accessToken;
        setAccessToken(newToken);
        processQueue(null, newToken);
        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        return apiClient(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        setAccessToken(null);
        window.location.href = '/login';
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default apiClient;
```

### 7.3 `src/context/AuthContext.tsx`

```typescript
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { setAccessToken } from '../services/api/apiClient';
import authService, { AuthUser } from '../services/api/authService';

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);  // Kiểm tra silent refresh khi load

  // Khi app khởi động: thử dùng refreshToken cookie để lấy accessToken
  useEffect(() => {
    const silentRefresh = async () => {
      try {
        const { accessToken, user: authUser } = await authService.refreshToken();
        setAccessToken(accessToken);
        setUser(authUser);
      } catch {
        // RefreshToken không hợp lệ → người dùng phải login lại
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };
    silentRefresh();
  }, []);

  const login = useCallback(async (username: string, password: string) => {
    const response = await authService.login({ username, password });
    setAccessToken(response.accessToken);
    setUser(response.user);
  }, []);

  const logout = useCallback(async () => {
    try {
      await authService.logout();
    } finally {
      setAccessToken(null);
      setUser(null);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth phải dùng trong AuthProvider');
  return ctx;
};
```

### 7.4 `src/routes/PrivateRoute.tsx`

```typescript
import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface PrivateRouteProps {
  allowedRoles?: string[];
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({ allowedRoles }) => {
  const { isAuthenticated, isLoading, user } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <span style={{ color: 'var(--primary)' }}>Verifying uplink...</span>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

export default PrivateRoute;
```

### 7.5 `src/App.tsx` — Route setup với roles

```typescript
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './routes/PrivateRoute';
import Login from './pages/Login/Login';
import Home from './pages/Home/Home';

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />

        {/* Routes yêu cầu đăng nhập */}
        <Route element={<PrivateRoute />}>
          <Route path="/home" element={<Home />} />
        </Route>

        {/* Routes chỉ ADMIN mới vào được */}
        <Route element={<PrivateRoute allowedRoles={['ADMIN']} />}>
          <Route path="/admin" element={<div>Admin Panel</div>} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}

export default App;
```

### 7.6 `vite.config.ts` — Proxy + Security Headers

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        secure: false,
      },
    },
    headers: {
      // Content Security Policy — Chặn XSS
      'Content-Security-Policy':
        "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self' http://localhost:8080",
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
    },
  },
});
```

---

## ⚙️ 8. Tạo RSA Key Pair cho JWT RS256

**Chạy lệnh sau 1 lần để tạo key pair:**

```bash
# Tạo private key (2048-bit)
openssl genpkey -algorithm RSA -out private_key.pem -pkeyopt rsa_keygen_bits:2048

# Tạo public key từ private key
openssl rsa -pubout -in private_key.pem -out public_key.pem
```

**Đặt files vào:**
```
auth-service/src/main/resources/keys/
├── private_key.pem    ← TUYỆT ĐỐI KHÔNG commit lên Git!
└── public_key.pem     ← Có thể share với các service khác để verify
```

**Thêm vào `.gitignore`:**
```
**/keys/private_key.pem
**/.env
```

---

## 📋 9. Security Checklist — Production

### Backend
- [ ] RSA key pair tạo xong, private key lưu an toàn (Vault / env)
- [ ] BCrypt strength = 12
- [ ] Rate limiting bật trên `/api/auth/login` và `/api/auth/register`
- [ ] Account lockout sau 5 lần sai (cooldown 30 phút)
- [ ] Refresh token lưu dưới dạng **hash** (SHA-256), không lưu raw
- [ ] Token rotation được implement
- [ ] Refresh token family detection (chống token reuse attack)
- [ ] Access token blacklist trên Redis khi logout
- [ ] Security headers: `X-Content-Type-Options`, `X-Frame-Options`, `HSTS`
- [ ] CORS chỉ allow đúng origin (KHÔNG dùng `*`)
- [ ] Error messages không leak thông tin nội bộ
- [ ] Mọi auth event đều được audit log
- [ ] SQL Injection: dùng JPA Prepared Statements (tự động)
- [ ] HTTPS bắt buộc khi production (thêm `server.ssl.enabled: true`)

### Frontend
- [ ] `withCredentials: true` trên tất cả API calls
- [ ] AccessToken chỉ lưu in-memory (KHÔNG localStorage)
- [ ] Silent refresh khi app khởi động
- [ ] Auto refresh khi nhận 401
- [ ] PrivateRoute bảo vệ tất cả route cần auth
- [ ] Role-based route guard (ADMIN / OPERATOR / VIEWER)
- [ ] Content Security Policy header
- [ ] Không log sensitive data ra console trong production

---

*Tài liệu Security v2.0 — VHR-UAV Platform | 2026-02-26*
