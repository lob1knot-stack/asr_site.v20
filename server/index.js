require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const axios = require('axios');
const { XMLParser } = require('fast-xml-parser');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 5000;

// Загруженные изображения хранятся файлами на диске (volume), а не base64 в БД.
const UPLOAD_DIR = path.join(__dirname, 'uploads');
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

app.use(cors());
// Статика загрузок: имена файлов уникальны (hash), поэтому кэшируем надолго.
app.use('/uploads', express.static(UPLOAD_DIR, { maxAge: '30d', immutable: true }));
app.use(express.json({ limit: '50mb' }));

// Пул подключений к БД
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'asr_user',
    password: process.env.DB_PASSWORD || 'asr_pass_123',
    database: process.env.DB_NAME || 'asr_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Инициализация таблицы при запуске сервера
async function initDB() {
    try {
        const connection = await pool.getConnection();
        await connection.query(`
            CREATE TABLE IF NOT EXISTS store (
                key_name VARCHAR(255) PRIMARY KEY,
                value LONGTEXT NOT NULL
            )
        `);
        await connection.query(`
            CREATE TABLE IF NOT EXISTS submissions (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                phone VARCHAR(64) NOT NULL,
                email VARCHAR(255) DEFAULT '',
                product VARCHAR(255) DEFAULT '',
                amount VARCHAR(128) DEFAULT '',
                term VARCHAR(128) DEFAULT '',
                asset_type VARCHAR(255) DEFAULT '',
                message TEXT,
                source VARCHAR(255) DEFAULT '',
                ip VARCHAR(64) DEFAULT '',
                status VARCHAR(32) NOT NULL DEFAULT 'new',
                created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
                INDEX idx_status (status),
                INDEX idx_created (created_at)
            )
        `);
        connection.release();
        console.log('✅ Таблицы store/submissions успешно инициализированы');
        
        // Сразу пробуем получить курс, чтобы прогреть кэш
        getCurrencyRate().catch(e => console.error('Ошибка прогрева кэша валют:', e.message));
    } catch (err) {
        console.error('❌ Ошибка инициализации БД:', err.message);
    }
}
initDB();

// Вспомогательная функция для форматирования даты
function formatDate(date) {
    return date.toISOString().replace(/T/, ' ').replace(/\..+/, '');
}

// Функция для получения курса USD с кэшированием
async function getCurrencyRate() {
    // Дефолтное значение на случай полной катастрофы (если нет кэша и банк упал)
    const DEFAULT_RATE = {
        currency: "USD",
        rate: 12.8500,
        updated_at: formatDate(new Date()),
        is_default: true
    };

    try {
        // 1. Проверяем кэш в БД
        const [rows] = await pool.query('SELECT value FROM store WHERE key_name = ?', ['currency_cache']);
        let cache = rows.length > 0 ? JSON.parse(rows[0].value) : null;

        const now = new Date();
        const twelveHoursInMs = 12 * 60 * 60 * 1000;

        // 2. Если кэш свежий (меньше 12 часов), отдаем его
        if (cache && (now - new Date(cache.updated_at_ms)) < twelveHoursInMs) {
            return cache;
        }

        // 3. Иначе идем в НБТ
        console.log('🌐 Запрос нового курса в НБТ (https://www.nbt.tj)...');
        try {
            // Используем актуальный URL с датой
            const dateStr = now.toISOString().split('T')[0];
            const response = await axios.get(`https://www.nbt.tj/ru/kurs/export_xml.php?date=${dateStr}&export=xmlout`, {
                timeout: 8000,
                headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
            });

            const parser = new XMLParser();
            const jsonObj = parser.parse(response.data);
            
            if (!jsonObj.ValCurs || !jsonObj.ValCurs.Valute) {
                throw new Error('Некорректный XML формат от НБТ');
            }

            const valutes = jsonObj.ValCurs.Valute;
            const usdData = Array.isArray(valutes) 
                ? valutes.find(v => v.CharCode === 'USD')
                : (valutes.CharCode === 'USD' ? valutes : null);

            if (usdData && usdData.Value) {
                // Преобразуем запятую в точку (если банк прислал 12,85)
                const rateValue = parseFloat(String(usdData.Value).replace(',', '.'));
                
                const newRate = {
                    currency: "USD",
                    rate: rateValue,
                    updated_at: formatDate(now),
                    updated_at_ms: now.getTime()
                };

                // Сохраняем в БД
                const valueStr = JSON.stringify(newRate);
                await pool.query(
                    'INSERT INTO store (key_name, value) VALUES (?, ?) ON DUPLICATE KEY UPDATE value = ?',
                    ['currency_cache', valueStr, valueStr]
                );

                console.log(`✅ Курс успешно обновлен из НБТ: ${rateValue}`);
                return newRate;
            } else {
                throw new Error('Данные USD не найдены в XML');
            }
        } catch (fetchErr) {
            console.error('⚠️ Банк не ответил или ошибка парсинга:', fetchErr.message);
            if (cache) {
                console.log('🔄 Используем старый кэш из базы');
                return cache;
            }
            console.log('📉 Кэша нет, банка нет — отдаем дефолтное значение 12.85');
            return DEFAULT_RATE;
        }
    } catch (err) {
        console.error('❌ Критическая ошибка в getCurrencyRate:', err.message);
        return DEFAULT_RATE;
    }
}

