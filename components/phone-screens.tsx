'use client'

import { Home, Search, Calendar, User, Bell, Star, Clock, MapPin, ChevronRight } from 'lucide-react'

// Light theme colors matching the app screenshots
const colors = {
  bg: '#F7F1E3',
  bgCard: '#FDF8EF',
  bgCardAlt: '#FFF9F0',
  primary: '#CFA34A',
  primaryLight: 'rgba(207, 163, 74, 0.15)',
  text: '#2D2A26',
  textMuted: '#8B8680',
  border: 'rgba(207, 163, 74, 0.2)',
}

// Step 1: Home Dashboard
export function HomeDashboardScreen() {
  return (
    <div className="w-full h-full p-4 flex flex-col" style={{ backgroundColor: colors.bg, color: colors.text }}>
      {/* Status Bar */}
      <div className="flex justify-between items-center text-xs mb-4" style={{ color: colors.textMuted }}>
        <span>9:41</span>
        <div className="flex gap-1">
          <div className="w-6 h-3 rounded-sm" style={{ backgroundColor: colors.textMuted }} />
          <div className="w-1 h-1 rounded-full" style={{ backgroundColor: colors.textMuted }} />
          <div className="w-1 h-1 rounded-full" style={{ backgroundColor: colors.textMuted }} />
        </div>
      </div>

      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-sm" style={{ color: colors.textMuted }}>Namaste</p>
          <p className="font-semibold" style={{ color: colors.text }}>Welcome back</p>
        </div>
        <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: colors.primaryLight }}>
          <Bell className="w-4 h-4" style={{ color: colors.primary }} />
        </div>
      </div>

      {/* Search */}
      <div className="rounded-xl px-3 py-2.5 flex items-center gap-2 mb-4" style={{ backgroundColor: colors.bgCard, border: `1px solid ${colors.border}` }}>
        <Search className="w-4 h-4" style={{ color: colors.textMuted }} />
        <span className="text-sm" style={{ color: colors.textMuted }}>Search rituals...</span>
      </div>

      {/* Featured Ritual */}
      <div className="rounded-xl p-4 mb-4" style={{ backgroundColor: colors.bgCardAlt, border: `1px solid ${colors.border}` }}>
        <span className="text-xs font-medium" style={{ color: colors.primary }}>Featured Ritual</span>
        <h3 className="font-semibold mt-1" style={{ color: colors.text }}>Ganesh Puja</h3>
        <p className="text-xs mt-1" style={{ color: colors.textMuted }}>Begin your journey with blessings</p>
      </div>

      {/* Category Icons */}
      <div className="grid grid-cols-4 gap-2 mb-4">
        {['Pooja', 'Havan', 'Path', 'Aarti'].map((item) => (
          <div key={item} className="flex flex-col items-center">
            <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-1" style={{ backgroundColor: colors.primaryLight }}>
              <Star className="w-5 h-5" style={{ color: colors.primary }} />
            </div>
            <span className="text-xs" style={{ color: colors.textMuted }}>{item}</span>
          </div>
        ))}
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Bottom Nav */}
      <div className="flex justify-around py-3 rounded-xl" style={{ backgroundColor: colors.bgCard, border: `1px solid ${colors.border}` }}>
        <Home className="w-5 h-5" style={{ color: colors.primary }} />
        <Search className="w-5 h-5" style={{ color: colors.textMuted }} />
        <Calendar className="w-5 h-5" style={{ color: colors.textMuted }} />
        <User className="w-5 h-5" style={{ color: colors.textMuted }} />
      </div>
    </div>
  )
}

