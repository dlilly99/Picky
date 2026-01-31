import './TemplateSelector.css'

function TemplateSelector({ selectedTemplate, onTemplateChange }) {
  const templates = [
    { id: 'classic', name: 'Classic' },
    { id: 'modern', name: 'Modern' },
    { id: 'vintage', name: 'Vintage' }
  ]

  return (
    <div className="template-selector">
      <h3>Choose Template:</h3>
      <div className="templates">
        {templates.map((template) => (
          <button
            key={template.id}
            className={`template-btn ${selectedTemplate === template.id ? 'active' : ''}`}
            onClick={() => onTemplateChange(template.id)}
          >
            {template.name}
          </button>
        ))}
      </div>
    </div>
  )
}

export default TemplateSelector
