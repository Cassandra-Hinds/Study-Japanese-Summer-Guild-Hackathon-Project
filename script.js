// part 1: Search data structure
const searchData = [
    {
        keyword: "hiragana",
        title: "Japanese Alphabet",
        url: "alphabet.html",
        description: "Learn the hiragana alphabet"
    },
    {
        keyword: "katakana", 
        title: "Japanese Alphabet",
        url: "alphabet.html",
        description: "Learn the katakana alphabet"
    },
    {
        keyword: "alphabet",
        title: "Japanese Alphabet", 
        url: "alphabet.html",
        description: "Complete Japanese alphabet guide"
    },
    {
        keyword: "voiced sounds",
        title: "Japanese Alphabet",
        url: "alphabet.html",
        description: "Voiced sounds in Japanese"
    },
    {
        keyword: "combined sounds",
        title: "Japanese Alphabet",
        url: "alphabet.html",
        description: "Combined sounds in Japanese"
    },
    {
        keyword: "particles",
        title: "Japanese Alphabet",
        url: "alphabet.html",
        description: "Particles in Japanese"
    },
    {
        keyword: "small characters",
        title: "Japanese Alphabet",
        url: "alphabet.html",
        description: "Small characters in Japanese"
    },
    {
        keyword: "small katakana",
        title: "Japanese Alphabet",
        url: "alphabet.html",
        description: "Small katakana in Japanese"
    },
    {
        keyword: "particles",
        title: "Japanese Alphabet",
        url: "alphabet.html",
        description: "Particles in Japanese"
    },
    {
        keyword: "dictionary",
        title: "Japanese Dictionary",
        url: "dictionary.html",
        description: "Japanese Dictionary"
    },
    {
        keyword: "japanese",
        title: "Japanese Alphabet",
        url: "alphabet.html", 
        description: "Japanese writing systems"
    },
    {
        keyword: "romaji",
        title: "Japanese Alphabet",
        url: "alphabet.html",
        description: "Romaji pronunciation guide"
    },
    {
        keyword: "about",
        title: "About",
        url: "about.html",
        description: "About this website"
    }
];







