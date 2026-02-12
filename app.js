// ========================================
// PERSONALIZED BOOK RECOMMENDER
// Built from Goodreads + Obama recommendations + research
// ========================================

// INTELLIGENT BOOK POOL - Based on your reading preferences
// Themes: Social justice, caste, economic critique, Palestine, feminist theory, postcolonial literature
const bookPool = {
    fiction: [
        // FROM YOUR GOODREADS TO-READ LIST
        {
            title: "Flowers for Algernon",
            author: "Daniel Keyes",
            year: "1966",
            description: "A man with an IQ of 68 undergoes experimental surgery to become a genius. A heartbreaking sci-fi classic about intelligence, humanity, and what we lose when we change.",
            source: "Your Goodreads"
        },
        {
            title: "Grand Union",
            author: "Zadie Smith",
            year: "2019",
            description: "Short stories from one of our greatest writers. Smith explores everything from tech anxieties to alternate realities to a woman who shape-shifts. Dazzling range.",
            source: "Your Goodreads"
        },
        {
            title: "The Alchemist",
            author: "Paulo Coelho",
            year: "1988",
            description: "A shepherd's journey to find treasure teaches him about following dreams. Philosophical, inspirational fable that's sold 150 million copies worldwide.",
            source: "Your Goodreads"
        },
        {
            title: "The Rachel Incident",
            author: "Caroline O'Donoghue",
            year: "2023",
            description: "Two friends in their early 20s in Cork, Ireland navigate love, abortion rights, and complicated relationships. Sharp, funny, heartbreaking contemporary fiction.",
            source: "Your Goodreads"
        },
        {
            title: "The Underground Railroad",
            author: "Colson Whitehead",
            year: "2016",
            description: "Reimagines the Underground Railroad as literal trains beneath the South. Pulitzer Prize winner—Obama's favorite, on your to-read list. Brutal, brilliant, essential.",
            source: "Your Goodreads + Obama"
        },
        {
            title: "Demon Copperhead",
            author: "Barbara Kingsolver",
            year: "2022",
            description: "A boy in Appalachia survives foster care, child labor, and the opioid crisis. Modern retelling of David Copperfield. Pulitzer Prize winner—visceral and necessary.",
            source: "Your Goodreads"
        },
        {
            title: "James",
            author: "Percival Everett",
            year: "2024",
            description: "Retells Huckleberry Finn from Jim's perspective, reclaiming his voice and intelligence. Brilliant deconstruction of American literature's most problematic 'classic.'",
            source: "Your Goodreads"
        },
        {
            title: "Entitlement",
            author: "Rumaan Alam",
            year: "2024",
            description: "A young woman works for a billionaire's foundation distributing wealth. Sharp satire about class, privilege, and who gets to decide who 'deserves' money.",
            source: "Your Goodreads"
        },

        // FROM OBAMA RECOMMENDATIONS (MATCHING YOUR INTERESTS)
        {
            title: "Exit West",
            author: "Mohsin Hamid",
            year: "2017",
            description: "Refugees flee war through magical doors. A love story about migration, displacement, and finding home anywhere. Obama called it essential reading on the refugee crisis.",
            source: "Obama 2017"
        },
        {
            title: "There There",
            author: "Tommy Orange",
            year: "2018",
            description: "Urban Native Americans converge on the Oakland Powwow. A kaleidoscopic novel about identity, violence, and what it means to be Native in contemporary America.",
            source: "Obama 2018"
        },
        {
            title: "Sing, Unburied, Sing",
            author: "Jesmyn Ward",
            year: "2017",
            description: "A Black family in rural Mississippi confronts racism, incarceration, and ghosts. National Book Award winner—lyrical and devastating. Obama's 2017 favorite.",
            source: "Obama 2017"
        },

        // FROM RESEARCH (POSTCOLONIAL, PALESTINE, DIVERSE VOICES)
        {
            title: "Things Fall Apart",
            author: "Chinua Achebe",
            year: "1958",
            description: "Pre-colonial Igbo society meets British colonialism. Achebe's response to Heart of Darkness—the essential postcolonial novel. Shows what was destroyed.",
            source: "Postcolonial Classic"
        },
        {
            title: "Homegoing",
            author: "Yaa Gyasi",
            year: "2016",
            description: "Two half-sisters in Ghana: one sold into slavery, one marries a colonizer. Follows families across 300 years. Stunning debut on slavery's multi-generational trauma.",
            source: "Postcolonial Contemporary"
        },
        {
            title: "Against the Loveless World",
            author: "Susan Abulhawa",
            year: "2020",
            description: "Palestinian woman born in Kuwait, displaced to Jordan, imprisoned in Israel. Winner of the 2020 Palestine Book Awards—powerful on displacement and resistance.",
            source: "Palestine Literature"
        },
        {
            title: "Minor Detail",
            author: "Adania Shibli",
            year: "2020",
            description: "Two narratives 25 years apart about the same violence against a Palestinian woman. Booker longlisted—spare, devastating examination of erasure and memory.",
            source: "Palestine Literature"
        },
        {
            title: "The Beauty of Your Face",
            author: "Sahar Mustafah",
            year: "2020",
            description: "Daughter of Palestinian immigrants becomes principal of a Muslim school in America. NYT Notable Book—explores diaspora, exile, and Islamophobia.",
            source: "Palestine Diaspora"
        },
        {
            title: "A Mask the Colour of the Sky",
            author: "Basim Khandaqji",
            year: "2026",
            description: "Palestinian archaeologist assumes Israeli identity. 2024 International Prize for Arabic Fiction winner—written by imprisoned Palestinian author. Coming 2026.",
            source: "Upcoming 2026"
        }
    ],

    nonFiction: [
        // FROM YOUR GOODREADS TO-READ LIST
        {
            title: "The Trauma of Caste",
            author: "Thenmozhi Soundararajan",
            year: "2022",
            description: "Dalit activist examines caste as ongoing trauma, not just historical oppression. Connects caste to global systems of supremacy. Urgent, necessary framework.",
            source: "Your Goodreads"
        },
        {
            title: "Dalit Feminist Theory: A Reader",
            author: "Sunaina Arya (Editor)",
            year: "2022",
            description: "Collection of essays on caste and feminism's intersection. Fills the gap in Western feminist theory's silence on caste. Essential for intersectional understanding.",
            source: "Your Goodreads"
        },
        {
            title: "Teaching to Transgress",
            author: "bell hooks",
            year: "1994",
            description: "Education as the practice of freedom. bell hooks on how teaching can be revolutionary, liberatory, and challenge oppression. Classic feminist pedagogy.",
            source: "Your Goodreads"
        },
        {
            title: "The Poverty Paradox",
            author: "Mark Robert Rank",
            year: "2023",
            description: "Why helping the poor is good for America. Economist argues poverty is systemic, not individual failure—and solving it benefits everyone.",
            source: "Your Goodreads"
        },
        {
            title: "Ghost Wars",
            author: "Steve Coll",
            year: "2004",
            description: "CIA's secret history in Afghanistan from Soviet invasion to 9/11. Pulitzer Prize winner—essential for understanding U.S. involvement in the Middle East.",
            source: "Your Goodreads + Obama 2008"
        },
        {
            title: "Data Grab",
            author: "Ulises A. Mejias & Nick Couldry",
            year: "2024",
            description: "How capitalism extracts value from data, creating new forms of colonialism. Builds on surveillance capitalism—data as the new imperialism.",
            source: "Your Goodreads"
        },
        {
            title: "Technofeudalism",
            author: "Yanis Varoufakis",
            year: "2023",
            description: "Capitalism didn't evolve—it was replaced by technofeudalism. Big tech platforms are the new feudal lords. Varoufakis explains what killed capitalism.",
            source: "Your Goodreads"
        },
        {
            title: "Why Civil Resistance Works",
            author: "Erica Chenoweth & Maria J. Stephan",
            year: "2011",
            description: "Nonviolent campaigns are twice as likely to succeed as violent ones. Data-driven analysis of 323 resistance movements. Essential for activists.",
            source: "Your Goodreads"
        },

        // FROM OBAMA RECOMMENDATIONS (MATCHING YOUR INTERESTS)
        {
            title: "Evicted",
            author: "Matthew Desmond",
            year: "2016",
            description: "Eight families facing eviction in Milwaukee. Pulitzer Prize—shows how poverty and housing crisis trap the poor. Obama favorite, aligns with your economic justice interest.",
            source: "Obama 2017"
        },
        {
            title: "The Warmth of Other Suns",
            author: "Isabel Wilkerson",
            year: "2010",
            description: "The Great Migration: 6 million Black Americans flee the South. Epic narrative history through three people. Obama's 2011 summer reading list.",
            source: "Obama 2011"
        },
        {
            title: "Caste",
            author: "Isabel Wilkerson",
            year: "2020",
            description: "America, India, and Nazi Germany all operated on caste systems. Connects race to caste—perfect match for your interest in caste and systemic oppression.",
            source: "Obama 2020"
        },
        {
            title: "How Democracies Die",
            author: "Steven Levitsky & Daniel Ziblatt",
            year: "2018",
            description: "How elected leaders can gradually dismantle democracy. Comparative politics showing warning signs. Obama favorite—matches your political analysis interest.",
            source: "Obama 2018"
        },

        // FROM RESEARCH (FEMINIST THEORY, POSTCOLONIAL, ECONOMIC CRITIQUE)
        {
            title: "Annihilation of Caste",
            author: "B.R. Ambedkar",
            year: "1936",
            description: "Dalit leader's undelivered lecture arguing caste must be destroyed before India can be imagined. Foundational anti-caste text—essential reading.",
            source: "Caste Classic"
        },
        {
            title: "The Wretched of the Earth",
            author: "Frantz Fanon",
            year: "1961",
            description: "Psychiatrist's analysis of colonialism's psychological violence. Foundational anticolonial text on decolonization, violence, and national consciousness.",
            source: "Postcolonial Classic"
        },
        {
            title: "Orientalism",
            author: "Edward Said",
            year: "1978",
            description: "How the West constructed the 'Orient' to justify domination. Founded postcolonial studies—shows how knowledge and power intertwine.",
            source: "Postcolonial Classic"
        },
        {
            title: "Sister Outsider",
            author: "Audre Lorde",
            year: "1984",
            description: "Black lesbian feminist's essays on race, sexuality, class. Introduces intersectionality before the term existed. Essential feminist theory.",
            source: "Feminist Classic"
        },
        {
            title: "Women, Race & Class",
            author: "Angela Davis",
            year: "1981",
            description: "Why racism and class are embedded in feminism. Traces feminism's origins, centers working women's struggles. Groundbreaking intersectional analysis.",
            source: "Feminist Classic"
        },
        {
            title: "Freedom Is a Constant Struggle",
            author: "Angela Davis",
            year: "2016",
            description: "Connects Ferguson to Palestine, prison abolition to feminism. Davis on how liberation movements must be interconnected. Contemporary activist classic.",
            source: "Feminist Contemporary"
        },
        {
            title: "This Bridge Called My Back",
            author: "Cherríe Moraga & Gloria Anzaldúa (Editors)",
            year: "1981",
            description: "Black, Indigenous, Latinx, Asian women on feminism, race, class, sexuality. Founded Third Wave feminism—includes Audre Lorde, Combahee River Collective.",
            source: "Feminist Classic"
        },
        {
            title: "Capital in the Twenty-First Century",
            author: "Thomas Piketty",
            year: "2013",
            description: "When capital's return exceeds growth, inequality explodes. 700-page data-driven takedown of capitalism. Proposed global wealth tax. Game-changing economics.",
            source: "Economic Critique"
        }
    ],

    work: [
        // FROM YOUR GOODREADS (POLITICAL ECONOMY, NOT CEO MEMOIRS)
        {
            title: "The Value of Everything",
            author: "Mariana Mazzucato",
            year: "2018",
            description: "Who creates value vs who extracts it? Economist argues finance and tech extract value while claiming to create it. Redefines what we call 'productive.'",
            source: "Your Goodreads"
        },
        {
            title: "The Entrepreneurial State",
            author: "Mariana Mazzucato",
            year: "2013",
            description: "Government innovation drives tech, not private sector. Debunks the myth of the entrepreneur. iPhone exists because of public R&D investment.",
            source: "Your Goodreads"
        },
        {
            title: "Public Purpose",
            author: "Mariana Mazzucato",
            year: "2021",
            description: "Industrial policy's comeback and government's role in shared prosperity. Argues for mission-driven public sector. Rethinking capitalism's relationship with the state.",
            source: "Your Goodreads"
        },
        {
            title: "Win Every Argument",
            author: "Mehdi Hasan",
            year: "2023",
            description: "The art of debating, persuading, and public speaking. Journalist shares techniques from rhetoric to rebuttal. Practical skills for advocacy and activism.",
            source: "Your Goodreads"
        },
        {
            title: "The Reactionary Mind",
            author: "Corey Robin",
            year: "2011",
            description: "Conservatism from Edmund Burke to Sarah Palin. Political theorist argues conservatism is about preserving hierarchy, not tradition. Essential political analysis.",
            source: "Your Goodreads"
        },

        // FROM RESEARCH (POLITICAL ECONOMY, DEMOCRATIC SOCIALISM)
        {
            title: "Capital and Ideology",
            author: "Thomas Piketty",
            year: "2020",
            description: "Epic follow-up to Capital in the 21st Century. Global history of inequality and ideology. Proposes 'participatory socialism.' Slavery, serfdom, colonialism explained through ideology.",
            source: "Economic Critique"
        },
        {
            title: "We Own the Future",
            author: "Kate Aronoff et al. (Editors)",
            year: "2019",
            description: "Democratic socialism, American style. Essays on healthcare, climate, housing, labor. What socialism could look like in 21st century America.",
            source: "Democratic Socialism"
        },
        {
            title: "Why You Should Be a Socialist",
            author: "Nathan J. Robinson",
            year: "2019",
            description: "Primer on democratic socialism for skeptics. Current Affairs editor makes the case clearly and accessibly. For anyone curious about alternatives to capitalism.",
            source: "Democratic Socialism"
        },
        {
            title: "Socialism: Past and Future",
            author: "Michael Harrington",
            year: "1989",
            description: "Democratic socialist reflects on socialism's history and potential. From the author of 'The Other America' which inspired the War on Poverty. Thoughtful, hopeful vision.",
            source: "Democratic Socialism Classic"
        },
        {
            title: "Moneyland",
            author: "Oliver Bullough",
            year: "2018",
            description: "Why thieves and crooks now rule the world and how to take it back. Journalist exposes the global offshore system. Connects wealth inequality to institutional corruption.",
            source: "Your Goodreads interest"
        },
        {
            title: "Money: A Story of Humanity",
            author: "David McWilliams",
            year: "2023",
            description: "Entire history of money from ancient coins to cryptocurrency. Economist shows how money shapes power, society, and possibility. Big history approach.",
            source: "Your Goodreads"
        },
        {
            title: "Work: A History of How We Spend Our Time",
            author: "James Suzman",
            year: "2020",
            description: "Anthropologist examines work from hunter-gatherers to gig economy. Questions why we work so much when technology should free us. Rethinks labor's meaning.",
            source: "Your Goodreads"
        }
    ]
};

