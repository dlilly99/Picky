import { useState, useRef, useCallback } from 'react'
import Camera from './components/Camera'
import PhotoStrip from './components/PhotoStrip'
import TemplateSelector from './components/TemplateSelector'
import './App.css'

function App() {
  const [photos, setPhotos] = useState([])
  const [template, setTemplate] = useState('classic')
  const videoRef = useRef(null)
  const canvasRef = useRef(null)

  const capturePhoto = useCallback(() => {
    if (photos.length >= 3) return

    const video = videoRef.current
    const canvas = canvasRef.current

    if (video && canvas) {
      const context = canvas.getContext('2d')
      canvas.width = video.videoWidth
      canvas.height = video.videoHeight
      context.drawImage(video, 0, 0)

      const photoDataUrl = canvas.toDataURL('image/png')
      setPhotos(prev => [...prev, photoDataUrl])
    }
  }, [photos.length])

  const resetPhotos = useCallback(() => {
    setPhotos([])
  }, [])

  const downloadStrip = useCallback(() => {
    const stripElement = document.getElementById('photo-strip')
    if (!stripElement) return

    // Create a new canvas for the final strip
    const finalCanvas = document.createElement('canvas')
    const ctx = finalCanvas.getContext('2d')

    // Set dimensions based on template
    const stripWidth = 400
    const stripHeight = 1200
    finalCanvas.width = stripWidth
    finalCanvas.height = stripHeight

    // Set background based on template
    const backgrounds = {
      classic: '#f0f0f0',
      modern: '#ffffff',
      vintage: '#f5e6d3'
    }
    ctx.fillStyle = backgrounds[template] || '#f0f0f0'
    ctx.fillRect(0, 0, stripWidth, stripHeight)

    // Draw each photo
    const photoHeight = stripHeight / 3
    photos.forEach((photo, index) => {
      const img = new Image()
      img.src = photo
      img.onload = () => {
        ctx.drawImage(img, 0, index * photoHeight, stripWidth, photoHeight)

        // After last photo is drawn, download
        if (index === photos.length - 1) {
          const link = document.createElement('a')
          link.download = `photobooth-${Date.now()}.png`
          link.href = finalCanvas.toDataURL('image/png')
          link.click()
        }
      }
    })
  }, [photos, template])

  return (
    <div className="container">
      <h1>Digital Photobooth</h1>

      <TemplateSelector
        selectedTemplate={template}
        onTemplateChange={setTemplate}
      />

      <Camera
        videoRef={videoRef}
        canvasRef={canvasRef}
        onCapture={capturePhoto}
        onReset={resetPhotos}
        onDownload={downloadStrip}
        photoCount={photos.length}
        canDownload={photos.length === 3}
      />

      <PhotoStrip
        photos={photos}
        template={template}
      />
    </div>
  )
}

export default App
