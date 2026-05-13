const fs = require('fs');

const path = './data/store.js';
let content = fs.readFileSync(path, 'utf8');

const cheapHotels = [
  { hotelName: 'Zostel Bangalore', city: 'Bangalore', type: 'Dormitory', pricePerNight: 500, amenities: ['WiFi'], category: 'budget', lat: 12.97, lng: 77.64 },
  { hotelName: 'Mysore Bedpackers', city: 'Mysore', type: 'Dormitory', pricePerNight: 400, amenities: ['WiFi'], category: 'budget', lat: 12.31, lng: 76.65 },
  { hotelName: 'Mangalore Backpacker Hostel', city: 'Mangalore', type: 'Dormitory', pricePerNight: 450, amenities: ['WiFi'], category: 'budget', lat: 12.87, lng: 74.84 },
  { hotelName: 'Hubli Cheap Lodge', city: 'Hubli', type: 'Room', pricePerNight: 600, amenities: ['Fan'], category: 'budget', lat: 15.35, lng: 75.14 },
  { hotelName: 'Tumkur Yatri Nivas', city: 'Tumkur', type: 'Dormitory', pricePerNight: 350, amenities: ['Common Bath'], category: 'budget', lat: 13.34, lng: 77.10 },
  { hotelName: 'Chitradurga Lodge', city: 'Chitradurga', type: 'Room', pricePerNight: 500, amenities: ['Fan'], category: 'budget', lat: 14.22, lng: 76.40 },
  { hotelName: 'Davanagere Budget Stay', city: 'Davanagere', type: 'Dormitory', pricePerNight: 400, amenities: ['WiFi'], category: 'budget', lat: 14.46, lng: 75.92 },
  { hotelName: 'Udupi Backpacker', city: 'Udupi', type: 'Dormitory', pricePerNight: 450, amenities: ['WiFi'], category: 'budget', lat: 13.34, lng: 74.74 }
];

let match = content.match(/rooms:\s*\[([\s\S]*?)\]\s*,/);
if (match) {
  let roomsStr = match[1].trim();
  // Find current max id for rooms
  let idMatch = content.match(/idCounters:\s*\{[^}]*rooms:\s*(\d+)/);
  let maxId = idMatch ? parseInt(idMatch[1]) : 50;
  
  let newRoomsStr = '';
  cheapHotels.forEach(h => {
    maxId++;
    newRoomsStr += `,\n    { id: ${maxId}, hotelName: '${h.hotelName}', city: '${h.city}', type: '${h.type}', pricePerNight: ${h.pricePerNight}, amenities: ${JSON.stringify(h.amenities)}, category: '${h.category}', lat: ${h.lat}, lng: ${h.lng} }`;
  });

  content = content.replace(match[0], `rooms: [\n    ${roomsStr}${newRoomsStr}\n  ],`);
  content = content.replace(/rooms:\s*\d+/, `rooms: ${maxId}`);
  fs.writeFileSync(path, content);
  console.log("Cheap hotels updated successfully.");
} else {
  console.log("Could not find rooms array.");
}
