# DriveLock AI

DriveLock AI is an AI-powered road-safety intelligence platform that combines real-time traffic analysis with a speed-aware driver safety module. It detects road violations, congestion, unsafe movement, and accident risks from traffic video while helping reduce driver distraction with Safe Driving Mode.

## Problem
Road safety requires more than a single driver alert. Cities need real-time intelligence to detect congestion, dangerous driving, helmet violations, traffic signal breaches, triple riding, and accident situations before they escalate into serious incidents. At the same time, drivers need smartphone protection that reduces distraction without blocking emergency access.

## Proposed Solution
DriveLock AI unifies these needs in one platform:

- Traffic Camera → AI Vision Engine → Detection + Tracking → Traffic Event Engine → Real-Time Dashboard
- Vehicle Speed → Driver Safety App → Safe Driving Mode → Safer Driver

The platform presents a demo-ready dashboard that models how a real AI pipeline would work while preserving the existing Drive Lock speed logic for a practical driver-safety demonstration.

## Key Features
- AI traffic dashboard with summary cards for cameras, vehicles, violations, congestion, accidents, and alerts
- Dedicated violation cards for helmet detection, triple riding, wrong-side driving, red-light violations, congestion, and accident detection
- AI video analysis workflow with upload, analysis state, detection counts, confidence, timestamps, and processed result area
- Live demo simulation with dynamic traffic counters and alert refresh
- Traffic map with camera markers and location-based event monitoring
- Analytics section with trend charts and incident summaries
- Driver Safety module with speed slider, limit threshold, driver/passenger modes, emergency access, and phone lock simulation
- Responsive and accessible interface suitable for desktop, tablet, and mobile

## Architecture
The frontend is implemented as a simple static HTML/CSS/JavaScript application so it remains deployable on Vercel without unnecessary framework overhead.

### Frontend
- index.html: unified single-page dashboard and module layout
- style.css: product styling, responsive layouts, cards, buttons, and phone mockup UI
- script.js: state management, mock data consumption, demo logic, and UI rendering
- services/mockTrafficApi.js: centralized mock data layer and API abstraction that can later be swapped with a real backend

### API Architecture
- POST /api/analyze-video
- GET /api/analysis/{analysisId}
- GET /api/alerts
- GET /api/traffic
- GET /api/violations
- GET /api/analytics
- GET /api/cameras

The current implementation uses demo/mock data in a service layer so a future FastAPI or Python AI backend can plug in without redesigning the UI.

## AI Pipeline
This project is designed with a realistic future AI backend in mind:

Traffic Camera
↓
AI Vision Engine
↓
Detection + Tracking
↓
Traffic Event Engine
↓
Backend
↓
Real-Time Dashboard

Potential technology stack for the production system:
- OpenCV
- YOLO
- ByteTrack / DeepSORT
- Python service layer
- FastAPI backend
- object tracking and rule-based traffic analysis

## Driver Safety Module
The original Drive Lock concept remains active and is preserved as a core feature of the product:

Vehicle Speed
↓
Driver Safety App
↓
Safe Driving Mode
↓
Distraction Prevention
↓
Safer Driver

Features:
- Speed slider with configurable limit
- Driver mode and passenger mode
- Phone state simulation
- Emergency button and emergency access messaging
- Passenger verification flow
- Demo drive and reset logic

This behavior is a concept demo and clearly communicates that a real phone lock must be implemented through supported Android / OS-level Safe Driving Mode mechanisms, not by claiming the browser can lock a physical device.

## Technology Stack
- HTML5
- CSS3
- Vanilla JavaScript
- Responsive UI design
- Demo-ready mock data service layer
- Vercel-ready static deployment

## Installation
No package installation is required for the current front-end prototype.

1. Clone the project.
2. Open the folder in a browser, or run a local static server.
3. Load index.html directly or serve the directory using a simple HTTP server.

## Running Locally
From the project root:

```bash
python3 -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Demo Instructions
1. Open the page and review the unified DriveLock AI dashboard.
2. Inspect the Traffic Intelligence summary cards and active violations.
3. Open the AI Video Analysis section.
4. Upload a traffic video or use the demo video.
5. Click Analyze Traffic.
6. Review the simulated detection counts, events, and confidence values.
7. Open the Traffic Map and inspect alerting cameras.
8. Visit the Analytics section for trend summaries.
9. Open Driver Safety and adjust the speed/limit sliders to demonstrate SAFE → WARNING → SAFE DRIVING MODE behavior.
10. Use Emergency call and Passenger verify to confirm the safety model remains accessible and safe.

## Future AI Backend
The frontend is intentionally structured so a real AI backend can be connected later without redesigning the UI. The mock service layer can be replaced by an API adapter that calls a FastAPI service returning normalized traffic detection results.

## Limitations
- Current detection values are simulated demo data, not live city traffic data.
- The frontend does not perform real vehicle detection or traffic analysis in-browser.
- Video analysis is a front-end simulation designed to imitate backend results for hackathon demo purposes.
- The phone lock is a UX concept demonstration, not a physical device lock.

## Privacy Considerations
- No secrets or API credentials are hard-coded.
- No video upload is sent to a third-party service without direct user action.
- No unnecessary personal data is stored.
- Demo camera IDs and locations are synthetic and safe for presentation.

## Hackathon Demo Flow
1. Open DriveLock AI dashboard.
2. Show total vehicles, violations, and congestion.
3. Launch AI Video Analysis.
4. Upload or load demo video.
5. Click Analyze Traffic.
6. Show helmet violation, triple riding, wrong-side driving, red-light alert, and congestion detection.
7. Trigger the accident demo event.
8. Show the emergency alert panel.
9. Open the traffic map and highlight the affected camera.
10. Open Analytics and explain trend insights.
11. Open Driver Safety and demonstrate the speed evolution from safe to Safe Driving Mode.

## License
MIT.

## Status
This project is a front-end MVP and demo platform for the DriveLock AI concept. It is built to remain deployable on Vercel while preparing for future backend integration and camera AI processing.

