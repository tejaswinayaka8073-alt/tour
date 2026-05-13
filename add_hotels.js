const fs = require('fs');

const path = './data/store.js';
let content = fs.readFileSync(path, 'utf8');

const newHotels = [
  // Bangalore (needs 1)
  { hotelName: 'Shangri-La', city: 'Bangalore', type: 'Suite', pricePerNight: 15000, amenities: ['WiFi','Pool','Spa'], category: 'luxury', lat: 12.99, lng: 77.58 },

  // Mysore (needs 4)
  { hotelName: 'Royal Orchid', city: 'Mysore', type: 'Deluxe', pricePerNight: 5500, amenities: ['WiFi','Pool'], category: 'mid', lat: 12.31, lng: 76.65 },
  { hotelName: 'Lalitha Mahal Palace', city: 'Mysore', type: 'Suite', pricePerNight: 9500, amenities: ['WiFi','Spa'], category: 'luxury', lat: 12.30, lng: 76.66 },
  { hotelName: 'Sandesh The Prince', city: 'Mysore', type: 'Deluxe', pricePerNight: 4500, amenities: ['WiFi','Gym'], category: 'mid', lat: 12.31, lng: 76.65 },
  { hotelName: 'Roopa Elite', city: 'Mysore', type: 'Standard', pricePerNight: 2500, amenities: ['WiFi'], category: 'budget', lat: 12.31, lng: 76.65 },

  // Chitradurga (needs 4)
  { hotelName: 'Amogha International', city: 'Chitradurga', type: 'Deluxe', pricePerNight: 3000, amenities: ['WiFi','AC'], category: 'mid', lat: 14.22, lng: 76.40 },
  { hotelName: 'Mourya Hotel', city: 'Chitradurga', type: 'Standard', pricePerNight: 1500, amenities: ['WiFi'], category: 'budget', lat: 14.22, lng: 76.40 },
  { hotelName: 'Revathi Hotel', city: 'Chitradurga', type: 'Standard', pricePerNight: 1200, amenities: ['WiFi'], category: 'budget', lat: 14.22, lng: 76.40 },
  { hotelName: 'Ravi Mayur International', city: 'Chitradurga', type: 'Deluxe', pricePerNight: 2500, amenities: ['WiFi','AC'], category: 'budget', lat: 14.22, lng: 76.40 },

  // Udupi (needs 5)
  { hotelName: 'Country Inn & Suites', city: 'Udupi', type: 'Suite', pricePerNight: 5500, amenities: ['WiFi','Pool'], category: 'luxury', lat: 13.34, lng: 74.74 },
  { hotelName: 'White Lotus', city: 'Udupi', type: 'Deluxe', pricePerNight: 4000, amenities: ['WiFi','AC'], category: 'mid', lat: 13.34, lng: 74.74 },
  { hotelName: 'Samanvay Boutique', city: 'Udupi', type: 'Deluxe', pricePerNight: 3500, amenities: ['WiFi','AC'], category: 'mid', lat: 13.34, lng: 74.74 },
  { hotelName: 'Kediyoor Hotel', city: 'Udupi', type: 'Standard', pricePerNight: 2500, amenities: ['WiFi'], category: 'budget', lat: 13.34, lng: 74.74 },
  { hotelName: 'Hotel Janardana', city: 'Udupi', type: 'Standard', pricePerNight: 1500, amenities: ['WiFi'], category: 'budget', lat: 13.34, lng: 74.74 },

  // Davanagere (needs 4)
  { hotelName: 'Sankama Boutique Hotel', city: 'Davanagere', type: 'Suite', pricePerNight: 4000, amenities: ['WiFi','Restaurant'], category: 'mid', lat: 14.46, lng: 75.92 },
  { hotelName: 'Srigandha Residency', city: 'Davanagere', type: 'Deluxe', pricePerNight: 2500, amenities: ['WiFi','AC'], category: 'budget', lat: 14.46, lng: 75.92 },
  { hotelName: 'Apoorva Resorts', city: 'Davanagere', type: 'Deluxe', pricePerNight: 5000, amenities: ['WiFi','Pool'], category: 'mid', lat: 14.46, lng: 75.92 },
  { hotelName: 'Shanthi Comforts', city: 'Davanagere', type: 'Standard', pricePerNight: 1500, amenities: ['WiFi'], category: 'budget', lat: 14.46, lng: 75.92 },

  // Hubli (needs 4)
  { hotelName: 'Denissons Hotel', city: 'Hubli', type: 'Suite', pricePerNight: 6000, amenities: ['WiFi','Pool'], category: 'luxury', lat: 15.35, lng: 75.14 },
  { hotelName: 'Clarks Inn', city: 'Hubli', type: 'Deluxe', pricePerNight: 3500, amenities: ['WiFi','Gym'], category: 'mid', lat: 15.35, lng: 75.14 },
  { hotelName: 'Cotton County', city: 'Hubli', type: 'Deluxe', pricePerNight: 4500, amenities: ['WiFi','Pool'], category: 'mid', lat: 15.35, lng: 75.14 },
  { hotelName: 'Kamat Yatrinivas', city: 'Hubli', type: 'Standard', pricePerNight: 2000, amenities: ['WiFi'], category: 'budget', lat: 15.35, lng: 75.14 },

  // Mangalore (needs 4)
  { hotelName: 'Ocean Pearl', city: 'Mangalore', type: 'Deluxe', pricePerNight: 4000, amenities: ['WiFi','Restaurant'], category: 'mid', lat: 12.87, lng: 74.84 },
  { hotelName: 'Deepa Comforts', city: 'Mangalore', type: 'Deluxe', pricePerNight: 3500, amenities: ['WiFi','AC'], category: 'mid', lat: 12.87, lng: 74.84 },
  { hotelName: 'Ginger Mangalore', city: 'Mangalore', type: 'Standard', pricePerNight: 2800, amenities: ['WiFi','Gym'], category: 'budget', lat: 12.87, lng: 74.84 },
  { hotelName: 'Hotel Roopa', city: 'Mangalore', type: 'Standard', pricePerNight: 1500, amenities: ['WiFi'], category: 'budget', lat: 12.87, lng: 74.84 },

  // Tumkur (needs 5)
  { hotelName: 'Sri Krishna Residency', city: 'Tumkur', type: 'Deluxe', pricePerNight: 2500, amenities: ['WiFi','AC'], category: 'budget', lat: 13.34, lng: 77.10 },
  { hotelName: 'Srinivasa Hotel', city: 'Tumkur', type: 'Standard', pricePerNight: 1500, amenities: ['WiFi'], category: 'budget', lat: 13.34, lng: 77.10 },
  { hotelName: 'Nanjundeshwara Hotel', city: 'Tumkur', type: 'Standard', pricePerNight: 1200, amenities: ['WiFi'], category: 'budget', lat: 13.34, lng: 77.10 },
  { hotelName: 'Bhadra Hotel', city: 'Tumkur', type: 'Standard', pricePerNight: 1000, amenities: ['WiFi'], category: 'budget', lat: 13.34, lng: 77.10 },
  { hotelName: 'Vigneshwara Comforts', city: 'Tumkur', type: 'Standard', pricePerNight: 1800, amenities: ['WiFi'], category: 'budget', lat: 13.34, lng: 77.10 }
];

let match = content.match(/rooms:\s*\[([\s\S]*?)\]\s*,/);
if (match) {
  let roomsStr = match[1].trim();
  let maxId = 17;
  
  let newRoomsStr = '';
  newHotels.forEach(h => {
    maxId++;
    newRoomsStr += `,\n    { id: ${maxId}, hotelName: '${h.hotelName}', city: '${h.city}', type: '${h.type}', pricePerNight: ${h.pricePerNight}, amenities: ${JSON.stringify(h.amenities)}, category: '${h.category}', lat: ${h.lat}, lng: ${h.lng} }`;
  });

  content = content.replace(match[0], `rooms: [\n    ${roomsStr}${newRoomsStr}\n  ],`);
  content = content.replace(/rooms:\s*\d+/, `rooms: ${maxId}`);
  fs.writeFileSync(path, content);
  console.log("Hotels updated successfully.");
} else {
  console.log("Could not find rooms array.");
}
