# Setup Instructions: Sketchfab Mountain Bike Model

## Step 1: Download the Model

1. Go to: https://sketchfab.com/3d-models/mountain-bike-1d9270f82a34460e928709bbf7709d56
2. Click the **"Download 3D Model"** button (you may need to log in)
3. Select **"glTF Binary (.glb)"** format (recommended) or **"Original Format"**
4. Save the downloaded file

## Step 2: Place the File

1. Rename the downloaded file to: `bicycle.glb`
2. Place it in: `/public/models/bicycle.glb`

   ```
   public/
   └── models/
       └── bicycle.glb  ← Place your file here
   ```

## Step 3: Switch to GLTF Component

Open `components/BicycleScene.tsx` and change:

```tsx
// FROM:
import Bicycle from './canvas/models/Bicycle';

// TO:
import Bicycle from './canvas/models/BicycleGLTF';
```

## Step 4: Test

1. Restart your dev server: `npm run dev`
2. The model should load automatically
3. If you see errors, check the browser console

## Model Details

- **Triangles:** 409.3k (high detail)
- **Vertices:** 231.8k
- **License:** CC Attribution (Creative Commons Attribution)
- **Creator:** Niilo Poutanen

## Troubleshooting

### Model Not Loading?
- Check that the file is at `/public/models/bicycle.glb`
- Verify the file name is exactly `bicycle.glb` (case-sensitive)
- Check browser console for errors
- Make sure the file format is `.glb` (not `.gltf` or other formats)

### Model Too Large?
- The model is high-detail (409k triangles)
- If performance is slow, consider:
  - Using a lower LOD (Level of Detail) version
  - Compressing the model
  - Using a different, lower-poly model

### Wrong Scale or Position?
- Adjust the `scale` and `position` in `BicycleGLTF.tsx`:
  ```tsx
  <group ref={group} scale={1.5} position={[0, -0.4, 0]}>
  ```

### Wheels Not Spinning?
- The component tries to auto-detect wheels by name
- If wheels don't spin, you may need to manually find them in the model
- Check the model structure in Blender or a 3D viewer
- Update the wheel detection logic in `BicycleGLTF.tsx`

## Alternative: Use Different Model

If you want to use a different model:
1. Place it in `/public/models/` with any name
2. Update the path in `BicycleGLTF.tsx`:
   ```tsx
   const { scene } = useGLTF("/models/your-model-name.glb");
   ```











