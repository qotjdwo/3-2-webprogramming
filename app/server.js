// app/server.js (Controller의 시작점)
const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// View 폴더를 정적 파일로 설정 (HTML/CSS/JS 로드)
app.use(express.static(path.join(__dirname, '../views')));

// 기본 라우트 설정 (루트 경로 접근 시 index.html 제공)
app.get('/', (req, res) => {
    // index.html을 응답
    res.sendFile(path.join(__dirname, '../views/index.html'));
});

// 서버 시작
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});