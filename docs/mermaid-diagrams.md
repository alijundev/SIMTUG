# SIMTUG Mermaid Diagrams for Draw.io

Kumpulan kode Mermaid yang bisa dicopy dan digunakan di draw.io.
Di draw.io: Insert → Advanced → Mermaid

---

## 1. Use Case Diagram

```
flowchart LR
    subgraph System["SISTEM MANAJEMEN TUGAS MAHASISWA"]
        UC1(["Daftar Akun"])
        UC2(["Login"])
        UC3(["Mengelola Mata Kuliah"])
        UC4(["Mengelola Tugas"])
        UC5(["Melihat Dashboard"])
        UC6(["Melihat Kalender"])
        UC7(["Logout"])
    end

    User((Mahasiswa))

    User --> UC1
    UC1 -- Include --> UC2
    User --> UC2
    UC2 -- Extends --> UC3
    UC2 -- Extends --> UC4
    UC2 -- Extends --> UC5
    UC2 -- Extends --> UC6
    UC2 -- Extends --> UC7
```

---

## 2. Entity Relationship Diagram (ERD)

```
erDiagram
    MAHASISWA ||--o{ SESSION : memiliki
    MAHASISWA ||--o{ MATA_KULIAH : memiliki
    MATA_KULIAH ||--o{ TUGAS : memiliki

    MAHASISWA {
        string id PK
        string email UK
        string nama_lengkap
        string kata_sandi
        datetime tanggal_daftar
    }

    SESSION {
        string id PK
        string mahasiswa_id FK
        datetime expires_at
    }

    MATA_KULIAH {
        int id_matkul PK
        string id_mahasiswa FK
        string nama_matkul
        string nama_dosen
        int sks
    }

    TUGAS {
        int id_tugas PK
        int id_matkul FK
        string judul_tugas
        text deskripsi
        datetime tenggat_waktu
        enum prioritas
        enum status
    }
```

---

## 3. Business Process - SIMTUG (BPMN Swimlane)

```
flowchart LR
    subgraph User["Mahasiswa"]
        direction LR
        Start((Start)) --> A["Login/Register"]
        A --> B["Dashboard ringkasan tugas"]
        B --> C["Membuat data tugas/matkul"]
        C --> D["Melihat & update status tugas"]
        D --> E["Lihat kalender deadline"]
    end

    subgraph Sistem["Sistem"]
        direction LR
        F["Memproses autentikasi"] --> G["Menampilkan statistik"]
        G --> H["Menyimpan data ke database"]
        H --> I["Menampilkan data"]
        I --> J["Memproses update"]
        J --> End((End))
    end

    A --> F
    B --> G
    C --> H
    D --> I
    E --> J

    style Start fill:#000,stroke:#000,color:#fff
    style End fill:#fff,stroke:#000,stroke-width:3px
```

---

## 4. Application Flow

```
flowchart TD
    subgraph Auth["Authentication"]
        A[Landing Page] --> B{User logged in?}
        B -->|No| C[Login/Register]
        C --> D[Create Session]
        D --> E[Set Cookie]
        E --> F[Dashboard]
        B -->|Yes| F
    end

    subgraph Main["Main App"]
        F --> G[Dashboard]
        G --> H[Tugas List]
        G --> I[Matkul List]
        G --> J[Kalender]
        
        H --> K[Tambah Tugas]
        H --> L[Detail Tugas]
        L --> M[Update Status]
        L --> N[Delete Tugas]
        
        I --> O[Tambah Matkul]
    end

    subgraph Logout["Logout"]
        P[Sidebar Logout] --> Q[Invalidate Session]
        Q --> R[Clear Cookie]
        R --> A
    end
```

---

## 6. Frontend-Backend Data Flow (Sequence)

```
sequenceDiagram
    participant Browser
    participant SvelteKit
    participant Hooks
    participant PageServer
    participant Prisma
    participant MySQL

    Note over Browser,MySQL: Page Load Flow
    Browser->>SvelteKit: GET /dashboard
    SvelteKit->>Hooks: handle()
    Hooks->>Prisma: validateSession()
    Prisma->>MySQL: SELECT session
    MySQL-->>Prisma: session data
    Prisma-->>Hooks: user, session
    Hooks->>PageServer: load()
    PageServer->>Prisma: findMany()
    Prisma->>MySQL: SELECT tasks
    MySQL-->>Prisma: tasks
    Prisma-->>PageServer: data
    PageServer-->>SvelteKit: stats, urgentTasks
    SvelteKit-->>Browser: HTML + data

    Note over Browser,MySQL: Form Action Flow
    Browser->>SvelteKit: POST /tugas/tambah
    SvelteKit->>PageServer: actions.default()
    PageServer->>Prisma: create()
    Prisma->>MySQL: INSERT task
    MySQL-->>Prisma: success
    Prisma-->>PageServer: task
    PageServer-->>SvelteKit: redirect /tugas
    SvelteKit-->>Browser: 302 Redirect
```

---

## 7. Route Protection Flow

```
flowchart LR
    A[Request] --> B[hooks.server.ts]
    B --> C{Cookie exists?}
    C -->|No| D[locals.user = null]
    C -->|Yes| E[validateSessionToken]
    E --> F{Valid?}
    F -->|No| G[Clear cookie]
    F -->|Yes| H[Set locals.user]
    
    D --> I[+layout.server.ts]
    G --> I
    H --> I
    
    I --> J{Protected route?}
    J -->|Yes| K{User exists?}
    K -->|No| L[Redirect /login]
    K -->|Yes| M[Render page]
    J -->|No| M
```

---

## Cara Pakai di Draw.io

1. Buka draw.io
2. Insert → Advanced → Mermaid
3. Copy salah satu kode di atas (tanpa ```)
4. Paste dan klik Insert
