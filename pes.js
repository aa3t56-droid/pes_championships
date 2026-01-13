// ===== بيانات اللاعبين الأساسية =====
const players = [
    {
        id: 1,
        name: "ايوب",
        age: 18,
        rating: 108,
        position: "MD",
        positionName: "وسط ميدان",
        country: "تونس",
        achievements: "سلسلة انتصارات متتالية بفوارق كبيرة، وصول لنصف النهائي الموسم الماضي",
        rank: 1,
        hasImage: true,
        imageName: "ayoub.jpg",
        isReserved: false
    },
    {
        id: 2,
        name: "يوسف",
        age: 17,
        rating: 108,
        position: "CF",
        positionName: "مهاجم",
        country: "تونس",
        achievements: "تتصدر التصنيف، وصول لنهائي البطولة الموسم الماضي ثم الخسارة",
        rank: 2,
        hasImage: true,
        imageName: "yucef.jpg",
        isReserved: false
    },
    {
        id: 3,
        name: "ادم كشبوري",
        age: null,
        rating: 106,
        position: "CB",
        positionName: "قلب دفاع",
        country: "تونس",
        achievements: "الفوز ببطولة",
        rank: 3,
        hasImage: true,
        imageName: "adem kachbouri.jpg",
        isReserved: false
    },
    {
        id: 4,
        name: "فهد",
        age: null,
        rating: 108,
        position: "CF",
        positionName: "مهاجم",
        country: "تونس",
        achievements: "سجله التهديفي المتميز هذا الموسم",
        rank: 4,
        hasImage: false,
        imageName: null,
        isReserved: false
    },
    {
        id: 5,
        name: "ليث",
        age: null,
        rating: 106,
        position: "CB",
        positionName: "قلب دفاع",
        country: "تونس",
        achievements: "أداء بارز في بطولة الموسم الفارط ووصوله لنصف النهائي",
        rank: 5,
        hasImage: true,
        imageName: "laith.jpg",
        isReserved: false
    },
    {
        id: 6,
        name: "ادم حيزي",
        age: null,
        rating: 102,
        position: "CF",
        positionName: "مهاجم",
        country: "تونس",
        achievements: "ارتداء البرازيل لتفوقه في البطولة ووصوله لربع النهائي",
        rank: 6,
        hasImage: true,
        imageName: "adem.jpg",
        isReserved: false
    },
    {
        id: 7,
        name: "مجد",
        age: null,
        rating: 105,
        position: "CB",
        positionName: "قلب دفاع",
        country: "تونس",
        achievements: "تألق وأداء مميز رغم مشواره القصير",
        rank: 7,
        hasImage: true,
        imageName: "majd.jpg",
        isReserved: false
    },
    {
        id: 8,
        name: "بديس",
        age: null,
        rating: 104,
        position: "CB",
        positionName: "قلب دفاع",
        country: "تونس",
        achievements: "عدم تألقه البارز في البطولة",
        rank: 8,
        hasImage: true,
        imageName: "badis.jpg",
        isReserved: false
    },
    {
        id: 9,
        name: "كارلوس",
        age: 16,
        rating: 101,
        position: "CB",
        positionName: "قلب دفاع",
        country: "تونس",
        achievements: "سلسلة الهزائم",
        rank: 9,
        hasImage: false,
        imageName: null,
        isReserved: false
    },
    {
        id: 10,
        name: "امين",
        age: 18,
        rating: 104,
        position: "MD",
        positionName: "وسط ميدان",
        country: "تونس",
        achievements: "لاعب واعد بأداء متوازن",
        rank: 10,
        hasImage: true,
        imageName: "amin.jpg",
        isReserved: false
    },
    {
        id: 11,
        name: "عبد الرحمان ",
        age: 19,
        rating: 103,
        position: "CF",
        positionName: "مهاجم",
        country: "تونس",
        achievements: "صاعد بقوة في الموسم الحالي",
        rank: 11,
        hasImage: false,
        isReserved: false
    },
    {
        id: 12,
        name: "حازم",
        age: 20,
        rating: 102,
        position: "MD",
        positionName: "وسط ميدان",
        country: "تونس",
        achievements: "تحسن ملحوظ في الأداء",
        rank: 12,
        hasImage: false,
        isReserved: false
    },
    {
        id: 13,
        name: "يحي",
        age: 20,
        rating: 102,
        position: "MD",
        positionName: "وسط ميدان",
        country: "تونس",
        achievements: "تحسن ملحوظ في الأداء",
        rank: 13,
        hasImage: false,
        isReserved: false
    },
    {
        id: 14,
        name: "حمى ",
        age: 20,
        rating: 102,
        position: "MD",
        positionName: "وسط ميدان",
        country: "تونس",
        achievements: "تحسن ملحوظ في الأداء",
        rank: 14,
        hasImage: false,
        isReserved: false
    }
];

