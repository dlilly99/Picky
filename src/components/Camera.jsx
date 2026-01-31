import { useEffect } from 'react'
import './Camera.css'

function Camera({ videoRef, canvasRef, onCapture, onReset, onDownload, photoCount, canDownload }) {
  useEffect(() => {
    // Request camera access
    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            width: { ideal: 1280 },
            height: { ideal: 720 }
          }
        })
        if (videoRef.current) {
          videoRef.current.srcObject = stream
        }
      } catch (err) {
        console.error('Error accessing camera:', err)
        alert('Could not access camera. Please ensure you have granted camera permissions.')
      }
    }

    startCamera()

    // Cleanup function to stop camera when component unmounts
    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        const tracks = videoRef.current.srcObject.getTracks()
        tracks.forEach(track => track.stop())
      }
    }
  }, [videoRef])

  return (
    <div className="camera-section">
      <video ref={videoRef} autoPlay playsInline></video>
      <canvas ref={canvasRef} style={{ display: 'none' }}></canvas>

      <div className="controls">
        <button
          id="capture-btn"
          onClick={onCapture}
          disabled={photoCount >= 3}
        >
          Take Photo ({photoCount}/3)
        </button>
        <button id="reset-btn" onClick={onReset}>
          Reset
        </button>
        <button
          id="download-btn"
          onClick={onDownload}
          disabled={!canDownload}
        >
          Download Strip
        </button>
      </div>
    </div>
  )
}

export default Camera
