# Inventario Completo de Recursos — Páginas Individuales de Desarrollos

Todos los recursos listados a continuación fueron extraídos en orden exacto desde el DOM renderizado en Chrome sobre `https://trusting-moments-439066.framer.app/desarrollos/<slug>`.

## 0. Reconciliación Definitiva de Imágenes y Slides

La diferencia entre el conteo total de `document.images` del informe inicial (`14`, `10`, `58`, `57`, `58`, `70`) y los slides reales (`2`, `1`, `13`, `13`, `13`, `16`) se explica exactamente así:
1. El componente Carrusel/Slideshow de Framer con loop infinito **clona 4 veces** cada secuencia de slides dentro del `<ul>` (`<li>` con `1` imagen por slide).
2. El resto (`5` o `6` `<img>` fuera del `<ul>`) corresponde al logotipo propio del desarrollo, los 2 iconos SVG de las flechas `Previous`/`Next` y las imágenes de las tarjetas recomendadas.
3. **Imágenes mostradas simultáneamente:** `1` slide a ancho completo del contenedor (`~1361px` en desktop `1440px`).

| Desarrollo | `<img>` totales en página | `<img>` fuera del carrusel | `<li>` en `<ul>` (loop ×4) | Slides reales únicos | Imágenes por slide | Visibles simultáneamente | Dots de paginación |
|---|---:|---:|---:|---:|---:|---:|---:|
| **SOLHÁ** | 14 | 6 | 8 | **2** | 1 | 1 | 2 |
| **Salina Oasis** | 10 | 6 | 4 | **1** | 1 | 1 | 0 |
| **Martell** | 58 | 6 | 52 | **13** | 1 | 1 | 13 |
| **Suno** | 57 | 5 | 52 | **13** | 1 | 1 | 13 |
| **Lakuun** | 58 | 6 | 52 | **13** | 1 | 1 | 13 |
| **Monarca** | 70 | 6 | 64 | **16** | 1 | 1 | 16 |

---

## 1. SOLHÁ (`/desarrollos/solha`)
- **Logotipo propio:** `https://framerusercontent.com/images/2y4ZYOCIL5BS0LBAICKTaN0Eyg.png?width=438&height=160` (`286×103` px)
- **Video Hero:** `https://cdn.pixabay.com/video/2021/02/18/65560-515098344.mp4`
- **Poster Hero:** `https://framerusercontent.com/images/ZHIo0bkp4Mmxp1VUTMpOEvVYHc.png?width=1913&height=980`
- **Galería (2 slides en orden):**
  1. `https://framerusercontent.com/images/jGysfHDGrIfYUC5IN7F9pOvI.webp?scale-down-to=2048&width=2714&height=1619`
  2. `https://framerusercontent.com/images/qYuUBICwQLP8JEZBzgucbRFWE.jpg?scale-down-to=2048&width=3877&height=2908`

---

## 2. Salina Oasis (`/desarrollos/salina`)
- **Logotipo propio:** `https://framerusercontent.com/images/iCcpzEwzZ7CjRhU7M978pDYJSKc.png?scale-down-to=512&width=556&height=96` (`401×105` px)
- **Video Hero:** `https://cdn.pixabay.com/video/2016/07/26/4006-176282263_large.mp4`
- **Poster Hero:** `https://framerusercontent.com/images/UTF6UZSqjjncDqtPkMsiqcqBwDo.webp?width=2592&height=1406`
- **Galería (1 imagen):**
  1. `https://framerusercontent.com/images/tHlGXBiAfeclnN3EU4Sr1lbMY.webp?scale-down-to=2048&width=3840&height=2160`

---

## 3. Martell (`/desarrollos/martell`)
- **Logotipo propio:** `https://framerusercontent.com/images/dxD8DUG8CE4W00aGdZAZGg4973g.webp?width=406&height=111` (`325×85` px)
- **Video Hero:** `https://cdn.pixabay.com/video/2023/03/01/152740-803732906_small.mp4`
- **Poster Hero:** *Sin poster definido en Framer (`null`)*
- **Galería (13 slides en orden):**
  1. `https://framerusercontent.com/images/ccC0RmitbNBQge7fwmgr8tLPg7c.webp?scale-down-to=2048&width=3840&height=2160`
  2. `https://framerusercontent.com/images/Bv4L14biyfsTZvm0XdCkIRd4tE.webp?scale-down-to=2048&width=3840&height=2160`
  3. `https://framerusercontent.com/images/7qTKJAJDPZyR1KFPGohoEGVFco.webp?scale-down-to=2048&width=3840&height=2160`
  4. `https://framerusercontent.com/images/aARJg4KByZ03LZwlQKdtdZ7XYXg.webp?scale-down-to=2048&width=3840&height=2160`
  5. `https://framerusercontent.com/images/5J7mUrhZ1BSqVoplucW7kVI20.webp?scale-down-to=2048&width=3840&height=2160`
  6. `https://framerusercontent.com/images/UsjTMAbq3IBC0XIovsAZC3VW9Q.webp?scale-down-to=2048&width=3840&height=2880`
  7. `https://framerusercontent.com/images/wBKxCFLVZDKLvM8EVJ18VoJ5E0.webp?scale-down-to=2048&width=3840&height=2160`
  8. `https://framerusercontent.com/images/2ULWuWpL9aGPfq6PkNX1d4Xc.webp?scale-down-to=2048&width=3840&height=2160`
  9. `https://framerusercontent.com/images/rpcPpnMVx6TWQYQcoMpaA5QEDY.webp?scale-down-to=2048&width=3840&height=2160`
  10. `https://framerusercontent.com/images/9kOMbdetTGo2Waf3DKgyVsX1w.webp?scale-down-to=2048&width=3840&height=2160`
  11. `https://framerusercontent.com/images/JCD5Ne9SNlyOlOMbLyLjF86aQew.webp?scale-down-to=2048&width=3840&height=2160`
  12. `https://framerusercontent.com/images/8vShdAu18eNzrRGENqXVloYC32M.webp?scale-down-to=2048&width=3840&height=2160`
  13. `https://framerusercontent.com/images/sRHNAuSmhuNNYH9CgBCwludyAx0.webp?scale-down-to=2048&width=3840&height=2160`

