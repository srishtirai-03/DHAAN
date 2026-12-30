/**
 * Official statutory PMFBY farmer maximum premium share caps
 * as defined in the PMFBY Operational Guidelines.
 *
 * For exact district- and crop-specific Sum Insured & actuarial rates,
 * farmers must use the official PMFBY Premium Calculator at:
 * https://pmfby.gov.in/premiumCalculator
 */

export const STATUTORY_SEASONS = [
  {
    id: 'Kharif',
    label: 'Kharif (All Foodgrain & Oilseed Crops)',
    maxFarmerRate: 2.0,
    note: 'Farmers pay a maximum of 2% of Sum Insured (or actual actuarial rate, whichever is lower).',
  },
  {
    id: 'Rabi',
    label: 'Rabi (All Foodgrain & Oilseed Crops)',
    maxFarmerRate: 1.5,
    note: 'Farmers pay a maximum of 1.5% of Sum Insured (or actual actuarial rate, whichever is lower).',
  },
  {
    id: 'Annual',
    label: 'Annual Commercial / Horticultural Crops',
    maxFarmerRate: 5.0,
    note: 'Farmers pay a maximum of 5% of Sum Insured (or actual actuarial rate, whichever is lower).',
  },
];

export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Jammu and Kashmir',
  'Puducherry',
  'Dadra and Nagar Haveli and Daman and Diu',
];
