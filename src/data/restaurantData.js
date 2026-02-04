export const restaurantInfo = {
  name: 'Oak and the Barrel',
  tagline: "New York's Premier Destination for Steak, Sushi & Craft Beers",
  shortTagline: 'Fine Dining NYC',

  address: {
    street: '123 Oak Street',
    city: 'New York',
    state: 'NY',
    zip: '10001',
    full: '123 Oak Street, New York, NY 10001',
  },

  phone: '(212) 555-0123',
  email: 'hello@oakandbarrel.com',

  hours: {
    monday: { open: '11:00 AM', close: '10:00 PM' },
    tuesday: { open: '11:00 AM', close: '10:00 PM' },
    wednesday: { open: '11:00 AM', close: '10:00 PM' },
    thursday: { open: '11:00 AM', close: '10:00 PM' },
    friday: { open: '11:00 AM', close: '12:00 AM' },
    saturday: { open: '10:00 AM', close: '12:00 AM' },
    sunday: { open: '10:00 AM', close: '9:00 PM' },
  },

  hoursDisplay: [
    { days: 'Monday - Thursday', hours: '11:00 AM - 10:00 PM' },
    { days: 'Friday', hours: '11:00 AM - 12:00 AM' },
    { days: 'Saturday', hours: '10:00 AM - 12:00 AM' },
    { days: 'Sunday', hours: '10:00 AM - 9:00 PM' },
  ],

  social: {
    instagram: 'https://instagram.com/oakandbarrel',
    facebook: 'https://facebook.com/oakandbarrel',
    twitter: 'https://twitter.com/oakandbarrel',
  },

  story: {
    paragraphs: [
      "Oak and the Barrel was born from a simple vision: to create a gathering place where families and friends could come together over exceptional food in a warm, welcoming atmosphere. Founded in 2015, our restaurant has grown from a neighborhood gem into one of New York City's most beloved dining destinations.",
      "Our culinary philosophy bridges East and West, bringing together the precision of Japanese sushi artistry with the bold flavors of American steakhouse tradition. Every dish that leaves our kitchen represents our commitment to sourcing the finest ingredients—from USDA Prime beef to fresh-caught fish flown in daily from Tokyo's Tsukiji Market.",
      "We believe great food tastes even better when paired with exceptional drinks. Our craft beer program features rotating selections from local New York breweries alongside international favorites, while our curated wine list offers the perfect complement to any meal.",
      "At Oak and the Barrel, we're more than a restaurant—we're a community. Our Friday night jazz sessions and Saturday afternoon acoustic performances have become neighborhood traditions, bringing people together through the universal languages of music and food. Whether you're celebrating a special occasion or simply enjoying a weeknight dinner with the family, we're honored to be part of your story.",
    ],
    values: [
      'Family-friendly atmosphere',
      'Locally sourced ingredients',
      'Sustainable practices',
      'Community focused',
    ],
  },
};

export const timeSlots = [
  '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM',
  '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM',
  '5:00 PM', '5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM',
  '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM',
];

export const partySizes = [
  { value: '1', label: '1 Guest' },
  { value: '2', label: '2 Guests' },
  { value: '3', label: '3 Guests' },
  { value: '4', label: '4 Guests' },
  { value: '5', label: '5 Guests' },
  { value: '6', label: '6 Guests' },
  { value: '7', label: '7 Guests' },
  { value: '8+', label: '8+ Guests (Contact Us)' },
];