---

## 4. Suno (`/desarrollos/suno`)
- **Logotipo propio:** `https://framerusercontent.com/images/BpAIoUQqsAAFvEpZAjpWM9HG1fo.png?scale-down-to=512&width=2304&height=737`
- **Video Hero:** `https://cdn.pixabay.com/video/2023/10/22/186115-877653483_small.mp4`
- **Poster Hero:** *Sin poster definido en Framer (`null`)*
- **Galería (13 slides en orden):**
  1. `https://framerusercontent.com/images/wxUfxv0LvjykvOfQBrOWknQsySg.webp?width=1600&height=1200`
  2. `https://framerusercontent.com/images/jcFKdu3Xd4WzUfTeMy9ZFtOTBo.webp?width=1600&height=900`
  3. `https://framerusercontent.com/images/1rXopNHCvC7buUSfGt6C4hwyck.webp?width=1279&height=1600`
  4. `https://framerusercontent.com/images/H20k0Rn9MSVOv3xjXQBoB5FAso.webp?width=1600&height=900`
  5. `https://framerusercontent.com/images/535aj9yRo9tvC1GIkBWOrLpKJ8.webp?width=1600&height=900`
  6. `https://framerusercontent.com/images/dPJGbBuHVVicxYgIFOjP7JA0p8U.webp?width=1600&height=900`
  7. `https://framerusercontent.com/images/PWI1pTpMMU5cFTd9XSpBbA9Xly0.webp?width=1600&height=900`
  8. `https://framerusercontent.com/images/N3Y5l1SVSa1KSzE0PxwpBRxMMQ.webp?width=1600&height=900`
  9. `https://framerusercontent.com/images/5hUcVMOoXgBG5wyoDv3RRkQms4.webp?width=1600&height=900`
  10. `https://framerusercontent.com/images/nHPBbOvErPW92fXfk4Ln3OGNw.webp?width=1600&height=900`
  11. `https://framerusercontent.com/images/u39ef9Kh9Z4HgGgj1iHbQFqo9kY.webp?width=1600&height=900`
  12. `https://framerusercontent.com/images/jSTTP2RRpQbmnQ5eI6Wu7mHHx0.webp?width=1600&height=900`
  13. `https://framerusercontent.com/images/gUD9Ru6m9RTBFbZVne5mT9Q4Ig.webp?width=1600&height=1600`

---

