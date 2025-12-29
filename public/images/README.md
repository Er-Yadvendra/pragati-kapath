# Image Locations Guide

This document lists all image files expected in the project and their locations.

## Directory Structure

All images should be placed in: `/public/images/`

## Required Images

### 1. Digital ID Section (`components/DigitalID.tsx`)
Place these images in: `/public/images/`

- `rally-1.jpg` - Rally image 1
- `rally-2.jpg` - Rally image 2
- `rally-3.jpg` - Rally image 3
- `development-1.jpg` - Development project image 1
- `development-2.jpg` - Development project image 2
- `development-3.jpg` - Development project image 3

### 2. Legacy Section (`components/LegacySection.tsx`)
Place these images in: `/public/images/`

- `netaji-bw.jpg` - Netaji Subhas Chandra Bose (Black & White)
- `akhilesh-color.jpg` - Akhilesh Yadav (Color)

### 3. Infrastructure Section (`data/infrastructure.ts`)
Place these images in: `/public/images/`

- `agra-lucknow-expressway.jpg` - Agra-Lucknow Expressway
- `lucknow-metro.jpg` - Lucknow Metro
- `ekana-stadium.jpg` - Ekana Stadium
- `it-city-lucknow.jpg` - IT City Lucknow

### 4. About Section (`components/AboutSection.tsx`)
Currently uses placeholder gradients. If you want to add actual images, update the component to use:
- Netaji image (optional)
- Akhilesh image (optional)

## Existing Images

### Current Files
- `/public/bicycle.svg` - Bicycle SVG (already exists)

## Image Optimization Recommendations

For best performance (as per optimization requirements):

1. **Convert all images to WebP format** for better compression
2. **Recommended sizes:**
   - Rally/Development images: 1920x1080px (or similar aspect ratio)
   - Legacy images: 1920x1080px (full screen backgrounds)
   - Infrastructure images: 1920x1080px (hero images)

3. **File naming convention:**
   - Use lowercase with hyphens: `rally-1.webp`, `netaji-bw.webp`
   - Keep original JPG versions as fallback if needed

## Quick Setup

1. Create the images directory:
   ```bash
   mkdir -p public/images
   ```

2. Add all required images to `/public/images/`

3. Update component imports if switching to WebP:
   - Change `.jpg` to `.webp` in the component files
   - Or use Next.js Image component with automatic format detection

## Total Images Required

- **Digital ID**: 6 images
- **Legacy Section**: 2 images
- **Infrastructure**: 4 images
- **Total**: 12 images

---

**Note**: The code currently references `.jpg` files. If you convert to WebP, update the file extensions in:
- `components/DigitalID.tsx` (lines 10-15)
- `components/LegacySection.tsx` (lines 217, 242)
- `data/infrastructure.ts` (lines 32, 51, 70, 89)




