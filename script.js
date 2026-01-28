// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Fetch college data from data.json
    fetchCollegeData();
});

/**
 * Fetch college data from data.json file
 */
function fetchCollegeData() {
    fetch('data.json')
        .then(response => {
            if (!response.ok) {
                throw new Error('Failed to fetch data');
            }
            return response.json();
        })
        .then(data => {
            // Populate all sections with fetched data
            populateHeroSection(data);
            populateAboutSection(data);
            populateCoursesSection(data.courses);
            populateContactSection(data.contact);
            populateFooter(data);
        })
        .catch(error => {
            console.error('Error fetching college data:', error);
            displayError();
        });
}

/**
 * Populate hero section with college name, location, and rating
 */
function populateHeroSection(data) {
    document.getElementById('collegeName').textContent = data.name;
    document.getElementById('collegeLocation').textContent = 
        `${data.location.city}, ${data.location.state}`;
    document.getElementById('collegeRating').textContent = data.rating;
}

/**
 * Populate about section with establishment year, type, and affiliation
 */
function populateAboutSection(data) {
    document.getElementById('established').textContent = data.established;
    document.getElementById('type').textContent = data.type;
    document.getElementById('affiliation').textContent = data.affiliation;
}

/**
 * Dynamically create and populate courses table
 */
function populateCoursesSection(courses) {
    const tableBody = document.getElementById('coursesTableBody');
    
    // Clear existing content
    tableBody.innerHTML = '';
    
    // Create a row for each course
    courses.forEach(course => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${course.name}</td>
            <td>${course.duration}</td>
            <td>₹${course.fees.toLocaleString('en-IN')}</td>
            <td>${course.seats}</td>
        `;
        
        tableBody.appendChild(row);
    });
}

/**
 * Populate contact section with phone, email, and website
 */
function populateContactSection(contact) {
    document.getElementById('phone').textContent = contact.phone;
    document.getElementById('email').textContent = contact.email;
    
    const websiteLink = document.getElementById('website');
    websiteLink.href = contact.website;
    websiteLink.textContent = contact.website;
}

/**
 * Populate footer with college name and last updated date
 */
function populateFooter(data) {
    document.getElementById('footerName').textContent = data.name;
    
    // Display last updated date if available
    if (data.lastUpdated) {
        document.getElementById('lastUpdated').textContent = 
            new Date(data.lastUpdated).toLocaleDateString('en-IN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
    }
}

/**
 * Display error message if data fetch fails
 */
function displayError() {
    document.getElementById('collegeName').textContent = 
        'Error loading college data';
    document.getElementById('collegeLocation').textContent = 
        'Please check if data.json exists';
}