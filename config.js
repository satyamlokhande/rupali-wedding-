/**
 * Wedding Invitation Configuration
 * --------------------------------
 * Edit any detail below to update the entire invitation website automatically.
 */
window.WEDDING_CONFIG = {
  monogram: "R & D",
  couplePhotoCaption: "Better Together",

  invocations: [
    "|| Shri Ganeshaya Namah ||",
    "|| Shri Gayatri Namah ||"
  ],
  ceremonyHeadline: "SHUBH VIVAH — WEDDING INVITATION",
  ceremonyTitle: "Shubh Vivah",
  ceremonySubtitle: "Wedding Invitation",

  // Hero Save-the-Date display
  saveTheDate: {
    dayOfWeek: "WEDNESDAY",
    dayNumber: "3",
    daySuffix: "rd",
    monthShort: "FEB",
    monthFull: "February",
    year: "2027",
    fullDisplay: "Wednesday, 3rd February 2027"
  },

  // Countdown target timestamp (IST +05:30 — Vivah Muhurat: Feb 3, 2027, 11:34 AM IST)
  weddingDateISO: "2027-02-03T11:34:00+05:30",

  bride: {
    label: "Bride",
    firstName: "Rupali",
    parentsLabel: "Daughter of",
    parents: "Mrs. Archana & Mr. Arun Khandve",
    residence: "Old Futala, Nagpur",
    familySurname: "Khandve"
  },

  groom: {
    label: "Groom",
    firstName: "Darshit",
    nickname: "Satish",
    fullDisplay: "Darshit (Satish)",
    parentsLabel: "Son of",
    parents: "Mrs. Kamal & Mr. Rambhau Thakre",
    residence: "Rameshwari, Nagpur",
    familySurname: "Thakre"
  },

  blessingQuote:
    "With the seven sacred steps of Saptapadi uniting two souls for seven lifetimes, the newlyweds eagerly await your presence and heartfelt blessings.",

  events: [
    {
      id: "mandap-pujan",
      number: "01",
      title: "Mandap Pujan",
      badge: "Pre-Wedding Ritual",
      dateDisplay: "Sunday, 31st January 2027",
      timeDisplay: "10:00 AM",
      subNote: "At Our Residence",
      mapsUrl: "https://maps.app.goo.gl/Kp8GXCsMqZUFkUtH6?g_st=aw",
      mapsLabel: "Residence Pin",
      calendar: {
        title: "Mandap Pujan — Rupali & Darshit (Satish)",
        description:
          "Join us for the auspicious Mandap Pujan ceremony of Rupali Khandve & Darshit (Satish) Thakre.\n\nVenue: At Our Residence\nDirections: https://maps.app.goo.gl/Kp8GXCsMqZUFkUtH6?g_st=aw",
        location: "https://maps.app.goo.gl/Kp8GXCsMqZUFkUtH6?g_st=aw",
        startISO: "2027-01-31T10:00:00+05:30",
        endISO: "2027-01-31T12:30:00+05:30"
      }
    },
    {
      id: "vivah-muhurat",
      number: "02",
      title: "Wedding Ceremony (Vivah Muhurat)",
      badge: "Auspicious Muhurat",
      dateDisplay: "Wednesday, 3rd February 2027",
      timeDisplay: "11:34 AM (Auspicious Ghati Muhurat)",
      hinduCalendar: "Paush Krishna Paksha 12 (Dwadashi)",
      subNote: "Orange Green Celebration, Seminary Hills, Nagpur",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Orange+Green+Celebration+Seminary+Hills+Nagpur+Maharashtra",
      mapsLabel: "Get Directions",
      calendar: {
        title: "Wedding Ceremony — Rupali & Darshit (Satish)",
        description:
          "You are cordially invited to celebrate the Shubh Vivah of Rupali (Daughter of Mrs. Archana & Mr. Arun Khandve) and Darshit / Satish (Son of Mrs. Kamal & Mr. Rambhau Thakre).\n\nMuhurat: 11:34 AM (Auspicious Ghati Muhurat)\nHindu Calendar: Paush Krishna Paksha 12 (Dwadashi)\nVenue: Orange Green Celebration, Old Katol Naka Square (Juna Katol Naka Chowk), Seminary Hills, Nagpur, Maharashtra",
        location:
          "Orange Green Celebration, Old Katol Naka Square (Juna Katol Naka Chowk), Seminary Hills, Nagpur, Maharashtra",
        startISO: "2027-02-03T11:34:00+05:30",
        endISO: "2027-02-03T15:00:00+05:30"
      }
    }
  ],

  venue: {
    label: "Wedding Venue",
    name: "Orange Green Celebration",
    addressLine1: "Old Katol Naka Square (Juna Katol Naka Chowk),",
    addressLine2: "Seminary Hills, Nagpur, Maharashtra",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Orange+Green+Celebration+Seminary+Hills+Nagpur+Maharashtra",
    embedQuery:
      "Orange Green Celebration Old Katol Naka Square Seminary Hills Nagpur Maharashtra"
  },

  rsvp: {
    // Optional: add a 10-digit Indian WhatsApp number with country code (e.g., "9198XXXXXXXX").
    // Leave empty to let guests pick any contact on WhatsApp.
    whatsappNumber: "",
    defaultMessage:
      "Warm wishes! You are cordially invited to the wedding of Rupali & Darshit (Satish) on Wednesday, 3rd February 2027 at 11:34 AM at Orange Green Celebration, Seminary Hills, Nagpur."
  },

  footer: {
    signOff: "With love & heartfelt blessings,",
    families: "The Khandve & Thakre Families",
    dateLine: "Wednesday, 3rd February 2027 • Nagpur"
  }
};
