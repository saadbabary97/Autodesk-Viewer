import React, { Component } from 'react';
import launchViewer from './ViewerFunctions';
import { withRouter } from 'react-router-dom';
import './Viewer.css';

class Viewer extends Component {
    constructor(props) {
        super(props);
        this.state = {
            isLoading: true,
            loadingProgress: 0,
            showHero: true,
            viewerReady: false
        };
    }

    componentDidMount() {
        // Simulate loading progress for better UX
        this.simulateLoading();
        
        // Launch the actual viewer
        var documentId = 'urn:dXJuOmFkc2sub2JqZWN0czpvcy5vYmplY3Q6cmVhY3QtZGF0YS12aWV3ZXIvQnVpbGRpbmdWaWV3LnJ2dA';
        
        // Add a small delay to show the beautiful loading animation
        setTimeout(() => {
            launchViewer('viewerDiv', documentId);
            this.setState({ viewerReady: true });
        }, 2500);
    }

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
        this.props.history.push('/');
    };

    render() {
        const { isLoading, loadingProgress, showHero, viewerReady } = this.state;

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
                            <p className="hero-subtitle">Experience your designs in stunning 3D</p>
                            
                            {isLoading && (
                                <div className="loading-container">
                                    <div className="loading-bar">
                                        <div 
                                            className="loading-progress" 
                                            style={{ width: `${Math.min(loadingProgress, 100)}%` }}
                                        ></div>
                                    </div>
                                    <div className="loading-text">
                                        Loading amazing 3D experience... {Math.round(loadingProgress)}%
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
                                <p>Initializing 3D Viewer...</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Success Notification */}
                {viewerReady && (
                    <div className="success-notification">
                        <div className="notification-content">
                            <span className="notification-icon">✓</span>
                            <span>3D Viewer Ready!</span>
                        </div>
                    </div>
                )}
            </div>
        );
    }
}

export default withRouter(Viewer);