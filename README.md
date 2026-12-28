# Development Steps
1. Run `npm ci` in the project folder if you haven't installed dependencies yet.
2. Run `npm run dev` and keep the terminal open.
3. Open the URL printed by Vite, usually http://localhost:5173/. For VS Code debugging, start Vite before clicking Play.

`npm run build` creates the production files in `dist` without starting a server.

# To Add a New State
1. Update src > states.ts (to turn state green on the map)
2. Add new json node within scr > stateDetails.ts
3. Crop image for title and place it in public\photos folder
4. Capture google map image and place it in public\photos folder

# To Deploy Updates
1. In Terminal type "npm run build"
2. Copy the "C:\Workspace\HighPoints\dist" folder to the HighPoints folder in the Azure VM

## Photos:
1. Download to local computer
2. Convert HEIC to JPG (https://heic2jpg.com/)
3. Copy to vanornys.com/highpoint-photos
4. Use imagekit.io to resize pics on the fly (https://ik.imagekit.io/rbkdvjmbzh/)

## Website:
https://highpoints.vanornys.com/
