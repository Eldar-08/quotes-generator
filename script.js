let currentCategory = 'all';
let isLoading = false;

// Fallback quotes if API fails
const fallbackQuotes = [
    { content: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
    { content: "Innovation distinguishes between a leader and a follower.", author: "Steve Jobs" },
    { content: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
    { content: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
    { content: "It is during our darkest moments that we must focus to see the light.", author: "Aristotle" },
    { content: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
    { content: "Success is not final, failure is not fatal.", author: "Winston Churchill" },
    { content: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" }
];

// Fetch quote from Quotable API
async function fetchQuote() {
    const quoteText = document.querySelector('.quote-text');
    const getQuoteBtn = document.querySelector('.get-quote-btn');

    if (isLoading) return;

    isLoading = true;
    getQuoteBtn.disabled = true;
    quoteText.style.opacity = '0';

    try {
        const response = await fetch('https://api.quotable.io/random', {
            method: 'GET',
            headers: {
                'Accept': 'application/json'
            }
        });

        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

        const data = await response.json();

        if (data && data.content) {
            const quote = data.content;
            const author = data.author.replace(', type.works', '').split(',')[0] || 'Unknown';
            const formattedQuote = `${quote} - ${author}`;

            setTimeout(() => {
                quoteText.textContent = formattedQuote;
                quoteText.style.opacity = '1';
                isLoading = false;
                getQuoteBtn.disabled = false;
            }, 300);
        } else {
            throw new Error('Invalid response format');
        }
    } catch (error) {
        console.error('Error fetching from API:', error);
        // Use fallback quote
        const randomFallback = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
        const formattedQuote = `${randomFallback.content} - ${randomFallback.author}`;

        setTimeout(() => {
            quoteText.textContent = formattedQuote;
            quoteText.style.opacity = '1';
            isLoading = false;
            getQuoteBtn.disabled = false;
        }, 300);
    }
}

// Display quote with fade effect
function displayQuote() {
    fetchQuote();
}

// Event listener for get quote button
document.querySelector('.get-quote-btn').addEventListener('click', displayQuote);

// Event listener for submit button
document.querySelector('.submit-btn').addEventListener('click', function () {
    alert('Thank you for your interest! Quote submission form coming soon.');
});

// CSS for smooth transition
const style = document.createElement('style');
style.textContent = `
    .quote-text {
        transition: opacity 0.3s ease;
    }
`;
document.head.appendChild(style);

// Display initial quote
displayQuote();
