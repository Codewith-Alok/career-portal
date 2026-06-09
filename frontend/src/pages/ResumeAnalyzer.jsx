import React, { useState, useCallback } from 'react'
import api from '../api/axios'
import { useDropzone } from 'react-dropzone'
import { DocumentTextIcon, CloudArrowUpIcon, CheckCircleIcon, XCircleIcon, ClockIcon, DocumentMagnifyingGlassIcon } from '@heroicons/react/24/outline'

export default function ResumeAnalyzer() {
  const [file, setFile] = useState(null)
  const [preview, setPreview] = useState('')
  const [loading, setLoading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [analysisResult, setAnalysisResult] = useState(null)
  const [dragActive, setDragActive] = useState(false)
  const [error, setError] = useState('')
  const [fileRejected, setFileRejected] = useState(false)

  // Allowed file types
  const allowedTypes = {
    'application/pdf': '.pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': '.docx',
    'application/msword': '.doc',
    'text/plain': '.txt'
  }

  // Max file size (5MB)
  const maxSize = 5 * 1024 * 1024

  // Handle file drop
  const onDrop = useCallback((acceptedFiles, rejectedFiles) => {
    setError('')
    setFileRejected(false)
    
    if (rejectedFiles.length > 0) {
      const rejection = rejectedFiles[0]
      if (rejection.errors[0].code === 'file-too-large') {
        setError('File is too large. Maximum size is 5MB')
      } else if (rejection.errors[0].code === 'file-invalid-type') {
        setError('Invalid file type. Please upload PDF, DOCX, DOC, or TXT files only')
      }
      setFileRejected(true)
      return
    }

    if (acceptedFiles.length > 0) {
      const selectedFile = acceptedFiles[0]
      setFile(selectedFile)
      
      // Create preview for text files
      if (selectedFile.type === 'text/plain') {
        const reader = new FileReader()
        reader.onload = (e) => {
          setPreview(e.target.result.substring(0, 500) + '...')
        }
        reader.readAsText(selectedFile)
      }
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: allowedTypes,
    maxSize: maxSize,
    multiple: false
  })

  // Remove file
  const removeFile = () => {
    setFile(null)
    setPreview('')
    setAnalysisResult(null)
    setError('')
    setFileRejected(false)
    setUploadProgress(0)
  }

  // Format file size
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  // Submit form
  const submit = async (e) => {
    e.preventDefault()
    if (!file) {
      setError('Please select a file first')
      return
    }

    const fd = new FormData()
    fd.append('file', file)
    
    setLoading(true)
    setError('')
    setUploadProgress(0)
    
    try {
      const r = await api.post('/resume/upload', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (progressEvent) => {
          const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total)
          setUploadProgress(percentCompleted)
        }
      })
      
      setPreview(r.data.text_preview)
      
      // Parse analysis result if available
      if (r.data.analysis) {
        setAnalysisResult(r.data.analysis)
      }
      
    } catch (err) {
      console.error('Upload error:', err)
      setError(err.response?.data?.msg || 'Upload failed. Please try again.')
    } finally {
      setLoading(false)
      setUploadProgress(100)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 py-8 px-4 sm:px-6 lg:px-8">
      
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3 bg-indigo-600/30 rounded-2xl mb-4">
            <DocumentMagnifyingGlassIcon className="h-12 w-12 text-indigo-300" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">
            Resume Analyzer
          </h1>
          <p className="text-lg text-indigo-200 max-w-2xl mx-auto">
            Upload your resume and let our AI-powered analyzer extract key information, 
            identify skills, and provide insights to improve your job applications.
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
          
          {/* Upload Section */}
          <div className="p-6 sm:p-8">
            <form onSubmit={submit}>
              
              {/* Dropzone */}
              <div
                {...getRootProps()}
                className={`relative border-2 border-dashed rounded-xl p-8 transition-all duration-200 cursor-pointer
                  ${isDragActive 
                    ? 'border-indigo-400 bg-indigo-600/20 scale-[1.02]' 
                    : fileRejected 
                      ? 'border-red-400 bg-red-600/10' 
                      : 'border-white/20 hover:border-indigo-400 hover:bg-white/5'
                  }`}
              >
                <input {...getInputProps()} />
                
                <div className="text-center">
                  {file ? (
                    <div className="space-y-4">
                      <CheckCircleIcon className="mx-auto h-12 w-12 text-green-400" />
                      <div className="flex items-center justify-center space-x-2">
                        <DocumentTextIcon className="h-5 w-5 text-indigo-300" />
                        <span className="text-sm font-medium text-white">{file.name}</span>
                        <span className="text-xs text-indigo-300">({formatFileSize(file.size)})</span>
                      </div>
                      
                      {/* Upload Progress */}
                      {loading && (
                        <div className="w-full max-w-xs mx-auto">
                          <div className="flex justify-between text-xs text-indigo-200 mb-1">
                            <span>Uploading...</span>
                            <span>{uploadProgress}%</span>
                          </div>
                          <div className="w-full bg-white/10 rounded-full h-2">
                            <div 
                              className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all duration-300"
                              style={{ width: `${uploadProgress}%` }}
                            ></div>
                          </div>
                        </div>
                      )}
                      
                      <button
                        type="button"
                        onClick={removeFile}
                        className="inline-flex items-center px-3 py-1 text-sm text-red-300 hover:text-red-200 bg-red-500/20 hover:bg-red-500/30 rounded-lg transition-colors duration-200"
                      >
                        <XCircleIcon className="h-4 w-4 mr-1" />
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <CloudArrowUpIcon className={`mx-auto h-12 w-12 ${isDragActive ? 'text-indigo-300' : 'text-indigo-400'}`} />
                      <div className="text-sm text-indigo-200">
                        {isDragActive ? (
                          <p className="text-indigo-300">Drop your resume here...</p>
                        ) : (
                          <>
                            <p className="font-medium">Drag & drop your resume here</p>
                            <p className="text-xs mt-1">or click to browse</p>
                          </>
                        )}
                      </div>
                      <div className="flex justify-center space-x-2 text-xs text-indigo-300">
                        <span className="px-2 py-1 bg-white/5 rounded-full">PDF</span>
                        <span className="px-2 py-1 bg-white/5 rounded-full">DOCX</span>
                        <span className="px-2 py-1 bg-white/5 rounded-full">DOC</span>
                        <span className="px-2 py-1 bg-white/5 rounded-full">TXT</span>
                      </div>
                      <p className="text-xs text-indigo-400">Max file size: 5MB</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Error Message */}
              {error && (
                <div className="mt-4 bg-red-500/20 border border-red-500/50 rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <XCircleIcon className="h-5 w-5 text-red-400" />
                    <p className="text-sm text-red-200">{error}</p>
                  </div>
                </div>
              )}

              {/* Upload Button */}
              {file && !loading && (
                <div className="mt-6 flex justify-end">
                  <button
                    type="submit"
                    className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold rounded-lg shadow-lg transform transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-900"
                  >
                    <CloudArrowUpIcon className="h-5 w-5 mr-2" />
                    Analyze Resume
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Results Section */}
          {(preview || analysisResult) && (
            <div className="border-t border-white/10 bg-black/20 p-6 sm:p-8">
              <div className="flex items-center space-x-2 mb-6">
                <CheckCircleIcon className="h-5 w-5 text-green-400" />
                <h3 className="text-xl font-semibold text-white">Analysis Results</h3>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Preview Section */}
                {preview && (
                  <div className="lg:col-span-2 space-y-4">
                    <div className="bg-slate-900/50 rounded-xl p-5 border border-white/10">
                      <h4 className="text-indigo-300 font-medium mb-3 flex items-center">
                        <DocumentTextIcon className="h-5 w-5 mr-2" />
                        Extracted Text Preview
                      </h4>
                      <div className="text-sm text-slate-300 max-h-80 overflow-y-auto whitespace-pre-wrap font-mono bg-black/30 p-4 rounded-lg">
                        {preview}
                      </div>
                    </div>
                  </div>
                )}

                {/* Analysis Summary */}
                <div className="space-y-4">
                  {analysisResult && (
                    <>
                      {/* Skills Card */}
                      <div className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 rounded-xl p-5 border border-indigo-500/30">
                        <h4 className="text-indigo-300 font-medium mb-3">Key Skills Found</h4>
                        <div className="flex flex-wrap gap-2">
                          {analysisResult.skills?.map((skill, index) => (
                            <span key={index} className="px-3 py-1 bg-indigo-600/30 text-indigo-200 text-xs rounded-full border border-indigo-500/50">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Experience Card */}
                      <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-xl p-5 border border-purple-500/30">
                        <h4 className="text-purple-300 font-medium mb-3">Experience</h4>
                        <p className="text-2xl font-bold text-white">{analysisResult.experience || 'N/A'}</p>
                        <p className="text-xs text-purple-300 mt-1">years</p>
                      </div>

                      {/* Score Card */}
                      <div className="bg-gradient-to-br from-green-600/20 to-emerald-600/20 rounded-xl p-5 border border-green-500/30">
                        <h4 className="text-green-300 font-medium mb-3">Resume Score</h4>
                        <div className="flex items-end space-x-2">
                          <p className="text-3xl font-bold text-white">{analysisResult.score || '85'}</p>
                          <p className="text-sm text-green-300 mb-1">/100</p>
                        </div>
                        <div className="w-full bg-white/10 rounded-full h-2 mt-2">
                          <div 
                            className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full"
                            style={{ width: `${analysisResult.score || 85}%` }}
                          ></div>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Download Report Button */}
              {analysisResult && (
                <div className="mt-6 flex justify-center">
                  <button className="inline-flex items-center px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors duration-200 border border-white/20">
                    <DocumentTextIcon className="h-5 w-5 mr-2" />
                    Download Full Report
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Features Section */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
            <ClockIcon className="h-6 w-6 text-indigo-400 mb-2" />
            <h4 className="text-white font-medium mb-1">Fast Analysis</h4>
            <p className="text-xs text-indigo-200">Get results in seconds with our AI</p>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
            <DocumentTextIcon className="h-6 w-6 text-indigo-400 mb-2" />
            <h4 className="text-white font-medium mb-1">Multiple Formats</h4>
            <p className="text-xs text-indigo-200">PDF, DOCX, DOC & TXT supported</p>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10">
            <CheckCircleIcon className="h-6 w-6 text-indigo-400 mb-2" />
            <h4 className="text-white font-medium mb-1">Secure Processing</h4>
            <p className="text-xs text-indigo-200">Your data is encrypted and safe</p>
          </div>
        </div>
      </div>

      {/* Animation Styles */}
      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  )
}