# How to add and change photos on the website

**Jagannath Tours & Travels** — guide for the website owner

You don't need any software and you don't need to touch any code.
You **upload photos into the right folder on GitHub**, and the website updates itself in about 3 minutes.

---

## Before you start (one time)

1. Open **https://github.com/PoojaSolanki14/jagannath-tours**
2. Sign in to GitHub (top right, **Sign in**) with the account that owns the website.
3. Save this page as a bookmark.

> On a phone: open the link in Chrome, tap **⋮ → Desktop site**. The upload buttons are easier to find that way.

---

## Where each photo goes

All photos live inside the folder **`public / images`**. Click `public`, then `images`, and you will see these folders:

| I want to show a photo on… | Open this folder | Notes |
|---|---|---|
| A **vehicle** (card + vehicle page) | `vehicles` → the vehicle's folder | You can add several photos. The **first one (by name) is the main photo**. |
| A **tour package** | `packages` → the package's folder | One photo is enough. |
| The **big photo at the top of the homepage** | `hero` | One wide photo, at least 1600 pixels wide, with the vehicle on the **right** side (the heading sits on the left). |
| The **homepage places** | `destinations` | Name each file exactly as in the list below. |
| The **Gallery** page | `gallery` → `fleet`, `destinations`, `team` or `trips` | Add as many as you like. |
| The **About Us** page | `about` | One photo of your team, office or vehicles. |
| The **logo** | `images` (top level) | File must be named `logo.png` |
| The **welcome banner** (homepage, About section) | `images` (top level) | File must be named `banner.jpg`. A photo in `about` takes its place. |

Until you upload a photo, the website shows a drawing in its place. Your photo replaces the drawing automatically.

### Vehicle folders
| Folder name | Vehicle |
|---|---|
| `tempo-traveller-12-seater` | Tempo Traveller (12 Seater) |
| `tempo-traveller-17-seater` | Tempo Traveller (17 Seater) |
| `tempo-traveller-20-seater` | Tempo Traveller (20 Seater) |
| `tempo-traveller-25-seater` | Tempo Traveller (25 Seater) |
| `urbania-12-seater` | Force Urbania (12 Seater) |
| `innova-crysta` | Toyota Innova Crysta |
| `maruti-ertiga` | Maruti Suzuki Ertiga |
| `kia-7-seater` | Kia Sorento (7 Seater) |
| `toyota-glanza` | Toyota Glanza |

### Package folders
| Folder name | Package |
|---|---|
| `dwarka-darshan-1-day` | Dwarka Darshan — 1 Day |
| `dwarka-somnath-3-days` | Dwarka & Somnath — 3 Days |
| `dwarka-shivrajpur-2-days` | Dwarka & Shivrajpur Beach — 2 Days |
| `saurashtra-pilgrimage-5-days` | Saurashtra Pilgrimage — 5 Days |

### Homepage place names (folder `destinations`)
Rename your photo to **exactly** one of these before uploading:

`bet-dwarka.jpg` · `nageshwar-jyotirlinga.jpg` · `shivrajpur-beach.jpg` · `somnath.jpg` · `porbandar.jpg`

---

## ➕ Add a photo

1. Open https://github.com/PoojaSolanki14/jagannath-tours and click your way to the right folder (see the table above).
   *Example:* `public` → `images` → `vehicles` → `urbania-12-seater`
2. Click **Add file** (top right) → **Upload files**.
3. Drag your photos into the box, or click **choose your files**.
4. Scroll down and click the green **Commit changes** button.
5. Wait about **3 minutes**, then open the website and refresh. Your photo is there. ✅

---

## 🔁 Change (replace) a photo

**Easiest way:** upload the new photo with **exactly the same file name** as the old one. It replaces the old photo automatically.

**Or:** delete the old photo (below), then add the new one.

## ❌ Remove a photo

1. Open the folder and click the photo's name.
2. Click **⋯** (three dots, top right) → **Delete file**.
3. Click **Commit changes**.

---

## 🔢 Choose the order of photos

Photos are shown in name order. Put a number at the start of each name:

`01-front.jpg`, `02-inside-seats.jpg`, `03-luggage-space.jpg`

For vehicles, the photo starting with **01** becomes the main photo on the card.

## 🏷️ The file name becomes the caption

`02-inside-seats.jpg` shows as **"Inside seats"** (the number is hidden). Use simple words separated by `-`.

---

## 📸 Photo tips

- **Format:** JPG or PNG. (WEBP also works.)
- **iPhone users:** iPhone photos are often **HEIC**, which does **not** work. On the iPhone go to *Settings → Camera → Formats → Most Compatible* before taking photos, or send the photo to yourself on WhatsApp and save it again (it becomes JPG).
- **Shape:** take photos **sideways (landscape)**. Vehicle and package photos are shown wide.
- **Size:** anything up to about **5 MB** is fine. The website shrinks photos automatically so pages stay fast.
- **Logo:** a square PNG with a transparent background.
- **Banner:** a wide image, about 3 times wider than it is tall (like the current one).
- Use **real photos** of your own vehicles and trips. Ask customers before posting photos that show their faces.

---

## 😕 Photo not showing?

| Problem | What to do |
|---|---|
| Just uploaded | Wait 3–5 minutes and refresh the page (on a phone, pull down to refresh). |
| Still not showing | Check you used the right folder. Folder names must match the tables above exactly. |
| Homepage place photo not showing | Check the file name is exactly as listed (lowercase, with `-`). |
| Photo looks sideways | Rotate it on your phone, save it, and upload it again with the same name. |
| Error on the website | On Netlify, open **Deploys**. A red "Failed" means something went wrong. Send a screenshot to your developer. |

---

## ⚠️ Please don't

- Don't delete or rename the folders themselves, or the `README.txt` files inside them.
- Don't change files outside `public/images` unless your developer asks you to.
- **Never upload passwords, API keys or bank details** to GitHub. Anyone may be able to see them.

---

*Changing text, prices, phone number or WhatsApp number is not covered here. Ask your developer, or see `README.md`.*
