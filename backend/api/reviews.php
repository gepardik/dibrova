<?php
// Опубликованные отзывы для сайта.
// GET /api/reviews.php?lang=ru&limit=3&offset=0
ob_start();
require_once '../config.php';
require_once __DIR__ . '/reviews-schema.php';
ob_end_clean();

header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET');

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

$lang = isset($_GET['lang']) ? substr($_GET['lang'], 0, 2) : 'ru';
if (!in_array($lang, REVIEW_LANGS, true)) {
    $lang = 'ru';
}
$limit  = isset($_GET['limit']) ? max(1, min(50, (int)$_GET['limit'])) : 3;
$offset = isset($_GET['offset']) ? max(0, (int)$_GET['offset']) : 0;

try {
    $conn = getDBConnection();
    ensureReviewsTable($conn);

    $total = (int)$conn->query("SELECT COUNT(*) FROM reviews WHERE is_published = 1")->fetchColumn();

    $stmt = $conn->prepare("
        SELECT id, author_name, author_note, source, source_url, review_date,
               original_lang, text_original, text_{$lang} AS text_translated
        FROM reviews
        WHERE is_published = 1
        ORDER BY COALESCE(review_date, DATE(created_at)) DESC, id DESC
        LIMIT $limit OFFSET $offset
    ");
    $stmt->execute();

    $reviews = [];
    foreach ($stmt->fetchAll(PDO::FETCH_ASSOC) as $row) {
        $translated = trim((string)$row['text_translated']);
        $useTranslation = $row['original_lang'] !== $lang && $translated !== '';
        $reviews[] = [
            'id'           => (int)$row['id'],
            'author'       => $row['author_name'],
            'note'         => $row['author_note'] ?: null,
            'source'       => $row['source'],
            'sourceUrl'    => $row['source_url'] ?: null,
            'date'         => $row['review_date'] ? date('d.m.Y', strtotime($row['review_date'])) : null,
            'originalLang' => $row['original_lang'],
            'text'         => $useTranslation ? $translated : $row['text_original'],
            'originalText' => $row['text_original'],
            'isTranslated' => $useTranslation,
        ];
    }

    echo json_encode(['reviews' => $reviews, 'total' => $total], JSON_UNESCAPED_UNICODE);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Database error']);
}
