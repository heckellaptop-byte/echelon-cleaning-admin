'use client';

import { useMemo, useState } from 'react';
import {
  CalendarDays,
  CheckCircle2,
  CircleDollarSign,
  Home,
  LogOut,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  User,
  Users,
} from 'lucide-react';

const bookings = [
  {
    id: 'EC-1048',
    customer: 'Jasmine Reed',
    phone: '(713) 555-0188',
    email: 'jasmine@email.com',
    address: '2200 Westcreek Ln Apt 418, Houston, TX',
    service: 'Signature Clean',
    plan: 'Bi-Weekly',
    date: 'Apr 30, 2026',
    time: '10:00 AM',
    total: 214,
    payment: 'Paid',
    status: 'Awaiting Confirmation',
    notes: 'Gate code 1129. Small dog inside crate.',
    addOns: ['Inside Fridge', 'Pet Hair Treatment'],
  },
  {
    id: 'EC-1049',
    customer: 'Marcus Bell',
    phone: '(832) 555-0142',
    email: 'marcus@email.com',
    address: '1450 Lake Robbins Dr Apt 902, The Woodlands, TX',
    service: 'Elite Deep Clean',
    plan: 'One-Time',
    date: 'May 1, 2026',
    time: '2:00 PM',
    total: 289,
    payment: 'Paid',
    status: 'Confirmed',
    notes: 'Parking garage visitor spot. Focus on bathrooms.',
    addOns: ['Inside Oven', 'Interior Windows'],
  },
  {
    id: 'EC-1050',
    customer: 'Ari Gomez',
    phone: '(281) 555-0164',
    email: 'ari@email.com',
    address: '3300 Sage Rd Apt 1205, Houston, TX',
    service: 'Refresh Clean',
    plan: 'Monthly',
    date: 'May 2, 2026',
    time: '8:00 AM',
    total: 119,
    payment: 'Paid',
    status: 'Cleaner Assigned',
    notes: 'Call on arrival. No pets.',
    addOns: ['Balcony Sweep'],
  },
];

const nav = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'bookings', label: 'Bookings', icon: CalendarDays },
  { id: 'customers', label: 'Customers', icon: Users },
  { id: 'messages', label: 'SMS Queue', icon: MessageSquare },
  { id: 'settings', label: 'Settings', icon: ShieldCheck },
];

function Badge({ children, tone = 'dark' }: { children: React.ReactNode; tone?: 'dark' | 'green' | 'amber' | 'blue' | 'purple' }) {
  const tones = {
    dark: 'bg-stone-900 text-white',
    green: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    amber: 'bg-amber-50 text-amber-800 border border-amber-200',
    blue: 'bg-blue-50 text-blue-800 border border-blue-200',
    purple: 'bg-purple-50 text-purple-800 border border-purple-200',
  };
  return <span className={`rounded-full px-3 py-1 text-xs font-medium ${tones[tone]}`}>{children}</span>;
}

function getStatusTone(status: string) {
  if (status === 'Awaiting Confirmation') return 'amber';
  if (status === 'Confirmed') return 'blue';
  if (status === 'Cleaner Assigned') return 'purple';
  return 'green';
}

