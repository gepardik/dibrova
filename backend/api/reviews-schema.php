<?php
// Таблица отзывов. Создаётся автоматически при первом обращении,
// чтобы не нужно было вручную запускать SQL на сервере.

const REVIEW_LANGS = ['ru', 'et', 'en', 'uk'];
const REVIEW_SOURCES = [
    'facebook'  => 'Facebook',
    'youtube'   => 'YouTube',
    'messenger' => 'Мессенджер',
    'email'     => 'Письмо (email)',
    'website'   => 'Форма на сайте',
    'in_person' => 'Лично / после концерта',
    'other'     => 'Другое',
];

function ensureReviewsTable(PDO $conn) {
    $conn->exec("
        CREATE TABLE IF NOT EXISTS reviews (
            id INT AUTO_INCREMENT PRIMARY KEY,
            author_name VARCHAR(150) NOT NULL,
            author_note VARCHAR(255) NULL,
            source VARCHAR(20) NOT NULL DEFAULT 'other',
            source_url VARCHAR(500) NULL,
            review_date DATE NULL,
            original_lang VARCHAR(5) NOT NULL DEFAULT 'ru',
            text_original TEXT NOT NULL,
            text_ru TEXT NULL,
            text_et TEXT NULL,
            text_en TEXT NULL,
            text_uk TEXT NULL,
            is_published TINYINT(1) NOT NULL DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    ");
}
