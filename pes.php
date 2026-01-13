<?php
// pes.php - ملف PHP للتعامل مع قاعدة بيانات حقيقية
header('Content-Type: application/json; charset=utf-8');

// تمكين CORS للسماح بالوصول من أي مصدر
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

// معالجة طلبات OPTIONS لـ CORS
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// إعدادات قاعدة البيانات
$host = 'localhost';
$dbname = 'cards_game_db';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // إنشاء الجداول إذا لم تكن موجودة
    createTables($pdo);
    
} catch (PDOException $e) {
    echo json_encode(['error' => 'فشل الاتصال بقاعدة البيانات: ' . $e->getMessage()]);
    exit();
}

// الحصول على نوع الطلب
$method = $_SERVER['REQUEST_METHOD'];

// تحليل البيانات المرسلة
$data = json_decode(file_get_contents('php://input'), true);

// توجيه الطلب بناءً على نوعه
switch ($method) {
    case 'GET':
        handleGetRequest($pdo);
        break;
    case 'POST':
        handlePostRequest($pdo, $data);
        break;
    case 'PUT':
        handlePutRequest($pdo, $data);
        break;
    case 'DELETE':
        handleDeleteRequest($pdo, $data);
        break;
    default:
        http_response_code(405);
        echo json_encode(['error' => 'طريقة غير مدعومة']);
}

// ===== وظائف معالجة الطلبات =====
function handleGetRequest($pdo) {
    $action = $_GET['action'] ?? '';
    
    switch ($action) {
        case 'getUsers':
            getUsers($pdo);
            break;
        case 'getPlayers':
            getPlayers($pdo);
            break;
        case 'getReservations':
            getReservations($pdo);
            break;
        case 'getStats':
            getStats($pdo);
            break;
        default:
            echo json_encode(['message' => 'API Cards Game System - v1.0']);
    }
}

function handlePostRequest($pdo, $data) {
    $action = $data['action'] ?? '';
    
    switch ($action) {
        case 'register':
            registerUser($pdo, $data);
            break;
        case 'login':
            loginUser($pdo, $data);
            break;
        case 'reserveCard':
            reserveCard($pdo, $data);
            break;
        default:
            http_response_code(400);
            echo json_encode(['error' => 'إجراء غير معروف']);
    }
}

// ===== إنشاء الجداول =====
function createTables($pdo) {
    // جدول المستخدمين
    $sql = "CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(50) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        player_id INT NOT NULL,
        player_name VARCHAR(100) NOT NULL,
        team_id INT NOT NULL,
        team_name VARCHAR(100) NOT NULL,
        birth_date DATE NOT NULL,
        age INT NOT NULL,
        registration_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )";
    $pdo->exec($sql);
    
    // جدول البطاقات المحجوزة
    $sql = "CREATE TABLE IF NOT EXISTS reservations (
        id INT AUTO_INCREMENT PRIMARY KEY,
        player_id INT NOT NULL UNIQUE,
        username VARCHAR(50) NOT NULL,
        reserved_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )";
    $pdo->exec($sql);
}