// ===== بيانات الفرق =====
const teams = [
    { id: 1, name: "Real Madrid", colors: ["#1a35b8", "#ffffff"] },
    { id: 2, name: "Barcelona", colors: ["#a50044", "#004d98"] },
    { id: 3, name: "Ac Milan ", colors: ["#000000", "#ff0000"] },
    { id: 4, name: " Atlatico Madrid", colors: ["#cb3524", "#1f2c4c"] },
    { id: 5, name: " Inter Milan", colors: ["#0068a8", "#000000"] },
    { id: 6, name: "Liverpool", colors: ["#c8102e", "#00b2a9"] },
    { id: 7, name: "Juvuntus", colors: ["#000000", "#ffffff"] },
    { id: 8, name: "Bayern Munch ", colors: ["#dc052d", "#0066b2"] },
    { id: 9, name: " Man City", colors: ["#6CABDD", "#1C2C5B"] },
    { id: 10, name: "Chelsea", colors: ["#034694", "#DBA111"] }
];

// ===== نظام الحفظ =====
class Database {
    constructor() {
        this.usersKey = 'cards_game_users';
        this.sessionsKey = 'cards_game_sessions';
        this.reservationsKey = 'cards_game_reservations';
    }

    saveUser(userData) {
        const users = this.getAllUsers();
        users.push(userData);
        localStorage.setItem(this.usersKey, JSON.stringify(users));
        this.saveToAdminFile(userData);
    }

    getAllUsers() {
        return JSON.parse(localStorage.getItem(this.usersKey) || '[]');
    }

    isUsernameTaken(username) {
        const users = this.getAllUsers();
        return users.some(user => user.username === username);
    }

    login(username, password) {
        const users = this.getAllUsers();
        return users.find(user => user.username === username && user.password === password);
    }

    reserveCard(playerId, username) {
        const reservations = this.getReservations();
        reservations[playerId] = username;
        localStorage.setItem(this.reservationsKey, JSON.stringify(reservations));
    }

    getReservations() {
        return JSON.parse(localStorage.getItem(this.reservationsKey) || '{}');
    }

    getReservedCards() {
        const reservations = this.getReservations();
        return Object.keys(reservations).map(id => parseInt(id));
    }

    saveSession(userData) {
        localStorage.setItem(this.sessionsKey, JSON.stringify(userData));
    }

    getSession() {
        return JSON.parse(localStorage.getItem(this.sessionsKey) || 'null');
    }

    logout() {
        localStorage.removeItem(this.sessionsKey);
    }

    saveToAdminFile(userData) {
        console.log('📁 بيانات المستخدم الجديد:');
        console.log('👤 اسم المستخدم:', userData.username);
        console.log('🔐 كلمة السر:', userData.password);
        console.log('🃏 البطاقة المختارة:', userData.playerName);
        console.log('🏆 الفريق المختار:', userData.teamName);
        console.log('📅 تاريخ الميلاد:', userData.birthDate);
        console.log('📅 تاريخ التسجيل:', new Date(userData.registrationDate).toLocaleString('ar-TN'));
        console.log('------------------------');
    }

    getUserCount() {
        return this.getAllUsers().length;
    }

    getReservedCount() {
        return Object.keys(this.getReservations()).length;
    }

    // دالة لحذف مستخدم (للمسؤول)
    deleteUser(username) {
        const users = this.getAllUsers();
        const filteredUsers = users.filter(user => user.username !== username);
        localStorage.setItem(this.usersKey, JSON.stringify(filteredUsers));
        
        // إزالة الحجز إن وجد
        const reservations = this.getReservations();
        Object.keys(reservations).forEach(playerId => {
            if (reservations[playerId] === username) {
                delete reservations[playerId];
            }
        });
        localStorage.setItem(this.reservationsKey, JSON.stringify(reservations));
    }

