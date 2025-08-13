# Autodesk Forge Viewer React App

A modern React application for viewing 3D CAD models using Autodesk Forge Viewer API. This app allows you to upload and view various CAD file formats including RVT, DWG, NWD, IFC, and many more.

## Features

- 🎯 **3D Model Viewer**: View CAD files in a web browser using Autodesk Forge Viewer
- 📁 **File Upload**: Drag and drop or click to upload CAD files
- 🔄 **Real-time Processing**: Automatic file translation and processing
- 📱 **Responsive Design**: Works on desktop and mobile devices
- 🎨 **Modern UI**: Beautiful, intuitive user interface
- 🔐 **Secure Authentication**: OAuth 2.0 authentication with Autodesk Forge

## Supported File Formats

- **Autodesk**: RVT, DWG, NWD, IPT, IAM, IPJ
- **BIM**: IFC
- **3D Models**: 3DS, OBJ, STL, STEP, IGES, SAT, SAB
- **Other**: DGN, SKP, 3DM, MAX

## Prerequisites

Before running this app, you need:

1. **Node.js** (version 14 or higher)
2. **Autodesk Forge Account** - [Sign up here](https://forge.autodesk.com/)
3. **Forge App Credentials** (Client ID and Client Secret)

## Setup Instructions

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd autodesk-viewer
npm install
```

### 2. Get Autodesk Forge Credentials

1. Go to [Autodesk Forge Developer Portal](https://forge.autodesk.com/)
2. Sign in with your Autodesk account
3. Click "Create App"
4. Fill in the app details:
   - **App Name**: Your app name
   - **Description**: Brief description
   - **Callback URL**: `http://localhost:3000` (for development)
5. Select the following APIs:
   - **Data Management API**
   - **Model Derivative API**
   - **Viewer API**
6. Copy your **Client ID** and **Client Secret**

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```env
REACT_APP_FORGE_CLIENT_ID=your_client_id_here
REACT_APP_FORGE_CLIENT_SECRET=your_client_secret_here
```

**OR** update the values directly in `src/config/forgeConfig.js`:

```javascript
export const FORGE_CONFIG = {
  CLIENT_ID: 'your_client_id_here',
  CLIENT_SECRET: 'your_client_secret_here',
  // ... other config
};
```

### 4. Run the Application

```bash
npm start
```

The app will open at `http://localhost:3000`

## Usage

1. **First Time Setup**: The app will show setup instructions if credentials are not configured
2. **Upload File**: Click the upload area or drag and drop a CAD file
3. **Wait for Processing**: The file will be uploaded and translated automatically
4. **View Model**: Once processing is complete, the 3D model will be displayed
5. **Navigate**: Use mouse controls to rotate, pan, and zoom the model
6. **Upload New**: Click "Upload New File" to view a different model

## Project Structure

```
src/
├── components/
│   ├── ForgeViewer.js      # Main 3D viewer component
│   ├── ForgeViewer.css     # Viewer styles
│   ├── FileUpload.js       # File upload component
│   └── FileUpload.css      # Upload styles
├── services/
│   └── forgeService.js     # Autodesk Forge API service
├── config/
│   └── forgeConfig.js      # Configuration and credentials
├── App.js                  # Main app component
└── App.css                 # App styles
```

## API Endpoints Used

- **Authentication**: `/authentication/v1/authenticate`
- **Data Management**: `/oss/v2/buckets`, `/oss/v2/buckets/{bucket}/objects/{object}`
- **Model Derivative**: `/modelderivative/v2/designdata/job`, `/modelderivative/v2/designdata/{urn}/manifest`

## Troubleshooting

### Common Issues

1. **"Failed to authenticate" error**
   - Check your Client ID and Client Secret
   - Ensure your Forge app has the correct APIs enabled
   - Verify your app is active in the Forge portal

2. **"File translation failed" error**
   - Check if the file format is supported
   - Ensure the file is not corrupted
   - Try with a smaller file first

3. **Viewer not loading**
   - Check browser console for errors
   - Ensure you have a stable internet connection
   - Try refreshing the page

### Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Development

### Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

### Customization

You can customize the viewer by modifying the options in `ForgeViewer.js`:

```javascript
const options = {
  env: 'AutodeskProduction',
  api: 'derivativeV2',
  // Add custom extensions
  extensions: ['Autodesk.DocumentBrowser', 'YourCustomExtension']
};
```

## Deployment

### Environment Variables for Production

Set these environment variables in your production environment:

```env
REACT_APP_FORGE_CLIENT_ID=your_production_client_id
REACT_APP_FORGE_CLIENT_SECRET=your_production_client_secret
```

### Build and Deploy

```bash
npm run build
```

The built files will be in the `build/` directory, ready for deployment.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues related to:
- **Autodesk Forge API**: [Forge Documentation](https://forge.autodesk.com/en/docs/)
- **This Application**: Create an issue in the repository

## Acknowledgments

- [Autodesk Forge Platform](https://forge.autodesk.com/)
- [React](https://reactjs.org/)
- [Create React App](https://create-react-app.dev/)
# Autodesk-Viewer
