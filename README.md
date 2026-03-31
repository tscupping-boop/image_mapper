# image_mapper
make a searchable image. great for sensor maps and wire diagrams. 



# img_meta_web
A pure‑vanilla JavaScript tool for placing searchable labels on diagrams.

No server.  
No Node.js.  
No installs.  
Runs offline in any browser.

---

## ✅ Features

- Load **any PNG/JPG/BMP/TIFF** diagram  
- Click on the image → place a temporary preview marker  
- Enter a label name → auto‑saved in metadata  
- Labels **do not remain visible** on the image  
- Save metadata as a `.meta.json` file  
- Load metadata again later  
- Press **Ctrl+F** to search labels  
- Auto‑zoom + pan to the matching point  
- Pulsing highlight marker  
- Zoom with:
  - Mouse wheel  
  - Zoom‑in/out buttons  
  - Reset button  
- Click‑and‑drag to pan  
- Works entirely offline

---

## ✅ How It Works

### 1. Load an image
Click the **image loader** at the top left and choose any image file.

### 2. Add labels
- Click anywhere on the image  
- A label dialog pops up  
- Type the label (like `PSB12` or `Sensor_07`)  
- Press **Enter**  
- Preview disappears  
- Label is saved in the metadata array

### 3. Save metadata
Click **“Save Metadata”**.  
A file like this will download:
diagram.png.meta.json
### 4. Load metadata
Click **“Load Metadata”**, choose a `.meta.json` file, and:
- All labels load  
- Searching becomes available immediately

### 5. Search for labels
Press **Ctrl + F**  
(or type in the search box and press Enter)

If a label is found:
- Viewer centers on it  
- Auto‑zooms  
- A pulsing red marker appears for 3 seconds

---

## ✅ Metadata File Format

Each `.meta.json` file looks like:

```json
{
  "labels": [
    { "text": "PSA12", "x": 250, "y": 118 },
    { "text": "BSD4", "x": 420, "y": 300 }
  ],
  "imageName": "the_original_image.png"
}

Coordinates are stored in image pixel space, not screen pixels.

✅ Sharing With Coworkers
To share the tool:

Zip the folder:
img-meta-web/


Send it to coworkers
They unzip it
Double‑click index.html
The app runs immediately — no installation required

To share a labeled diagram:

Send the image file and the meta.json file
They load both into the viewer


✅ Future Enhancements (Optional)
You can extend the tool easily with:

Export PNG with visible labels
Multiple images in one session
Editable label list sidebar
Multi-hit search navigation (Next/Previous result)
Undo/redo
Snap‑to‑grid mode
Arrow or polygon annotation types

All can be added without changing architecture.