    // دالة لتصدير البيانات
    exportData() {
        const data = {
            users: this.getAllUsers(),
            reservations: this.getReservations(),
            exportedAt: new Date().toISOString()
        };
        
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `cards_game_backup_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    // دالة لاستيراد البيانات
    importData(jsonData) {
        try {
            const data = JSON.parse(jsonData);
            if (data.users) {
                localStorage.setItem(this.usersKey, JSON.stringify(data.users));
            }
            if (data.reservations) {
                localStorage.setItem(this.reservationsKey, JSON.stringify(data.reservations));
            }
            return true;
        } catch (error) {
            console.error('خطأ في استيراد البيانات:', error);
            return false;
        }
    }
}

// ===== تهيئة النظام =====
const db = new Database();
let currentUser = null;
let selectedPlayerId = null;
let selectedTeamId = null;
let isLoginMode = false;

// ===== تهيئة الصفحة =====
document.addEventListener('DOMContentLoaded', function() {
    initLoginPage();
    setupEventListeners();
    checkAutoLogin();
    updateStats();
});

// ===== تهيئة صفحة التسجيل =====
function initLoginPage() {
    loadPlayerCards();
    loadTeamCards();
}

function loadPlayerCards() {
    const container = document.getElementById('playerCards');
    if (!container) return;
    
    container.innerHTML = '';
    
    const reservedCards = db.getReservedCards();
    
    players.forEach(player => {
        player.isReserved = reservedCards.includes(player.id);
        
        const card = document.createElement('div');
        card.className = `player-card ${player.isReserved ? 'reserved' : ''}`;
        card.dataset.id = player.id;
        
        if (player.isReserved) {
            const reservedBy = db.getReservations()[player.id];
            card.innerHTML = `
                <div class="reserved-badge">❌</div>
                <div class="player-image-preview no-image">
                    <span>👤</span>
                </div>
                <div class="player-name">${player.name}</div>
                <div class="player-rating">⭐ ${player.rating}</div>
                <div style="font-size: 12px; color: #f44336; margin-top: 5px;">محجوزة</div>
                <div style="font-size: 11px; color: #666; margin-top: 3px;">بواسطة: ${reservedBy}</div>
            `;
        } else {
            card.innerHTML = `
                <div class="player-image-preview">
                    <span style="font-size: 24px;">${player.name.charAt(0)}</span>
                </div>
                <div class="player-name">${player.name}</div>
                <div class="player-rating">⭐ ${player.rating}</div>
                <div style="font-size: 12px; color: #666; margin-top: 5px;">${player.positionName}</div>
            `;
            
            card.addEventListener('click', () => selectPlayer(player.id));
        }
        
        container.appendChild(card);
    });
}

function loadTeamCards() {
    const teamsContainer = document.getElementById('teamOptions');
    if (!teamsContainer) return;
    
    teamsContainer.innerHTML = '';
    
    teams.forEach(team => {
        const card = document.createElement('div');
        card.className = 'team-card';
        card.dataset.id = team.id;
        card.style.background = `linear-gradient(135deg, ${team.colors[0]} 0%, ${team.colors[1]} 100%)`;
        card.innerHTML = `<span>${team.name}</span>`;
        card.addEventListener('click', () => selectTeam(team.id));
        teamsContainer.appendChild(card);
    });
}

function selectPlayer(playerId) {
    const player = players.find(p => p.id === playerId);
    if (player && player.isReserved) {
        alert('❌ هذه البطاقة محجوزة بالفعل!');
        return;
    }
    
    document.querySelectorAll('.player-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    const selectedCard = document.querySelector(`.player-card[data-id="${playerId}"]:not(.reserved)`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
        selectedPlayerId = playerId;
        document.getElementById('playerError').textContent = '';
        validateRegisterForm();
    }
}

function selectTeam(teamId) {
    document.querySelectorAll('.team-card').forEach(card => {
        card.classList.remove('selected');
    });
    
    const selectedCard = document.querySelector(`.team-card[data-id="${teamId}"]`);
    if (selectedCard) {
        selectedCard.classList.add('selected');
        selectedTeamId = teamId;
        document.getElementById('teamError').textContent = '';
        validateRegisterForm();
    }
}

// ===== إعداد مستمعي الأحداث =====
function setupEventListeners() {
    // أزرار التبديل بين التسجيل والدخول
    document.getElementById('showLoginBtn').addEventListener('click', showLoginForm);
    document.getElementById('showRegisterBtn').addEventListener('click', showRegisterForm);
    
    // زر التسجيل
    document.getElementById('registerBtn').addEventListener('click', registerUser);
    
    // زر تسجيل الدخول
    document.getElementById('loginBtn').addEventListener('click', loginUser);
    
    // تحديث النماذج عند الكتابة
    document.getElementById('userName').addEventListener('input', validateRegisterForm);
    document.getElementById('userPassword').addEventListener('input', validateRegisterForm);
    document.getElementById('birthDate').addEventListener('change', validateRegisterForm);
    document.getElementById('loginUserName').addEventListener('input', validateLoginForm);
    document.getElementById('loginPassword').addEventListener('input', validateLoginForm);
    
    // تسجيل الخروج
    document.getElementById('logoutBtn').addEventListener('click', function() {
        if (confirm('هل تريد تسجيل الخروج؟')) {
            db.logout();
            window.location.reload();
        }
    });
    
    // علامات التبويب
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
            this.classList.add('active');
            const sectionId = this.dataset.section;
            document.getElementById(sectionId).classList.add('active');
            
            if (sectionId === 'ranking') {
                loadRanking();
            } else if (sectionId === 'adminPanel') {
                loadAdminPanel();
            }
        });
    });
    
    // تحديث التصنيف
    const refreshBtn = document.getElementById('refreshRanking');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', loadRanking);
    }
    
    // لوحة التحكم
    const showAllUsersBtn = document.getElementById('showAllUsersBtn');
    if (showAllUsersBtn) {
        showAllUsersBtn.addEventListener('click', showAllUsers);
    }
    
    const exportDataBtn = document.getElementById('exportDataBtn');
    if (exportDataBtn) {
        exportDataBtn.addEventListener('click', exportData);
    }
    
    const resetSystemBtn = document.getElementById('resetSystemBtn');
    if (resetSystemBtn) {
        resetSystemBtn.addEventListener('click', resetSystem);
    }
}

function showLoginForm() {
    document.getElementById('registerBox').classList.add('hidden');
    document.getElementById('loginBox').classList.remove('hidden');
    isLoginMode = true;
}

function showRegisterForm() {
    document.getElementById('loginBox').classList.add('hidden');
    document.getElementById('registerBox').classList.remove('hidden');
    isLoginMode = false;
    validateRegisterForm();
}

// ===== التحقق من النماذج =====
function validateRegisterForm() {
    const username = document.getElementById('userName').value.trim();
    const password = document.getElementById('userPassword').value;
    const birthDate = document.getElementById('birthDate').value;
    const registerBtn = document.getElementById('registerBtn');
    
    if (!registerBtn) return false;
    
    let isValid = true;
    
    if (!username) {
        document.getElementById('nameError').textContent = 'الرجاء إدخال اسم المستخدم';
        isValid = false;
    } else if (db.isUsernameTaken(username)) {
        document.getElementById('nameError').textContent = 'اسم المستخدم موجود بالفعل';
        isValid = false;
    } else {
        document.getElementById('nameError').textContent = '';
    }
    
    if (!password) {
        document.getElementById('passwordError').textContent = 'الرجاء إدخال كلمة السر';
        isValid = false;
    } else if (password.length < 4) {
        document.getElementById('passwordError').textContent = 'كلمة السر يجب أن تكون 4 أحرف على الأقل';
        isValid = false;
    } else {
        document.getElementById('passwordError').textContent = '';
    }
    
    if (!selectedPlayerId) {
        document.getElementById('playerError').textContent = 'الرجاء اختيار بطاقة';
        isValid = false;
    } else {
        const player = players.find(p => p.id === selectedPlayerId);
        if (player && player.isReserved) {
            document.getElementById('playerError').textContent = 'البطاقة محجوزة!';
            isValid = false;
        } else {
            document.getElementById('playerError').textContent = '';
        }
    }
    
    if (!selectedTeamId) {
        document.getElementById('teamError').textContent = 'الرجاء اختيار فريق';
        isValid = false;
    } else {
        document.getElementById('teamError').textContent = '';
    }
    
    if (!birthDate) {
        document.getElementById('dateError').textContent = 'الرجاء اختيار تاريخ الميلاد';
        isValid = false;
    } else {
        document.getElementById('dateError').textContent = '';
    }
    
    registerBtn.disabled = !isValid;
    return isValid;
}

function validateLoginForm() {
    const username = document.getElementById('loginUserName').value.trim();
    const password = document.getElementById('loginPassword').value;
    const loginBtn = document.getElementById('loginBtn');
    
    if (!loginBtn) return false;
    
    let isValid = true;
    
    if (!username) {
        document.getElementById('loginNameError').textContent = 'الرجاء إدخال اسم المستخدم';
        isValid = false;
    } else {
        document.getElementById('loginNameError').textContent = '';
    }
    
    if (!password) {
        document.getElementById('loginPasswordError').textContent = 'الرجاء إدخال كلمة السر';
        isValid = false;
    } else {
        document.getElementById('loginPasswordError').textContent = '';
    }
    
    loginBtn.disabled = !isValid;
    return isValid;
}

// ===== العمليات الأساسية =====
function calculateAge(birthDate) {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
    }
    return age;
}

function registerUser() {
    if (!validateRegisterForm()) return;
    
    const username = document.getElementById('userName').value.trim();
    const password = document.getElementById('userPassword').value;
    const birthDate = document.getElementById('birthDate').value;
    
    const player = players.find(p => p.id === selectedPlayerId);
    const team = teams.find(t => t.id === selectedTeamId);
    
    if (!player || player.isReserved) {
        alert('❌ هذه البطاقة محجوزة!');
        return;
    }
    
    const userData = {
        username: username,
        password: password,
        playerId: selectedPlayerId,
        playerName: player.name,
        teamId: selectedTeamId,
        teamName: team.name,
        teamColors: team.colors,
        birthDate: birthDate,
        age: calculateAge(birthDate),
        registrationDate: new Date().toISOString()
    };
    
    // حفظ المستخدم
    db.saveUser(userData);
    
    // حجز البطاقة
    db.reserveCard(selectedPlayerId, username);
    
    // حفظ الجلسة
    db.saveSession(userData);
    
    // الانتقال للصفحة الرئيسية
    showMainPage(userData);
    
    alert('🎉 تم التسجيل بنجاح!');
}

function loginUser() {
    if (!validateLoginForm()) return;
    
    const username = document.getElementById('loginUserName').value.trim();
    const password = document.getElementById('loginPassword').value;
    
    const user = db.login(username, password);
    
    if (user) {
        db.saveSession(user);
        showMainPage(user);
        alert('🎉 تم تسجيل الدخول بنجاح!');
    } else {
        alert('❌ اسم المستخدم أو كلمة السر غير صحيحة!');
    }
}

function checkAutoLogin() {
    const session = db.getSession();
    if (session) {
        showMainPage(session);
    }
}

// ===== الصفحة الرئيسية =====
function showMainPage(userData) {
    currentUser = userData;
    const player = players.find(p => p.id === userData.playerId);
    const team = teams.find(t => t.id === userData.teamId);
    
    if (!player || !team) return;
    
    // تحديث معلومات المستخدم
    document.getElementById('userNameDisplay').textContent = userData.username;
    document.getElementById('userAvatar').textContent = userData.username.charAt(0);
    document.getElementById('userTeamDisplay').textContent = team.name;
    document.getElementById('accountName').textContent = userData.username;
    document.getElementById('accountTeam').textContent = team.name;
    
    // تحديث بطاقة اللاعب
    document.getElementById('playerName').textContent = player.name;
    document.getElementById('playerPosition').textContent = player.positionName;
    document.getElementById('playerRating').textContent = player.rating;
    document.getElementById('playerAge').textContent = player.age || userData.age;
    document.getElementById('playerRank').textContent = player.rank;
    document.getElementById('playerCountry').textContent = player.country;
    document.getElementById('playerAchievements').textContent = player.achievements;
    
    // تحديث صورة البروفيل
    const profileImage = document.getElementById('playerProfileImage');
    if (player.hasImage) {
        profileImage.innerHTML = `<div style="font-size: 60px; color: white;">${player.name.charAt(0)}</div>`;
    } else {
        profileImage.innerHTML = '<div class="no-image-text">👤</div>';
        profileImage.style.background = 'linear-gradient(135deg, #95a5a6 0%, #7f8c8d 100%)';
    }
    
    // إظهار الصفحة الرئيسية
    document.getElementById('loginPage').classList.add('hidden');
    document.getElementById('mainPage').classList.remove('hidden');
    
    // تحديث الإحصائيات
    updateStats();
    
    // تحميل التصنيف
    loadRanking();
}

// ===== التصنيف =====
function loadRanking() {
    const container = document.getElementById('rankingList');
    if (!container) return;
    
    container.innerHTML = '';
    
    const reservedCards = db.getReservedCards();
    
    players.sort((a, b) => a.rank - b.rank).forEach(player => {
        const card = document.createElement('div');
        card.className = `player-card ${reservedCards.includes(player.id) ? 'reserved' : ''}`;
        
        if (reservedCards.includes(player.id)) {
            const reservedBy = db.getReservations()[player.id];
            card.innerHTML = `
                <div class="reserved-badge">❌</div>
                <div class="player-image-preview no-image">
                    <span>👤</span>
                </div>
                <div class="player-name">${player.name}</div>
                <div class="player-rating">⭐ ${player.rating}</div>
                <div style="font-size: 12px; color: #f44336; margin-top: 5px;">محجوزة</div>
                <div style="font-size: 11px; color: #666; margin-top: 3px;">بواسطة: ${reservedBy}</div>
                <div style="font-size: 12px; color: #666; margin-top: 5px;">${player.positionName}</div>
            `;
        } else {
            card.innerHTML = `
                <div class="player-image-preview">
                    <span style="font-size: 24px;">${player.name.charAt(0)}</span>
                </div>
                <div class="player-name">${player.name}</div>
                <div class="player-rating">⭐ ${player.rating}</div>
                <div style="font-size: 12px; color: #666; margin-top: 5px;">${player.positionName}</div>
                <div style="font-size: 12px; color: #4CAF50; margin-top: 5px;">الترتيب: ${player.rank}</div>
            `;
        }
        
        container.appendChild(card);
    });
}

// ===== الإحصائيات =====
function updateStats() {
    document.getElementById('totalPlayersCount').textContent = players.length;
    document.getElementById('totalUsersCount').textContent = db.getUserCount();
    document.getElementById('reservedCardsCount').textContent = db.getReservedCount();
}

// ===== لوحة التحكم =====
function loadAdminPanel() {
    if (!currentUser) return;
    
    document.getElementById('adminUserCount').textContent = db.getUserCount();
    document.getElementById('adminReservedCount').textContent = db.getReservedCount();
    document.getElementById('adminAvailableCount').textContent = players.length - db.getReservedCount();
}

function showAllUsers() {
    const users = db.getAllUsers();
    const container = document.getElementById('usersTableBody');
    const tableContainer = document.getElementById('usersTableContainer');
    
    if (!container || !tableContainer) return;
    
    container.innerHTML = '';
    
    if (users.length === 0) {
        container.innerHTML = `
            <tr>
                <td colspan="6" style="text-align: center; padding: 30px;">
                    <div style="font-size: 50px; color: #ccc; margin-bottom: 10px;">📭</div>
                    <p style="color: #666;">لا يوجد مستخدمون مسجلون بعد</p>
                </td>
            </tr>
        `;
    } else {
        users.forEach(user => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${user.username}</td>
                <td>${user.password}</td>
                <td>${user.playerName}</td>
                <td>${user.teamName}</td>
                <td>${user.birthDate}</td>
                <td>${new Date(user.registrationDate).toLocaleString('ar-TN')}</td>
            `;
            container.appendChild(row);
        });
    }
    
    tableContainer.style.display = 'block';
    
    // تمرير إلى الجدول
    tableContainer.scrollIntoView({ behavior: 'smooth' });
}

