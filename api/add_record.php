<?php
// Enable CORS headers
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Define the path to the JSON file
$json_file = __DIR__ . '/../data/records.json';

// Handle POST request to add a new record
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get the raw POST data
    $input = file_get_contents('php://input');
    $data = json_decode($input, true);

    // Validate input
    if (!isset($data['name']) || !isset($data['email']) || !isset($data['destination']) || !isset($data['experience'])) {
        http_response_code(400);
        echo json_encode([
            'success' => false,
            'message' => 'Missing required fields: name, email, destination, experience'
        ]);
        return;
    }

    // Add new record
    addNewRecord($data, $json_file);
} else if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    // Handle CORS preflight request
    http_response_code(200);
    exit;
} else {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => 'Method not allowed'
    ]);
}

/**
 * Function to add a new record to the JSON file
 * @param array $data The new record data
 * @param string $json_file Path to the JSON file
 */
function addNewRecord($data, $json_file) {
    // Read existing records
    $records = [];
    if (file_exists($json_file)) {
        $json_data = file_get_contents($json_file);
        $records = json_decode($json_data, true);

        if ($records === null) {
            $records = [];
        }
    } else {
        // Create the data directory if it doesn't exist
        $dir = dirname($json_file);
        if (!is_dir($dir)) {
            mkdir($dir, 0755, true);
        }
    }

    // Generate new ID
    $new_id = 1;
    if (!empty($records)) {
        $last_record = end($records);
        $new_id = $last_record['id'] + 1;
    }

    // Create new record with all required fields
    $new_record = [
        'id' => $new_id,
        'name' => htmlspecialchars($data['name']),
        'email' => htmlspecialchars($data['email']),
        'destination' => htmlspecialchars($data['destination']),
        'experience' => htmlspecialchars($data['experience']),
        'rating' => isset($data['rating']) ? (int)$data['rating'] : 0,
        'date' => date('Y-m-d'),
        'visited' => isset($data['visited']) ? (bool)$data['visited'] : false
    ];

    // Add the new record to the array
    $records[] = $new_record;

    // Write back to JSON file
    $json_output = json_encode($records, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES);

    if (file_put_contents($json_file, $json_output, LOCK_EX) === false) {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Failed to save record to file'
        ]);
        return;
    }

    http_response_code(201);
    echo json_encode([
        'success' => true,
        'message' => 'Record added successfully',
        'data' => $new_record
    ]);
}
?>
