
import { Patient, Doctor, Appointment, InventoryItem, LabReport, Bill } from './types';

export const MOCK_PATIENTS: Patient[] = [
  { id: 'P001', name: 'John Doe', age: 45, gender: 'Male', bloodGroup: 'O+', phone: '123-456-7890', email: 'john@example.com', address: '123 Pine St', lastVisit: '2023-10-12' },
  { id: 'P002', name: 'Jane Smith', age: 32, gender: 'Female', bloodGroup: 'A-', phone: '987-654-3210', email: 'jane@example.com', address: '456 Oak Ave', lastVisit: '2023-11-05' },
  { id: 'P003', name: 'Robert Brown', age: 60, gender: 'Male', bloodGroup: 'B+', phone: '555-019-9999', email: 'robert@example.com', address: '789 Maple Dr', lastVisit: '2023-11-15' },
];

export const MOCK_DOCTORS: Doctor[] = [
  { id: 'D001', name: 'Dr. Sarah Wilson', specialization: 'Cardiology', department: 'Heart Center', experience: 15, availability: ['Mon', 'Wed', 'Fri'] },
  { id: 'D002', name: 'Dr. Michael Chen', specialization: 'Neurology', department: 'Neuro Science', experience: 10, availability: ['Tue', 'Thu'] },
  { id: 'D003', name: 'Dr. Emily Adams', specialization: 'Pediatrics', department: 'Childrens Ward', experience: 8, availability: ['Mon', 'Tue', 'Wed'] },
];

export const MOCK_APPOINTMENTS: Appointment[] = [
  { id: 'A001', patientId: 'P001', patientName: 'John Doe', doctorId: 'D001', doctorName: 'Dr. Sarah Wilson', date: '2023-12-01', time: '10:00 AM', status: 'Scheduled', reason: 'Regular Checkup' },
  { id: 'A002', patientId: 'P002', patientName: 'Jane Smith', doctorId: 'D002', doctorName: 'Dr. Michael Chen', date: '2023-12-02', time: '02:30 PM', status: 'Scheduled', reason: 'Migraine Issues' },
];

export const MOCK_INVENTORY: InventoryItem[] = [
  { id: 'I001', name: 'Paracetamol', category: 'General', stock: 500, price: 5, expiryDate: '2025-05-20' },
  { id: 'I002', name: 'Amoxicillin', category: 'Antibiotic', stock: 200, price: 12, expiryDate: '2024-12-10' },
  { id: 'I003', name: 'Lisinopril', category: 'Heart', stock: 150, price: 20, expiryDate: '2025-01-15' },
];

export const MOCK_LAB_REPORTS: LabReport[] = [
  { id: 'L001', patientId: 'P001', testName: 'Blood Sugar', date: '2023-11-10', status: 'Completed', result: '95 mg/dL' },
  { id: 'L002', patientId: 'P002', testName: 'MRI Scan', date: '2023-11-12', status: 'Pending' },
];

export const MOCK_BILLS: Bill[] = [
  { id: 'B001', patientId: 'P001', amount: 150, status: 'Paid', date: '2023-11-10', services: ['Consultation', 'Lab Test'] },
  { id: 'B002', patientId: 'P002', amount: 2500, status: 'Unpaid', date: '2023-11-12', services: ['MRI Scan', 'Consultation'] },
];
