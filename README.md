# Mountain Reading Retreat - Book Recommender

A personalized book recommendation web app with a warm, cozy mountain aesthetic.

## What This Project Does

This is a single-page web application that recommends 20 carefully curated books from a pool of 50+ titles:
- **9 Fiction books** - From classics like Pride & Prejudice (1813) to 2025 releases
- **9 Non-Fiction books** - Spanning ancient philosophy (Marcus Aurelius) to contemporary memoirs
- **2 Work-Related books** - For product managers aspiring to leadership

Books span from the 5th century BC to 2025, ensuring a rich mix of timeless classics and modern perspectives.

## Features

- **Individual Refresh Buttons** -defs  Don't like a recommendation? Click the        ↻ button to swap it for another book from the same category
- **Diverse Time Periods** - Books range from ancient classics to 2025 releases (not just recent bestsellers!)
- **Interactive Filtering** - Click buttons to filter by Fiction, Non-Fiction, or Work & Leadership
- **Real-time Search** - Type to search books by title, author, or description
- **Enhanced Book Descriptions** - Prominent, detailed blurbs help you decide what to read
- **Responsive Design** - Works beautifully on desktop, tablet, and mobile
- **Cozy Aesthetic** - Warm mountain-inspired color palette with smooth animations
- **Goodreads Integration Ready** - Built with your reading history in mind

## File Structure

```
book-recommender/
├── index.html      # Main webpage structure
├── styles.css      # Styling and design (the cozy mountain vibe!)
├── app.js          # JavaScript logic (makes it interactive)
├── test.html       # Test suite to verify everything works
└── README.md       # This file
```

## How to Use

### Running the Application

1. **Open index.html** in any web browser (Chrome, Firefox, Safari, Edge)
2. Browse the initial 20 randomly selected books
3. **Refresh individual books** - Click the circular ↻ button on any book card to swap it for a different recommendation from the same category
4. **Filter by category** - Click the filter buttons to view Fiction, Non-Fiction, or Work & Leadership books
5. **Search** - Type in the search bar to find books by title, author, or description
6. **Clear search** - Click "Clear" to reset and see all books again

**Tip:** Each time you refresh the page, you'll get a different random selection of 20 books from the pool!

### Running the Tests

1. **Open test.html** in any web browser
2. Tests will run automatically
3. You'll see green checkmarks for passing tests
4. Any failures will be shown in red with error details

## Learning Resources

### HTML (index.html)
The structure of the webpage. Key concepts:
- **Semantic HTML** - Using meaningful tags like `<header>`, `<nav>`, `<main>`
- **Attributes** - `data-category`, `id`, `class` for JavaScript/CSS targeting
- **Accessibility** - `aria-label` for screen readers

### CSS (styles.css)
The styling and design. Key concepts:
- **CSS Variables** - Color palette defined with hex codes (#8B7355, etc.)
- **Flexbox** - For button layouts (`.filters`, `.search-container`)
- **Grid Layout** - For book card arrangement (`.books-grid`)
- **Media Queries** - `@media (max-width: 768px)` for mobile responsiveness
- **Transitions** - Smooth hover effects and animations
- **Gradients** - `linear-gradient()` for smooth color transitions

### JavaScript (app.js)
The functionality and interactivity. Key concepts:

#### Data Structures
```javascript
const books = [...]  // Array of book objects
```

#### Functions
- `createBookCard(book)` - Takes data, returns HTML
- `displayBooks(filter)` - Shows books on page
- `searchBooks(searchTerm)` - Filters books by search term

#### DOM Manipulation
```javascript
document.getElementById('booksGrid')  // Get element
element.innerHTML = '...'              // Change content
```

#### Event Listeners
```javascript
button.addEventListener('click', function() {
    // Code runs when button is clicked
})
```

#### Array Methods
- `.filter()` - Create new array with matching items
- `.map()` - Transform each item in array
- `.join()` - Combine array into string

### Testing (test.html)
Automated tests to ensure code works. Key concepts:
- **Test Suites** - Groups of related tests
- **Assertions** - Checking if values match expectations
- **Test Coverage** - Testing data, functions, and search
- **Pass/Fail Reporting** - Visual feedback

## Book Pool Details

The app contains **50+ books** across three categories:

### Fiction (18 books)
- **Classics:** Pride and Prejudice (1813), Crime and Punishment (1866), Moby-Dick (1851), 1984 (1949), The Great Gatsby (1925), Jane Eyre (1847), To Kill a Mockingbird (1960)
- **Modern/Contemporary:** Pachinko, The Underground Railroad, A Gentleman in Moscow, Normal People, Atmosphere (2025), Beloved, Exit West, The Three-Body Problem

### Non-Fiction (18 books)
- **Ancient/Classic:** The Art of War (5th century BC), Meditations (~170 AD), Walden (1854), The Souls of Black Folk (1903), The Diary of Anne Frank, Silent Spring (1962)
- **Contemporary:** Between the World and Me, Educated, Thinking Fast and Slow, Sapiens, The Age of Surveillance Capitalism, Becoming, Man's Search for Meaning

### Work & Leadership (13 books)
- **Foundational:** How to Win Friends and Influence People (1936), The Effective Executive (1967), The 7 Habits of Highly Effective People (1989)
- **Modern:** Empowered, The Making of a Manager, Extreme Ownership, Give and Take, Leaders Eat Last, Shoe Dog, CEO Excellence

## Book Sources

Books were curated from:
- [Barack Obama's reading lists](https://barackobama.medium.com/)
- [Classic fiction recommendations](https://www.penguin.co.uk/discover/articles/100-must-read-classic-books)
- [Modern Library 100 Best Nonfiction](https://en.wikipedia.org/wiki/Modern_Library_100_Best_Nonfiction)
- [Top leadership books for CEOs](https://www.summary.com/magazine/the-25-best-leadership-books-of-all-time/)
- [Product management book recommendations](https://www.mindtheproduct.com/)
- Award-winning 2025 releases
- Pulitzer Prize and National Book Award winners

## Technologies Used

- **HTML5** - Modern semantic markup
- **CSS3** - Advanced styling with Grid, Flexbox, animations
- **Vanilla JavaScript** - No frameworks needed!
- **No build tools** - Works directly in browser

## Browser Compatibility

Works in all modern browsers:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Next Steps for Learning

Want to enhance this project? Try:

1. **Add a "Read Later" feature** - Let users save books to localStorage
2. **Sort functionality** - Sort by year, title, or author
3. **Book covers** - Add images using book APIs
4. **Rating system** - Let users rate books
5. **Dark mode toggle** - Switch between light and dark themes
6. **Share buttons** - Share book recommendations on social media

## Resources for Further Learning

- [MDN Web Docs](https://developer.mozilla.org/) - Comprehensive web development documentation
- [JavaScript.info](https://javascript.info/) - Modern JavaScript tutorial
- [CSS-Tricks](https://css-tricks.com/) - CSS techniques and guides
- [freeCodeCamp](https://www.freecodecamp.org/) - Free coding courses

## Credits

Built with care as a learning project. Inspired by the joy of reading and the pursuit of knowledge.

---

Happy Reading! May these books inspire your journey to leadership.