// ===== وظائف API =====
function registerUser($pdo, $data) {
    $required = ['username', 'password', 'playerId', 'playerName', 'teamId', 'teamName', 'birthDate', 'age'];
    
    foreach ($required as $field) {
        if (empty($data[$field])) {
            http_response_code(400);
            echo json_encode(['error' => 'جميع الحقول مطلوبة']);
            return;
        }
    }
    
    // التحقق من وجود المستخدم
    $stmt = $pdo->prepare("SELECT id FROM users WHERE username = ?");
    $stmt->execute([$data['username']]);
    if ($stmt->rowCount() > 0) {
        http_response_code(409);
        echo json_encode(['error' => 'اسم المستخدم موجود بالفعل']);
        return;
    }
    
    // التحقق من حجز البطاقة
    $stmt = $pdo->prepare("SELECT id FROM reservations WHERE player_id = ?");
    $stmt->execute([$data['playerId']]);
    if ($stmt->rowCount() > 0) {
        http_response_code(409);
        echo json_encode(['error' => 'البطاقة محجوزة بالفعل']);
        return;
    }
    
    try {
        $pdo->beginTransaction();
        
        // إضافة المستخدم
        $stmt = $pdo->prepare("INSERT INTO users (username, password, player_id, player_name, team_id, team_name, birth_date, age) 
                               VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
        $stmt->execute([
            $data['username'],
            password_hash($data['password'], PASSWORD_DEFAULT),
            $data['playerId'],
            $data['playerName'],
            $data['teamId'],
            $data['teamName'],
            $data['birthDate'],
            $data['age']
        ]);
        
        // حجز البطاقة
        $stmt = $pdo->prepare("INSERT INTO reservations (player_id, username) VALUES (?, ?)");
        $stmt->execute([$data['playerId'], $data['username']]);
        
        $pdo->commit();
        
        echo json_encode(['success' => true, 'message' => 'تم التسجيل بنجاح']);
        
    } catch (Exception $e) {
        $pdo->rollBack();
        http_response_code(500);
        echo json_encode(['error' => 'فشل التسجيل: ' . $e->getMessage()]);
    }
}

function loginUser($pdo, $data) {
    if (empty($data['username']) || empty($data['password'])) {
        http_response_code(400);
        echo json_encode(['error' => 'اسم المستخدم وكلمة السر مطلوبان']);
        return;
    }
    
    $stmt = $pdo->prepare("SELECT * FROM users WHERE username = ?");
    $stmt->execute([$data['username']]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if (!$user || !password_verify($data['password'], $user['password'])) {
        http_response_code(401);
        echo json_encode(['error' => 'اسم المستخدم أو كلمة السر غير صحيحة']);
        return;
    }
    
    // إزالة كلمة السر من البيانات المرجعة
    unset($user['password']);
    
    echo json_encode(['success' => true, 'user' => $user]);
}

function getUsers($pdo) {
    $stmt = $pdo->query("SELECT id, username, player_name, team_name, birth_date, age, registration_date FROM users ORDER BY registration_date DESC");
    $users = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo json_encode(['success' => true, 'users' => $users]);
}

function getPlayers($pdo) {
    // في حالة الانتقال لقاعدة بيانات، يمكن إضافة اللاعبين هنا
    $players = [
        ['id' => 1, 'name' => 'ايوب', 'rating' => 108, 'position' => 'وسط ميدان'],
        ['id' => 2, 'name' => 'يوسف', 'rating' => 108, 'position' => 'مهاجم'],
        // ... باقي اللاعبين
    ];
    
    // الحصول على البطاقات المحجوزة
    $stmt = $pdo->query("SELECT player_id FROM reservations");
    $reserved = $stmt->fetchAll(PDO::FETCH_COLUMN);
    
    // إضافة حالة الحجز لكل لاعب
    foreach ($players as &$player) {
        $player['isReserved'] = in_array($player['id'], $reserved);
    }
    
    echo json_encode(['success' => true, 'players' => $players]);
}

function getReservations($pdo) {
    $stmt = $pdo->query("SELECT r.player_id, r.username, u.player_name, r.reserved_at 
                         FROM reservations r 
                         JOIN users u ON r.username = u.username 
                         ORDER BY r.reserved_at DESC");
    $reservations = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo json_encode(['success' => true, 'reservations' => $reservations]);
}

function getStats($pdo) {
    $usersCount = $pdo->query("SELECT COUNT(*) FROM users")->fetchColumn();
    $reservationsCount = $pdo->query("SELECT COUNT(*) FROM reservations")->fetchColumn();
    
    echo json_encode([
        'success' => true,
        'stats' => [
            'totalUsers' => $usersCount,
            'totalReservations' => $reservationsCount,
            'timestamp' => date('Y-m-d H:i:s')
        ]
    ]);
}

function reserveCard($pdo, $data) {
    if (empty($data['playerId']) || empty($data['username'])) {
        http_response_code(400);
        echo json_encode(['error' => 'معرف اللاعب واسم المستخدم مطلوبان']);
        return;
    }
    
    // التحقق من حجز البطاقة مسبقاً
    $stmt = $pdo->prepare("SELECT id FROM reservations WHERE player_id = ?");
    $stmt->execute([$data['playerId']]);
    if ($stmt->rowCount() > 0) {
        http_response_code(409);
        echo json_encode(['error' => 'البطاقة محجوزة بالفعل']);
        return;
    }
    
    $stmt = $pdo->prepare("INSERT INTO reservations (player_id, username) VALUES (?, ?)");
    $stmt->execute([$data['playerId'], $data['username']]);
    
    echo json_encode(['success' => true, 'message' => 'تم حجز البطاقة بنجاح']);
}

function handlePutRequest($pdo, $data) {
    // لتحديث البيانات
    http_response_code(501);
    echo json_encode(['error' => 'غير مدعوم حالياً']);
}

function handleDeleteRequest($pdo, $data) {
    $action = $data['action'] ?? '';
    
    if ($action === 'deleteUser' && !empty($data['username'])) {
        if (empty($data['adminPassword']) || $data['adminPassword'] !== 'admin123') {
            http_response_code(403);
            echo json_encode(['error' => 'صلاحية غير كافية']);
            return;
        }
        
        try {
            $pdo->beginTransaction();
            
            // حذف الحجوزات
            $stmt = $pdo->prepare("DELETE FROM reservations WHERE username = ?");
            $stmt->execute([$data['username']]);
            
            // حذف المستخدم
            $stmt = $pdo->prepare("DELETE FROM users WHERE username = ?");
            $stmt->execute([$data['username']]);
            
            $pdo->commit();
            
            echo json_encode(['success' => true, 'message' => 'تم حذف المستخدم بنجاح']);
            
        } catch (Exception $e) {
            $pdo->rollBack();
            http_response_code(500);
            echo json_encode(['error' => 'فشل حذف المستخدم: ' . $e->getMessage()]);
        }
    } else {
        http_response_code(400);
        echo json_encode(['error' => 'معاملات غير صحيحة']);
    }
}
?>



// عرض جميع المستخدمين
showAllUsersConsole()

// حذف مستخدم
deleteUserConsole("اسم_المستخدم")

// استيراد بيانات
importDataConsole()

// الوصول المباشر لقاعدة البيانات
db.getAllUsers()
db.exportData()