// Part 2: Main Setup Function
function searching(){
// querySelector searches through the html and finds first elemnt
//  that meets the criteria then returns it.

// formet of what's inside parenthesis is" ('tag[type="what you wrote as the type"]')
    const searchInput = document.querySelector('input[type="search"]');
    const searchButton = document.querySelector('button[type="submit"]');
    
// document.createElement('div') - Creates a new HTML div element
// suggestionsContainer.id = 'searchSuggestions' - Gives it an ID for easy reference
// style.cssText - Sets multiple CSS properties at once:
// position: absolute - Positions it relative to its parent
// top: 100% - Places it right below the search box
// z-index: 1000 - Makes sure it appears on top of other elements
// display: none - Hides it initially




// Part 3: Creating the search dropdown
const searchDropdown = document.createElement('div');
searchDropdown.id = 'searchSuggestions';
searchDropdown.style.cssText = `
    // position: absolute;
    // top: 100%;
    // left: 0;
    // right: 0;
    // background: white;
    // border: 1px solid #ddd;
    // border-top: none;
    // max-height: 200px;
    // overflow-y: auto;
    // z-index: 1000;
    display: none;
`;






// Part 4: Adding Container to Page
// finds where in ur html you have form[role="search"]
const searchForm = document.querySelector('form[role="search"]');
// if it was abosolute it relative 
searchForm.style.position = 'relative';
//Makes it so that the searchDropdown is a child of the search form
//adds the searchDropdown inside the form
searchForm.appendChild(searchDropdown);







// Runs code every time user types
searchInput.addEventListener('input', function() {
    //  Gets what user typed and makes it lowercase
    const userTyped = this.value.toLowerCase();
    //Only search if user typed 2+ characters(to prevent a surplus of irrelevant responses plus "indrustry standard") 
    if (userTyped.length < 2) {
        //Hides the searchDropdown if user typed less than 2 characters
        searchDropdown.style.display = 'none';
        return;
    }
    // Searches through all data:
    const results = searchData.filter(item =>  /*before the arrow is the parameter and the arrow is the return statement, after is what the function does*/
        // Checks if keyword contains search term and checks for multiple cases
        item.keyword.toLowerCase().includes(userTyped) ||
        item.title.toLowerCase().includes(userTyped) ||
        item.description.toLowerCase().includes(userTyped)
    );
    //  Shows the results
    displayResults(results, searchDropdown);
});
// AI explanation of the word function in the parameter:
// addEventListener needs a function to call when the event happens
// You're passing a function as a parameter
// This is called a callback function
// Why we used Option 1:
// Simple and clear
// Function is only used once, so no need to name it
// Easy to see what the function does right where it's used
// Think of it like:
// "When someone clicks this button, run this function"
// The function is the "what to do" part
// You're telling JavaScript: "Here's what to do when this happens"
// So the function in the parameter is the "action" that should happen when the event occurs!
searchButton.addEventListener('click', function(event) {
    event.preventDefault();
    const userTyped = searchInput.value.toLowerCase();
    // To explain what's going on:
    // Step 1: query = "   "  // User types spaces
    // Step 2: query.trim() = ""  // Trim removes spaces
    // Step 3: query.trim() === ''  // Checks if query is empty
    // Step 4: return;  // Exits the function

    // Also to clarify with the eqaul signs:
    // Assignment operator:
    // let x = 5;  // Assigns the value 5 to variable x
    // Loose quality operator:
//     5 == "5"    // true (converts types)
//     0 == false  // true (converts types)
//     "" == 0     // true (converts types)
//     Strict quality operator:
    // 5 === "5"   // false (different types)
    // 0 === false // false (different types)
    // "" === 0    // false (different types)
    // 5 === 5     // true (same type and value)
    if (userTyped.trim() === '') return;
    
    // Searches through all data:
    const results = searchData.filter(item => 
        item.keyword.toLowerCase().includes(userTyped) ||
        item.title.toLowerCase().includes(userTyped) ||
        item.description.toLowerCase().includes(userTyped)
    );
    
    if (results.length > 0) {
        // Navigates to the first result
        window.location.href = results[0].url;
    }
});

// part7 : Display Suggestions Function
function displayResults(results, searchDropdown) {
    if (results.length === 0) {
        searchDropdown.style.display = 'none';
        return;
    }
    //  Clears old suggestions
    searchDropdown.innerHTML = '';
    //  Loops through each search result
    results.forEach(result => {
        // Creates a suggestion box for each result
        const dropDownSuggestion = document.createElement('div');
        dropDownSuggestion.style.cssText = `
            padding: 10px;
            cursor: pointer;
            border-bottom: 1px solid #eee;
        `;
        // Adds title and description to each suggestion
        dropDownSuggestion.innerHTML = `
            <div style="font-weight: bold;">${result.title}</div>
            <div style="font-size: 12px; color: #666;">${result.description}</div>
        `;
        // Makes suggestions clickable
        dropDownSuggestion.addEventListener('click', function() {
            window.location.href = result.url;
        });
        //apparently the "this" keywords refers to deffernt things per context
        //in this context(event listiner) it refers the the button
        dropDownSuggestion.addEventListener('mouseenter', function() {
            // Highlights on hover
            this.style.backgroundColor = '#f8f9fa';
        });
     
        dropDownSuggestion.addEventListener('mouseleave', function() {
               // removes highlight when no longer hovering
            this.style.backgroundColor = 'white';
        });
        // Adds each suggestion to the container
        searchDropdown.appendChild(dropDownSuggestion);
    });
    // Shows the suggestions
    searchDropdown.style.display = 'block';
}

// part 8: click ouside to hide
// Listens for clicks anywhere on the page
// !searchForm.contains(e.target) - Checks if click was outside the search form
// Hides suggestions if user clicked elsewhere
document.addEventListener('click', function(event) {
    if (!searchForm.contains(event.target)) {
        searchDropdown.style.display = 'none';
    }
});


}
// Part 9: Initialize Everything
// DOMContentLoaded - Waits for HTML to fully load
// setupSearch() - Runs our main setup function
// The Flow:
// Page loads → Setup runs
// User types → Search runs → Suggestions appear
// User clicks suggestion → Navigate to page
// User clicks outside → Hide suggestions
// This creates a complete search experience!
document.addEventListener('DOMContentLoaded', function() {
    searching();
});



