// ==============================================
// CLASS TASK 5: AJAX, JSON, and PHP Integration
// ==============================================

// API endpoints
const API_BASE_URL = './api';
const GET_ALL_RECORDS_URL = API_BASE_URL + '/get_records.php';
const GET_RECORD_URL = API_BASE_URL + '/get_records.php?id=';
const ADD_RECORD_URL = API_BASE_URL + '/add_record.php';

console.log("=== AJAX Module Loaded ===");

/**
 * Load all records using AJAX (GET request)
 */
function loadAllRecords() {
    console.log("Loading all records...");

    const btn = document.querySelector('#load-btn-text');
    const spinner = document.querySelector('#load-spinner');
    const container = document.getElementById('records-container');

    // Show loading spinner
    if (btn) btn.style.display = 'none';
    if (spinner) spinner.style.display = 'inline-block';

    // Make AJAX request using Fetch API
    fetch(GET_ALL_RECORDS_URL)
        .then(response => {
            console.log("Response received:", response.status);
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            console.log("Data received:", data);

            // Hide loading spinner
            if (btn) btn.style.display = 'inline';
            if (spinner) spinner.style.display = 'none';

            if (data.success && data.data && data.data.length > 0) {
                displayRecordsTable(data.data, container);
                showAlert(container, 'success', `Successfully loaded ${data.count} records!`);
            } else {
                container.innerHTML = '<p class="text-warning">No records found.</p>';
            }
        })
        .catch(error => {
            console.error('Error:', error);
            if (btn) btn.style.display = 'inline';
            if (spinner) spinner.style.display = 'none';
            showAlert(container, 'danger', 'Error loading records. Make sure PHP is running.');
        });
}

/**
 * Search for a specific record by ID using AJAX (GET request with parameter)
 */
function searchRecord() {
    console.log("Searching for record...");

    const recordId = document.getElementById('searchId').value;

    if (!recordId) {
        showAlert(document.getElementById('searchResponseMessage'), 'warning', 'Please enter a record ID');
        return;
    }

    const btn = document.querySelector('#search-btn-text');
    const spinner = document.querySelector('#search-spinner');
    const container = document.getElementById('searchRecordContainer');
    const messageContainer = document.getElementById('searchResponseMessage');

    // Show loading spinner
    if (btn) btn.style.display = 'none';
    if (spinner) spinner.style.display = 'inline-block';
    container.innerHTML = '';

    // Make AJAX request for specific record
    fetch(GET_RECORD_URL + recordId)
        .then(response => {
            console.log("Search response received:", response.status);
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            return response.json();
        })
        .then(data => {
            console.log("Search data received:", data);

            // Hide loading spinner
            if (btn) btn.style.display = 'inline';
            if (spinner) spinner.style.display = 'none';

            if (data.success && data.data) {
                displayRecordDetail(data.data, container);
                showAlert(messageContainer, 'success', 'Record found!');
            } else {
                showAlert(messageContainer, 'warning', data.message || 'Record not found');
                container.innerHTML = '';
            }
        })
        .catch(error => {
            console.error('Error:', error);
            if (btn) btn.style.display = 'inline';
            if (spinner) spinner.style.display = 'none';
            showAlert(messageContainer, 'danger', 'Error searching for record. Make sure PHP is running.');
        });
}

/**
 * Submit a new record using AJAX (POST request)
 */
function submitNewRecord(event) {
    event.preventDefault();
    console.log("Submitting new record...");

    // Get form data
    const form = document.getElementById('addRecordForm');
    const formData = new FormData(form);

    // Convert FormData to object
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        destination: formData.get('destination'),
        experience: formData.get('experience'),
        rating: parseInt(formData.get('rating')),
        visited: document.getElementById('addVisited').checked
    };

    console.log("Form data to send:", data);

    const btn = document.querySelector('#submit-btn-text');
    const spinner = document.querySelector('#submit-spinner');
    const messageContainer = document.getElementById('addResponseMessage');

    // Show loading spinner
    if (btn) btn.style.display = 'none';
    if (spinner) spinner.style.display = 'inline-block';

    // Make AJAX POST request
    fetch(ADD_RECORD_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    })
    .then(response => {
        console.log("Submit response received:", response.status);
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();
    })
    .then(data => {
        console.log("Submit response data:", data);

        // Hide loading spinner
        if (btn) btn.style.display = 'inline';
        if (spinner) spinner.style.display = 'none';

        if (data.success) {
            showAlert(messageContainer, 'success', data.message + ' New record ID: ' + data.data.id);
            form.reset();

            // Clear the response message after 5 seconds
            setTimeout(() => {
                messageContainer.innerHTML = '';
            }, 5000);
        } else {
            showAlert(messageContainer, 'warning', data.message);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        if (btn) btn.style.display = 'inline';
        if (spinner) spinner.style.display = 'none';
        showAlert(messageContainer, 'danger', 'Error submitting record. Make sure PHP is running and data directory is writable.');
    });
}