function exportData() {
    db.exportData();
    alert('✅ تم تصدير البيانات بنجاح! سيتم تحميل الملف تلقائياً.');
}

function resetSystem() {
    if (confirm('⚠️ تحذير خطير!\n\nسيتم حذف جميع البيانات بما في ذلك:\n• جميع المستخدمين المسجلين\n• جميع البطاقات المحجوزة\n• جميع الجلسات\n\nهل أنت متأكد أنك تريد إعادة تعيين النظام بالكامل؟')) {
        if (confirm('❌ تحذير نهائي!\n\nهذه العملية لا يمكن التراجع عنها!\nاكتب "نعم" في المربع التالي للتأكيد.')) {
            const confirmation = prompt('اكتب كلمة السر الخاصة بمالك الصفحه لتأكيد إعادة التعيين:');
            if (confirmation === 'نعم') {
                localStorage.clear();
                alert('✅ تم إعادة تعيين النظام بنجاح!');
                setTimeout(() => {
                    window.location.reload();
                }, 1000);
            } else {
                alert('❌ تم إلغاء العملية يا ميبون ');
            }
        }
    }
}

// ===== وظائف المسؤول (للاستخدام من الكونسول) =====
function showAllUsersConsole() {
    const users = db.getAllUsers();
    
    console.log('👥 جميع المستخدمين المسجلين:');
    console.log('==============================');
    
    users.forEach(user => {
        console.log('👤 اسم المستخدم:', user.username);
        console.log('🔐 كلمة السر:', user.password);
        console.log('🃏 البطاقة:', user.playerName);
        console.log('🏆 الفريق:', user.teamName);
        console.log('📅 تاريخ الميلاد:', user.birthDate);
        console.log('📅 تاريخ التسجيل:', new Date(user.registrationDate).toLocaleString('ar-TN'));
        console.log('---');
    });
    
    console.log('📊 الإحصائيات:');
    console.log('إجمالي المستخدمين:', db.getUserCount());
    console.log('البطاقات المحجوزة:', db.getReservedCount());
    console.log('البطاقات المتاحة:', players.length - db.getReservedCount());
    
    return users;
}

