<?php
// Enable CORS headers
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Define the path to the JSON file
$json_file = __DIR__ . '/../data/records.json';

// Check if the request is for a specific record or all records
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (isset($_GET['id'])) {
        // Get a specific record by ID
        getRecordById($_GET['id'], $json_file);
    } else {
        // Get all records
        getAllRecords($json_file);
    }
} else if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    // Handle CORS preflight request
    http_response_code(200);
    exit;
}

/**
 * Function to get all records from JSON file
 * @param string $json_file Path to the JSON file
 */
function getAllRecords($json_file) {
    if (!file_exists($json_file)) {
        http_response_code(404);
        echo json_encode([
            'success' => false,
            'message' => 'Records file not found',
            'data' => []
        ]);
        return;
    }

    $json_data = file_get_contents($json_file);
    $records = json_decode($json_data, true);

    if ($records === null) {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Error decoding JSON',
            'data' => []
        ]);
        return;
    }

    echo json_encode([
        'success' => true,
        'message' => 'Records retrieved successfully',
        'count' => count($records),
        'data' => $records
    ]);
}

/**
 * Function to get a specific record by ID
 * @param int $id Record ID
 * @param string $json_file Path to the JSON file
 */
function getRecordById($id, $json_file) {
    if (!file_exists($json_file)) {
        http_response_code(404);
        echo json_encode([
            'success' => false,
            'message' => 'Records file not found',
            'data' => null
        ]);
        return;
    }

    $json_data = file_get_contents($json_file);
    $records = json_decode($json_data, true);

    if ($records === null) {
        http_response_code(500);
        echo json_encode([
            'success' => false,
            'message' => 'Error decoding JSON',
            'data' => null
        ]);
        return;
    }

    // Find the record with the matching ID
    $found_record = null;
    foreach ($records as $record) {
        if ($record['id'] == $id) {
            $found_record = $record;
            break;
        }
    }

    if ($found_record === null) {
        http_response_code(404);
        echo json_encode([
            'success' => false,
            'message' => 'Record not found',
            'data' => null
        ]);
        return;
    }

    echo json_encode([
        'success' => true,
        'message' => 'Record retrieved successfully',
        'data' => $found_record
    ]);
}
?>
