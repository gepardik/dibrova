-- Таблица для администраторов
CREATE TABLE IF NOT EXISTS admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Таблица для концертов
CREATE TABLE IF NOT EXISTS concerts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title_ru VARCHAR(255) NOT NULL,
    title_et VARCHAR(255) NOT NULL,
    title_en VARCHAR(255) NOT NULL,
    title_uk VARCHAR(255) NOT NULL,
    description_ru TEXT,
    description_et TEXT,
    description_en TEXT,
    description_uk TEXT,
    date DATE NOT NULL,
    time TIME NOT NULL,
    venue_ru VARCHAR(255) NOT NULL,
    venue_et VARCHAR(255) NOT NULL,
    venue_en VARCHAR(255) NOT NULL,
    venue_uk VARCHAR(255) NOT NULL,
    price VARCHAR(100) NOT NULL,
    ticket_link VARCHAR(255),
    image_path VARCHAR(255),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Таблица для сообщений обратной связи
CREATE TABLE IF NOT EXISTS contact_messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create albums table
CREATE TABLE IF NOT EXISTS albums (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title_en VARCHAR(255) NOT NULL,
    title_uk VARCHAR(255) NOT NULL,
    description_en TEXT,
    description_uk TEXT,
    cover_path VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Create photos table
CREATE TABLE IF NOT EXISTS photos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    album_id INT NOT NULL,
    original_path VARCHAR(255) NOT NULL,
    thumbnail_path VARCHAR(255) NOT NULL,
    medium_path VARCHAR(255) NOT NULL,
    description_en TEXT,
    description_uk TEXT,
    width INT NOT NULL,
    height INT NOT NULL,
    position INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (album_id) REFERENCES albums(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Create videos table
CREATE TABLE IF NOT EXISTS videos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    album_id INT NOT NULL,
    youtube_id VARCHAR(20) NOT NULL,
    title_en VARCHAR(255) NOT NULL,
    title_uk VARCHAR(255) NOT NULL,
    description_en TEXT,
    description_uk TEXT,
    position INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (album_id) REFERENCES albums(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4; 

-- Отзывы слушателей (таблица также создаётся автоматически из api/reviews-schema.php)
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
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
