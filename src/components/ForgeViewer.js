import React, { useEffect, useRef } from 'react';
import './ForgeViewer.css';

const ForgeViewer = ({ urn, accessToken }) => {
  const viewerRef = useRef(null);
  const viewerContainerRef = useRef(null);

  useEffect(() => {
    // Check if Autodesk viewer is loaded
    if (typeof Autodesk === 'undefined') {
      console.error('Autodesk Viewer not loaded');
      return;
    }

    // Initialize the viewer
    const initViewer = () => {
      const options = {
        env: 'AutodeskProduction',
        api: 'derivativeV2',
        getAccessToken: (onGetAccessToken) => {
          if (accessToken) {
            onGetAccessToken(accessToken, 3600);
          } else {
            console.error('No access token provided');
          }
        }
      };

      Autodesk.Viewing.Initializer(options, () => {
        const viewer = new Autodesk.Viewing.GuiViewer3D(viewerContainerRef.current, {
          extensions: ['Autodesk.DocumentBrowser']
        });

        viewerRef.current = viewer;

        // Load the document
        if (urn) {
          Autodesk.Viewing.Document.load(
            `urn:${urn}`,
            (doc) => {
              const defaultModel = doc.getRoot().getDefaultGeometry();
              viewer.loadDocumentNode(doc, defaultModel);
            },
            (error) => {
              console.error('Error loading document:', error);
            }
          );
        }

        viewer.start();
      });
    };

    // Wait for Autodesk viewer to be available
    if (window.Autodesk) {
      initViewer();
    } else {
      // Poll for Autodesk viewer
      const checkAutodesk = setInterval(() => {
        if (window.Autodesk) {
          clearInterval(checkAutodesk);
          initViewer();
        }
      }, 100);
    }

    // Cleanup
    return () => {
      if (viewerRef.current) {
        viewerRef.current.finish();
      }
    };
  }, [urn, accessToken]);

  return (
    <div className="forge-viewer-container">
      <div ref={viewerContainerRef} className="forge-viewer" />
    </div>
  );
};

export default ForgeViewer;