## 5. Lakuun (`/desarrollos/lakuun`)
- **Logotipo propio:** `https://framerusercontent.com/images/wpJYclJKiPHFDdulr8QqL7yfNoI.svg?width=456&height=66`
- **Video Hero:** `https://cdn.pixabay.com/video/2024/12/29/249447_small.mp4`
- **Poster Hero:** `https://framerusercontent.com/images/3Z998kZBkVYk8OUOkqvRsDgBKk.png?width=3588&height=2002`
- **Galería (13 slides en orden):**
  1. `https://framerusercontent.com/images/i8c2JnOSrN6kRN8MYNGybJ6oQs.webp?scale-down-to=2048&width=3508&height=2480`
  2. `https://framerusercontent.com/images/X2dMyG7OEkzYy57qZVXibEWlJu8.webp?scale-down-to=2048&width=3508&height=2480`
  3. `https://framerusercontent.com/images/Peegjob7FG8FYSSeQ3t7tSSpBM.webp?scale-down-to=2048&width=3508&height=2480`
  4. `https://framerusercontent.com/images/cu95REXLrMGud78XOGbFnxOUkU8.webp?scale-down-to=2048&width=3508&height=2480`
  5. `https://framerusercontent.com/images/2d8CW0jajiipZPqX9Xa8dFCDmVY.webp?scale-down-to=2048&width=3508&height=2480`
  6. `https://framerusercontent.com/images/0jh10gvlBmoezXnexEZieYceFKM.webp?scale-down-to=2048&width=3508&height=2480`
  7. `https://framerusercontent.com/images/ncF9Tho9l74bClJ0bXA6W4dV1s.webp?scale-down-to=2048&width=3508&height=2480`
  8. `https://framerusercontent.com/images/fRafd5dhqTxSI8nevtEWerZpk.webp?scale-down-to=2048&width=3508&height=2480`
  9. `https://framerusercontent.com/images/xjikjVZWE0QaLIkWQAuKPXTGo.webp?scale-down-to=2048&width=3508&height=2480`
  10. `https://framerusercontent.com/images/mGYiiZqYv3EUHsnI7haB6tM3I.webp?scale-down-to=2048&width=3508&height=2480`
  11. `https://framerusercontent.com/images/fFIrBWEvoKnb95ydrR2Zf7Kl7rc.webp?scale-down-to=2048&width=3508&height=2480`
  12. `https://framerusercontent.com/images/SutUKBMjGEszlkWaevjQANmPyI.webp?scale-down-to=2048&width=3508&height=2480`
  13. `https://framerusercontent.com/images/xccWz4cGIMiYQX5CAn8G7jlzxs.webp?scale-down-to=2048&width=3508&height=2480`

---

## 6. Monarca (`/desarrollos/monarca`)
- **Logotipo propio:** `https://framerusercontent.com/images/q00JwDrU1MOnXbocBR1QBsKJT2I.svg?width=439&height=170` (`382×100` px)
- **Video Hero:** `https://indomodesarrollos.s3.us-east-2.amazonaws.com/MONARCA_FINAL_2.mp4`
- **Poster Hero:** `https://framerusercontent.com/images/A4bWZsGkyDwV9NGzommTRXEW0.png?width=3470&height=1898`
- **Galería (16 slides en orden):**
  1. `https://framerusercontent.com/images/vYby1ZO2oLwVJlDMsJyftHaj0.webp?scale-down-to=2048&width=4000&height=2250`
  2. `https://framerusercontent.com/images/4PUW5mIl4QW1sDuGibtA2qal3E.webp?scale-down-to=2048&width=4000&height=2250`
  3. `https://framerusercontent.com/images/LZzWUpyhA2MspdSWhMK9X45aSsM.webp?scale-down-to=2048&width=4000&height=2250`
  4. `https://framerusercontent.com/images/7Cv6mDhIl6HNm7KWIPAHXc8ofFg.webp?scale-down-to=2048&width=4000&height=2250`
  5. `https://framerusercontent.com/images/01AGOX45QJgcXFQDdrDev2IxCQ.webp?scale-down-to=2048&width=4000&height=2250`
  6. `https://framerusercontent.com/images/eIZ36N7xyOoZ5STvU0n0hS3Egs.webp?scale-down-to=2048&width=4000&height=2250`
  7. `https://framerusercontent.com/images/1VNUr0L1dhA9diY5qRAUkBkH8.webp?scale-down-to=2048&width=4000&height=2250`
  8. `https://framerusercontent.com/images/d97MjG9j7TlHja995g9MoUJOeeY.webp?scale-down-to=2048&width=4000&height=2250`
  9. `https://framerusercontent.com/images/3qYqE599NiIiNdilg5Aay8yR14.webp?scale-down-to=2048&width=4000&height=2250`
  10. `https://framerusercontent.com/images/Q6VP9dvm1mEvOyXGJ9vptJrhAeI.webp?scale-down-to=2048&width=4000&height=2250`
  11. `https://framerusercontent.com/images/8HUF58fCp4hphnAmEyKbq52GI.webp?scale-down-to=2048&width=4000&height=2250`
  12. `https://framerusercontent.com/images/ekKmK9SgUrG9Il78hMeKqvRi5G4.webp?width=1280&height=720`
  13. `https://framerusercontent.com/images/cZzHwECEHdBoIFdBcydQ8IqAqE.webp?scale-down-to=2048&width=2553&height=945`
  14. `https://framerusercontent.com/images/xQGF1FQxeEu9zivydUqxrlla5Dw.webp?scale-down-to=2048&width=3840&height=2160`
  15. `https://framerusercontent.com/images/Y5L8iwF9MPJrcudDGSuLkBSrspU.webp?scale-down-to=2048&width=3840&height=2160`
  16. `https://framerusercontent.com/images/PijsMIdZP6ASbb2ixEX6Y1BF0.webp?scale-down-to=2048&width=3840&height=2160`

---

## 7. Iconos compartidos de controles de carrusel (Framer)
- Flecha `Previous`: `https://framerusercontent.com/images/6tTbkXggWgQCAJ4DO2QEdXXmgM.svg`
- Flecha `Next`: `https://framerusercontent.com/images/11KSGbIZoRSg4pjdnUoif6MKHI.svg`