function deleteUserConsole(username) {
    if (confirm(`هل تريد حذف المستخدم "${username}"؟`)) {
        db.deleteUser(username);
        console.log(`✅ تم حذف المستخدم "${username}"`);
        loadRanking();
        updateStats();
        if (currentUser && currentUser.username === username) {
            db.logout();
            window.location.reload();
        }
    }
}

function importDataConsole() {
    const input = prompt('الصق محتوى ملف JSON للاستيراد:');
    if (input) {
        const success = db.importData(input);
        if (success) {
            alert('✅ تم استيراد البيانات بنجاح!');
            window.location.reload();
        } else {
            alert('❌ فشل استيراد البيانات. تأكد من صحة تنسيق JSON.');
        }
    }
}
// ===== نظام تحكم للعبة =====
// فقط من اختار بطاقة "ايوب" يرى لوحة التحكم

// تعديل دالة showMainPage
const originalShowMainPage = showMainPage;
showMainPage = function(userData) {
    // استدعاء الدالة الأصلية
    originalShowMainPage.call(this, userData);
    
    // التحقق إذا اختار بطاقة ايوب
    const selectedPlayerName = userData.playerName;
    const isAyoubCard = selectedPlayerName === "ايوب";
    
    // التحكم في ظهور لوحة التحكم
    const adminTab = document.querySelector('.nav-tab[data-section="adminPanel"]');
    
    if (adminTab) {
        if (isAyoubCard) {
            // إظهار لوحة التحكم لمن اختار بطاقة ايوب
            adminTab.style.display = 'flex';
            
            
            const adminBadge = document.createElement('div');
            adminBadge.innerHTML = `
                <div style="background: #4CAF50; color: white; padding: 3px 10px; 
                           border-radius: 10px; font-size: 12px; margin-top: 5px;">
                    👑 مسؤول الصفحة
                </div>
            `;
            adminTab.appendChild(adminBadge);
        } else {
            // إخفاء لوحة التحكم عن الآخرين
            adminTab.style.display = 'none';
        }
    }
};