// State management
let displayedBooks = {
    fiction: [],
    'non-fiction': [],
    work: []
};

// Helper functions
function getRandomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function getRandomItems(array, count) {
    const shuffled = [...array].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
}

function initializeBooks() {
    displayedBooks.fiction = getRandomItems(bookPool.fiction, 9);
    displayedBooks['non-fiction'] = getRandomItems(bookPool.nonFiction, 9);
    displayedBooks.work = getRandomItems(bookPool.work, 2);
}

function getAllDisplayedBooks() {
    return [
        ...displayedBooks.fiction.map(b => ({...b, category: 'fiction'})),
        ...displayedBooks['non-fiction'].map(b => ({...b, category: 'non-fiction'})),
        ...displayedBooks.work.map(b => ({...b, category: 'work'}))
    ];
}

function refreshBook(bookTitle, category) {
    let categoryKey = category === 'non-fiction' ? 'non-fiction' : category;
    let poolKey = category === 'non-fiction' ? 'nonFiction' : category;

    const pool = bookPool[poolKey];
    const currentBooks = displayedBooks[categoryKey];
    const displayedTitles = currentBooks.map(b => b.title);
    const availableBooks = pool.filter(b => !displayedTitles.includes(b.title));

    if (availableBooks.length === 0) {
        alert('No more books available in this category to swap!');
        return null;
    }

    const newBook = getRandomItem(availableBooks);
    const indexToReplace = currentBooks.findIndex(b => b.title === bookTitle);

    if (indexToReplace !== -1) {
        displayedBooks[categoryKey][indexToReplace] = newBook;
    }

    return newBook;
}

