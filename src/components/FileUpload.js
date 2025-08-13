import React, { useState } from 'react';
import './FileUpload.css';

const FileUpload = ({ onFileUpload, onUploadComplete, forgeService }) => {
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [error, setError] = useState(null);

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    // Check file type
    const allowedTypes = [
      '.rvt', '.dwg', '.nwd', '.ifc', '.3ds', '.obj', '.stl', '.step', '.iges',
      '.sat', '.sab', '.ipt', '.iam', '.ipj', '.dgn', '.skp', '.3dm', '.max'
    ];
    
    const fileExtension = file.name.toLowerCase().substring(file.name.lastIndexOf('.'));
    if (!allowedTypes.includes(fileExtension)) {
      setError('Please select a valid CAD file format');
      return;
    }

    setIsUploading(true);
    setError(null);
    setUploadProgress(0);

    try {
      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 500);

      // Upload file to Forge
      const result = await forgeService.uploadFile(file);
      
      clearInterval(progressInterval);
      setUploadProgress(100);

      // Wait a moment to show 100% progress
      setTimeout(() => {
        setIsUploading(false);
        setUploadProgress(0);
        onUploadComplete(result);
      }, 1000);

    } catch (error) {
      setIsUploading(false);
      setUploadProgress(0);
      setError(`Upload failed: ${error.message}`);
    }
  };

  return (
    <div className="file-upload-container">
      <div className="file-upload-box">
        <input
          type="file"
          id="file-input"
          onChange={handleFileChange}
          accept=".rvt,.dwg,.nwd,.ifc,.3ds,.obj,.stl,.step,.iges,.sat,.sab,.ipt,.iam,.ipj,.dgn,.skp,.3dm,.max"
          disabled={isUploading}
          style={{ display: 'none' }}
        />
        
        <label htmlFor="file-input" className="file-upload-label">
          {isUploading ? (
            <div className="upload-progress">
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${uploadProgress}%` }}
                ></div>
              </div>
              <p>Uploading... {uploadProgress}%</p>
            </div>
          ) : (
            <div className="upload-content">
              <div className="upload-icon">📁</div>
              <h3>Upload CAD File</h3>
              <p>Click to select a file or drag and drop</p>
              <p className="supported-formats">
                Supported formats: RVT, DWG, NWD, IFC, 3DS, OBJ, STL, STEP, IGES, SAT, SAB, IPT, IAM, IPJ, DGN, SKP, 3DM, MAX
              </p>
            </div>
          )}
        </label>
      </div>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}
    </div>
  );
};

export default FileUpload;
