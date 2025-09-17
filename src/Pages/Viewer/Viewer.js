import React, { Component } from 'react';
import { useLocation } from 'react-router-dom';
import launchViewer from './ViewerFunctions';
import { useNavigate } from 'react-router-dom';
import './Viewer.css';

class Viewer extends Component {
    constructor(props) {
        super(props);
        this.state = {
            isLoading: true,
            loadingProgress: 0,
            showHero: true,
            viewerReady: false,
            uploadedFile: null
        };
    }

    componentDidMount() {
        // Check if there's an uploaded file from navigation state
        const location = this.props.location;
        if (location && location.state && location.state.uploadedFile) {
            console.log('Uploaded file found:', location.state.uploadedFile);
            this.setState({ uploadedFile: location.state.uploadedFile }, () => {
                // Launch viewer after state is updated
                this.launchViewerWithDocument();
            });
        } else {
            console.log('No uploaded file, using default model');
            // Launch the viewer with default document
            this.launchViewerWithDocument();
        }

        // Simulate loading progress for better UX
        this.simulateLoading();
    }

    launchViewerWithDocument = () => {
        const { uploadedFile } = this.state;
        
        // Use uploaded file URN if available, otherwise use default
        var documentId = uploadedFile ? uploadedFile.urn : 'urn:dXJuOmFkc2sub2JqZWN0czpvcy5vYmplY3Q6dmlld2VyLWZvcmdlL0Z1dHVyaXN0aWMlMjBCdWlsZGluZy5ydnQ';
        
        console.log('Launching viewer with document ID:', documentId);
        console.log('Is uploaded file?', !!uploadedFile);
        
        // Add a small delay to show the beautiful loading animation
        setTimeout(() => {
            launchViewer('viewerDiv', documentId);
            this.setState({ viewerReady: true });
        }, 2500);
    };

    simulateLoading() {
        const interval = setInterval(() => {
            this.setState(prevState => {
                if (prevState.loadingProgress >= 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        this.setState({ isLoading: false, showHero: false });
                    }, 500);
                    return prevState;
                }
                return { loadingProgress: prevState.loadingProgress + Math.random() * 15 };
            });
        }, 200);
    }

    goBack = () => {
        this.props.navigate('/');
    };

    render() {
        const { isLoading, loadingProgress, showHero, viewerReady, uploadedFile } = this.state;

        return (
            <div className="viewer-container">
                {/* Hero Section - Shows when first loading */}
                {showHero && (
                    <div className={`hero-section ${isLoading ? 'fade-in' : 'fade-out'}`}>
                        <div className="hero-content">
                            <div className="hero-logo">
                                <div className="logo-circle">
                                    <div className="logo-inner">
                                        <span className="logo-text">3D</span>
                                    </div>
                                </div>
                            </div>
                            <h1 className="hero-title">
                                <span className="title-line">Autodesk</span>
                                <span className="title-line">Viewer</span>
                            </h1>
                            <p className="hero-subtitle">
                                {uploadedFile ? 'Loading your uploaded model...' : 'Experience your designs in stunning 3D'}
                            </p>
                            
                            {isLoading && (
                                <div className="loading-container">
                                    <div className="loading-bar">
                                        <div 
                                            className="loading-progress" 
                                            style={{ width: `${Math.min(loadingProgress, 100)}%` }}
                                        ></div>
                                    </div>
                                    <div className="loading-text">
                                        {uploadedFile ? 'Processing your file...' : 'Loading amazing 3D experience...'} {Math.round(loadingProgress)}%
                                    </div>
                                </div>
                            )}
                        </div>
                        
                        <div className="hero-background">
                            <div className="floating-shapes">
                                <div className="shape shape-1"></div>
                                <div className="shape shape-2"></div>
                                <div className="shape shape-3"></div>
                                <div className="shape shape-4"></div>
                                <div className="shape shape-5"></div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Viewer Container */}
                <div className={`viewer-wrapper ${viewerReady ? 'viewer-ready' : ''}`}>
                    <div className="viewer-header">
                        <div className="viewer-header-left">
                            <button className="back-button" onClick={this.goBack} title="Back to Home">
                                <span className="back-icon">←</span>
                                <span className="back-text">Back to Home</span>
                            </button>
                            {uploadedFile && (
                                <div className="uploaded-file-info">
                                    <span className="file-icon">��</span>
                                    <span className="file-name">Your Uploaded Model</span>
                                </div>
                            )}
                        </div>
                        <div className="viewer-controls">
                            <div className="control-group">
                                <button className="control-btn" title="Reset View">
                                    <span className="control-icon">⟲</span>
                                </button>
                                <button className="control-btn" title="Fullscreen">
                                    <span className="control-icon">⛶</span>
                                </button>
                            </div>
                        </div>
                    </div>
                    
                    <div 
                        className={`viewer-content ${viewerReady ? 'loaded' : ''}`} 
                        id="viewerDiv"
                    >
                        {!viewerReady && (
                            <div className="viewer-loading">
                                <div className="spinner"></div>
                                <p>{uploadedFile ? 'Initializing your model...' : 'Initializing 3D Viewer...'}</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Success Notification */}
                {viewerReady && (
                    <div className="success-notification">
                        <div className="notification-content">
                            <span className="notification-icon">✓</span>
                            <span>{uploadedFile ? 'Your Model Ready!' : '3D Viewer Ready!'}</span>
                        </div>
                    </div>
                )}
            </div>
        );
    }
}

// Wrapper component to use useNavigate and useLocation hooks
function ViewerWrapper() {
    const navigate = useNavigate();
    const location = useLocation();
    return <Viewer navigate={navigate} location={location} />;
}

export default ViewerWrapper;