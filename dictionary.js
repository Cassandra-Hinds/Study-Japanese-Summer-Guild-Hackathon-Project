// async function fetchDictionaryData() {
    
//     let API_URL = "https://jisho.org/api/v1/search/words?keyword=watashi"
//     let response = await fetch(API_URL);
//     let data = await response.json();
//     console.log(data);
  
   
//     }

//    async function searchedResult(){
//         let resultDiv = document.getElementById("dictionary-data");
//         let results = await fetchDictionaryData();
//         resultDiv.innerHTML = `
//         <h2>${results.data[0].japanese[0].word}</h2>
        
//         `;



//     }
//  fetchDictionaryData();


// server.js
// const express = require('express');
// const fetch = require('node-fetch');
// const app = express();
// const PORT = 3000;

// // Serve your static files (HTML, CSS, JS)
// app.use(express.static('public'));

// app.get('/api/jisho', async (req, res) => {
//     const keyword = req.query.keyword;
//     if (!keyword) return res.status(400).json({ error: 'No keyword provided' });

//     const apiUrl = `https://jisho.org/api/v1/search/words?keyword=${encodeURIComponent(keyword)}`;
//     try {
//         const response = await fetch(apiUrl);
//         const data = await response.json();
//         res.json(data);
//     } catch (error) {
//         res.status(500).json({ error: 'Failed to fetch from Jisho' });
//     }
// });

// app.listen(PORT, () => {
//     console.log(`Server running at http://localhost:${PORT}`);
// });


async function fetchAndDisplayDictionaryData(query, language) {
    const resultDiv = document.getElementById('dictionary-data');
    resultDiv.innerHTML = "Loading...";

    // Remove language tags for now - they might be causing issues
    let searchQuery = query;
    // if (language === 'Eng') {
    //     searchQuery = `#english ${query}`;
    // } else if (language === 'Jap/Rom') {
    //     searchQuery = `#romaji ${query}`;
    // }

    try {
        const response = await fetch(
            `https://api.allorigins.win/raw?url=${encodeURIComponent('https://jisho.org/api/v1/search/words?keyword=' + searchQuery)}`
        );
        
        const contentType = response.headers.get("content-type");
        if (!contentType || !contentType.includes("application/json")) {
            const text = await response.text();
            resultDiv.innerHTML = "Error: Received non-JSON response from API.<br>" + text;
            console.error("Non-JSON response:", text);
            return;
        }
        
        const data = await response.json();
        
        // Add debugging
        console.log("API Response:", data);
        console.log("Data length:", data.data ? data.data.length : "No data array");
        
        if (data && data.data && data.data.length > 0) {
            const entry = data.data[0];
            console.log("First entry:", entry);
    
            // Add safety checks
            // ? entry.japanese[0] - If both conditions are true, use the first element
            // : {} - If either condition fails, use an empty object as fallback
            // What it does:
            // Safely extracts the first Japanese entry from the array
            // If entry.japanese doesn't exist → returns {}
            // If entry.japanese exists but is empty → returns {}
            // If entry.japanese[0] exists → returns that object
            const japanese = entry.japanese && entry.japanese[0] ? entry.japanese[0] : {};
            const senses = entry.senses && entry.senses[0] ? entry.senses[0] : {};
            // const fruits = ["apple", "banana", "orange"];
// console.log(fruits.join());        // "apple,banana,orange" (default comma)
// console.log(fruits.join(", "));    // "apple, banana, orange" (comma + space)
// console.log(fruits.join(" - "));   // "apple - banana - orange" (dash separator)
// console.log(fruits.join(""));      // "applebananaorange" (no separator)

// Breaking this down:
// senses.english_definitions is an array like ["I", "me", "myself"]
// .join(', ') converts it to "I, me, myself"
// The ? and : is a ternary operator for safety
            resultDiv.innerHTML = `
                <h2>${japanese.word || japanese.reading || 'No reading available'}</h2>
                <p><strong>Reading:</strong> ${japanese.reading || 'No reading available'}</p>
                
                <p><strong>English:</strong> ${senses.english_definitions ? senses.english_definitions.join(', ') : 'No definition available'}</p>
                <p><strong>Part of Speech:</strong> ${senses.parts_of_speech ? senses.parts_of_speech.join(', ') : 'No part of speech available'}</p>
            `;
        } else {
            resultDiv.innerHTML = "No results found.";
            console.log("No data found in response");
        }
    } catch (error) {
        resultDiv.innerHTML = "Error fetching data.";
        console.error("Fetch error:", error);
    }
}

// async function fetchAndDisplayDictionaryData(query, language) {
//     const resultDiv = document.getElementById('dictionary-data');
//     resultDiv.innerHTML = "Loading...";

