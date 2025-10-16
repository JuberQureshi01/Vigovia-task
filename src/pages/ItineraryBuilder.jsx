import React, { useState } from "react";
import TourOverviewForm from "../components/forms/TourOverviewForm.jsx";
import DaysForm from "../components/forms/DaysForm.jsx";
import HotelsForm from "../components/forms/HotelsForm.jsx";
import FlightsForm from "../components/forms/FlightsForm.jsx";
import PaymentPlanForm from "../components/forms/PaymentPlanForm.jsx";
import ScopeOfServicesForm from "../components/forms/ScopeOfServicesForm.jsx";
import NotesForm from "../components/forms/NotesForm.jsx";
import VisaForm from "../components/forms/VisaForm.jsx";
import ReviewAndGenerate from "../components/forms/ReviewAndGenerate.jsx";

const ItineraryBuilder = () => {
  const [itineraryData, setItineraryData] = useState({
    tourOverview: {
      travelerName: "",
      tripTitle: "",
      duration: "",
      startDate: "",
      endDate: "",
      travelers: "",
      departureFrom: "",
      destination: "",
      tripId: "",
      referenceNo: "",
    },
    days: [],
    hotels: [],
    flights: [],
    paymentPlan: {
      totalAmount: "",
      currency: "INR",
      installments: [],
    },
    scopeOfServices: {
      inclusions: [],
      exclusions: [],
    },
    notes: [],
    activities: [],
    visa: {
      type: "",
      cost: "",
      processingTime: "",
      validity: "",
    },
  });

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-10">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-6 space-y-10">
        <h1
          className="text-3xl md:text-4xl font-bold text-center"
          style={{ color: "#312e81" }}
        >
          Build Your Travel Itinerary
        </h1>

        <TourOverviewForm
          data={itineraryData.tourOverview}
          setData={(tourOverview) =>
            setItineraryData({ ...itineraryData, tourOverview })
          }
        />

        <DaysForm
          days={itineraryData.days}
          setDays={(days) => setItineraryData({ ...itineraryData, days })}
        />

        <HotelsForm
          hotels={itineraryData.hotels}
          setHotels={(hotels) => setItineraryData({ ...itineraryData, hotels })}
        />

        <FlightsForm
          flights={itineraryData.flights}
          setFlights={(flights) =>
            setItineraryData({ ...itineraryData, flights })
          }
        />

        {/* need to create ActivitiesForm.jsx to manage this data */}
        {/* <ActivitiesForm activities={itineraryData.activities} setActivities={(activities) => setItineraryData({...itineraryData, activities})} /> */}

        <PaymentPlanForm
          data={itineraryData.paymentPlan}
          setData={(paymentPlan) =>
            setItineraryData({ ...itineraryData, paymentPlan })
          }
        />

        <ScopeOfServicesForm
          data={itineraryData.scopeOfServices}
          setData={(scopeOfServices) =>
            setItineraryData({ ...itineraryData, scopeOfServices })
          }
        />

        <NotesForm
          notes={itineraryData.notes}
          setNotes={(notes) => setItineraryData({ ...itineraryData, notes })}
        />

        <VisaForm
          data={itineraryData.visa}
          setData={(visa) => setItineraryData({ ...itineraryData, visa })}
        />

        <ReviewAndGenerate data={itineraryData} />
      </div>
    </div>
  );
};

export default ItineraryBuilder;