// منع الآخرين من فتح لوحة التحكم
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.addEventListener('click', function(e) {
                const sectionId = this.dataset.section;
                
                if (sectionId === 'adminPanel' && currentUser) {
                    const player = players.find(p => p.id === currentUser.playerId);
                    
                    // إذا حاول أحد فتح لوحة التحكم ولم يكن لديه بطاقة ايوب
                    if (!player || player.name !== "ايوب") {
                        e.preventDefault();
                        alert("❌ هذه الصفحة للمسؤول فقط!");
                        document.querySelector('.nav-tab[data-section="myCard"]').click();
                        return false;
                    }
                }
                
                // السلوك العادي
                document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
                document.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
                this.classList.add('active');
                document.getElementById(sectionId).classList.add('active');
                
                if (sectionId === 'ranking') {
                    loadRanking();
                }
            });
        });
    }, 500);
});

console.log("✅ نظام المسؤولية مفعل: فقط من اختار بطاقة ايوب يرى لوحة التحكم");
// ===== تصدير الدوال للاستخدام من الكونسول =====
window.showAllUsersConsole = showAllUsersConsole;
window.deleteUserConsole = deleteUserConsole;
window.importDataConsole = importDataConsole;
window.db = db; // للوصول المباشر لقاعدة البيانات من الكونسول

