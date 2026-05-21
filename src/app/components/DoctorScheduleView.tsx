import { useState } from 'react';
import { Calendar, Clock, User, Settings, X, Plus } from 'lucide-react';

export function DoctorScheduleView() {
  const [workStart, setWorkStart] = useState('09:00');
  const [workEnd, setWorkEnd] = useState('17:00');
  const [breakStart, setBreakStart] = useState('12:00');
  const [breakEnd, setBreakEnd] = useState('13:00');
  const [daysOff, setDaysOff] = useState<string[]>(['Sunday']);

  const hours = Array.from({ length: 10 }, (_, i) => i + 8);
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const appointments = [
    { day: 'Monday', time: '09:00', duration: 1, patient: 'Emily Johnson', type: 'Consultation' },
    { day: 'Monday', time: '10:30', duration: 0.5, patient: 'Robert Smith', type: 'Follow-up' },
    { day: 'Monday', time: '14:00', duration: 1, patient: 'Maria Garcia', type: 'Consultation' },
    { day: 'Tuesday', time: '09:00', duration: 1, patient: 'James Wilson', type: 'Consultation' },
    { day: 'Tuesday', time: '11:00', duration: 0.5, patient: 'Patricia Brown', type: 'Follow-up' },
    { day: 'Tuesday', time: '15:30', duration: 1, patient: 'Michael Davis', type: 'Consultation' },
    { day: 'Wednesday', time: '10:00', duration: 1, patient: 'Jennifer Martinez', type: 'Consultation' },
    { day: 'Wednesday', time: '14:30', duration: 0.5, patient: 'David Anderson', type: 'Follow-up' },
    { day: 'Thursday', time: '09:30', duration: 1, patient: 'Lisa Taylor', type: 'Consultation' },
    { day: 'Thursday', time: '13:00', duration: 1, patient: 'Christopher Thomas', type: 'Consultation' },
    { day: 'Friday', time: '10:00', duration: 0.5, patient: 'Sarah White', type: 'Follow-up' },
    { day: 'Friday', time: '14:00', duration: 1, patient: 'Daniel Harris', type: 'Consultation' },
    { day: 'Saturday', time: '09:00', duration: 1, patient: 'Karen Clark', type: 'Consultation' },
    { day: 'Saturday', time: '11:00', duration: 0.5, patient: 'Matthew Lewis', type: 'Follow-up' },
  ];

  const getAppointmentStyle = (hour: number, day: string) => {
    const appointment = appointments.find(
      (apt) => apt.day === day && parseInt(apt.time.split(':')[0]) === hour
    );
    if (appointment) {
      return {
        height: `${appointment.duration * 100}%`,
        background: appointment.type === 'Consultation' ? 'bg-teal-500' : 'bg-blue-500',
      };
    }
    return null;
  };

  const toggleDayOff = (day: string) => {
    setDaysOff(prev =>
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day]
    );
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">Schedule Management</h1>
              <p className="text-sm text-gray-500 mt-1">Week of April 27 - May 3, 2026</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <img
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100&h=100&fit=crop"
                  alt="Dr. Michael Chen"
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="text-sm font-semibold text-gray-900">Dr. Michael Chen</p>
                  <p className="text-xs text-gray-500">Dermatologist</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Schedule Grid */}
        <div className="p-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="grid grid-cols-8 border-b border-gray-200">
              <div className="p-4 bg-gray-50 font-semibold text-sm text-gray-600">Time</div>
              {days.map((day, idx) => (
                <div
                  key={idx}
                  className={`p-4 bg-gray-50 font-semibold text-sm text-center ${
                    daysOff.includes(day) ? 'bg-gray-200 text-gray-400' : 'text-gray-900'
                  }`}
                >
                  {day}
                  {daysOff.includes(day) && (
                    <div className="text-xs font-normal text-gray-500 mt-1">Day Off</div>
                  )}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-8">
              {hours.map((hour) => (
                <>
                  <div key={`time-${hour}`} className="p-4 border-r border-gray-200 text-sm text-gray-600">
                    {hour}:00
                  </div>
                  {days.map((day, dayIdx) => {
                    const appointment = appointments.find(
                      (apt) => apt.day === day && parseInt(apt.time.split(':')[0]) === hour
                    );
                    const isDayOff = daysOff.includes(day);

                    return (
                      <div
                        key={`${day}-${hour}`}
                        className={`relative border-r border-b border-gray-200 min-h-20 ${
                          isDayOff ? 'bg-gray-100' : ''
                        }`}
                      >
                        {appointment && !isDayOff && (
                          <div
                            className={`absolute inset-0 m-1 p-2 rounded text-white text-xs ${
                              appointment.type === 'Consultation' ? 'bg-teal-500' : 'bg-blue-500'
                            }`}
                          >
                            <div className="flex items-start justify-between">
                              <div>
                                <p className="font-semibold">{appointment.patient}</p>
                                <p className="mt-1 opacity-90">{appointment.type}</p>
                                <p className="mt-1 opacity-75">{appointment.time}</p>
                              </div>
                              <button className="hover:bg-white/20 rounded p-1">
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Side Panel */}
      <aside className="w-80 bg-white border-l border-gray-200 overflow-y-auto">
        <div className="p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">Schedule Settings</h2>

          {/* Working Hours */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4 text-teal-600" />
              Working Hours
            </h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-gray-600 mb-1">Start Time</label>
                <input
                  type="time"
                  value={workStart}
                  onChange={(e) => setWorkStart(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">End Time</label>
                <input
                  type="time"
                  value={workEnd}
                  onChange={(e) => setWorkEnd(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>
          </div>

          {/* Break Times */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-teal-600" />
              Break Time
            </h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs text-gray-600 mb-1">Break Start</label>
                <input
                  type="time"
                  value={breakStart}
                  onChange={(e) => setBreakStart(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-600 mb-1">Break End</label>
                <input
                  type="time"
                  value={breakEnd}
                  onChange={(e) => setBreakEnd(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
              </div>
            </div>
          </div>

          {/* Days Off */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Days Off</h3>
            <div className="space-y-2">
              {days.map((day) => (
                <label key={day} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={daysOff.includes(day)}
                    onChange={() => toggleDayOff(day)}
                    className="w-4 h-4 text-teal-600 border-gray-300 rounded focus:ring-teal-500"
                  />
                  <span className="text-sm text-gray-700">{day}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Legend */}
          <div className="mb-6">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Appointment Types</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-teal-500 rounded"></div>
                <span className="text-sm text-gray-700">Consultation</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-500 rounded"></div>
                <span className="text-sm text-gray-700">Follow-up</span>
              </div>
            </div>
          </div>

          <button className="w-full bg-teal-600 text-white py-3 rounded-lg font-semibold hover:bg-teal-700 transition-colors">
            Save Settings
          </button>
        </div>
      </aside>
    </div>
  );
}
