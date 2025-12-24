const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// API endpoint to get random user with all related data
app.get('/api/random-user', async (req, res) => {
    try {
        // Step 1: Fetch random user
        const userData = await fetchRandomUser();
        
        // Step 2: Fetch country information
        const countryData = await fetchCountryInfo(userData.country);
        
        // Step 3: Fetch exchange rates
        const exchangeRates = await fetchExchangeRates(countryData.currencyCode);
        
        // Step 4: Fetch news
        const news = await fetchNews(userData.country);

        // Send combined response
        res.json({
            user: userData,
            country: countryData,
            exchangeRates: exchangeRates,
            news: news
        });

    } catch (error) {
        console.error('Error in /api/random-user:', error.message);
        res.status(500).json({ 
            error: 'Failed to fetch data',
            message: error.message 
        });
    }
});

// Function to fetch random user from RandomUser API
async function fetchRandomUser() {
    try {
        const response = await axios.get('https://randomuser.me/api/');
        const user = response.data.results[0];

        return {
            firstName: user.name.first,
            lastName: user.name.last,
            gender: user.gender,
            picture: user.picture.large,
            age: user.dob.age,
            dob: user.dob.date,
            city: user.location.city,
            country: user.location.country,
            address: `${user.location.street.number} ${user.location.street.name}`
        };
    } catch (error) {
        console.error('Error fetching random user:', error.message);
        throw new Error('Failed to fetch random user');
    }
}

// Function to fetch country information from REST Countries API
async function fetchCountryInfo(countryName) {
    try {
        const response = await axios.get(`https://restcountries.com/v3.1/name/${countryName}`);
        const country = response.data[0];

        // Extract languages
        const languages = country.languages 
            ? Object.values(country.languages) 
            : ['N/A'];

        // Extract currency
        const currencies = country.currencies 
            ? Object.values(country.currencies) 
            : [{ name: 'N/A', symbol: '' }];
        
        const currencyCode = country.currencies 
            ? Object.keys(country.currencies)[0] 
            : 'USD';

        return {
            name: country.name.common,
            capital: country.capital ? country.capital[0] : 'N/A',
            languages: languages,
            currency: `${currencies[0].name} (${currencies[0].symbol || currencyCode})`,
            currencyCode: currencyCode,
            flag: country.flags.png
        };
    } catch (error) {
        console.error('Error fetching country info:', error.message);
        throw new Error('Failed to fetch country information');
    }
}

// Function to fetch exchange rates from ExchangeRate API
async function fetchExchangeRates(baseCurrency) {
    try {
        const apiKey = process.env.EXCHANGE_RATE_API_KEY;
        
        if (!apiKey) {
            console.warn('Exchange Rate API key not found. Using mock data.');
            return {
                baseCurrency: baseCurrency,
                rates: {
                    USD: 1.0,
                    KZT: 450.0
                }
            };
        }

        const response = await axios.get(
            `https://v6.exchangerate-api.com/v6/${apiKey}/latest/${baseCurrency}`
        );

        const rates = response.data.conversion_rates;

        return {
            baseCurrency: baseCurrency,
            rates: {
                USD: rates.USD || 1.0,
                KZT: rates.KZT || 450.0
            }
        };
    } catch (error) {
        console.error('Error fetching exchange rates:', error.message);
        // Return default rates if API fails
        return {
            baseCurrency: baseCurrency,
            rates: {
                USD: 1.0,
                KZT: 450.0
            }
        };
    }
}

// Function to fetch news from News API
async function fetchNews(countryName) {
    try {
        const apiKey = process.env.NEWS_API_KEY;
        
        if (!apiKey) {
            console.warn('News API key not found. Using mock data.');
            return getMockNews(countryName);
        }

        const response = await axios.get('https://newsapi.org/v2/everything', {
            params: {
                q: countryName,
                language: 'en',
                pageSize: 5,
                apiKey: apiKey
            }
        });

        const articles = response.data.articles || [];
        
        // Filter and format articles
        return articles
            .filter(article => article.title && article.title !== '[Removed]')
            .slice(0, 5)
            .map(article => ({
                title: article.title,
                description: article.description,
                image: article.urlToImage,
                url: article.url
            }));

    } catch (error) {
        console.error('Error fetching news:', error.message);
        return getMockNews(countryName);
    }
}

// Mock news data fallback
function getMockNews(countryName) {
    return [
        {
            title: `Latest developments in ${countryName}`,
            description: 'Stay updated with the latest news and events.',
            image: null,
            url: '#'
        },
        {
            title: `Economic updates from ${countryName}`,
            description: 'Current economic trends and market analysis.',
            image: null,
            url: '#'
        },
        {
            title: `Cultural events in ${countryName}`,
            description: 'Discover cultural happenings and celebrations.',
            image: null,
            url: '#'
        },
        {
            title: `Technology news from ${countryName}`,
            description: 'Latest technological innovations and updates.',
            image: null,
            url: '#'
        },
        {
            title: `Sports highlights in ${countryName}`,
            description: 'Recent sports events and achievements.',
            image: null,
            url: '#'
        }
    ];
}

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});