export default function EchelonCleaningAdminWebsite() {
  const [activeNav, setActiveNav] = useState('dashboard');
  const [selectedBookingId, setSelectedBookingId] = useState(bookings[0].id);
  const [search, setSearch] = useState('');

  const selectedBooking = bookings.find((booking) => booking.id === selectedBookingId) || bookings[0];

  const filteredBookings = useMemo(() => {
    return bookings.filter((booking) =>
      `${booking.customer} ${booking.id} ${booking.service} ${booking.status}`
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <main className="min-h-screen bg-[#f8f1e7] text-stone-900">
      <div className="grid min-h-screen lg:grid-cols-[280px_1fr]">
        <aside className="border-r border-amber-200 bg-[#251b16] p-5 text-white">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-200 to-yellow-500 text-stone-950 shadow-lg">
              <Sparkles className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-amber-200">Echelon</p>
              <h1 className="text-lg font-bold">Admin</h1>
            </div>
          </div>

          <div className="mt-8 rounded-3xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-amber-200 text-stone-950">
                <User className="h-5 w-5" />
              </div>
              <div>
                <p className="font-semibold">Owner Access</p>
                <p className="text-xs text-stone-300">admin@echeloncleaning.com</p>
              </div>
            </div>
            <div className="mt-4"><Badge tone="green">Admin Only</Badge></div>
          </div>

          <nav className="mt-8 space-y-2">
            {nav.map((item) => {
              const Icon = item.icon;
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveNav(item.id)}
                  className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-sm transition ${
                    active ? 'bg-amber-200 text-stone-950' : 'text-stone-300 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <button className="mt-8 flex w-full items-center justify-start rounded-2xl px-4 py-3 text-sm text-stone-300 hover:bg-white/10 hover:text-white">
            <LogOut className="mr-2 h-4 w-4" /> Sign Out
          </button>
        </aside>

        <section className="p-5 md:p-8">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-amber-700">Private Dashboard</p>
              <h2 className="mt-1 text-3xl font-bold tracking-tight">Echelon Cleaning Backend</h2>
              <p className="mt-2 text-stone-600">Manage paid bookings, customer updates, and text confirmations.</p>
            </div>
            <div className="flex gap-3">
              <button className="rounded-2xl border border-amber-300 bg-white px-4 py-3 text-stone-800 hover:bg-amber-50">Export Bookings</button>
              <button className="rounded-2xl bg-stone-900 px-4 py-3 text-white hover:bg-stone-800">New Manual Booking</button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-4">
            {[
              { icon: CircleDollarSign, label: 'Paid Today', value: '$622' },
              { icon: CalendarDays, label: 'Upcoming', value: '18' },
              { icon: MessageSquare, label: 'Texts Queued', value: '4' },
              { icon: Users, label: 'Subscribers', value: '34' },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="rounded-3xl border border-amber-200 bg-white p-5 shadow-sm">
                  <Icon className="h-6 w-6 text-amber-700" />
                  <p className="mt-4 text-sm text-stone-500">{stat.label}</p>
                  <p className="text-3xl font-bold">{stat.value}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-6 grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
            <div className="rounded-[2rem] border border-amber-200 bg-white p-5 shadow-sm">
              <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                <div>
                  <h3 className="text-xl font-bold">Paid Booking Requests</h3>
                  <p className="text-sm text-stone-500">These customers paid before requesting their cleaning.</p>
                </div>
                <div className="relative w-full md:w-72">
                  <Search className="absolute left-3 top-3.5 h-4 w-4 text-stone-400" />
                  <input
                    className="w-full rounded-2xl border border-amber-200 bg-white py-3 pl-9 pr-3 outline-none focus:ring-2 focus:ring-amber-300"
                    placeholder="Search bookings..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
              </div>

              <div className="mt-5 space-y-3">
                {filteredBookings.map((booking) => (
                  <button
                    key={booking.id}
                    onClick={() => setSelectedBookingId(booking.id)}
                    className={`w-full rounded-3xl border p-4 text-left transition ${
                      selectedBookingId === booking.id
                        ? 'border-amber-400 bg-amber-50'
                        : 'border-stone-100 bg-white hover:border-amber-200 hover:bg-amber-50/40'
                    }`}
                  >
                    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-semibold">{booking.customer}</p>
                          <Badge tone="green">{booking.payment}</Badge>
                          <Badge tone={getStatusTone(booking.status) as any}>{booking.status}</Badge>
                        </div>
                        <p className="mt-1 text-sm text-stone-500">{booking.id} · {booking.service} · {booking.plan}</p>
                      </div>
                      <div className="text-left md:text-right">
                        <p className="font-bold">${booking.total.toFixed(2)}</p>
                        <p className="text-sm text-stone-500">{booking.date} · {booking.time}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-amber-200 bg-white p-5 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-bold">Booking Detail</h3>
                  <p className="text-sm text-stone-500">{selectedBooking.id}</p>
                </div>
                <Badge>${selectedBooking.total.toFixed(2)} Paid</Badge>
              </div>

              <div className="mt-5 space-y-5">
                <div className="rounded-3xl bg-[#fff8ed] p-4">
                  <p className="text-lg font-bold">{selectedBooking.customer}</p>
                  <div className="mt-3 space-y-2 text-sm text-stone-600">
                    <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-amber-700" /> {selectedBooking.phone}</p>
                    <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-amber-700" /> {selectedBooking.email}</p>
                    <p className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 text-amber-700" /> {selectedBooking.address}</p>
                  </div>
                </div>

                <div className="grid gap-3 md:grid-cols-2">
                  <Info label="Service" value={selectedBooking.service} />
                  <Info label="Plan" value={selectedBooking.plan} />
                  <Info label="Date" value={selectedBooking.date} />
                  <Info label="Time" value={selectedBooking.time} />
                </div>

                <div>
                  <p className="mb-2 text-sm font-semibold text-stone-700">Add-ons</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedBooking.addOns.map((item) => <Badge key={item} tone="amber">{item}</Badge>)}
                  </div>
                </div>

                <div className="rounded-2xl bg-stone-50 p-4">
                  <p className="text-sm font-semibold text-stone-700">Customer notes</p>
                  <p className="mt-1 text-sm text-stone-600">{selectedBooking.notes}</p>
                </div>

                <div className="space-y-2">
                  <p className="text-sm font-semibold text-stone-700">Update booking status</p>
                  <select className="w-full rounded-2xl border border-amber-200 bg-white p-3 outline-none focus:ring-2 focus:ring-amber-300" defaultValue={selectedBooking.status}>
                    <option>Awaiting Confirmation</option>
                    <option>Confirmed</option>
                    <option>Cleaner Assigned</option>
                    <option>On The Way</option>
                    <option>Completed</option>
                  </select>
                </div>

                <div className="grid gap-3 md:grid-cols-2">
                  <button className="rounded-2xl bg-stone-900 px-4 py-4 text-white hover:bg-stone-800">
                    <MessageSquare className="mr-2 inline h-4 w-4" /> Send Confirm Text
                  </button>
                  <button className="rounded-2xl border border-amber-300 bg-white px-4 py-4 text-amber-800 hover:bg-amber-50">
                    <Mail className="mr-2 inline h-4 w-4" /> Email Customer
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            <div className="rounded-[2rem] border border-amber-200 bg-white p-5 shadow-sm lg:col-span-2">
              <h3 className="text-xl font-bold">How this backend works</h3>
              <p className="text-sm text-stone-500">Simple MVP flow for Echelon Cleaning.</p>
              <div className="mt-4 grid gap-3 md:grid-cols-2">
                {[
                  'Customer pays in the app before the booking request is created.',
                  'Booking is saved in Supabase so the dashboard and app stay updated.',
                  'A new booking email is sent to your business inbox.',
                  'You press Send Confirm Text to confirm with the customer.',
                  'Changing the status updates the customer account progress tracker.',
                  'Completed jobs stay in history for receipts and repeat bookings.',
                ].map((item) => (
                  <div key={item} className="flex gap-3 rounded-2xl bg-[#fff8ed] p-4 text-sm text-stone-600">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-amber-200 bg-white p-5 shadow-sm">
              <h3 className="text-xl font-bold">Integrations</h3>
              <div className="mt-4 space-y-3">
                {[
                  ['Supabase', 'Database, login, booking statuses'],
                  ['Stripe', 'Payments before appointment request'],
                  ['Twilio', 'Text confirmations and reminders'],
                  ['Resend', 'Booking emails to your inbox'],
                ].map(([name, description]) => (
                  <div key={name} className="rounded-2xl bg-[#fff8ed] p-4">
                    <p className="font-semibold">{name}</p>
                    <p className="text-sm text-stone-500">{description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-stone-100 p-4">
      <p className="text-sm text-stone-500">{label}</p>
      <p className="font-semibold">{value}</p>
    </div>
  );
}
