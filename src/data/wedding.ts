// Wedding Configuration - Updated with actual invitation card details
export interface WeddingDetails {
  // Couple Information
  bride: {
    name: string;
    parents: {
      father: string;
      mother: string;
    };
  };
  groom: {
    name: string;
    parents: {
      father: string;
      mother: string;
    };
  };

  // Wedding Date & Time
  weddingDate: string; // ISO format: "YYYY-MM-DD"
  weddingTime: string; // "HH:MM" 24-hour format
  timezone: string; // e.g., "Asia/Kolkata"

  // Wedding Venue
  venue: {
    name: string;
    address: string;
    city: string;
    state: string;
    googleMapsUrl: string;
  };

  // Additional Ceremonies (if any)
  ceremonies?: Array<{
    name: string;
    date: string; // ISO format
    time: string;
    venue: string;
    address?: string;
  }>;

  // Invitation Message
  invitationMessage: {
    opening: string;
    body: string;
    closing: string;
  };

  // Wedding Hashtag
  hashtag?: string;

  // SEO & Social
  seo: {
    title: string;
    description: string;
    ogImage: string; // Path to image for WhatsApp/Facebook preview
  };
}

// Actual wedding details from the invitation card
export const weddingDetails: WeddingDetails = {
  bride: {
    name: "Roopa",
    parents: {
      father: "Alpireddy Raghu",
      mother: "Alpireddy Pushpalatha",
    },
  },
  groom: {
    name: "Naveen",
    parents: {
      father: "Jorriga Venkatesham",
      mother: "Jorriga Rama",
    },
  },

  weddingDate: "2026-12-16",
  weddingTime: "11:45",
  timezone: "Asia/Kolkata",

  venue: {
    name: "Arvapally Purushotham Kalyana Mandapam",
    address: "Nyalkal Road",
    city: "Nizamabad",
    state: "Telangana",
    googleMapsUrl: "https://www.google.com/maps/dir//ARVAPALLY+PURUSHOTHAM+GUPTA+ARYA+VYSYA+KALYANA+MANDAPAM,+2113%2F2%2FA,+Anand+Nagar,+Nizamabad,+Telangana+503003/@17.3258352,78.53201,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3bcddb0079a494ad:0x9d380b42ff59beb3!2m2!1d78.0865636!2d18.6497357?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D",
  },

  ceremonies: [],

  invitationMessage: {
    opening: "Srirasthu! Shubhamasthu!! Avighnamasthu!!!",
    body: "We solicit your gracious presence with family and friends on the auspicious occasion of the marriage of our eldest daughter, Roopa, with Naveen, eldest son of Mrs. and Mr. Jorriga Rama and Venkatesham, residents of Venkataraopet, Sircilla.\n\nThe auspicious wedding ceremony (Sumuhurtham) will take place on Wednesday, 16th December 2026, at 11:45 AM, under Shathabisha Nakshatram and Abhijith Lagnam.",
    closing: "Mrs. Alpireddy Pushpalatha and Mr. Alpireddy Raghu, Nizamabad.\n\nWith best compliments from relatives, friends and well-wishers.\n\n\"Hey all, come and join us for our Roopa's marriage!\"",
  },

  hashtag: "#RoopaNaveenWedding",

  seo: {
    title: "Roopa & Naveen's Wedding Invitation",
    description: "You are cordially invited to the wedding celebration of Roopa (Alpireddy Roopa) and Naveen (Jorriga Naveen) on December 16, 2026 at Arvapally Purushotham Kalyana Mandapam, Nizamabad.",
    ogImage: "/images/og-image.svg",
  },
};

// Helper function to format date for display
export function formatWeddingDate(dateString: string): string {
  const date = new Date(dateString + 'T00:00:00');
  return date.toLocaleDateString('en-IN', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

// Helper function to format time for display
export function formatWeddingTime(timeString: string): string {
  const [hours, minutes] = timeString.split(':').map(Number);
  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours % 12 || 12;
  return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
}

// Helper to get full venue address
export function getFullVenueAddress(venue: WeddingDetails['venue']): string {
  return `${venue.name}, ${venue.address}, ${venue.city}, ${venue.state}, India`;
}