# ปล่อยใจ · Pai Jai

ปล่อยใจเป็นเว็บแอปสำหรับพักใจและผ่อนคลายก่อนนอน ฝึกหายใจ สำรวจสิ่งรอบตัวผ่าน 5 สัมผัส ปล่อยความคิดไปกับใบไม้ สแกนร่างกาย หรือทบทวน 3 เรื่องดี ๆ ของวัน ทุกกิจกรรมทำได้ตามจังหวะของตัวเอง

Pai Jai is a mobile-friendly mindfulness and sleep app. Take a quiet moment with guided breathing, five-senses grounding, letting thoughts float by, a body scan, or reflecting on three good things.

## ฟีเจอร์ · Features

- คำแนะนำบนจอภาษาไทย อังกฤษ และจีน พร้อมเสียงบรรยายภาษาไทยและอังกฤษ  
  On-screen instructions in Thai, English, and Chinese, with Thai and English narration.
- สัญญาณหายใจแบบข้อความและตัวนับถอยหลัง พร้อมตัวเลือกสั่นบนอุปกรณ์ที่รองรับ  
  Text cues, a breathing countdown, and optional vibration on supported devices.
- เสียงธรรมชาติ 7 แบบ ผสมกับ White, Pink หรือ Brown Noise ได้ พร้อมตั้งเวลาปิด  
  Seven nature sounds with optional white, pink, or brown noise and a sleep timer.
- ติดตั้งเป็น PWA ได้ และใช้งานออฟไลน์หลังเปิดผ่าน HTTPS และโหลดไฟล์ครบในครั้งแรก  
  Installable as a PWA, with offline use after the first successful load over HTTPS.

## เผยแพร่บน GitHub Pages · Deploy to GitHub Pages

1. แตกไฟล์ ZIP แล้วอัปโหลดไฟล์และโฟลเดอร์ทั้งหมดข้างในไปยังรากของ repository บน branch `main` ให้ `index.html` และ `sw.js` อยู่ชั้นนอกสุด  
   Extract the ZIP and upload its contents to the root of the repository on `main`. Keep `index.html` and `sw.js` at the top level.
2. ไปที่ **Settings → Pages** แล้วเลือก **Deploy from a branch**, **main**, **/(root)** และกด **Save**  
   Open **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save.
3. เมื่อเผยแพร่สำเร็จ เปิด URL ที่ GitHub แสดงในหน้า **Pages**  
   Once deployment completes, open the URL shown in **Pages**.

[คู่มือ GitHub Pages · GitHub Docs](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## เปิดบนมือถือ · Install on mobile

- **iPhone (Safari)** · เปิดเมนูแชร์ แล้วเลือก **เพิ่มไปยังหน้าจอโฮม** (Add to Home Screen)
- **Android (Chrome)** · เปิดเมนู ⋮ แล้วเลือก **ติดตั้งแอป** หรือ **เพิ่มไปยังหน้าจอหลัก** ตามที่เบราว์เซอร์แสดง

## โครงสร้างไฟล์ · Project structure

| ไฟล์หรือโฟลเดอร์ | หน้าที่ |
| --- | --- |
| `index.html` | ตัวแอปและ UI / App and interface |
| `manifest.webmanifest` | ข้อมูลการติดตั้ง PWA / PWA metadata |
| `sw.js` | แคชสำหรับใช้งานออฟไลน์ / Offline cache |
| `audio/`, `images/`, `icons/` | เสียง ภาพฉาก และไอคอน / Audio, backgrounds, and icons |
| `vendor/` | ไลบรารี Three.js สำหรับฉาก 3D / Three.js library for the 3D scenes |

เมื่อแก้แอปหรือเปลี่ยนสื่อ ให้เพิ่มเวอร์ชัน `CACHE` ใน `sw.js` ก่อนเผยแพร่ เพื่อให้เบราว์เซอร์โหลดไฟล์ชุดใหม่  
After changing the app or its assets, bump `CACHE` in `sw.js` before publishing so browsers pick up the new files.
