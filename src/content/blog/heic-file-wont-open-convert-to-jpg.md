---
title: "HEIC File Won't Open? Convert iPhone Photos to JPG"
description: "Windows shows a blank thumbnail or an upload form rejects your .heic photo. Here is why, and how to convert HEIC to JPG in your browser without uploading."
date: 2026-12-29
cover: "/blog/heic-file-wont-open-convert-to-jpg.svg"
coverAlt: "An iPhone HEIC photo being converted into a JPG file that opens anywhere"
tags: ["heic to jpg", "heic file won't open", "iphone photos", "convert heic"]
locale: "en"
urlSlug: "heic-file-wont-open-convert-to-jpg"
---

You copy photos from an iPhone to a Windows PC and half of them are grey boxes. Double-click one and Photos says it cannot open the file, or an upload form rejects it with "only JPG and PNG allowed". The photo is not damaged. It is a HEIC file, and the thing you are opening it with simply does not speak that format yet.

The quick fix is to convert the photo to JPG, the format everything understands. The [Image to JPG Converter](/convert/image-to-jpg/) decodes HEIC files inside your browser and saves JPG copies, so family photos and ID scans never get uploaded to a conversion server. Below is why this happens, how to convert a single photo or a whole folder, and how to stop your iPhone from creating the problem again.

## Why HEIC files won't open on Windows

Since the iPhone 7 era, iPhones have saved photos as HEIC by default when the camera format is set to "High Efficiency". HEIC squeezes a photo into roughly half the space of a JPG at similar quality, which is great for phone storage. The catch is compatibility: HEIC is built on the HEVC video codec, and Windows does not include everything needed to decode it out of the box.

That is why the same photo looks fine on the iPhone, opens instantly on a Mac, and fails on Windows. Depending on your Windows version and what is installed, you may see blank thumbnails in File Explorer, an error in the Photos app, or a prompt to buy a codec from the Microsoft Store. Upload forms, older Android phones, printing kiosks and plenty of office software have the same gap — they were built around JPG and never learned HEIC.

One thing that does not work: renaming `IMG_2041.HEIC` to `IMG_2041.jpg`. That only changes the label, not the data inside, so the file still will not open and some forms will reject it as corrupt. The photo has to be decoded and re-saved as a real JPG.

## Convert HEIC to JPG in your browser

1. Open the [Image to JPG Converter](/convert/image-to-jpg/) and choose **Add Files**, or drag the HEIC photos onto the page. You can add a batch at once instead of converting one by one.
2. Leave the quality at 92 unless you have a reason to change it. At that setting the JPG looks the same as the original in normal viewing and printing; the difference only shows up if you zoom in and compare pixels side by side.
3. Convert, then download each JPG or use **Download all** for the batch. Files keep their original names with a `.jpg` ending, so `IMG_2041.HEIC` becomes `IMG_2041.jpg` and your sorting stays intact.
4. Open one of the JPGs to confirm it displays, then send or upload the JPG copies. Keep the HEIC originals where they are — they are your smaller, higher-quality masters.

The first HEIC conversion takes a few extra seconds because the browser loads a HEIC decoder (about 1.3 MB) and then reuses it for the rest of the batch. After that, each photo typically converts in a second or two on a computer. A very large batch is limited by your device's memory rather than by any upload queue, so if you are converting hundreds of photos, do them in groups of a few dozen.

Because the decoding happens on your own device, this also works on a locked-down work or school PC where you cannot install codec packs or desktop converters — you only need a browser.

## What changes when you convert (and what does not)

- **The JPG will usually be bigger.** HEIC is simply more efficient than JPG, so a 1.8 MB HEIC commonly becomes a 3–4 MB JPG at quality 92. That is normal and not a sign something went wrong. If a form caps file size, convert first, then run the JPG through the [Image Compressor](/image-compressor/); our guide to [compressing an image to 100 KB](/blog/compress-image-to-100kb-for-upload-forms/) covers the settings.
- **Quality loss is tiny but real.** Both HEIC and JPG are lossy formats, so converting discards a small amount of detail. Convert once from the original HEIC and keep that JPG; repeatedly re-saving a JPG as a JPG compounds the loss.
- **Metadata does not come across.** The date, GPS location and camera details stored in the HEIC are not copied into the JPG the converter produces. For sharing that is often a bonus — it is the same privacy benefit described in our guide to [removing EXIF location data](/blog/remove-exif-location-data-before-sharing-photos/) — but it means the JPG will sort by file date rather than capture date in some photo apps. Keep the HEIC original if the capture record matters.
- **Live Photos become stills.** The short motion clip and depth data in a Live Photo are not carried into a JPG; you get the still frame. Again, the original on the phone keeps everything.
- **Dimensions stay the same.** A 4032 × 3024 photo converts to a 4032 × 3024 JPG. Nothing is resized unless you resize it yourself afterwards.

## If you would rather teach Windows to open HEIC

Converting is the right answer when the photo has to go to someone else or into a form. If the photos are staying on your own PC, you can instead install Microsoft's HEIF Image Extensions from the Microsoft Store (free), which lets File Explorer show thumbnails and the Photos app open HEIC files. Some photos also need the HEVC Video Extensions, which Microsoft sells for a small fee and many PC makers preinstall. Once both are in place, Paint can open a HEIC and save a copy via **File > Save as > JPEG picture**, though only one photo at a time.

On a Mac none of this is needed: Preview and Photos open HEIC natively, and Preview's **File > Export** with format set to JPEG saves a JPG copy.

## Stop the problem at the source

Two iPhone settings decide what reaches your computer:

- **Settings > Photos > Transfer to Mac or PC: Automatic.** When you copy photos over a USB cable, the iPhone converts them to JPG on the way over, while the phone keeps the space-saving HEIC originals. This is the best default for most people. "Keep Originals" copies the HEIC files unchanged.
- **Settings > Camera > Formats: Most Compatible.** New photos are taken as JPG from the start. Everything opens everywhere, but photos take roughly twice the storage on the phone, so only choose this if you constantly share originals with Windows users.

Note that cloud and messaging routes behave differently again: some chat apps convert to JPG when you send a photo, while "send as file" or "original quality" options deliver the HEIC untouched — which is exactly how a relative ends up with a file their PC cannot open.

## Frequently asked questions

### Is HEIC better than JPG?

For storage, yes: similar quality at about half the file size, plus support for depth and Live Photo data. For compatibility, no: JPG opens on essentially every device, app and website ever made. Keep HEIC on the phone, convert copies to JPG when you share or upload.

### Can I convert HEIC to JPG without losing quality?

Not literally — JPG compression always discards something — but at quality 92 the result is visually indistinguishable from the original for viewing and printing. If you need a pixel-exact copy for editing, convert to PNG instead; just expect a much larger file.

### Why is my converted JPG larger than the HEIC?

Because HEVC-based HEIC compresses far more efficiently than JPEG. A JPG two times the size of the HEIC is typical at high quality. Lower the quality to around 85, or resize the longest side to 2048 pixels for email and web use, if size matters more than maximum detail.

### The converter says a file could not be loaded. What now?

A few HEIF variants from non-Apple cameras, and very high-resolution photos on a phone browser with limited memory, can fail to decode. Try that file on a computer, convert it in a smaller batch, or open it in the iPhone Photos app and share it as a JPG from there.

### Should I delete the HEIC files after converting?

No. The HEIC is the original with the most detail, the capture date and location, and any Live Photo motion. Treat the JPG as the shareable copy and the HEIC as the master you keep.
