<?php
// Карта сайта для поисковиков: https://dibrova.ee/sitemap.xml
// Все страницы на 4 языках (?lng=xx) со ссылками hreflang друг на друга,
// плюс страницы всех активных концертов из базы.
// config.php выводит лишний пробел в конце файла, а XML должен начинаться с первого символа
ob_start();
require_once '../config.php';
ob_end_clean();

header('Content-Type: application/xml; charset=utf-8');

$site  = 'https://dibrova.ee';
$langs = ['et', 'ru', 'en', 'uk'];
$paths = ['/', '/concerts', '/gallery', '/contact'];

$conn = getDBConnection();
$ids = $conn->query("SELECT id FROM concerts WHERE is_active = TRUE ORDER BY date DESC")
            ->fetchAll(PDO::FETCH_COLUMN);
foreach ($ids as $id) {
    $paths[] = '/concerts/' . (int)$id;
}

echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' . "\n";

foreach ($paths as $path) {
    $variants = ['x-default' => $site . $path];
    foreach ($langs as $l) {
        $variants[$l] = $site . $path . '?lng=' . $l;
    }
    foreach ($variants as $loc) {
        echo "  <url>\n    <loc>" . htmlspecialchars($loc) . "</loc>\n";
        foreach ($variants as $hl => $href) {
            echo '    <xhtml:link rel="alternate" hreflang="' . $hl . '" href="' . htmlspecialchars($href) . '"/>' . "\n";
        }
        echo "  </url>\n";
    }
}

echo "</urlset>\n";
