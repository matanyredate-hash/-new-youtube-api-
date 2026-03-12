const express = require('express');
const ytdl = require('ytdl-core');
const app = express();

// הגדרת פורמט האודיו ש-IVR2 בד"כ אוהבת
const PORT = process.env.PORT || 3000;

app.get('/play', async (req, res) => {
    const videoId = req.query.id; // ה-ID של הסרטון (למשל dQw4w9WgXcQ)

    if (!videoId) {
        return res.status(400).send("No video ID provided");
    }

    const url = `https://www.youtube.com/watch?v=${videoId}`;

    try {
        console.log(`מנסה להזרים אודיו עבור: ${url}`);
        
        // הגדרת Header כדי שה-IVR יבין שמדובר בקובץ סאונד
        res.setHeader('Content-Type', 'audio/mpeg');

        // הזרמת האודיו ישירות מיוטיוב ללקוח (ה-IVR)
        // ... הקוד הקודם שלך ...

app.get('/play', async (req, res) => {
    try {
        const videoId = req.query.id;
        const youtubeUrl = `https://www.youtube.com/watch?v=${videoId}`;
        res.setHeader('Content-Type', 'audio/mpeg');
        ytdl(youtubeUrl, { filter: 'audioonly', quality: 'highestaudio' }).pipe(res);
    } catch (error) {
        console.error(error);
        res.status(500).send("Error");
    } // סוגר של ה-catch
}); // סוגר של ה-app.get

app.listen(process.env.PORT || 3000, () => {
    console.log("Server is running!");
});
        ytdl(url, { 
            filter: 'audioonly', 
            quality: 'highestaudio',
            highWaterMark: 1 << 25 // זיכרון זמני גדול יותר למניעת תקיעות
        }).pipe(res);

    } catch (error) {
        console.error("שגיאה בהזרמת השיר:", error);
