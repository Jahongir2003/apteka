// search.js - For other pages (about.html, contact.html, etc.)

document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    if (!searchInput || !searchBtn) return;
    
    // If not on index page, redirect to index with search term
    if (!window.location.pathname.includes('index.html') && 
        window.location.pathname !== '/' && 
        window.location.pathname !== '') {
        
        // Function to handle search
        function handleSearch() {
            const searchTerm = searchInput.value.trim();
            
            if (!searchTerm) {
                alert('Iltimos, qidiruv so\'zini kiriting');
                return;
            }
            
            // Redirect to index page with search parameter
            window.location.href = `index.html?search=${encodeURIComponent(searchTerm)}`;
        }
        
        // Event listeners
        searchBtn.addEventListener('click', handleSearch);
        
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                handleSearch();
            }
        });
    }
});