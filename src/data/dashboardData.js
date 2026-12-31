/**
 * Official, verifiable PMFBY national metrics reported by the
 * Press Information Bureau (PIB), Ministry of Agriculture & Farmers Welfare, GoI.
 *
 * No fabricated state-wise rupee, district, or crop-level statistics are stored here.
 * For live granular state/district/crop datasets, users are linked directly to the
 * official PMFBY Graphical Dashboard and downloadable report archives.
 */

export const VERIFIED_NATIONAL_STATS = [
  {
    id: 'applications-insured',
    label: 'Cumulative Applications Insured',
    value: '92.46+ Crore',
    period: 'Kharif 2016 to Rabi 2025–26',
    source: 'PIB / Ministry of Agriculture & Farmers Welfare',
  },
  {
    id: 'claims-paid-apps',
    label: 'Farmer Applications Paid Claims',
    value: '26.33+ Crore',
    period: 'Kharif 2016 to Rabi 2025–26',
    source: 'PIB / Ministry of Agriculture & Farmers Welfare',
  },
  {
    id: 'claims-disbursed',
    label: 'Total Claims Disbursed',
    value: '₹2.06+ Lakh Cr',
    period: 'Kharif 2016 to Rabi 2025–26',
    source: 'PIB / Ministry of Agriculture & Farmers Welfare',
  },
  {
    id: 'budget-2026-27',
    label: 'Union Budget Outlay (2026–27)',
    value: '₹12,200 Crore',
    period: 'FY 2026–27 Allocation',
    source: 'PIB / Government of India Budget',
  },
];

export const VERIFIED_ANNUAL_ENROLMENT = {
  period: '2024–25',
  farmersEnrolled: '4.19 Crore',
  previousPeriod: '2022–23',
  previousFarmers: '3.17 Crore',
  growthPercent: '+32%',
  approxAreaInsured: '6.2 Crore Hectares',
  source: 'Press Information Bureau (PIB), Government of India',
};

/**
 * Real implementation status of Indian States & UTs under PMFBY / RWBCIS.
 * Coordinates correspond to real State/UT administrative capitals for Leaflet markers.
 * Note: Exact participation can vary by season (Kharif/Rabi); always confirm active
 * crop notifications on the official PMFBY portal.
 */
