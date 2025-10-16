Travel Itinerary PDF Generator

A dynamic, client-side React application that allows users to build detailed, multi-day travel itineraries and generate a professional, print-ready PDF. This project was built to demonstrate complex state management and frontend file generation capabilities.

!

Key Features

Dynamic Form System: Users can add, edit, and remove various sections of the itinerary, including:

Multi-day plans with activities for morning, afternoon, and evening.

Hotel bookings and flight details.

Detailed payment plans with multiple installments.

Lists for inclusions, exclusions, and important notes.

Client-Side PDF Generation: Generates a high-quality, beautifully styled PDF of the complete itinerary directly in the browser using jsPDF and html2canvas. No backend is required.

Component-Based Architecture: Built with a clean and reusable component structure in React.

Responsive Design: A clean user interface styled with Tailwind CSS that works seamlessly on desktop and mobile devices.

Tech Stack

Framework: React (Vite)

Styling: Tailwind CSS

PDF Generation: jsPDF & html2canvas-pro

State Management: React Hooks (useState)

Getting Started

To get a local copy up and running, follow these simple steps.

Prerequisites

Node.js (v16 or later)

npm or yarn

Installation & Setup

Clone the repository:

git clone [https://github.com/your-username/your-repository-name.git](https://github.com/JuberQureshi01/Vigovia-task)


Navigate to the project directory:

cd your-repository-name


Install NPM packages:

npm install


Start the development server:

npm run dev


The application will be running on http://localhost:5173.

How It Works

The application captures all user input into a single state object in the main ItineraryBuilder component. When the "Get Itinerary PDF" button is clicked:

A hidden React component (ItineraryPreview) is rendered with the current state data. This component is styled to look exactly like the final PDF.

html2canvas captures this hidden component and converts it into a high-resolution PNG image.

jsPDF takes this image, creates a new PDF document, and places the image inside it.

The generated PDF is then automatically downloaded by the user's browser.
