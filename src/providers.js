// ADD OR EDIT SERVICE PROVIDERS HERE.
// Copy one provider object, change the details, and add it to the providers array.
// Put your own images/videos inside public/media and use paths such as "/media/photo1.jpg".

export const providers = [
  {
    id: 1,
    name: "Raka Rangbaaz",
    service: "Rangbaazi",
    category: "Rangbaazi",
    rate: "₹1500",
    rateUnit: "per round",
    location: "Samastipur, Bihar",
    description: "Full Rangbaazi Session",
    whatsapp: "919876543210", // Country code + number, digits only. Example India: 91XXXXXXXXXX
    cover: "/media/raka.jpg",
    gallery: [
      { type: "image", src: "/media/Rakagang.png",  caption: "Raka Gang" },
      { type: "video", src: "/media/rakacrime2.mp4", poster: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&auto=format&fit=crop&q=85", caption: "Raka Crime Part 2" },
      { type: "video", src: "/media/rakacrime1.mp4", poster: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&auto=format&fit=crop&q=85", caption: "Raka Crime Part 1" }
    ]
  },
  {
    id: 2,
    name: "Chuchikesh",
    service: "Aesthetic Ka 14",
    category: "Aesthetic Ka 14",
    rate: "₹800",
    rateUnit: "Per Night",
    location: "Pusa Road, Bihar",
    description: "Aesthetic Ka 14.",
    whatsapp: "919876543210",
    cover: "/media/Rishi/🤗.jpg",
    gallery: [
      { type: "image", src: "/media/Rishi/😭😭.webp", caption: "Bewafa Sanam" },
      { type: "image", src: "/media/Rishi/Obsessed 😎.jpg", caption: "Sexy Boy" },
      { type: "image", src: "/media/Rishi/Aahhhh 🥀💦@_rishi__choudhry_.webp", caption: "Aesthetic Ka 14" }
    ]
  },
  {
    id: 3,
    name: "Pilua Ka Bhatar. ",
    service: "Pro Chudakra",
    category: "Pro Chudakra",
    rate: "₹500",
    rateUnit: "Per Day",
    location: "Samastipur, Bihar",
    description: "Full Day Unlimited Rounds",
    whatsapp: "919876543210",
    cover: "/media/prashant/prashant podar.jpg",
    gallery: [
      { type: "image", src: "/media/prashant/836881990_18118564210888422_8812546052376963749_n.webp", caption: "One Tap In Gand" },
      { type: "video", src: "/media/prashant/Banraaa.mp4", caption: "Bandar Ka Lund" },
      { type: "video", src: "/media/prashant/Banraaa.mp4", caption: "2 Round Marane ke baad" }
    ]
  },
{
    id: 4,
    name: "Golu Guar",
    service: "4 Bahiso Ka Malik",
    category: "Milk Supplier",
    rate: "₹700",
    rateUnit: "Per Liter",
    location: "Samastipur, Bihar",
    description: "Full Day Unlimited Rounds",
    whatsapp: "919876543210",
    cover: "/media/Golu/952324601_1705502787900067_7978626475312093504_n.jpg",
    gallery: [
      { type: "image", src: "/media/Golu/952324604_1866984344320447_1324196233107071153_n.jpg", caption: "Lundchata" },
    ]
  }

];
