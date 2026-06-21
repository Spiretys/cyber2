# GameZone — Компьютерный клуб

Статический сайт компьютерного клуба с 5 игровыми станциями.

## Технологии

- HTML
- CSS
- JavaScript

Сервер не нужен для GitHub Pages. Для теста на телефоне в той же Wi-Fi — запустите `serve.bat`.

## Доступ с любого устройства

### Вариант 1: GitHub Pages (из любой точки, нужен интернет)

После выкладки на GitHub сайт открывается с телефона, планшета и ПК по адресу:
`https://ВАШ_НИК.github.io/computer-club/`

### Вариант 2: Локально в Wi-Fi (тест до выкладки)

1. Дважды кликните `serve.bat` в папке проекта.
2. На телефоне (в той же Wi-Fi) откройте адрес, который покажет скрипт, например: `http://192.168.1.5:8000`

## Локальный запуск

Откройте `index.html` в браузере или запустите любой простой сервер:

```bash
python -m http.server 8000
```

Откройте http://localhost:8000

## Выкладка на GitHub Pages

1. Создайте репозиторий на GitHub (например, `computer-club`).
2. Загрузите содержимое этой папки:

```bash
git init
git add .
git commit -m "Initial commit: GameZone static site"
git branch -M main
git remote add origin https://github.com/ВАШ_НИК/computer-club.git
git push -u origin main
```

3. На GitHub: **Settings → Pages**.
4. В **Source** выберите **Deploy from a branch**.
5. Branch: `main`, folder: **/ (root)**.
6. Сохраните — сайт будет доступен по адресу:
   `https://ВАШ_НИК.github.io/computer-club/`

## Структура

```
computer-club/
├── index.html
├── css/style.css
├── js/main.js
├── manifest.json
├── serve.bat
├── .nojekyll
└── README.md
```
