<?php
require_once '../config.php';
require_once '../api/reviews-schema.php';

if (!isAdminLoggedIn()) {
    header('Location: /admin/login.php');
    exit;
}

$conn = getDBConnection();
ensureReviewsTable($conn);

$langNames = ['ru' => 'Русский', 'et' => 'Эстонский', 'en' => 'Английский', 'uk' => 'Украинский'];

$review = [
    'id' => null, 'author_name' => '', 'author_note' => '', 'source' => 'facebook',
    'source_url' => '', 'review_date' => date('Y-m-d'), 'original_lang' => 'ru',
    'text_original' => '', 'text_ru' => '', 'text_et' => '', 'text_en' => '', 'text_uk' => '',
    'is_published' => 0,
];
$errors = [];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $review['id']            = !empty($_POST['id']) ? (int)$_POST['id'] : null;
    $review['author_name']   = trim($_POST['author_name'] ?? '');
    $review['author_note']   = trim($_POST['author_note'] ?? '');
    $review['source']        = array_key_exists($_POST['source'] ?? '', REVIEW_SOURCES) ? $_POST['source'] : 'other';
    $review['source_url']    = trim($_POST['source_url'] ?? '');
    $review['review_date']   = trim($_POST['review_date'] ?? '');
    $review['original_lang'] = in_array($_POST['original_lang'] ?? '', REVIEW_LANGS, true) ? $_POST['original_lang'] : 'ru';
    $review['text_original'] = trim($_POST['text_original'] ?? '');
    foreach (REVIEW_LANGS as $l) {
        $review['text_' . $l] = trim($_POST['text_' . $l] ?? '');
    }
    $review['is_published'] = isset($_POST['is_published']) ? 1 : 0;

    if ($review['author_name'] === '') $errors[] = 'Укажите, как подписать автора.';
    if ($review['text_original'] === '') $errors[] = 'Вставьте текст отзыва.';
    if ($review['source_url'] !== '' && !preg_match('~^https?://~i', $review['source_url'])) {
        $errors[] = 'Ссылка на источник должна начинаться с http:// или https://';
    }
    if ($review['review_date'] !== '' && !preg_match('/^\d{4}-\d{2}-\d{2}$/', $review['review_date'])) {
        $errors[] = 'Неверная дата.';
    }

    if (!$errors) {
        $data = [
            $review['author_name'],
            $review['author_note'] ?: null,
            $review['source'],
            $review['source_url'] ?: null,
            $review['review_date'] ?: null,
            $review['original_lang'],
            $review['text_original'],
            $review['text_ru'] ?: null,
            $review['text_et'] ?: null,
            $review['text_en'] ?: null,
            $review['text_uk'] ?: null,
            $review['is_published'],
        ];
        if ($review['id']) {
            $stmt = $conn->prepare('
                UPDATE reviews SET author_name = ?, author_note = ?, source = ?, source_url = ?,
                    review_date = ?, original_lang = ?, text_original = ?, text_ru = ?, text_et = ?,
                    text_en = ?, text_uk = ?, is_published = ?
                WHERE id = ?
            ');
            $data[] = $review['id'];
        } else {
            $stmt = $conn->prepare('
                INSERT INTO reviews (author_name, author_note, source, source_url, review_date, original_lang,
                    text_original, text_ru, text_et, text_en, text_uk, is_published)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ');
        }
        $stmt->execute($data);
        header('Location: /admin/reviews.php');
        exit;
    }
} elseif (isset($_GET['id'])) {
    $stmt = $conn->prepare('SELECT * FROM reviews WHERE id = ?');
    $stmt->execute([(int)$_GET['id']]);
    $found = $stmt->fetch(PDO::FETCH_ASSOC);
    if (!$found) {
        header('Location: /admin/reviews.php');
        exit;
    }
    $review = array_merge($review, array_map(function ($v) { return $v ?? ''; }, $found));
} elseif (isset($_GET['from_message'])) {
    // Черновик отзыва из сообщения, присланного через форму контактов
    $stmt = $conn->prepare('SELECT * FROM contact_messages WHERE id = ?');
    $stmt->execute([(int)$_GET['from_message']]);
    if ($msg = $stmt->fetch(PDO::FETCH_ASSOC)) {
        $review['author_name']   = $msg['name'];
        $review['text_original'] = $msg['message'];
        $review['source']        = 'website';
        $review['review_date']   = date('Y-m-d', strtotime($msg['created_at']));
    }
}

function e($v) { return htmlspecialchars((string)$v, ENT_QUOTES, 'UTF-8'); }
$isEdit = !empty($review['id']);
?>
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo $isEdit ? 'Редактировать отзыв' : 'Новый отзыв'; ?> | DIBROVA</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 0; background-color: #D9D9D9; }
        .header { background-color: #1C2824; color: white; padding: 1rem 2rem; display: flex; justify-content: space-between; align-items: center; }
        .header h1 { margin: 0; font-size: 1.5rem; }
        .header a { color: white; text-decoration: none; }
        .container { max-width: 900px; margin: 2rem auto; padding: 0 2rem; }
        .card { background: white; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); padding: 2rem; }
        .row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; }
        @media (max-width: 700px) { .row { grid-template-columns: 1fr; } }
        .field { margin-bottom: 1.25rem; }
        label { display: block; font-weight: 600; margin-bottom: 0.4rem; color: #1C2824; }
        .help { font-weight: normal; color: #777; font-size: 0.85rem; margin-top: 0.3rem; }
        input[type=text], input[type=url], input[type=date], select, textarea {
            width: 100%; box-sizing: border-box; padding: 0.7rem; border: 1px solid #ccc; border-radius: 4px; font-size: 1rem; font-family: inherit;
        }
        textarea { min-height: 140px; resize: vertical; }
        details { border: 1px solid #e3e3e3; border-radius: 6px; padding: 0.75rem 1rem; margin-bottom: 1.25rem; }
        summary { cursor: pointer; font-weight: 600; color: #536C63; }
        details .field:first-of-type { margin-top: 1rem; }
        .checkbox { display: flex; gap: 0.6rem; align-items: flex-start; font-weight: normal; }
        .checkbox input { margin-top: 0.2rem; }
        .errors { background: #feeced; color: #a3202f; padding: 0.75rem 1rem; border-radius: 4px; margin-bottom: 1.25rem; }
        .buttons { display: flex; gap: 1rem; align-items: center; }
        .btn { display: inline-block; padding: 0.8rem 1.5rem; background-color: #536C63; color: white; text-decoration: none; border-radius: 4px; border: none; cursor: pointer; font-size: 1rem; }
        .btn:hover { background-color: #3f524a; }
        .cancel { color: #536C63; }
        .hidden { display: none; }
    </style>
</head>
<body>
    <header class="header">
        <h1><?php echo $isEdit ? 'Редактировать отзыв' : 'Новый отзыв'; ?></h1>
        <a href="reviews.php">← К списку отзывов</a>
    </header>

    <div class="container">
        <form method="POST" class="card">
            <?php if ($errors): ?>
                <div class="errors"><?php echo implode('<br>', array_map('e', $errors)); ?></div>
            <?php endif; ?>
            <input type="hidden" name="id" value="<?php echo e($review['id']); ?>">

            <div class="row">
                <div class="field">
                    <label for="author_name">Как подписать автора *</label>
                    <input type="text" id="author_name" name="author_name" maxlength="150" required value="<?php echo e($review['author_name']); ?>">
                    <div class="help">Например: «Анна», «Мария К.» или «Слушательница из Таллина»</div>
                </div>
                <div class="field">
                    <label for="author_note">Подпись под именем</label>
                    <input type="text" id="author_note" name="author_note" maxlength="255" value="<?php echo e($review['author_note']); ?>">
                    <div class="help">Необязательно. Например: «Таллин» или «после концерта в Kaarli kirik»</div>
                </div>
            </div>

            <div class="row">
                <div class="field">
                    <label for="source">Откуда отзыв</label>
                    <select id="source" name="source">
                        <?php foreach (REVIEW_SOURCES as $key => $label): ?>
                            <option value="<?php echo e($key); ?>" <?php echo $review['source'] === $key ? 'selected' : ''; ?>><?php echo e($label); ?></option>
                        <?php endforeach; ?>
                    </select>
                </div>
                <div class="field">
                    <label for="review_date">Дата отзыва</label>
                    <input type="date" id="review_date" name="review_date" value="<?php echo e($review['review_date']); ?>">
                </div>
            </div>

            <div class="field">
                <label for="source_url">Ссылка на оригинал</label>
                <input type="url" id="source_url" name="source_url" maxlength="500" placeholder="https://..." value="<?php echo e($review['source_url']); ?>">
                <div class="help">Только для публичных отзывов: комментарий в Facebook или на YouTube. Ссылку на личную переписку не указывайте.</div>
            </div>

            <div class="field">
                <label for="original_lang">Язык отзыва</label>
                <select id="original_lang" name="original_lang">
                    <?php foreach ($langNames as $code => $name): ?>
                        <option value="<?php echo e($code); ?>" <?php echo $review['original_lang'] === $code ? 'selected' : ''; ?>><?php echo e($name); ?></option>
                    <?php endforeach; ?>
                </select>
            </div>

            <div class="field">
                <label for="text_original">Текст отзыва *</label>
                <textarea id="text_original" name="text_original" required><?php echo e($review['text_original']); ?></textarea>
                <div class="help">Вставьте текст как есть. Можно поправить явные опечатки, но не смысл.</div>
            </div>

            <details <?php
                foreach (REVIEW_LANGS as $l) { if ($l !== $review['original_lang'] && $review['text_' . $l] !== '') { echo 'open'; break; } }
            ?>>
                <summary>Переводы (необязательно)</summary>
                <p class="help">Если перевода нет, посетители увидят отзыв в оригинале с пометкой, на каком он языке.</p>
                <?php foreach (REVIEW_LANGS as $l): ?>
                    <div class="field translation" data-lang="<?php echo e($l); ?>">
                        <label for="text_<?php echo e($l); ?>"><?php echo e($langNames[$l]); ?></label>
                        <textarea id="text_<?php echo e($l); ?>" name="text_<?php echo e($l); ?>"><?php echo e($review['text_' . $l]); ?></textarea>
                    </div>
                <?php endforeach; ?>
            </details>

            <div class="field">
                <label class="checkbox">
                    <input type="checkbox" name="is_published" value="1" <?php echo $review['is_published'] ? 'checked' : ''; ?>>
                    <span>Опубликовать на сайте<br><span class="help">Ставьте галочку, только если автор согласен на публикацию (особенно для личных сообщений).</span></span>
                </label>
            </div>

            <div class="buttons">
                <button type="submit" class="btn">Сохранить</button>
                <a href="reviews.php" class="cancel">Отмена</a>
            </div>
        </form>
    </div>

    <script>
        // Поле перевода на язык оригинала не нужно — прячем его
        (function () {
            var select = document.getElementById('original_lang');
            function update() {
                document.querySelectorAll('.translation').forEach(function (el) {
                    el.classList.toggle('hidden', el.getAttribute('data-lang') === select.value);
                });
            }
            select.addEventListener('change', update);
            update();
        })();
    </script>
</body>
</html>
