# Photo Setup Guide for Alkar Al-Khayr Website

## ✅ What's Done

### 1. Mahmud's Photo Added
- ✅ **mahmudafifalkar.jpg** has been added to the website
- ✅ Shows on Homepage hero section
- ✅ Shows on About page
- **Location:** `public/images/mahmud/profile.jpg`

### 2. Project Images Setup
- ✅ Image folders created
- ✅ Placeholder system working (shows mosque/school emojis when images missing)
- ✅ Ready for you to add project photos

---

## 📸 How to Add Project Photos

### Step 1: Extract Photos from PDFs

You have 3 PDF files with project photos:
- `Company-Profile.pdf`
- `HOLYLAND CONSTRUCTION PROJECT ACCOMPLISHMENT.pdf`
- `H1.pdf`

**How to extract:**
1. Open each PDF
2. Take screenshots of project photos
3. Save them as JPG files

### Step 2: Rename and Add Photos

Save your photos with these exact names in `public/images/projects/`:

```
📁 public/images/projects/
├── mosques-nationwide.jpg     (collage or aerial view of mosques)
├── grand-mosque.jpg           (Masjeed Salahiddin)
├── darul-maaref.jpg           (Baguio mosque)
├── tetuan-school.jpg          (School building)
├── tetuan-clinic.jpg          (Optional - clinic)
├── tetuan-dorm.jpg            (Optional - dormitory)
├── tetuan-hall.jpg            (Optional - hall)
├── asia-iligan.jpg            (Iligan school)
├── asia-cotabato.jpg          (Cotabato school)
├── addiya.jpg                 (Addiya school)
└── asia-ipil.jpg              (Ipil school)
```

### Step 3: Test

After adding photos:
1. Refresh the website (http://localhost:3000)
2. Check the Homepage (first 6 projects)
3. Check /projects page (all projects)

---

## 📂 Current Status

| Item | Status | Location |
|------|--------|----------|
| Mahmud's Photo | ✅ Added | Hero & About page |
| Project Photos | ⏳ Pending | Shows placeholders |
| Gallery Photos | ⏳ Pending | Shows placeholders |

---

## 🎨 Photo Specifications

### Mahmud's Photo
- ✅ **Already added!**
- Format: JPG
- Used in: Hero section, About page

### Project Photos
- **Format:** JPG or PNG
- **Size:** 1200 x 800 pixels (landscape)
- **Max File Size:** 2MB each
- **Quality:** High resolution for best display

### Gallery Photos (Optional for now)
Create folders in `public/images/gallery/`:
- `qurban/` - Qurban activity photos
- `ramadan/` - Ramadan activity photos
- `community/` - Community interaction photos
- `children/` - Photos with Muslim children
- `inaugurations/` - Mosque opening ceremonies

---

## 🚀 What Happens Next

When you add a project photo:
1. ✅ Automatic image optimization by Next.js
2. ✅ Responsive sizing for mobile/desktop
3. ✅ Fast loading with lazy loading
4. ✅ Graceful fallback to emoji if image fails

---

## ⚡ Quick Start

1. **Extract 8-10 key project photos from your PDFs**
2. **Rename them according to the list above**
3. **Drop them in:** `D:\AI Projects\alkaralkhayr\public\images\projects\`
4. **Refresh the website** - photos will appear automatically!

---

## 💡 Tips

- Start with the most important projects (Grand Mosque, schools)
- You can add more photos later
- Current emojis (🕌 🏫) look good as placeholders
- Focus on clear, well-lit project photos

---

**Need help?** The website works perfectly with or without project photos. Add them when you're ready!
