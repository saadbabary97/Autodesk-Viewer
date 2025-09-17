import React, { useState } from 'react';
import './FileUpload.css';

const FileUpload = ({ onFileUpload, onUploadComplete }) => {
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

    // Check file size (100MB limit)
    if (file.size > 100 * 1024 * 1024) {
      setError('File size must be less than 100MB');
      return;
    }

    setIsUploading(true);
    setError(null);
    setUploadProgress(0);

    try {
      // Create FormData for file upload
      const formData = new FormData();
      formData.append('file', file);

      // Simulate progress updates
      const progressInterval = setInterval(() => {
        setUploadProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 500);

      // Upload file to backend
      const response = await fetch('http://localhost:8080/api/upload', {
        method: 'POST',
        body: formData,
      });

      clearInterval(progressInterval);
      setUploadProgress(100);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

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
      console.error('Upload error:', error);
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
              <div className="upload-icon">��</div>
              <h3>Upload CAD File</h3>
              <p>Click to select a file or drag and drop</p>
              <p className="supported-formats">
                Supported formats: RVT, DWG, NWD, IFC, 3DS, OBJ, STL, STEP, IGES, SAT, SAB, IPT, IAM, IPJ, DGN, SKP, 3DM, MAX
              </p>
              <p className="file-size-limit">
                Maximum file size: 100MB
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