//     let searchQuery = query;
//     if (language === 'Eng') {
//         searchQuery = `#english ${query}`;
//     } else if (language === 'Jap/Rom') {
//         searchQuery = `#romaji ${query}`;
//     }

//     try {
//         const response = await fetch(
//             `https://api.allorigins.win/raw?url=${encodeURIComponent('https://jisho.org/api/v1/search/words?keyword=' + searchQuery)}`
//           );
//         const contentType = response.headers.get("content-type");
//         if (!contentType || !contentType.includes("application/json")) {
//             const text = await response.text();
//             resultDiv.innerHTML = "Error: Received non-JSON response from API.<br>" + text;
//             console.error("Non-JSON response:", text);
//             return;
//         }
//         const data = await response.json();
//         if (data && data.data.length > 0) {
//            const entry = data.data[0];
    
//     // Add safety checks
//     const japanese = entry.japanese && entry.japanese[0] ? entry.japanese[0] : {};
//     const senses = entry.senses && entry.senses[0] ? entry.senses[0] : {};
    
//     resultDiv.innerHTML = `
//         <h2>${japanese.word || japanese.reading || 'No reading available'}</h2>
//         <p><strong>Reading:</strong> ${japanese.reading || 'No reading available'}</p>
//         <p><strong>English:</strong> ${senses.english_definitions ? senses.english_definitions.join(', ') : 'No definition available'}</p>
//         <p><strong>Part of Speech:</strong> ${senses.parts_of_speech ? senses.parts_of_speech.join(', ') : 'No part of speech available'}</p>
//     `;
//         } else {
//             resultDiv.innerHTML = "No results found.";
//         }
//     } catch (error) {
//         resultDiv.innerHTML = "Error fetching data.";
//         console.error(error);
//     }
// }


// async function fetchAndDisplayDictionaryData(query, language) {
//     const resultDiv = document.getElementById('dictionary-data');
//     resultDiv.innerHTML = "Loading...";

//     let searchQuery = query;
    
//     // Add language hints to help the API
//     if (language === 'Eng') {
//         searchQuery = `#english ${query}`; // Jisho uses #english tag
//     } else if (language === 'Jap/Rom') {
//         searchQuery = `#romaji  ${query}`; // Jisho uses #romaji tag
//     }

//     try {
//         const response = await fetch(`https://corsproxy.io/?https://jisho.org/api/v1/search/words?keyword=${encodeURIComponent(searchQuery)}`);
//         const contentType = response.headers.get("content-type");
//         if (!contentType || !contentType.includes("application/json")) {
//             const text = await response.text();
//             console.error("Non-JSON response:", text);
//             resultDiv.innerHTML = "Error: Received non-JSON response from API.";
//             return;
//         }
//         const data = await response.json();
//         console.log(data);
//         resultDiv.innerHTML = `
//         <h2>${entry.japanese[0].word || entry.japanese[0].reading}</h2>
//         <p><strong>Reading:</strong> ${entry.japanese[0].reading}</p>
//         <p><strong>English:</strong> ${entry.senses[0].english_definitions.join(', ')}</p>
//         <p><strong>Part of Speech:</strong> ${entry.senses[0].parts_of_speech.join(', ')}</p>
//     `;
//         // ... rest of your code
//     } catch (error) {
//         resultDiv.innerHTML = "Error fetching data.";
//         console.error(error);
//     }

// }

// async function fetchAndDisplayDictionaryData(query, language) {
//     const resultDiv = document.getElementById('dictionary-data');
//     resultDiv.innerHTML = "Loading...";

//     try {
//         // Now fetch from your own backend, not directly from Jisho
    
//         // const response = await fetch(`https://jisho.org/api/v1/search/words?keyword=${encodeURIComponent(query)}`);\
//         const response = await fetch(`https://corsproxy.io/?https://jisho.org/api/v1/search/words?keyword=${encodeURIComponent(query)}`);
        
        
        
        
//         const data = await response.json();
        

//         if (data.data && data.data.length > 0) {
//             const entry = data.data[0];
           
//         } else {
//             resultDiv.innerHTML = "No results found.";
//         }
//     } catch (error) {
//         resultDiv.innerHTML = "Error fetching data.";
//         console.error(error);
//     }
// }

document.getElementById('dictionary-form').addEventListener('submit', function(e) {
    e.preventDefault();

});


// Function to handle form submission
function submiting() {
    const query = document.getElementById('dictionary-search').value.trim();
    const language = document.getElementById('language-select').value;
    if (!query) {
        alert('Please enter a search term');
        return;
    }
    fetchAndDisplayDictionaryData(query, language);
}
// function submiting() {
//     const query = document.getElementById('dictionary-search').value.trim();
// if (!query) {
//         alert('Please enter a search term');
//         return;
//     }
//     fetchAndDisplayDictionaryData(query, language);
// }

// Also add event listener for form submission
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('dictionary-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            submiting();
        });
    }
});