// Step 2: Explore Rituals
export function ExploreRitualsScreen() {
  const rituals = [
    { name: 'Satyanarayan Puja', duration: '2-3 hrs', rating: '4.9' },
    { name: 'Griha Pravesh', duration: '3-4 hrs', rating: '4.8' },
    { name: 'Navgraha Shanti', duration: '2 hrs', rating: '4.7' },
    { name: 'Rudrabhishek', duration: '1.5 hrs', rating: '4.9' },
  ]

  return (
    <div className="w-full h-full p-4 flex flex-col" style={{ backgroundColor: colors.bg, color: colors.text }}>
      {/* Status Bar */}
      <div className="flex justify-between items-center text-xs mb-4" style={{ color: colors.textMuted }}>
        <span>9:41</span>
        <div className="flex gap-1">
          <div className="w-6 h-3 rounded-sm" style={{ backgroundColor: colors.textMuted }} />
          <div className="w-1 h-1 rounded-full" style={{ backgroundColor: colors.textMuted }} />
          <div className="w-1 h-1 rounded-full" style={{ backgroundColor: colors.textMuted }} />
        </div>
      </div>

      {/* Header */}
      <h2 className="font-semibold text-lg mb-4" style={{ color: colors.text }}>Explore Rituals</h2>

      {/* Ritual List */}
      <div className="space-y-3 flex-1 overflow-auto">
        {rituals.map((ritual) => (
          <div key={ritual.name} className="rounded-xl p-3 flex items-center gap-3" style={{ backgroundColor: colors.bgCard, border: `1px solid ${colors.border}` }}>
            <div className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: colors.primaryLight }}>
              <Star className="w-5 h-5" style={{ color: colors.primary }} />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-sm truncate" style={{ color: colors.text }}>{ritual.name}</h3>
              <div className="flex items-center gap-2 text-xs mt-0.5" style={{ color: colors.textMuted }}>
                <Clock className="w-3 h-3" />
                <span>{ritual.duration}</span>
                <Star className="w-3 h-3" style={{ color: colors.primary }} />
                <span>{ritual.rating}</span>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 flex-shrink-0" style={{ color: colors.textMuted }} />
          </div>
        ))}
      </div>
    </div>
  )
}

