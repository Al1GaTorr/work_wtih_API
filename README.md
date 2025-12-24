# Random User Explorer

A full-stack web application that generates random user profiles and displays comprehensive information including country details, exchange rates, and latest news headlines.

## Features

- **Random User Generation**: Fetches random user data with complete profile information
- **Country Information**: Displays country details including flag, capital, languages, and currency
- **Exchange Rates**: Shows real-time currency conversion to USD and KZT
- **News Headlines**: Displays 5 latest news articles related to the user's country
- **Responsive Design**: Mobile-friendly interface with modern styling
- **Server-Side API Integration**: All API calls are handled securely on the backend

## Tech Stack

### Frontend
- HTML5
- CSS3 (with responsive design)
- Vanilla JavaScript (ES6+)

### Backend
- Node.js
- Express.js
- Axios (for API requests)
- CORS middleware
- dotenv (for environment variables)

## APIs Used

1. **Random User API** - https://randomuser.me/api/
   - Generates random user profiles with personal details
   
2. **REST Countries API** - https://restcountries.com/
   - Provides detailed country information
   
3. **ExchangeRate API** - https://www.exchangerate-api.com/
   - Fetches real-time currency exchange rates
   
4. **News API** - https://newsapi.org/
   - Retrieves latest news headlines

## Project Structure

```
random-user-explorer/
├── public/
│   ├── index.html          # Main HTML file
│   ├── style.css           # Styling and responsive design
│   └── app.js              # Frontend logic
├── server.js               # Express server and API routes
├── package.json            # Project dependencies
├── .env                    # Environment variables (not included)
├── .env.example            # Example environment variables
└── README.md               # Project documentation
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm (Node Package Manager)

### Installation

1. **Clone or download the project**
   ```bash
   git clone <your-repo-url>
   cd random-user-explorer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Create a `.env` file in the root directory
   - Copy contents from `.env.example`
   - Add your API keys:
   
   ```env
   EXCHANGE_RATE_API_KEY=your_exchange_rate_api_key
   NEWS_API_KEY=your_news_api_key
   ```

   **Getting API Keys:**
   - **ExchangeRate API**: Sign up at https://www.exchangerate-api.com/ (Free tier available)
   - **News API**: Register at https://newsapi.org/ (Free tier: 100 requests/day)

4. **Change directory**
   ```bash
    cd .\assignment2\
   ```

5. **Start the server**
   ```bash
   node .\server.js
   ```
   
6. **Access the application**
   - Open your browser and navigate to: `http://localhost:3000`

## Usage

1. Click the "Generate Random User" button
2. The application will display:
   - User profile with photo and personal details
   - Country information with flag
   - Exchange rates for USD and KZT
   - Latest 5 news headlines from the user's country

## API Endpoints

### GET `/api/random-user`

Returns comprehensive data including user profile, country information, exchange rates, and news.

**Response Example:**
```json
{
  "user": {
    "firstName": "John",
    "lastName": "Doe",
    "gender": "male",
    "picture": "https://...",
    "age": 30,
    "dob": "1993-01-01",
    "city": "London",
    "country": "United Kingdom",
    "address": "123 Main St"
  },
  "country": {
    "name": "United Kingdom",
    "capital": "London",
    "languages": ["English"],
    "currency": "British Pound (£)",
    "currencyCode": "GBP",
    "flag": "https://..."
  },
  "exchangeRates": {
    "baseCurrency": "GBP",
    "rates": {
      "USD": 1.27,
      "KZT": 574.50
    }
  },
  "news": [...]
}
```

## Key Design Decisions

### Architecture
- **Separation of Concerns**: Frontend handles UI/UX, backend manages all API integrations
- **Server-Side API Calls**: All external API requests are made from the server to:
  - Secure API keys
  - Reduce client-side complexity
  - Better error handling
  - Improved performance

### Error Handling
- Graceful fallbacks for missing data
- Mock data provided when API keys are unavailable
- User-friendly error messages
- Console logging for debugging

### Security
- API keys stored in environment variables
- CORS enabled for cross-origin requests
- No sensitive data exposed to client

### Performance
- Single endpoint returns all required data
- Efficient data processing and filtering
- Optimized image loading

### User Experience
- Loading indicators during data fetch
- Smooth animations and transitions
- Responsive design for all devices
- Clear visual hierarchy
- Intuitive interface



## Troubleshooting

### Common Issues

1. **Server won't start**
   - Ensure all dependencies are installed: `npm install`
   - Check if port 3000 is available
   - Verify Node.js version (v14+)

2. **API data not loading**
   - Check if `.env` file exists with valid API keys
   - Verify internet connection
   - Check console for error messages

3. **CORS errors**
   - Ensure server is running on port 3000
   - Check CORS middleware is properly configured

4. **Missing news or exchange rates**
   - Verify API keys are correct and active
   - Check API rate limits (News API: 100 requests/day on free tier)
   - Application will use mock data if APIs are unavailable
Contacts: 240917@astanait.edu.kz
