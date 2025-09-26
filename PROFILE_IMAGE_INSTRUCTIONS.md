# How to Change Profile Image

## Quick Steps:

1. **Add your image to the assets folder:**
   - Go to: `src/assets/`
   - Add your image file and name it `profile.jpg`
   - Supported formats: `.jpg`, `.jpeg`, `.png`, `.gif`, `.webp`

2. **That's it!** The image will automatically appear on:
   - Home page (main profile card)
   - About page (profile section)

## Image Requirements:

- **Recommended size:** 400x400 pixels or larger
- **Format:** JPG, PNG, or WebP
- **File name:** Must be exactly `profile.jpg`
- **Aspect ratio:** Square (1:1) works best

## Fallback:

If the image file is not found or fails to load, the website will automatically show a mock avatar instead.

## To change the image:

1. Replace the `profile.jpg` file in `src/assets/` with your new image
2. Make sure to keep the same filename: `profile.jpg`
3. Refresh your browser to see the changes

## Example:

```
src/assets/
├── react.svg
└── profile.jpg  ← Your profile image goes here
```

The image will be automatically cropped to fit the circular profile frames and maintain the blue border design.
