
import { useState, useRef, useEffect } from 'react'
import './App.css'

function App() {
  const [selectedFile, setSelectedFile] = useState(null)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [processingMessage, setProcessingMessage] = useState('')
  const [apiMessage, setApiMessage] = useState('')

  const fileInputRef = useRef(null)

  useEffect(() => {
  fetch('http://127.0.0.1:8000/invoices/api/')
    .then((response) => response.json())
    .then((data) => {
      setApiMessage(data.message)
    })
    .catch((error) => {
      console.error('API Error:', error)
      setApiMessage('Unable to connect to Django')
    })
}, [])

  return (
    <div className="dashboard">

      <aside className="sidebar">
        <h2>InvoiceFlow</h2>

        <nav>
          <p>Dashboard</p>
          <p>Invoices</p>
          <p>Upload Invoice</p>
          <p>Settings</p>
        </nav>
      </aside>

      <main className="main-content">
        <h1>Dashboard</h1>
        <p>Welcome to your Invoice Processing System.</p>

        {apiMessage && (
  <p className="success-message">
    Django says: {apiMessage}
  </p>
)}

        {/* Summary cards */}
        <div className="summary-cards">
          <div className="card">
            <h3>Total Invoices</h3>
            <h2>120</h2>
          </div>

          <div className="card">
            <h3>Processed Invoices</h3>
            <h2>85</h2>
          </div>

          <div className="card">
            <h3>Pending Review</h3>
            <h2>35</h2>
          </div>
        </div>

        {/* Upload section */}
        <div className="upload-section">
          <h2>Upload Invoice</h2>
          <p>Select an invoice document to begin processing.</p>

          <div className="upload-box">
            <h3>Upload your invoice</h3>
            <p>Supported formats: PDF, JPG and PNG</p>

            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(event) => {
                const file = event.target.files[0]

                if (!file) return

                const allowedTypes = [
                  'application/pdf',
                  'image/jpeg',
                  'image/png'
                ]

                const maxSize = 10 * 1024 * 1024

                setProcessingMessage('')

                if (!allowedTypes.includes(file.type)) {
                  setErrorMessage(
                    'Invalid file type! Please select a PDF, JPG or PNG file.'
                  )
                  setSuccessMessage('')
                  setSelectedFile(null)
                  event.target.value = ''
                } else if (file.size > maxSize) {
                  setErrorMessage(
                    'File is too large! Maximum allowed size is 10 MB.'
                  )
                  setSuccessMessage('')
                  setSelectedFile(null)
                  event.target.value = ''
                } else {
                  setErrorMessage('')
                  setSuccessMessage('Invoice selected successfully!')
                  setSelectedFile(file)
                }
              }}
            />

            {/* Error message */}
            {errorMessage && (
              <p className="error-message">{errorMessage}</p>
            )}

            {/* Success message */}
            {successMessage && (
              <p className="success-message">{successMessage}</p>
            )}

            {/* Selected file and review section */}
            {selectedFile && (
              <div>
                <p>Selected file: {selectedFile.name}</p>

                <p>
                  File size: {(selectedFile.size / 1024).toFixed(2)} KB
                </p>

                <h3>Invoice Review</h3>

                <p>
                  Review your selected invoice before processing.
                </p>

                <div className="invoice-details">
                  <h4>Invoice Details</h4>
                  <p>Invoice Number: Not extracted yet</p>
                  <p>Invoice Date: Not extracted yet</p>
                  <p>Supplier Name: Not extracted yet</p>
                  <p>Customer Name: Not extracted yet</p>
                  <p>Total Amount: Not extracted yet</p>
                </div>

                {/* Continue button */}
                <button
                  onClick={() => {
                    setProcessingMessage(
                      'Your invoice is ready for processing!'
                    )
                  }}
                >
                  Continue to Processing
                </button>

                {/* Processing message */}
                {processingMessage && (
                  <p className="success-message">
                    {processingMessage}
                  </p>
                )}

                {/* Remove file button */}
                <button
                  onClick={() => {
                    setSelectedFile(null)
                    setErrorMessage('')
                    setSuccessMessage('')
                    setProcessingMessage('')
                    fileInputRef.current.value = ''
                  }}
                >
                  Remove File
                </button>
              </div>
            )}

          </div>
        </div>
      </main>

    </div>
  )
}

export default App
