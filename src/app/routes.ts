import { createBrowserRouter } from 'react-router';
import { RootLayout } from './components/RootLayout';
import { PatientBookingView } from './components/PatientBookingView';
import { DoctorScheduleView } from './components/DoctorScheduleView';
import { AdminDashboardView } from './components/AdminDashboardView';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      { index: true, Component: PatientBookingView },
      { path: 'patient', Component: PatientBookingView },
      { path: 'doctor', Component: DoctorScheduleView },
      { path: 'admin', Component: AdminDashboardView },
    ],
  },
]);
