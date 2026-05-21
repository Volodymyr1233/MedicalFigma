import { useState } from 'react';
import { Calendar, Search, User, Settings, Clock, CheckCircle, XCircle, Trash2 } from 'lucide-react';

interface Appointment {
  id: string;
  doctor: string;
  specialty: string;
  date: string;
  time: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  doctorImage: string;
}

export function PatientBookingView() {
  const [activeView, setActiveView] = useState<'doctors' | 'appointments'>('doctors');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [selectedDay, setSelectedDay] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<number | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: '1',
      doctor: 'Dr. Sarah Anderson',
      specialty: 'Cardiologist',
      date: 'May 5, 2026',
      time: '10:00 AM',
      status: 'upcoming',
      doctorImage: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop',
    },
    {
      id: '2',
      doctor: 'Dr. Michael Chen',
      specialty: 'Dermatologist',
      date: 'April 15, 2026',
      time: '02:30 PM',
      status: 'completed',
      doctorImage: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop',
    },
    {
      id: '3',
      doctor: 'Dr. Emily Rodriguez',
      specialty: 'Pediatrician',
      date: 'April 10, 2026',
      time: '11:30 AM',
      status: 'completed',
      doctorImage: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200&h=200&fit=crop',
    },
  ]);

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const dates = [28, 29, 30, 1, 2, 3, 4];

  const timeSlots = [
    { time: '09:00 AM', available: true },
    { time: '09:30 AM', available: true },
    { time: '10:00 AM', available: false },
    { time: '10:30 AM', available: true },
    { time: '11:00 AM', available: false },
    { time: '11:30 AM', available: true },
    { time: '02:00 PM', available: true },
    { time: '02:30 PM', available: true },
    { time: '03:00 PM', available: false },
    { time: '03:30 PM', available: true },
    { time: '04:00 PM', available: true },
    { time: '04:30 PM', available: false },
  ];

  const doctors = [
    {
      name: 'Dr. Sarah Anderson',
      specialty: 'Cardiologist',
      experience: '15 years',
      rating: 4.9,
      reviews: 342,
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop',
    },
    {
      name: 'Dr. Michael Chen',
      specialty: 'Dermatologist',
      experience: '12 years',
      rating: 4.8,
      reviews: 289,
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop',
    },
    {
      name: 'Dr. Emily Rodriguez',
      specialty: 'Pediatrician',
      experience: '10 years',
      rating: 4.9,
      reviews: 412,
      image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200&h=200&fit=crop',
    },
  ];

  const filteredDoctors = selectedSpecialty
    ? doctors.filter(doc => doc.specialty.toLowerCase().includes(selectedSpecialty.toLowerCase()))
    : doctors;

  const handleBookAppointment = () => {
    if (selectedSlot && selectedDoctor !== null) {
      const doctor = doctors[selectedDoctor];
      const newAppointment: Appointment = {
        id: Date.now().toString(),
        doctor: doctor.name,
        specialty: doctor.specialty,
        date: `${days[selectedDay]}, Apr ${dates[selectedDay]}, 2026`,
        time: selectedSlot,
        status: 'upcoming',
        doctorImage: doctor.image,
      };
      setAppointments([newAppointment, ...appointments]);
      setSelectedSlot(null);
      setSelectedDoctor(null);
      setActiveView('appointments');
    }
  };

  const handleCancelAppointment = (id: string) => {
    setAppointments(appointments.map(apt =>
      apt.id === id ? { ...apt, status: 'cancelled' as const } : apt
    ));
  };

  const upcomingAppointments = appointments.filter(apt => apt.status === 'upcoming');
  const pastAppointments = appointments.filter(apt => apt.status !== 'upcoming');

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-xl font-semibold text-teal-700">MediBook</h1>
          <p className="text-sm text-gray-500 mt-1">Patient Portal</p>
        </div>

        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => setActiveView('doctors')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg ${
              activeView === 'doctors'
                ? 'bg-teal-50 text-teal-700 font-medium'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <User className="w-5 h-5" />
            Doctors
          </button>
          <button
            onClick={() => setActiveView('appointments')}
            className={`w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg ${
              activeView === 'appointments'
                ? 'bg-teal-50 text-teal-700 font-medium'
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Calendar className="w-5 h-5" />
            My Appointments
          </button>
          <button className="w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg text-gray-600 hover:bg-gray-50">
            <Settings className="w-5 h-5" />
            Settings
          </button>
        </nav>

        <div className="p-4 border-t border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center">
              <User className="w-5 h-5 text-teal-700" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">John Doe</p>
              <p className="text-xs text-gray-500">Patient</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-8">
          {activeView === 'doctors' ? (
            <>
              {/* Header */}
              <div className="mb-8">
                <h2 className="text-3xl font-semibold text-gray-900 mb-2">Find Your Doctor</h2>
                <p className="text-gray-600">Search and book appointments with top medical professionals</p>
              </div>

              {/* Search Bar */}
              <div className="mb-8">
                <div className="relative max-w-2xl">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by specialty (e.g., Cardiology, Dermatology, Pediatrics)"
                    value={selectedSpecialty}
                    onChange={(e) => setSelectedSpecialty(e.target.value)}
                    className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Doctor Cards */}
              <div className="space-y-6">
                {filteredDoctors.map((doctor, idx) => (
                  <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <div className="flex flex-col lg:flex-row">
                      {/* Doctor Info */}
                      <div className="p-6 lg:w-1/3 border-b lg:border-b-0 lg:border-r border-gray-200">
                        <div className="flex gap-4">
                          <img
                            src={doctor.image}
                            alt={doctor.name}
                            className="w-20 h-20 rounded-full object-cover"
                          />
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-900">{doctor.name}</h3>
                            <p className="text-teal-600 font-medium">{doctor.specialty}</p>
                            <p className="text-sm text-gray-500 mt-1">{doctor.experience} experience</p>
                            <div className="flex items-center gap-2 mt-2">
                              <div className="flex items-center gap-1">
                                <span className="text-yellow-500">★</span>
                                <span className="text-sm font-medium text-gray-900">{doctor.rating}</span>
                              </div>
                              <span className="text-sm text-gray-500">({doctor.reviews} reviews)</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Calendar */}
                      <div className="p-6 lg:w-2/3">
                        <h4 className="text-sm font-semibold text-gray-900 mb-4">Select a date and time</h4>

                        {/* Days */}
                        <div className="flex gap-2 mb-6">
                          {days.map((day, dayIdx) => (
                            <button
                              key={dayIdx}
                              onClick={() => {
                                setSelectedDay(dayIdx);
                                setSelectedDoctor(idx);
                              }}
                              className={`flex-1 py-3 px-2 rounded-lg border-2 transition-all ${
                                selectedDay === dayIdx && selectedDoctor === idx
                                  ? 'border-teal-500 bg-teal-50'
                                  : 'border-gray-200 hover:border-gray-300'
                              }`}
                            >
                              <div className="text-xs text-gray-500">{day}</div>
                              <div className={`text-sm font-semibold mt-1 ${
                                selectedDay === dayIdx && selectedDoctor === idx ? 'text-teal-700' : 'text-gray-900'
                              }`}>
                                {dates[dayIdx]}
                              </div>
                            </button>
                          ))}
                        </div>

                        {/* Time Slots */}
                        <div className="grid grid-cols-4 gap-2">
                          {timeSlots.map((slot, slotIdx) => (
                            <button
                              key={slotIdx}
                              onClick={() => {
                                if (slot.available) {
                                  setSelectedSlot(slot.time);
                                  setSelectedDoctor(idx);
                                }
                              }}
                              disabled={!slot.available}
                              className={`py-2 px-3 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                                slot.available
                                  ? selectedSlot === slot.time && selectedDoctor === idx
                                    ? 'bg-teal-600 text-white'
                                    : 'bg-white border-2 border-gray-200 text-gray-900 hover:border-teal-500'
                                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                              }`}
                            >
                              <Clock className="w-3 h-3" />
                              {slot.time}
                              {!slot.available && <XCircle className="w-3 h-3" />}
                            </button>
                          ))}
                        </div>

                        {selectedSlot && selectedDoctor === idx && (
                          <button
                            onClick={handleBookAppointment}
                            className="mt-4 w-full bg-teal-600 text-white py-3 rounded-lg font-semibold hover:bg-teal-700 transition-colors flex items-center justify-center gap-2"
                          >
                            <CheckCircle className="w-5 h-5" />
                            Book Appointment at {selectedSlot}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              {/* My Appointments View */}
              <div className="mb-8">
                <h2 className="text-3xl font-semibold text-gray-900 mb-2">My Appointments</h2>
                <p className="text-gray-600">View and manage your medical appointments</p>
              </div>

              {/* Upcoming Appointments */}
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Upcoming Appointments</h3>
                {upcomingAppointments.length > 0 ? (
                  <div className="space-y-4">
                    {upcomingAppointments.map((appointment) => (
                      <div key={appointment.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <img
                              src={appointment.doctorImage}
                              alt={appointment.doctor}
                              className="w-16 h-16 rounded-full object-cover"
                            />
                            <div>
                              <h4 className="text-lg font-semibold text-gray-900">{appointment.doctor}</h4>
                              <p className="text-teal-600 font-medium">{appointment.specialty}</p>
                              <div className="flex items-center gap-4 mt-2">
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                  <Calendar className="w-4 h-4" />
                                  {appointment.date}
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                  <Clock className="w-4 h-4" />
                                  {appointment.time}
                                </div>
                              </div>
                            </div>
                          </div>
                          <button
                            onClick={() => handleCancelAppointment(appointment.id)}
                            className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                            Cancel
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-gray-50 rounded-xl p-8 text-center">
                    <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-600">No upcoming appointments</p>
                    <button
                      onClick={() => setActiveView('doctors')}
                      className="mt-4 text-teal-600 hover:text-teal-700 font-medium"
                    >
                      Book an appointment
                    </button>
                  </div>
                )}
              </div>

              {/* Appointment History */}
              <div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Appointment History</h3>
                {pastAppointments.length > 0 ? (
                  <div className="space-y-4">
                    {pastAppointments.map((appointment) => (
                      <div key={appointment.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 opacity-75">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <img
                              src={appointment.doctorImage}
                              alt={appointment.doctor}
                              className="w-16 h-16 rounded-full object-cover"
                            />
                            <div>
                              <h4 className="text-lg font-semibold text-gray-900">{appointment.doctor}</h4>
                              <p className="text-gray-600 font-medium">{appointment.specialty}</p>
                              <div className="flex items-center gap-4 mt-2">
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                  <Calendar className="w-4 h-4" />
                                  {appointment.date}
                                </div>
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                  <Clock className="w-4 h-4" />
                                  {appointment.time}
                                </div>
                              </div>
                            </div>
                          </div>
                          <span
                            className={`px-4 py-2 rounded-lg text-sm font-semibold ${
                              appointment.status === 'completed'
                                ? 'bg-green-100 text-green-700'
                                : 'bg-gray-100 text-gray-700'
                            }`}
                          >
                            {appointment.status === 'completed' ? 'Completed' : 'Cancelled'}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-gray-50 rounded-xl p-8 text-center">
                    <Clock className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-600">No appointment history</p>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