function createBookCard(book, category) {
    const categoryDisplayNames = {
        'fiction': 'Fiction',
        'non-fiction': 'Non-Fiction',
        'work': 'Work & Political Economy'
    };

    const categoryDisplay = categoryDisplayNames[category];

    return `
        <div class="book-card" data-category="${category}" data-title="${book.title}">
            <div class="book-header">
                <span class="book-category">${categoryDisplay}</span>
                <button class="refresh-btn" data-title="${book.title}" data-category="${category}"
                        title="Get a different book recommendation">
                    ↻
                </button>
            </div>
            <h2 class="book-title">${book.title}</h2>
            <p class="book-author">by ${book.author}</p>
            <div class="book-description">${book.description}</div>
            <div class="book-footer">
                <span class="book-year">Published: ${book.year}</span>
                <span class="book-source">${book.source}</span>
            </div>
        </div>
    `;
}

function displayBooks(filter = 'all') {
    const booksGrid = document.getElementById('booksGrid');

    let booksToDisplay = [];

    if (filter === 'all') {
        booksToDisplay = getAllDisplayedBooks();
    } else {
        const categoryKey = filter === 'non-fiction' ? 'non-fiction' : filter;
        booksToDisplay = displayedBooks[categoryKey].map(b => ({...b, category: filter}));
    }

    const booksHTML = booksToDisplay.map(book => createBookCard(book, book.category)).join('');
    booksGrid.innerHTML = booksHTML;

    // Add event listeners to refresh buttons
    const refreshButtons = document.querySelectorAll('.refresh-btn');
    refreshButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const title = this.getAttribute('data-title');
            const category = this.getAttribute('data-category');

            const newBook = refreshBook(title, category);

            if (newBook) {
                const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-category');
                displayBooks(activeFilter);

                const newCard = document.querySelector(`[data-title="${newBook.title}"]`);
                if (newCard) {
                    newCard.style.animation = 'none';
                    setTimeout(() => {
                        newCard.style.animation = 'fadeIn 0.6s ease-out';
                    }, 10);
                }
            }
        });
    });
}

