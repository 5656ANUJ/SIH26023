// Mock data to simulate the PostgreSQL database and Qdrant Vector Store

export const mockDashboardStats = {
  documentsUploaded: 1432,
  reportsGenerated: 342,
  queriesAnswered: 8904,
  extractionAccuracy: 96.4,
};

export const mockProductionData = [
  { name: 'Jan', 'Coal India': 4000, 'CMPDI': 2400 },
  { name: 'Feb', 'Coal India': 3000, 'CMPDI': 1398 },
  { name: 'Mar', 'Coal India': 2000, 'CMPDI': 9800 },
  { name: 'Apr', 'Coal India': 2780, 'CMPDI': 3908 },
  { name: 'May', 'Coal India': 1890, 'CMPDI': 4800 },
  { name: 'Jun', 'Coal India': 2390, 'CMPDI': 3800 },
  { name: 'Jul', 'Coal India': 3490, 'CMPDI': 4300 },
];

export const mockDocuments = [
  { id: 'DOC-001', name: 'Annual_Geological_Report_2024.pdf', status: 'Completed', date: '2026-08-20', type: 'PDF' },
  { id: 'DOC-002', name: 'Production_Summary_Q2.xlsx', status: 'Completed', date: '2026-08-21', type: 'Excel' },
  { id: 'DOC-003', name: 'Scanned_Mine_Survey_JH.pdf', status: 'Processing', date: '2026-08-22', type: 'Scanned PDF' },
  { id: 'DOC-004', name: 'Ministry_Inquiry_May.docx', status: 'Failed', date: '2026-08-22', type: 'DOCX' },
];

export const mockExtractedEntities = {
  documentId: 'DOC-001',
  fileName: 'Annual_Geological_Report_2024.pdf',
  entities: [
    { field: 'Mine Name', value: 'Jharia Block II', confidence: 0.98, page: 4 },
    { field: 'Mine Code', value: 'JH-042', confidence: 0.99, page: 4 },
    { field: 'Coal Grade', value: 'G4 - Coking Coal', confidence: 0.94, page: 7 },
    { field: 'Production', value: '2.4 MT', confidence: 0.88, page: 12 },
    { field: 'Reserve', value: '45.2 MT', confidence: 0.91, page: 14 },
    { field: 'Latitude', value: '23.7500° N', confidence: 0.97, page: 2 },
    { field: 'Longitude', value: '86.4167° E', confidence: 0.97, page: 2 },
    { field: 'District', value: 'Dhanbad', confidence: 0.99, page: 1 },
    { field: 'State', value: 'Jharkhand', confidence: 0.99, page: 1 },
    { field: 'Year', value: '2024', confidence: 0.99, page: 1 },
    { field: 'Company', value: 'BCCL (Coal India)', confidence: 0.96, page: 1 },
  ]
};

export const mockCitations = [
  {
    id: 'cite-1',
    document: 'Annual_Geological_Report_2024.pdf',
    page: 12,
    confidence: 0.96,
    text: "The Jharia Block II mine reported a total extraction of 2.4 MT of G4 coking coal during the fiscal year 2024-2025, marking a 4% increase from the previous cycle.",
  },
  {
    id: 'cite-2',
    document: 'Production_Summary_Q2.xlsx',
    page: 'Sheet 1',
    confidence: 0.99,
    text: "Row 14: JH-042 | Jharia Block II | Q2 Prod: 0.6 MT",
  }
];