/**
 * Display all records in a table format
 * @param {Array} records Array of record objects
 * @param {HTMLElement} container Container element for the table
 */
function displayRecordsTable(records, container) {
    console.log("Displaying records table with", records.length, "records");

    let html = '<table class="table table-striped table-hover">';
    html += '<thead class="table-dark">';
    html += '<tr>';
    html += '<th>ID</th>';
    html += '<th>Name</th>';
    html += '<th>Email</th>';
    html += '<th>Destination</th>';
    html += '<th>Rating</th>';
    html += '<th>Visited</th>';
    html += '<th>Date</th>';
    html += '</tr>';
    html += '</thead>';
    html += '<tbody>';

    records.forEach((record, index) => {
        const ratingStars = generateStars(record.rating);
        const visitedBadge = record.visited ?
            '<span class="badge bg-success">Yes</span>' :
            '<span class="badge bg-secondary">No</span>';

        html += '<tr class="record-row" data-id="' + record.id + '">';
        html += '<td><strong>' + record.id + '</strong></td>';
        html += '<td>' + record.name + '</td>';
        html += '<td><small>' + record.email + '</small></td>';
        html += '<td>' + record.destination + '</td>';
        html += '<td>' + ratingStars + '</td>';
        html += '<td>' + visitedBadge + '</td>';
        html += '<td><small>' + record.date + '</small></td>';
        html += '</tr>';

        // Experience detail row (hidden by default)
        html += '<tr class="experience-detail" style="display:none;" data-id="' + record.id + '">';
        html += '<td colspan="7">';
        html += '<strong>Experience:</strong><br>';
        html += '<p>' + record.experience + '</p>';
        html += '</td>';
        html += '</tr>';
    });

    html += '</tbody>';
    html += '</table>';

    container.innerHTML = html;

    // Add click event listeners to rows
    document.querySelectorAll('.record-row').forEach(row => {
        row.addEventListener('click', function() {
            const id = this.getAttribute('data-id');
            const detailRow = document.querySelector('.experience-detail[data-id="' + id + '"]');
            if (detailRow) {
                detailRow.style.display = detailRow.style.display === 'none' ? 'table-row' : 'none';
            }
        });
    });
}

/**
 * Display a single record in detail format
 * @param {Object} record Record object
 * @param {HTMLElement} container Container element
 */
function displayRecordDetail(record, container) {
    console.log("Displaying record detail for ID:", record.id);

    const ratingStars = generateStars(record.rating);
    const visitedStatus = record.visited ? 'Yes, visited' : 'Not visited yet';

    let html = '<div class="card">';
    html += '<div class="card-header bg-info text-white">';
    html += '<h5>Record #' + record.id + ': ' + record.name + '</h5>';
    html += '</div>';
    html += '<div class="card-body">';

    html += '<div class="row mb-3">';
    html += '<div class="col-md-6">';
    html += '<p><strong>Name:</strong> ' + record.name + '</p>';
    html += '<p><strong>Email:</strong> ' + record.email + '</p>';
    html += '<p><strong>Destination:</strong> ' + record.destination + '</p>';
    html += '</div>';
    html += '<div class="col-md-6">';
    html += '<p><strong>Rating:</strong> ' + ratingStars + '</p>';
    html += '<p><strong>Visited:</strong> ' + visitedStatus + '</p>';
    html += '<p><strong>Date:</strong> ' + record.date + '</p>';
    html += '</div>';
    html += '</div>';

    html += '<div class="mb-3">';
    html += '<strong>Experience:</strong>';
    html += '<p class="mt-2 p-3 bg-light rounded">' + record.experience + '</p>';
    html += '</div>';

    html += '</div>';
    html += '</div>';

    container.innerHTML = html;
}

/**
 * Generate star rating display
 * @param {number} rating Rating value (1-5)
 * @returns {string} HTML string with stars
 */
function generateStars(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<span style="color: #ffc107;">★</span>';
        } else {
            stars += '<span style="color: #ccc;">★</span>';
        }
    }
    return stars + ' (' + rating + '/5)';
}

/**
 * Display alert message
 * @param {HTMLElement} container Container element for alert
 * @param {string} type Alert type (success, warning, danger, info)
 * @param {string} message Alert message
 */
function showAlert(container, type, message) {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;

    container.insertBefore(alertDiv, container.firstChild);
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log("AJAX page initialized");

    // Attach form submission handler
    const addRecordForm = document.getElementById('addRecordForm');
    if (addRecordForm) {
        addRecordForm.addEventListener('submit', submitNewRecord);
    }

    // Optional: Load records automatically
    // Uncomment the line below to auto-load records when page loads
    // loadAllRecords();
});