// ===== بيانات المجموعات الثابتة =====
const tournamentGroups = {
    // المجموعة الأولى
    groupA: [
        { name: "ايوب", played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, points: 0 },
        { name: "احمد", played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, points: 0 },
        { name: "كارلوس", played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, points: 0 }
    ],
    
    // المجموعة الثانية
    groupB: [
        { name: "يوسف", played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, points: 0 },
        { name: "مجدي", played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, points: 0 },
        { name: "حمة", played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, points: 0 }
    ],
    
    // المجموعة الثالثة
    groupC: [
        { name: "ادم كشبوري", played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, points: 0 },
        { name: "فهد", played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, points: 0 },
        { name: "ليث", played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, points: 0 }
    ],
    
    // المجموعة الرابعة
    groupD: [
        { name: "ادم حيزي", played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, points: 0 },
        { name: "امين", played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, points: 0 },
        { name: "حازم", played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, points: 0 }
    ],
    
    // ترتيب كل مجموعة حسب النقاط
    getSortedGroup: function(groupName) {
        const group = this[groupName];
        return [...group].sort((a, b) => {
            if (b.points !== a.points) return b.points - a.points;
            const diffA = a.goalsFor - a.goalsAgainst;
            const diffB = b.goalsFor - b.goalsAgainst;
            if (diffB !== diffA) return diffB - diffA;
            return b.goalsFor - a.goalsFor;
        });
    },
    
    // ملء الجداول
    fillTables: function() {
        const groups = ['groupA', 'groupB', 'groupC', 'groupD'];
        
        groups.forEach(groupId => {
            const tableBody = document.getElementById(groupId);
            if (!tableBody) return;
            
            const sortedGroup = this.getSortedGroup(groupId);
            
            tableBody.innerHTML = sortedGroup.map((player, index) => `
                <tr>
                    <td>${index + 1}</td>
                    <td>${player.name}</td>
                    <td>${player.played}</td>
                    <td>${player.won}</td>
                    <td>${player.drawn}</td>
                    <td>${player.lost}</td>
                    <td>${player.goalsFor}</td>
                    <td>${player.goalsAgainst}</td>
                    <td>${player.points}</td>
                </tr>
            `).join('');
        });
    }
};

// ===== تحميل الجداول عند فتح القسم =====
function loadTournamentTables() {
    tournamentGroups.fillTables();
}

// ===== إضافة المستمع للأحداث =====
document.addEventListener('DOMContentLoaded', function() {
    // تحميل الجداول إذا كان قسم البطولة مفتوحاً
    if (document.getElementById('tournament').classList.contains('active')) {
        setTimeout(loadTournamentTables, 100);
    }
    
    // تحميل الجداول عند النقر على علامة تبويب البطولة
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            if (this.dataset.section === 'tournament') {
                setTimeout(loadTournamentTables, 100);
            }
        });
    });
});

