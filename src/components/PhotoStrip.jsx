import './PhotoStrip.css'

function PhotoStrip({ photos, template }) {
  return (
    <div className="preview-section">
      <div id="photo-strip" className={`photo-strip ${template}`}>
        {[0, 1, 2].map((slotIndex) => (
          <div key={slotIndex} className="photo-slot">
            {photos[slotIndex] && (
              <img src={photos[slotIndex]} alt={`Photo ${slotIndex + 1}`} />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default PhotoStrip
