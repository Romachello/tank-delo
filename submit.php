<?php
header("Content-Type: application/json; charset=utf-8");

// Путь до файла с историями
$file = __DIR__ . "/data/stories.json";

// Читаем существующие истории
$stories = [];
if (file_exists($file)) {
    $json = file_get_contents($file);
    $stories = json_decode($json, true);
    if (!is_array($stories)) {
        $stories = [];
    }
}

// Получаем новые данные из POST
$newStory = [
    "author" => $_POST["author"] ?? "Аноним",
    "text"   => $_POST["text"] ?? "",
    "date"   => date("Y-m-d H:i:s")
];

// Добавляем новую историю
$stories[] = $newStory;

// Сохраняем в JSON
if (file_put_contents($file, json_encode($stories, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT))) {
    echo json_encode(["ok" => true, "message" => "История отправлена"]);
} else {
    echo json_encode(["ok" => false, "message" => "Ошибка сохранения"]);
}





// // Минимальная безопасная обработка форм (demo). На проде — добавьте валидацию, защиту от CSRF, SMTP и сохранение в базу.
// header('Content-Type: application/json; charset=utf-8');

// $type = $_POST['type'] ?? '';
// if($type === 'subscribe'){
//     $email = filter_var($_POST['email'] ?? '', FILTER_VALIDATE_EMAIL);
//     if(!$email){ echo json_encode(['ok'=>false,'message'=>'Неверный e-mail']); exit; }
//     // сохранить подписчика (демо) — append в файл (на продакшне используйте БД)
//     $file = __DIR__ . `/data/subscribers.csv`;
//     @mkdir(dirname($file), 0755, true);
//     $line = sprintf("%s,%s\n", date('c'), $email);
//     file_put_contents($file, $line, FILE_APPEND | LOCK_EX);
//     // возвращаем примерную статистику
//     $subs = count(file($file));
//     echo json_encode(['ok'=>true,'message'=>'Подписка оформлена','subs'=>$subs]);
//     exit;
// }

// if($type === 'story'){
//     $name = trim(substr($_POST['name'] ?? '',0,200));
//     $email = filter_var($_POST['email'] ?? '', FILTER_VALIDATE_EMAIL) ?: '';
//     $story = trim(substr($_POST['story'] ?? '',0,5000));
//     if(!$name || !$story){ echo json_encode(['ok'=>false,'message'=>'Заполните все поля']); exit; }
//     $file = __DIR__ . `/data/stories.json`;
//     @mkdir(dirname($file), 0755, true);
//     $arr = [];
//     if(file_exists($file)){
//         $arr = json_decode(file_get_contents($file), true) ?: [];
//     }
//     $entry = ['id'=>time(),'created'=>date('c'),'name'=>$name,'email'=>$email,'story'=>$story];
//     $arr[] = $entry;
//     file_put_contents($file, json_encode($arr, JSON_UNESCAPED_UNICODE|JSON_PRETTY_PRINT));
//     echo json_encode(['ok'=>true,'message'=>'История отправлена']);
//     exit;
// }

// echo json_encode(['ok'=>false,'message'=>'Неизвестный тип запроса']);
?>