// ===== نظام تشغيل الموسيقى الأوتوماتيكي =====
const musicController = {
    audio: null,
    isPlaying: true,
    userInteracted: false,
    autoRestartEnabled: true,
    
    // تهيئة المشغل
    init: function() {
        this.audio = document.getElementById('backgroundMusic');
        if (!this.audio) return;
        
        // إعدادات الصوت
        this.audio.volume = 0.5; // 50% volume
        this.audio.loop = true; // تكرار الأغنية
        
        // محاولة التشغيل الأوتوماتيكي
        this.attemptAutoPlay();
        
        // إعداد المستمعين للأحداث
        this.setupEventListeners();
        
        // مراقبة توقف الصوت وإعادة التشغيل
        this.monitorAudio();
    },
    
    // محاولة التشغيل الأوتوماتيكي
    attemptAutoPlay: function() {
        const playPromise = this.audio.play();
        
        if (playPromise !== undefined) {
            playPromise.then(() => {
                // نجح التشغيل
                this.isPlaying = true;
                this.updateUI();
                console.log('🎵 الموسيقى تعمل أوتوماتيكياً');
            }).catch(error => {
                // فشل التشغيل الأوتوماتيكي
                console.log('⚠️ يحتاج تفاعل المستخدم لتشغيل الموسيقى');
                this.isPlaying = false;
                this.updateUI();
                
                // إضافة مستمع للنقر في أي مكان
                this.addGlobalClickListener();
            });
        }
    },
    
    // إضافة مستمع للنقر في أي مكان
    addGlobalClickListener: function() {
        const playOnClick = () => {
            if (!this.userInteracted) {
                this.togglePlay();
                this.userInteracted = true;
                document.removeEventListener('click', playOnClick);
                document.removeEventListener('keydown', playOnClick);
            }
        };
        
        document.addEventListener('click', playOnClick);
        document.addEventListener('keydown', playOnClick);
    },
    
    // إعداد مستمعي الأحداث
    setupEventListeners: function() {
        const toggleBtn = document.getElementById('musicToggle');
        if (toggleBtn) {
            toggleBtn.addEventListener('click', () => this.togglePlay());
        }
        
        // عند انتهاء الأغنية، إعادة التشغيل إذا كان التكرار مفعلاً
        this.audio.addEventListener('ended', () => {
            if (this.autoRestartEnabled && this.isPlaying) {
                setTimeout(() => {
                    this.audio.play().catch(() => {
                        this.isPlaying = false;
                        this.updateUI();
                    });
                }, 100);
            }
        });
        
        // عند حدوث خطأ
        this.audio.addEventListener('error', (e) => {
            console.error('❌ خطأ في تشغيل الموسيقى:', e);
            this.isPlaying = false;
            this.updateUI();
        });
        
        // عند التوقف (مثلاً عند تبديل التبويب)
        this.audio.addEventListener('pause', () => {
            // إذا توقف بدون إيقاف من المستخدم، أعده
            if (this.isPlaying && this.autoRestartEnabled) {
                setTimeout(() => {
                    if (this.isPlaying && this.audio.paused) {
                        this.audio.play().catch(console.error);
                    }
                }, 1000);
            }
        });
    },
    
    // مراقبة الصوت وإعادة التشغيل إذا توقف
    monitorAudio: function() {
        setInterval(() => {
            if (this.isPlaying && this.autoRestartEnabled) {
                // إذا كان من المفترض أن يعمل ولكنه متوقف
                if (this.audio.paused && !this.audio.ended) {
                    console.log('🔄 إعادة تشغيل الموسيقى تلقائياً...');
                    this.audio.play().catch(() => {
                        this.isPlaying = false;
                        this.updateUI();
                    });
                }
                
                // إذا وصل للنهاية وأوقف التكرار
                if (this.audio.ended && this.audio.loop) {
                    this.audio.currentTime = 0;
                    this.audio.play().catch(() => {
                        this.isPlaying = false;
                        this.updateUI();
                    });
                }
            }
        }, 3000); // فحص كل 3 ثواني
    },
    
    // تبديل التشغيل/الإيقاف
    togglePlay: function() {
        this.userInteracted = true;
        
        if (this.isPlaying) {
            this.pauseMusic();
        } else {
            this.playMusic();
        }
    },
    
    // تشغيل الموسيقى
    playMusic: function() {
        this.audio.play().then(() => {
            this.isPlaying = true;
            this.updateUI();
            console.log('▶️ الموسيقى تعمل');
        }).catch(error => {
            console.error('❌ فشل تشغيل الموسيقى:', error);
            this.isPlaying = false;
            this.updateUI();
        });
    },
    
    // إيقاف الموسيقى مؤقتاً
    pauseMusic: function() {
        this.audio.pause();
        this.isPlaying = false;
        this.updateUI();
        console.log('⏸️ الموسيقى متوقفة');
    },
    
    // تحديث واجهة المستخدم
    updateUI: function() {
        const toggleBtn = document.getElementById('musicToggle');
        const statusEl = document.getElementById('musicStatus');
        const playerEl = document.querySelector('.music-player');
        
        if (toggleBtn) {
            if (this.isPlaying) {
                toggleBtn.innerHTML = `
                    <span class="music-icon">🎵</span>
                    <span class="music-text">إيقاف الموسيقى</span>
                `;
                if (statusEl) statusEl.textContent = '▶️ قيد التشغيل';
                if (playerEl) playerEl.classList.remove('paused');
            } else {
                toggleBtn.innerHTML = `
                    <span class="music-icon">🔇</span>
                    <span class="music-text">تشغيل الموسيقى</span>
                `;
                if (statusEl) statusEl.textContent = '⏸️ متوقفة';
                if (playerEl) playerEl.classList.add('paused');
            }
        }
    },
    
    // تغيير الأغنية
    changeSong: function(url) {
        this.audio.src = url;
        this.audio.load();
        
        if (this.isPlaying) {
            this.audio.play().then(() => {
                console.log('🔄 تم تغيير الأغنية');
            }).catch(console.error);
        }
    },
    
    // تغيير مستوى الصوت
    setVolume: function(level) {
        if (level >= 0 && level <= 1) {
            this.audio.volume = level;
        }
    },
    
    // تفعيل/تعطيل إعادة التشغيل التلقائي
    toggleAutoRestart: function(enabled) {
        this.autoRestartEnabled = enabled;
    }
};

// ===== تهيئة مشغل الموسيقى عند تحميل الصفحة =====
document.addEventListener('DOMContentLoaded', function() {
    // انتظر قليلاً لتحميل كل شيء
    setTimeout(() => {
        musicController.init();
    }, 1000);
});

// ===== للتحكم من الكونسول =====
window.music = {
    play: () => musicController.playMusic(),
    pause: () => musicController.pauseMusic(),
    toggle: () => musicController.togglePlay(),
    setVolume: (level) => musicController.setVolume(level),
    changeSong: (url) => musicController.changeSong(url),
    restart: () => {
        musicController.audio.currentTime = 0;
        musicController.playMusic();
    }
};