// API: Получить курс валюты (с кэшированием)
app.get('/api/currency', async (req, res) => {
    try {
        const rateData = await getCurrencyRate();
        res.json(rateData);
    } catch (err) {
        res.status(500).json({ error: 'Не удалось получить курс валют' });
    }
});

// API: Получить все данные из базы
app.get('/api/store', async (req, res) => {
    // Данные страниц всегда отдаём свежими — без кэша в браузере/прокси.
    res.set('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    res.set('Pragma', 'no-cache');
    res.set('Expires', '0');
    try {
        const [rows] = await pool.query('SELECT key_name, value FROM store');
        const data = {};
        rows.forEach(row => {
            try {
                data[row.key_name] = JSON.parse(row.value);
            } catch (e) {
                data[row.key_name] = row.value;
            }
        });
        res.json(data);
    } catch (err) {
        res.status(500).json({ error: 'Ошибка при получении данных' });
    }
});

// API: Сохранить/Обновить данные
app.post('/api/store', async (req, res) => {
    const { key, data } = req.body;
    if (!key || data === undefined) {
        return res.status(400).json({ error: 'Нужен ключ и данные' });
    }

    try {
        const valueStr = JSON.stringify(data);
        await pool.query(
            'INSERT INTO store (key_name, value) VALUES (?, ?) ON DUPLICATE KEY UPDATE value = ?',
            [key, valueStr, valueStr]
        );
        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка записи данных' });
    }
});

// API: Загрузка изображения файлом (вместо base64 в БД).
// Тело — сырые байты файла; имя/тип берём из заголовков.
const MIME_EXT = {
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/webp': '.webp',
    'image/gif': '.gif',
    'image/svg+xml': '.svg',
    'image/avif': '.avif',
};

app.post('/api/upload', express.raw({ type: () => true, limit: '50mb' }), (req, res) => {
    try {
        if (!req.body || !req.body.length) {
            return res.status(400).json({ error: 'Пустой файл' });
        }

        const contentType = (req.headers['content-type'] || '').split(';')[0].trim();
        let rawName = '';
        try { rawName = decodeURIComponent(req.headers['x-filename'] || ''); } catch { rawName = ''; }

        let ext = MIME_EXT[contentType] || path.extname(rawName).toLowerCase();
        if (!/^\.[a-z0-9]{1,5}$/.test(ext)) ext = '.bin';

        const name = crypto.randomBytes(12).toString('hex') + ext;
        fs.writeFileSync(path.join(UPLOAD_DIR, name), req.body);

        res.json({ url: '/uploads/' + name });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка загрузки файла' });
    }
});

// ─── Заявки с форм сайта ────────────────────────────────────────────────────

const ADMIN_TOKEN = process.env.ADMIN_TOKEN || 'asr2024';

// Доступ к чтению/управлению заявками — только с правильным токеном.
function requireAdmin(req, res, next) {
    const token = req.headers['x-admin-token'] || '';
    if (token !== ADMIN_TOKEN) {
        return res.status(401).json({ error: 'Не авторизовано' });
    }
    next();
}

// Логин админки: проверяем введённый пароль как токен.
app.post('/api/admin/verify', (req, res) => {
    const token = (req.body && req.body.token) || '';
    res.json({ ok: token === ADMIN_TOKEN });
});

// Простой rate-limit по IP в памяти (один контейнер бэкенда).
const rlHits = new Map(); // ip -> number[] (timestamps, ms)
const RL_HOUR = 60 * 60 * 1000;
const RL_DAY = 24 * RL_HOUR;
const RL_MAX_HOUR = 5;
const RL_MAX_DAY = 20;

function clientIp(req) {
    const fwd = (req.headers['x-forwarded-for'] || '').split(',')[0].trim();
    return fwd || req.socket.remoteAddress || 'unknown';
}

function rateLimited(ip) {
    const now = Date.now();
    const hits = (rlHits.get(ip) || []).filter(t => now - t < RL_DAY);
    const lastHour = hits.filter(t => now - t < RL_HOUR).length;
    if (hits.length >= RL_MAX_DAY || lastHour >= RL_MAX_HOUR) {
        rlHits.set(ip, hits);
        return true;
    }
    hits.push(now);
    rlHits.set(ip, hits);
    return false;
}

// Periodically drop stale IP buckets so the map can't grow unbounded.
setInterval(() => {
    const now = Date.now();
    for (const [ip, hits] of rlHits) {
        const fresh = hits.filter(t => now - t < RL_DAY);
        if (fresh.length) rlHits.set(ip, fresh); else rlHits.delete(ip);
    }
}, RL_HOUR).unref();

// Усечение строки — защита БД от мусорных/огромных значений (не анти-спам).
const clip = (v, n) => String(v == null ? '' : v).slice(0, n);

// Создать заявку (публичный эндпоинт).
app.post('/api/submissions', async (req, res) => {
    try {
        const ip = clientIp(req);
        if (rateLimited(ip)) {
            return res.status(429).json({ error: 'Слишком много заявок. Попробуйте позже.' });
        }

        const b = req.body || {};
        const name = clip(b.name, 255).trim();
        const phone = clip(b.phone, 64).trim();
        if (!name || !phone) {
            return res.status(400).json({ error: 'Имя и телефон обязательны' });
        }

        const row = {
            name,
            phone,
            email: clip(b.email, 255).trim(),
            product: clip(b.product, 255).trim(),
            amount: clip(b.amount, 128).trim(),
            term: clip(b.term, 128).trim(),
            asset_type: clip(b.assetType, 255).trim(),
            message: clip(b.message, 4000),
            source: clip(b.source, 255).trim(),
            ip,
        };

        const [result] = await pool.query(
            `INSERT INTO submissions (name, phone, email, product, amount, term, asset_type, message, source, ip)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [row.name, row.phone, row.email, row.product, row.amount, row.term, row.asset_type, row.message, row.source, row.ip]
        );

        res.json({ success: true, id: result.insertId });
    } catch (err) {
        console.error('Ошибка сохранения заявки:', err.message);
        res.status(500).json({ error: 'Не удалось сохранить заявку' });
    }
});

// Список заявок (только админ).
app.get('/api/submissions', requireAdmin, async (req, res) => {
    res.set('Cache-Control', 'no-store');
    try {
        const [rows] = await pool.query(
            'SELECT * FROM submissions ORDER BY created_at DESC, id DESC'
        );
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка при получении заявок' });
    }
});

// Изменить статус заявки (только админ).
app.patch('/api/submissions/:id', requireAdmin, async (req, res) => {
    const id = parseInt(req.params.id, 10);
    const status = clip(req.body && req.body.status, 32);
    if (!id || !['new', 'processed', 'rejected'].includes(status)) {
        return res.status(400).json({ error: 'Некорректные данные' });
    }
    try {
        await pool.query('UPDATE submissions SET status = ? WHERE id = ?', [status, id]);
        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка обновления' });
    }
});

// Удалить заявку (только админ).
app.delete('/api/submissions/:id', requireAdmin, async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (!id) return res.status(400).json({ error: 'Некорректный id' });
    try {
        await pool.query('DELETE FROM submissions WHERE id = ?', [id]);
        res.json({ success: true });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Ошибка удаления' });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 API сервер запущен на порту http://localhost:${PORT}`);
});