// export const testData = {
//   tourOverview: {
//     travelerName: "Rahul Verma",
//     tripTitle: "Classic Italy Discovery",
//     duration: "5 Days / 4 Nights",
//     startDate: "2025-11-20",
//     endDate: "2025-11-24",
//     travelers: "2 Adults",
//     departureFrom: "New Delhi (DEL)",
//     destination: "Rome (FCO)",
//     tripId: "ITA-2025-998",
//     referenceNo: "VIGO-RV-101",
//   },
//   days: [
//     {
//       title: "Arrival in Rome & Ancient Wonders",
//       photo:
//         "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=2070",
//       morning: [
//         "Arrive at Fiumicino Airport (FCO)",
//         "Private transfer to hotel near Colosseum",
//       ],
//       afternoon: [
//         "Check-in and lunch at a local trattoria",
//         "Guided tour of the Colosseum",
//       ],
//       evening: [
//         "Explore the Roman Forum and Palatine Hill",
//         "Dinner with a view of the ancient ruins",
//       ],
//     },
//     {
//       title: "Vatican City & Renaissance Art",
//       photo:
//         "https://encrypted-tbn3.gstatic.com/licensed-image?q=tbn:ANd9GcThdMzlstqrtyShS2oT4kFY5yFdymNZynQ3uR2ZrsefxcZW9EFkMcHKXkmJtDhQYdFbR2zNIF4qDtAfl3TAia_nzZ6Tot2Gl3Rw9BYLhg",
//       morning: [
//         "Visit St. Peter's Basilica",
//         "Explore the Vatican Museums and Sistine Chapel",
//       ],
//       afternoon: [
//         "Lunch near Vatican City",
//         "Climb St. Peter's Dome for panoramic views",
//       ],
//       evening: [
//         "Stroll through Trastevere's charming streets",
//         "Enjoy authentic Roman pizza for dinner",
//       ],
//     },
//     {
//       title: "Florence: The Cradle of Renaissance",
//       photo:
//         "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcSED43jG0RfFSgvRsZUFIPjvtnIpTncaOZOCSJJ--cA1W7HdA09w2dx6p07GcZG9S0_OAxZbPAkwBA5Rahgm10EwhsNziKQH_74qFD2_A",
//       morning: [
//         "High-speed train from Rome to Florence",
//         "Check-in to hotel near Duomo",
//       ],
//       afternoon: [
//         "Visit Florence Cathedral (Duomo) and climb Giotto's Bell Tower",
//         "Explore Ponte Vecchio bridge",
//       ],
//       evening: [
//         "Visit the Uffizi Gallery (pre-booked tickets)",
//         "Traditional Tuscan dinner",
//       ],
//     },
//   ],
//   hotels: [
//     {
//       day: "1-3",
//       checkIn: "2025-11-20",
//       checkOut: "2025-11-22",
//       nights: "2",
//       hotelName: "Hotel Impero",
//       city: "Rome",
//     },
//     {
//       day: "3-5",
//       checkIn: "2025-11-22",
//       checkOut: "2025-11-24",
//       nights: "2",
//       hotelName: "Grand Hotel Cavour",
//       city: "Florence",
//     },
//   ],
//   flights: [
//     {
//       date: "Thu 20 Nov'25",
//       flightName: "AI-123",
//       sector: "New Delhi (DEL) to Rome (FCO)",
//       airline: "Air India",
//     },
//     {
//       date: "Mon 24 Nov'25",
//       flightName: "AI-124",
//       sector: "Florence (FLR) to New Delhi (DEL)",
//       airline: "Air India",
//     },
//   ],
//   activities: [
//     {
//       city: "Rome",
//       activity: "Colosseum & Roman Forum Tour",
//       type: "Historical Sightseeing",
//       timeRequired: "3-4 Hours",
//     },
//     {
//       city: "Vatican City",
//       activity: "Vatican Museums & Sistine Chapel",
//       type: "Art & Culture",
//       timeRequired: "4-5 Hours",
//     },
//     {
//       city: "Florence",
//       activity: "Florence Duomo Climb",
//       type: "Sightseeing",
//       timeRequired: "1-2 Hours",
//     },
//   ],
//   scopeOfServices: {
//     inclusions: [
//       "4-star hotel accommodation with daily breakfast",
//       "All transfers via private AC vehicle",
//       "High-speed train ticket from Rome to Florence",
//       "Guided tours as mentioned in the itinerary",
//     ],
//     exclusions: [
//       "International flights",
//       "Visa fees and travel insurance",
//       "Lunches and dinners",
//       "Personal expenses and tips",
//     ],
//   },
//   notes: [
//     {
//       point: "Euros Recommended",
//       details:
//         "It is advisable to carry Euros (EUR) for local expenses and tips.",
//     },
//     {
//       point: "Comfortable Shoes",
//       details:
//         "This tour involves a significant amount of walking. Please wear comfortable footwear.",
//     },
//   ],
//   paymentPlan: {
//     totalAmount: "2,50,000",
//     currency: "₹",
//     tcs: "Not Collected",
//     installments: [
//       {
//         installmentNo: 1,
//         amount: "1,00,000",
//         dueDate: "Initial Payment",
//       },
//       {
//         installmentNo: 2,
//         amount: "1,50,000",
//         dueDate: "30 Days Before Departure",
//       },
//     ],
//   },
//   visa: {
//     type: "Schengen Visa",
//     validity: "90 Days",
//     processingTime: "15-20 Business Days",
//   },
// };
