
const generateBtn = document.getElementById('generateBtn');
const loading = document.getElementById('loading');
const content = document.getElementById('content');
const errorDiv = document.getElementById('error');

generateBtn.addEventListener('click', fetchRandomUser);


async function fetchRandomUser() {
    try {
        showLoading();
        hideError();
        hideContent();

        const response = await fetch('http://localhost:3000/api/random-user');
        
        if (!response.ok) {
            throw new Error('Failed to fetch user data');
        }

        const data = await response.json();
        
        displayUserInfo(data.user);
        displayCountryInfo(data.country);
        displayExchangeRates(data.exchangeRates);
        displayNews(data.news);


        hideLoading();
        showContent();

    } catch (error) {
        console.error('Error:', error);
        hideLoading();
        showError('Failed to load data. Please try again.');
    }
}
function displayUserInfo(user) {
    document.getElementById('userImage').src = user.picture;
    document.getElementById('userName').textContent = `${user.firstName} ${user.lastName}`;
    document.getElementById('userGender').textContent = capitalizeFirst(user.gender);
    document.getElementById('userAge').textContent = user.age;
    document.getElementById('userDob').textContent = formatDate(user.dob);
    document.getElementById('userLocation').textContent = `${user.city}, ${user.country}`;
    document.getElementById('userAddress').textContent = user.address;
}

function displayCountryInfo(country) {
    document.getElementById('countryFlag').src = country.flag;
    document.getElementById('countryName').textContent = country.name;
    document.getElementById('countryCapital').textContent = country.capital || 'N/A';
    document.getElementById('countryLanguages').textContent = country.languages.join(', ');
    document.getElementById('countryCurrency').textContent = country.currency;
}
function displayExchangeRates(exchangeRates) {
    const container = document.getElementById('exchangeRates');
    container.innerHTML = '';

    if (!exchangeRates || !exchangeRates.rates) {
        container.innerHTML = '<p>Exchange rates not available</p>';
        return;
    }

    const { baseCurrency, rates } = exchangeRates;

    const currencies = [
        { code: 'USD', name: 'US Dollar' },
        { code: 'KZT', name: 'Kazakhstani Tenge' }
    ];

    currencies.forEach(currency => {
        if (rates[currency.code]) {
            const rateCard = document.createElement('div');
            rateCard.className = 'exchange-rate-item';
            rateCard.innerHTML = `
                <div class="currency">${currency.name} (${currency.code})</div>
                <div class="rate">1 ${baseCurrency} = ${rates[currency.code].toFixed(2)} ${currency.code}</div>
            `;
            container.appendChild(rateCard);
        }
    });
}

function displayNews(news) {
    const container = document.getElementById('newsContainer');
    container.innerHTML = '';

    if (!news || news.length === 0) {
        container.innerHTML = '<p>No news articles available</p>';
        return;
    }

    news.forEach(article => {
        const newsCard = document.createElement('div');
        newsCard.className = 'news-card';
        
        const imageHTML = article.image 
            ? `<img src="${article.image}" alt="News Image" class="news-image">`
            : `<div class="news-placeholder">📰</div>`;

        newsCard.innerHTML = `
            ${imageHTML}
            <div class="news-content">
                <h3 class="news-title">${article.title}</h3>
                <p class="news-description">${article.description || 'No description available'}</p>
                <a href="${article.url}" target="_blank" class="news-link">Read more →</a>
            </div>
        `;
        container.appendChild(newsCard);
    });
}

function capitalizeFirst(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function showLoading() {
    loading.classList.remove('hidden');
    generateBtn.disabled = true;
}

function hideLoading() {
    loading.classList.add('hidden');
    generateBtn.disabled = false;
}

function showContent() {
    content.classList.remove('hidden');
}

function hideContent() {
    content.classList.add('hidden');
}

function showError(message) {
    errorDiv.textContent = message;
    errorDiv.classList.remove('hidden');
}

function hideError() {
    errorDiv.classList.add('hidden');
}