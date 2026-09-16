export const mockTrafficData = {
  overview: {
    vehicles: 1248,
    violations: 37,
    congestion: "HIGH",
    accidents: 2,
    alerts: 14,
    helmet: 12,
    tripleRiding: 5,
    wrongSide: 8,
    redLight: 10,
    activeCameras: 12,
    trafficDensity: "HIGH",
    safetyStatus: "SAFE DRIVING MODE READY"
  },
  trafficStatus: {
    density: "HIGH",
    vehicles: 87,
    averageSpeed: 14,
    trend: [58, 62, 72, 69, 83, 71, 66],
    labels: ["08 AM", "10 AM", "12 PM", "02 PM", "05 PM", "07 PM", "09 PM"]
  },
  violationBreakdown: [
    { type: "Helmet Violations", count: 12, status: "ACTIVE", confidence: 94, lastDetected: "19:42:13", location: "Camera C-07", icon: "🛵" },
    { type: "Triple Riding", count: 5, status: "ACTIVE", confidence: 96, lastDetected: "19:41:10", location: "Camera C-03", icon: "👥" },
    { type: "Wrong-Side Driving", count: 8, status: "MONITORING", confidence: 92, lastDetected: "19:40:24", location: "Camera C-04", icon: "🛣️" },
    { type: "Red-Light Violations", count: 10, status: "ACTIVE", confidence: 91, lastDetected: "19:39:09", location: "Camera C-02", icon: "🚦" },
    { type: "Traffic Congestion", count: 3, status: "HIGH", confidence: 88, lastDetected: "19:38:39", location: "Sector 17", icon: "🚗" },
    { type: "Accident Detection", count: 2, status: "CRITICAL", confidence: 89, lastDetected: "19:42:13", location: "Junction 04", icon: "🚨" }
  ],
  alerts: [
    {
      id: "AL-101",
      type: "ACCIDENT",
      severity: "CRITICAL",
      message: "Accident detected near Junction 04",
      location: "Sector 17 Junction",
      camera: "CAM-04",
      time: "19:42:13",
      confidence: 89,
      status: "ACTIVE"
    },
    {
      id: "AL-102",
      type: "RED_LIGHT",
      severity: "HIGH",
      message: "Vehicle crossed red signal while signal was active",
      location: "Chandigarh Junction 02",
      camera: "CAM-02",
      time: "19:41:07",
      confidence: 91,
      status: "ACTIVE"
    },
    {
      id: "AL-103",
      type: "WRONG_SIDE",
      severity: "HIGH",
      message: "Vehicle detected moving against expected direction",
      location: "Road 7 / Sector 19",
      camera: "CAM-05",
      time: "19:39:55",
      confidence: 94,
      status: "REVIEW"
    },
    {
      id: "AL-104",
      type: "HELMET_VIOLATION",
      severity: "WARNING",
      message: "Two-wheeler rider without helmet detected",
      location: "Junction 07",
      camera: "CAM-07",
      time: "19:38:12",
      confidence: 92,
      status: "ACTIVE"
    },
    {
      id: "AL-105",
      type: "TRIPLE_RIDING",
      severity: "WARNING",
      message: "Three riders detected on one motorcycle",
      location: "Market Road",
      camera: "CAM-03",
      time: "19:36:58",
      confidence: 96,
      status: "ACTIVE"
    },
    {
      id: "AL-106",
      type: "CONGESTION",
      severity: "INFO",
      message: "Severe traffic congestion near central corridor",
      location: "Sector 17 Highway",
      camera: "CAM-01",
      time: "19:35:10",
      confidence: 88,
      status: "MONITORING"
    }
  ],
  analytics: {
    totalVehicles: 1248,
    totalViolations: 37,
    helmetViolations: 12,
    tripleRiding: 5,
    wrongSideDriving: 8,
    redLightViolations: 10,
    accidents: 2,
    congestionEvents: 3,
    violationsByHour: [8, 11, 18, 14, 21, 17],
    violationsByType: [12, 5, 8, 10, 2],
    congestionByTime: [55, 63, 72, 81, 67, 74],
    incidentsByCamera: [5, 8, 4, 10, 6]
  },
  cameras: [
    { id: "CAM-01", location: "Chandigarh Junction 01", status: "ONLINE", trafficLevel: "MODERATE", lastEvent: "Flow stable", x: 24, y: 30 },
    { id: "CAM-02", location: "Chandigarh Junction 02", status: "ONLINE", trafficLevel: "HIGH", lastEvent: "Red-light alert", x: 58, y: 23 },
    { id: "CAM-03", location: "Sector 17 Road", status: "ONLINE", trafficLevel: "HIGH", lastEvent: "Triple rider alert", x: 43, y: 60 },
    { id: "CAM-04", location: "Junction 04", status: "ONLINE", trafficLevel: "ACCIDENT", lastEvent: "Accident alert", x: 68, y: 44 },
    { id: "CAM-05", location: "Road 7 / Sector 19", status: "ONLINE", trafficLevel: "HIGH", lastEvent: "Wrong-side violation", x: 77, y: 70 }
  ],
  demoAnalysis: {
    fileName: "demo_traffic_scene_01.mp4",
    vehiclesDetected: 42,
    helmetViolations: 3,
    tripleRiding: 2,
    wrongSideDriving: 1,
    redLightViolations: 4,
    accidents: 0,
    congestion: "HIGH",
    confidence: 94,
    events: [
      { name: "Helmet violation", confidence: 94, time: "19:42:18" },
      { name: "Triple riding", confidence: 96, time: "19:42:05" },
      { name: "Wrong-side driving", confidence: 91, time: "19:41:49" },
      { name: "Red-light violation", confidence: 90, time: "19:41:22" },
      { name: "Congestion spike", confidence: 88, time: "19:40:58" }
    ]
  }
};

export const trafficApi = {
  getOverview() {
    return JSON.parse(JSON.stringify(mockTrafficData.overview));
  },
  getTrafficStatus() {
    return JSON.parse(JSON.stringify(mockTrafficData.trafficStatus));
  },
  getAlerts() {
    return JSON.parse(JSON.stringify(mockTrafficData.alerts));
  },
  getViolations() {
    return JSON.parse(JSON.stringify(mockTrafficData.violationBreakdown));
  },
  getAnalytics() {
    return JSON.parse(JSON.stringify(mockTrafficData.analytics));
  },
  getCameras() {
    return JSON.parse(JSON.stringify(mockTrafficData.cameras));
  },
  analyzeVideo(fileName = "demo_traffic_scene_01.mp4") {
    return {
      ...JSON.parse(JSON.stringify(mockTrafficData.demoAnalysis)),
      fileName
    };
  }
};