function searchBooks(searchTerm) {
    const booksGrid = document.getElementById('booksGrid');
    const lowercaseSearch = searchTerm.toLowerCase();

    const allBooks = getAllDisplayedBooks();
    const searchResults = allBooks.filter(book =>
        book.title.toLowerCase().includes(lowercaseSearch) ||
        book.author.toLowerCase().includes(lowercaseSearch) ||
        book.description.toLowerCase().includes(lowercaseSearch)
    );

    const booksHTML = searchResults.map(book => createBookCard(book, book.category)).join('');
    booksGrid.innerHTML = booksHTML;

    // Re-attach event listeners
    const refreshButtons = document.querySelectorAll('.refresh-btn');
    refreshButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const title = this.getAttribute('data-title');
            const category = this.getAttribute('data-category');
            const newBook = refreshBook(title, category);
            if (newBook) {
                const activeFilter = document.querySelector('.filter-btn.active')?.getAttribute('data-category') || 'all';
                displayBooks(activeFilter);
            }
        });
    });

    return searchResults;
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    initializeBooks();
    displayBooks('all');

    const filterButtons = document.querySelectorAll('.filter-btn');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const searchInput = document.getElementById('searchInput');
            searchInput.value = '';

            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            const category = this.getAttribute('data-category');
            displayBooks(category);
        });
    });

    const searchInput = document.getElementById('searchInput');
    const clearButton = document.getElementById('clearSearch');

    let searchTimeout;
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);

        searchTimeout = setTimeout(() => {
            const searchTerm = this.value.trim();

            if (searchTerm === '') {
                displayBooks('all');
                filterButtons.forEach(btn => btn.classList.remove('active'));
                filterButtons[0].classList.add('active');
            } else {
                searchBooks(searchTerm);
                filterButtons.forEach(btn => btn.classList.remove('active'));
            }
        }, 300);
    });

    clearButton.addEventListener('click', function() {
        searchInput.value = '';
        displayBooks('all');
        filterButtons.forEach(btn => btn.classList.remove('active'));
        filterButtons[0].classList.add('active');
    });
});

// Export for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        bookPool,
        displayedBooks,
        initializeBooks,
        getAllDisplayedBooks,
        refreshBook,
        createBookCard,
        displayBooks,
        searchBooks
    };
}
