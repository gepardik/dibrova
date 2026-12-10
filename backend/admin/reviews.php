<?php
require_once '../config.php';
require_once '../api/reviews-schema.php';

if (!isAdminLoggedIn()) {
    header('Location: /admin/login.php');
    exit;
}

$conn = getDBConnection();
ensureReviewsTable($conn);

// Опубликовать / скрыть / удалить
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['id'])) {
    $id = (int)$_POST['id'];
    if (isset($_POST['toggle'])) {
        $stmt = $conn->prepare('UPDATE reviews SET is_published = 1 - is_published WHERE id = ?');
        $stmt->execute([$id]);
    } elseif (isset($_POST['delete'])) {
        $stmt = $conn->prepare('DELETE FROM reviews WHERE id = ?');
        $stmt->execute([$id]);
    }
    header('Location: /admin/reviews.php');
    exit;
}

$reviews = $conn->query('
    SELECT * FROM reviews
    ORDER BY COALESCE(review_date, DATE(created_at)) DESC, id DESC
')->fetchAll(PDO::FETCH_ASSOC);

function shortText($text, $len = 140) {
    $text = trim(preg_replace('/\s+/u', ' ', $text));
    return mb_strlen($text) > $len ? mb_substr($text, 0, $len) . '…' : $text;
}
?>
<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Отзывы | DIBROVA</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 0; background-color: #D9D9D9; }
        .header { background-color: #1C2824; color: white; padding: 1rem 2rem; display: flex; justify-content: space-between; align-items: center; }
        .header h1 { margin: 0; font-size: 1.5rem; }
        .header a { color: white; text-decoration: none; }
        .container { max-width: 1200px; margin: 2rem auto; padding: 0 2rem; }
        .actions { margin-bottom: 1rem; }
        .hint { background: #fff8e1; border-left: 4px solid #f0b400; padding: 0.75rem 1rem; margin-bottom: 1.5rem; border-radius: 4px; font-size: 0.95rem; }
        .btn { display: inline-block; padding: 0.8rem 1.5rem; background-color: #536C63; color: white; text-decoration: none; border-radius: 4px; border: none; cursor: pointer; font-size: 1rem; }
        .btn:hover { background-color: #3f524a; }
        .table { width: 100%; background: white; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); border-collapse: collapse; }
        .table th, .table td { padding: 1rem; text-align: left; border-bottom: 1px solid #eee; vertical-align: top; }
        .table th { background-color: #f8f8f8; color: #1C2824; }
        .status { display: inline-block; padding: 0.25rem 0.5rem; border-radius: 4px; font-size: 0.875rem; white-space: nowrap; }
        .status-on { background-color: #e6f4ea; color: #1e7e34; }
        .status-off { background-color: #f1f1f1; color: #666; }
        .muted { color: #777; font-size: 0.875rem; }
        .action-links { white-space: nowrap; }
        .action-links a, .link-btn { color: #536C63; text-decoration: none; margin-right: 0.75rem; background: none; border: none; padding: 0; font: inherit; cursor: pointer; }
        .action-links a:hover, .link-btn:hover { text-decoration: underline; }
        .link-danger { color: #dc3545; }
        form.inline { display: inline; }
    </style>
</head>
<body>
    <header class="header">
        <h1>Отзывы слушателей</h1>
        <a href="index.php">Вернуться в админ-панель</a>
    </header>

    <div class="container">
        <div class="actions">
            <a href="review-form.php" class="btn">Добавить отзыв</a>
        </div>
        <div class="hint">
            Перед публикацией отзыва из личной переписки спросите у автора разрешения и как его подписать.
            На сайте показываются только отзывы со статусом «Опубликован».
        </div>

        <table class="table">
            <thead>
                <tr>
                    <th>Автор</th>
                    <th>Отзыв</th>
                    <th>Источник / дата</th>
                    <th>Статус</th>
                    <th>Действия</th>
                </tr>
            </thead>
            <tbody>
            <?php foreach ($reviews as $r): ?>
                <tr>
                    <td>
                        <strong><?php echo htmlspecialchars($r['author_name']); ?></strong>
                        <?php if ($r['author_note']): ?><br><span class="muted"><?php echo htmlspecialchars($r['author_note']); ?></span><?php endif; ?>
                    </td>
                    <td>
                        <?php echo htmlspecialchars(shortText($r['text_original'])); ?>
                        <br><span class="muted">Язык: <?php echo htmlspecialchars($r['original_lang']); ?><?php
                            $tr = [];
                            foreach (REVIEW_LANGS as $l) {
                                if ($l !== $r['original_lang'] && trim((string)$r['text_' . $l]) !== '') $tr[] = $l;
                            }
                            echo $tr ? ' · переводы: ' . implode(', ', $tr) : '';
                        ?></span>
                    </td>
                    <td>
                        <?php echo htmlspecialchars(REVIEW_SOURCES[$r['source']] ?? $r['source']); ?>
                        <?php if ($r['review_date']): ?><br><span class="muted"><?php echo date('d.m.Y', strtotime($r['review_date'])); ?></span><?php endif; ?>
                    </td>
                    <td>
                        <span class="status <?php echo $r['is_published'] ? 'status-on' : 'status-off'; ?>">
                            <?php echo $r['is_published'] ? 'Опубликован' : 'Скрыт'; ?>
                        </span>
                    </td>
                    <td class="action-links">
                        <a href="review-form.php?id=<?php echo (int)$r['id']; ?>">Редактировать</a>
                        <form method="POST" class="inline">
                            <input type="hidden" name="id" value="<?php echo (int)$r['id']; ?>">
                            <button type="submit" name="toggle" class="link-btn">
                                <?php echo $r['is_published'] ? 'Скрыть' : 'Опубликовать'; ?>
                            </button>
                        </form>
                        <form method="POST" class="inline" onsubmit="return confirm('Удалить отзыв навсегда?');">
                            <input type="hidden" name="id" value="<?php echo (int)$r['id']; ?>">
                            <button type="submit" name="delete" class="link-btn link-danger">Удалить</button>
                        </form>
                    </td>
                </tr>
            <?php endforeach; ?>
            <?php if (empty($reviews)): ?>
                <tr><td colspan="5" style="text-align: center;">Отзывов пока нет</td></tr>
            <?php endif; ?>
            </tbody>
        </table>
    </div>
</body>
</html>
