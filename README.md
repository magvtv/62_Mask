# 62_Mask - Anonymous Truth Web App

## Overview

"A man is least himself when he talks in his own person. Give him a mask, and he will tell you the truth." — Oscar Wilde.

**Mask** is a web application inspired by the social psychology of anonymous confessions. It enables users to anonymously submit and receive messages within a structured group or room environment. The app is structured around the idea that individuals are more likely to express honest thoughts when their identity is concealed. It aims to combine the anonymity of apps like NGL and Sarahah with a new twist: a personal dashboard of what others have anonymously said about you.

---

## Features

### 1. **Anonymous Message Rooms**

- Users can join public or closed rooms (e.g., "3rd Year Computer Science" or "Dorm Alpha").
- Messages are submitted anonymously by anyone in the room.
- Each message must be tagged to a user alias (e.g., `ZRW42`) but not the author.
- There is no way to trace who submitted a message.

### 2. **Alias System (Target Identity)**

- Every user gets a unique **alias** (3 letters + 2 numbers, e.g., `ZRW42`) on signup.
- One-time custom alias change available to prevent abuse.
- Aliases can be shared with others to receive feedback anonymously.
- A user can only view messages where they are the **target alias**.
- Alias uniqueness enforced globally.

### 3. **Personal Feedback Dashboard**

- Logged-in users see an exclusive dashboard with:
  - All messages sent about them.
  - No visibility into others' feedback.
  - Visual analytics like tone clouds, word trends, or timeline breakdowns.
  - Encrypted local export for personal data backup.

### 4. **AI-Powered Moderation Engine**

- All messages pass through **Perspective API** toxicity filter (70% threshold).
- NLP tone analysis to auto-label tone (supportive, sarcastic, flirty, etc.).
- Report and flag system to penalize misuse.
- Shadowban system (7-day first offense, 30-day second, permanent third).
- 24-hour appeal window for false positives.

### 5. **Gamified Prompts & Leaderboards** _(Phase 2 - v2)_

- Weekly anonymous challenges: “Say something kind to 3 people.”
- Confession-based games: “Can you guess who this is about?”
- Karma system for upvotes/downvotes to highlight meaningful content.

### 6. **Room Management (Admin or Trusted Roles)**

- Room creators get moderation powers (mute, remove, shadowban users).
- Room activity scores to promote healthy interactions.
- 6-character alphanumeric room codes (e.g., `ABC123`).
- 500 user capacity per room (soft limit).

### 7. **Privacy by Design**

- No IP or metadata exposed to clients.
- Timestamp masking (date only, no exact time).
- Messages are ephemeral (opt-in: 24h, 7d, or 30d auto-delete).
- Device fingerprint-based authentication (no email/password required).

* Rate limiting: 10 messages/hour per device, 100 messages/day per room.

### 8. **Shareable Profile Pages**

- Users can share a public-facing page (e.g., `truthjar.com/ZRW42`) where others can submit thoughts anonymously.
- Feedback here still routes to private dashboard.

* Public submissions have separate rate limiting.

---

## Tech Stack (Confirmed)

### Frontend

- **React** + Vite
- TailwindCSS for styling
- shadcn/ui for components

* Dark mode support

### Backend

- Node.js + Express
- Socket.IO for real-time messaging
- JWT with device fingerprint authentication

* Redis for session management

### Database

- MongoDB (primary data store)
- Redis (caching and sessions)

### NLP & AI Tools

- Perspective API for toxicity filtering
- HuggingFace transformers for tone classification

### Deployment

- Vercel (frontend)
- Railway/Render (backend)
- MongoDB Atlas (database)

* Sentry (error tracking)
* LogRocket (session replay)

---

## Development Roadmap (MVP - Phases 0-6)

### Phase 0: Foundation (Week 1)

- Project setup and monorepo structure
- CI/CD pipeline configuration
- Database schema design
- API contract documentation

### Phase 1: Authentication Core (Week 2)

- Device fingerprint generation
- JWT token system
- User registration flow
- Rate limiting implementation

### Phase 2: Room System (Week 3)

- Room CRUD operations
- Room code generation
- Public vs closed room logic
- Room member management

### Phase 3: Messaging Core (Week 4-5)

- Message creation and storage
- Real-time WebSocket delivery
- Message edit/delete functionality
- Ephemeral message support

### Phase 4: Personal Dashboard (Week 6)

- User-specific message retrieval
- Timestamp masking
- Basic analytics view
- Data export functionality

### Phase 5: Moderation Engine (Week 7)

- Perspective API integration
- Auto-flagging system
- Report submission flow
- Shadowban implementation

### Phase 6: Public Profile Pages (Week 8)

- Public profile route (`/:alias`)
- Anonymous submission form
- SEO optimization
- Load testing

### Phase 7-12: Post-MVP Features

- Analytics & tone analysis
- Frontend polish
- Testing & QA
- Deployment & launch
- v2 Gamification

---

## Repository Usage

### Issues Section

- Use `feature:` label to propose new features
- Use `bug:` label for functional problems
- Use `enhancement:` for UI/UX or logic improvements
- Use `security:` label for anonymity or abuse vulnerabilities

---

## Project Structure

```bash
62_Mask/
├── frontend/              # React + Vite + Tailwind + shadcn/ui
├── backend/               # Node.js + Express + Socket.IO
├── docs/                  # API and database documentation
└── .github/               # CI/CD workflows
```

---

## License

MIT