// Step 3: Ritual Details
export function RitualDetailsScreen() {
  return (
    <div className="w-full h-full p-4 flex flex-col" style={{ backgroundColor: colors.bg, color: colors.text }}>
      {/* Status Bar */}
      <div className="flex justify-between items-center text-xs mb-4" style={{ color: colors.textMuted }}>
        <span>9:41</span>
        <div className="flex gap-1">
          <div className="w-6 h-3 rounded-sm" style={{ backgroundColor: colors.textMuted }} />
          <div className="w-1 h-1 rounded-full" style={{ backgroundColor: colors.textMuted }} />
          <div className="w-1 h-1 rounded-full" style={{ backgroundColor: colors.textMuted }} />
        </div>
      </div>

      {/* Title */}
      <h2 className="font-semibold text-lg mb-2" style={{ color: colors.text }}>Satyanarayan Puja</h2>
      
      {/* Duration & Rating */}
      <div className="flex items-center gap-4 text-sm mb-4" style={{ color: colors.textMuted }}>
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          <span>2-3 hours</span>
        </div>
        <div className="flex items-center gap-1">
          <Star className="w-4 h-4" style={{ color: colors.primary }} />
          <span>4.9 rating</span>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm mb-4 leading-relaxed" style={{ color: colors.textMuted }}>
        A sacred ritual dedicated to Lord Vishnu, performed for blessings of prosperity and well-being.
      </p>

      {/* Includes */}
      <div className="rounded-xl p-4 mb-4" style={{ backgroundColor: colors.bgCard, border: `1px solid ${colors.border}` }}>
        <span className="text-sm font-medium" style={{ color: colors.primary }}>Includes</span>
        <div className="flex flex-wrap gap-2 mt-2">
          {['Mantras', 'Offerings', 'Prasad'].map((item) => (
            <span key={item} className="px-3 py-1.5 rounded-full text-xs font-medium" style={{ backgroundColor: colors.primaryLight, color: colors.text }}>
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Book Button */}
      <button className="w-full py-3.5 font-semibold rounded-xl text-white" style={{ backgroundColor: colors.primary }}>
        Book Now
      </button>
    </div>
  )
}

// Step 4: Verified Priests
export function VerifiedPriestsScreen() {
  const priests = [
    { name: 'Pandit Sharma Ji', exp: '15 yrs exp', location: 'Delhi', rating: '4.9' },
    { name: 'Acharya Mishra', exp: '20 yrs exp', location: 'Varanasi', rating: '4.9' },
    { name: 'Pandit Trivedi Ji', exp: '12 yrs exp', location: 'Mumbai', rating: '4.9' },
  ]

  return (
    <div className="w-full h-full p-4 flex flex-col" style={{ backgroundColor: colors.bg, color: colors.text }}>
      {/* Status Bar */}
      <div className="flex justify-between items-center text-xs mb-4" style={{ color: colors.textMuted }}>
        <span>9:41</span>
        <div className="flex gap-1">
          <div className="w-6 h-3 rounded-sm" style={{ backgroundColor: colors.textMuted }} />
          <div className="w-1 h-1 rounded-full" style={{ backgroundColor: colors.textMuted }} />
          <div className="w-1 h-1 rounded-full" style={{ backgroundColor: colors.textMuted }} />
        </div>
      </div>

      {/* Header */}
      <h2 className="font-semibold text-lg mb-4" style={{ color: colors.text }}>Select Priest</h2>

      {/* Priest List */}
      <div className="space-y-3 flex-1 overflow-auto">
        {priests.map((priest) => (
          <div key={priest.name} className="rounded-xl p-3 flex items-center gap-3" style={{ backgroundColor: colors.bgCard, border: `1px solid ${colors.border}` }}>
            <div className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: colors.primaryLight }}>
              <User className="w-6 h-6" style={{ color: colors.primary }} />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-medium text-sm" style={{ color: colors.text }}>{priest.name}</h3>
              <div className="flex items-center gap-2 text-xs mt-1" style={{ color: colors.textMuted }}>
                <span>{priest.exp}</span>
                <MapPin className="w-3 h-3" />
                <span>{priest.location}</span>
              </div>
            </div>
            <div className="flex items-center gap-1 text-sm" style={{ color: colors.primary }}>
              <Star className="w-3 h-3" />
              <span>{priest.rating}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// Step 5: Seamless Booking
export function SeamlessBookingScreen() {
  const bookingDetails = [
    { label: 'Ritual', value: 'Satyanarayan Puja' },
    { label: 'Priest', value: 'Pandit Sharma Ji' },
    { label: 'Date', value: 'March 28, 2026' },
    { label: 'Time', value: '10:00 AM' },
  ]

  return (
    <div className="w-full h-full p-4 flex flex-col" style={{ backgroundColor: colors.bg, color: colors.text }}>
      {/* Status Bar */}
      <div className="flex justify-between items-center text-xs mb-4" style={{ color: colors.textMuted }}>
        <span>9:41</span>
        <div className="flex gap-1">
          <div className="w-6 h-3 rounded-sm" style={{ backgroundColor: colors.textMuted }} />
          <div className="w-1 h-1 rounded-full" style={{ backgroundColor: colors.textMuted }} />
          <div className="w-1 h-1 rounded-full" style={{ backgroundColor: colors.textMuted }} />
        </div>
      </div>

      {/* Header */}
      <h2 className="font-semibold text-lg mb-4" style={{ color: colors.text }}>Confirm Booking</h2>

      {/* Booking Details */}
      <div className="space-y-0 mb-4 rounded-xl overflow-hidden" style={{ backgroundColor: colors.bgCard, border: `1px solid ${colors.border}` }}>
        {bookingDetails.map((item, index) => (
          <div 
            key={item.label} 
            className="flex justify-between items-center py-3 px-4"
            style={{ borderBottom: index < bookingDetails.length - 1 ? `1px solid ${colors.border}` : 'none' }}
          >
            <span className="text-sm" style={{ color: colors.textMuted }}>{item.label}</span>
            <span className="text-sm font-medium" style={{ color: colors.text }}>{item.value}</span>
          </div>
        ))}
      </div>

      {/* Total Amount */}
      <div className="rounded-xl p-4 flex justify-between items-center mb-4" style={{ backgroundColor: colors.bgCardAlt, border: `1px solid ${colors.border}` }}>
        <span className="font-medium" style={{ color: colors.text }}>Total Amount</span>
        <span className="text-xl font-bold" style={{ color: colors.primary }}>₹2,100</span>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Confirm Button */}
      <button className="w-full py-3.5 font-semibold rounded-xl text-white" style={{ backgroundColor: colors.primary }}>
        Confirm & Pay
      </button>
    </div>
  )
}