export const INDIA_STATES_INFO = [
  { name: 'Andhra Pradesh', status: 'Participating', lat: 16.51, lng: 80.65, notes: 'Confirm active notified districts and seasonal crops on the official portal.' },
  { name: 'Arunachal Pradesh', status: 'Participating', lat: 27.08, lng: 93.61, notes: 'Participating state under notified crop seasons.' },
  { name: 'Assam', status: 'Participating', lat: 26.14, lng: 91.74, notes: 'Active crop insurance participation across notified districts.' },
  { name: 'Bihar', status: 'Rejoined', lat: 25.59, lng: 85.14, notes: 'Announced return to PMFBY starting Rabi 2026–27 after operating a state scheme.' },
  { name: 'Chhattisgarh', status: 'Participating', lat: 21.25, lng: 81.63, notes: 'Major participating state for paddy and seasonal crops.' },
  { name: 'Goa', status: 'Participating', lat: 15.50, lng: 73.83, notes: 'Participating state under notified seasonal frameworks.' },
  { name: 'Gujarat', status: 'Non-Participating', lat: 23.22, lng: 72.64, notes: 'Historically opted out of PMFBY and administers state-level relief schemes.' },
  { name: 'Haryana', status: 'Participating', lat: 30.73, lng: 76.78, notes: 'Major participating state for paddy, wheat, cotton, and mustard.' },
  { name: 'Himachal Pradesh', status: 'Participating', lat: 31.10, lng: 77.17, notes: 'Implements PMFBY and RWBCIS for notified horticultural & field crops.' },
  { name: 'Jharkhand', status: 'Participating', lat: 23.34, lng: 85.31, notes: 'Active participating state following re-engagement with the central scheme.' },
  { name: 'Karnataka', status: 'Participating', lat: 12.97, lng: 77.59, notes: 'Major participating state; verify state portal routing on pmfby.gov.in.' },
  { name: 'Kerala', status: 'Participating', lat: 8.52, lng: 76.94, notes: 'Implements PMFBY / RWBCIS for notified crops.' },
  { name: 'Madhya Pradesh', status: 'Participating', lat: 23.26, lng: 77.41, notes: 'One of the largest participating states by soybean and wheat coverage.' },
  { name: 'Maharashtra', status: 'Participating', lat: 19.08, lng: 72.88, notes: 'Major participating state covering cotton, soybean, pulses, and horticultural crops.' },
  { name: 'Manipur', status: 'Participating', lat: 24.82, lng: 93.94, notes: 'Participating state in North-East India.' },
  { name: 'Meghalaya', status: 'Participating', lat: 25.58, lng: 91.89, notes: 'Participating state in North-East India.' },
  { name: 'Mizoram', status: 'Participating', lat: 23.73, lng: 92.72, notes: 'Participating state in North-East India.' },
  { name: 'Nagaland', status: 'Participating', lat: 25.67, lng: 94.11, notes: 'Participating state in North-East India.' },
  { name: 'Odisha', status: 'Participating', lat: 20.30, lng: 85.82, notes: 'Major participating state with wide paddy enrollment.' },
  { name: 'Punjab', status: 'Non-Participating', lat: 30.73, lng: 76.78, notes: 'Historically has not implemented PMFBY; relies on state relief mechanisms.' },
  { name: 'Rajasthan', status: 'Participating', lat: 26.91, lng: 75.79, notes: 'Major participating state across Kharif and Rabi oilseeds, pulses, and cereals.' },
  { name: 'Sikkim', status: 'Participating', lat: 27.33, lng: 88.61, notes: 'Participating state under notified seasonal crops.' },
  { name: 'Tamil Nadu', status: 'Participating', lat: 13.08, lng: 80.27, notes: 'Active participating state covering paddy, pulses, and regional crops.' },
  { name: 'Telangana', status: 'Non-Participating', lat: 17.39, lng: 78.49, notes: 'Historically opted out in favour of state-level farmer support programs.' },
  { name: 'Tripura', status: 'Participating', lat: 23.83, lng: 91.29, notes: 'Participating state in North-East India.' },
  { name: 'Uttar Pradesh', status: 'Participating', lat: 26.85, lng: 80.95, notes: 'Major participating state across paddy, wheat, sugarcane, and pulses.' },
  { name: 'Uttarakhand', status: 'Participating', lat: 30.32, lng: 78.03, notes: 'Implements PMFBY and RWBCIS for notified plain and hill crops.' },
  { name: 'West Bengal', status: 'Rejoined', lat: 22.57, lng: 88.36, notes: 'Rejoined PMFBY starting Kharif 2026 after previously operating a state scheme.' },
  { name: 'Andaman and Nicobar Islands', status: 'Participating', lat: 11.62, lng: 92.73, notes: 'Union Territory; verify active seasonal crop notifications on official portal.' },
  { name: 'Chandigarh', status: 'Non-Participating', lat: 30.73, lng: 76.78, notes: 'Urban UT; check official portal for current notification status.' },
  { name: 'Dadra and Nagar Haveli and Daman and Diu', status: 'Participating', lat: 20.27, lng: 73.01, notes: 'Union Territory; verify active seasonal notifications on official portal.' },
  { name: 'Delhi', status: 'Non-Participating', lat: 28.61, lng: 77.21, notes: 'Verify current seasonal notification status on official portal.' },
  { name: 'Jammu and Kashmir', status: 'Participating', lat: 34.08, lng: 74.80, notes: 'Participating UT under notified field and horticultural crops.' },
  { name: 'Ladakh', status: 'Non-Participating', lat: 34.15, lng: 77.58, notes: 'Verify current seasonal notification status on official portal.' },
  { name: 'Lakshadweep', status: 'Non-Participating', lat: 10.57, lng: 72.64, notes: 'Verify current seasonal notification status on official portal.' },
  { name: 'Puducherry', status: 'Participating', lat: 11.94, lng: 79.81, notes: 'Participating Union Territory under notified seasonal crops.' },
];

export const STATE_STATUS_COLORS = {
  Participating: { fill: '#204B37', stroke: '#204B37', label: 'Participating (Active)' },
  Rejoined: { fill: '#6F9272', stroke: '#204B37', label: 'Rejoined (2026–27)' },
  'Non-Participating': { fill: '#C9D8C7', stroke: '#5A6B5E', label: 'Not Participating / Verify' },
};
