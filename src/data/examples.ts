import { getRandomDate } from "../utils";
import { Doctor, Patient, Appointment, Message, Chat } from "../interfaces";

const fakeDoctors: Doctor[] = [
  {
    id: "d1",
    email: "doctor1@example.com",
    profile: {
      firstName: "Dr. Jane",
      lastName: "Doe",
      phone: "555-0001",
      address: "123 Medical Center Dr",
      dateOfBirth: getRandomDate(),
      gender: "Female",
    },
    specialty: "Cardiology",
    yearsOfExperience: 20,
    bio: "Experienced cardiologist with a passion for patient care.",
  },
  {
    id: "d2",
    email: "doctor2@example.com",
    profile: {
      firstName: "Dr. John",
      lastName: "Smith",
      phone: "555-0002",
      address: "456 Healthcare Ave",
      dateOfBirth: getRandomDate(),
      gender: "Male",
    },
    specialty: "Neurology",
    yearsOfExperience: 25,
    bio: "Neurologist dedicated to treating disorders of the nervous system.",
  },
];

const fakePatients: Patient[] = [
  {
    id: "p1",
    email: "patient1@example.com",
    profile: {
      firstName: "Patient",
      lastName: "One",
      phone: "555-1001",
      address: "123 Patient St",
      dateOfBirth: getRandomDate(),
      gender: "Male",
    },
    medicalHistory: [
      {
        id: "mh1",
        condition: "Hypertension",
        dateDiagnosed: "1/1/2024",
        treatment: "Medication and lifestyle changes",
      },
    ],
  },
  {
    id: "p2",
    email: "patient2@example.com",
    profile: {
      firstName: "Patient",
      lastName: "Two",
      phone: "555-1002",
      address: "456 Patient Ave",
      dateOfBirth: getRandomDate(),
      gender: "Female",
    },
    medicalHistory: [
      {
        id: "mh2",
        condition: "Diabetes",
        dateDiagnosed: "2/1/2024",
        treatment: "Insulin therapy and dietary changes",
      },
    ],
  },
  {
    id: "p3",
    email: "patient3@example.com",
    profile: {
      firstName: "Patient",
      lastName: "Three",
      phone: "555-1003",
      address: "789 Patient Blvd",
      dateOfBirth: getRandomDate(),
      gender: "Male",
    },
    medicalHistory: [
      {
        id: "mh3",
        condition: "Asthma",
        dateDiagnosed: "3/1/2024",
        treatment: "Inhalers and avoiding triggers",
      },
    ],
  },
  {
    id: "p4",
    email: "patient4@example.com",
    profile: {
      firstName: "Patient",
      lastName: "Four",
      phone: "555-1004",
      address: "321 Patient Lane",
      dateOfBirth: getRandomDate(),
      gender: "Female",
    },
    medicalHistory: [
      {
        id: "mh4",
        condition: "Arthritis",
        dateDiagnosed: "4/1/2024",
        treatment: "Physical therapy and pain management",
      },
    ],
  },
  {
    id: "p5",
    email: "patient5@example.com",
    profile: {
      firstName: "Patient",
      lastName: "Five",
      phone: "555-1005",
      address: "654 Patient Court",
      dateOfBirth: getRandomDate(),
      gender: "Male",
    },
    medicalHistory: [
      {
        id: "mh5",
        condition: "Migraine",
        dateDiagnosed: "5/1/2024",
        treatment: "Medication and stress management",
      },
    ],
  },
];

const fakeAppointments: Appointment[] = [
  {
    id: "a1",
    patient: fakePatients[0],
    doctorId: "d1",
    date: "2024-01-15",
    time: "10:00",
    reason: "Regular checkup",
    status: "accepted",
  },
  {
    id: "a2",
    patient: fakePatients[1],
    doctorId: "d2",
    date: "2024-01-16",
    time: "14:00",
    reason: "Follow-up consultation",
    status: "pending",
  },
  {
    id: "a3",
    patient: fakePatients[2],
    doctorId: "d1",
    date: "2024-01-17",
    time: "09:00",
    reason: "Initial consultation",
    status: "accepted",
  },
  {
    id: "a4",
    patient: fakePatients[3],
    doctorId: "d2",
    date: "2024-01-18",
    time: "11:00",
    reason: "Treatment review",
    status: "pending",
  },
  {
    id: "a5",
    patient: fakePatients[4],
    doctorId: "d1",
    date: "2024-01-19",
    time: "15:00",
    reason: "Emergency consultation",
    status: "rejected",
  },
];

const fakeMessages: Message[] = [
  {
    id: "m1",
    content: "Hello, I have a question about my medication.",
    senderId: "p1",
    receiverId: "d1",
    timestamp: "2024-01-15T10:00:00Z",
  },
  {
    id: "m2",
    content: "I can help you with that. What specific concerns do you have?",
    senderId: "d1",
    receiverId: "p1",
    timestamp: "2024-01-15T10:05:00Z",
  },
  {
    id: "m3",
    content: "I'm experiencing some side effects from the new prescription.",
    senderId: "p1",
    receiverId: "d1",
    timestamp: "2024-01-15T10:10:00Z",
  },
  {
    id: "m4",
    content: "Please describe the side effects you're experiencing.",
    senderId: "d1",
    receiverId: "p1",
    timestamp: "2024-01-15T10:15:00Z",
  },
];

const fakeChats: Chat[] = [
  {
    id: "c1",
    patientId: "p1",
    messages: fakeMessages,
    timestamp: "2024-01-15T10:00:00Z",
  },
  {
    id: "c2",
    patientId: "p2",
    messages: [],
    timestamp: "2024-01-16T14:00:00Z",
  },
];

export { fakeDoctors, fakePatients, fakeAppointments, fakeMessages, fakeChats };