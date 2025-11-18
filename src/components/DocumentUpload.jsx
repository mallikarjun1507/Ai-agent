// src/components/DocumentUpload.jsx
import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, X, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const DocumentUpload = ({ onUpload }) => {
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [isUploading, setIsUploading] = useState(false);

  const onDrop = useCallback((acceptedFiles) => {
    const pdfFiles = acceptedFiles.filter(file => file.type === 'application/pdf');
    
    if (pdfFiles.length !== acceptedFiles.length) {
      toast.error('Only PDF files are supported');
    }

    const newFiles = pdfFiles.map(file => ({
      file,
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      size: file.size,
      status: 'pending'
    }));

    setUploadedFiles(prev => [...prev, ...newFiles]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf']
    },
    multiple: true
  });

  const removeFile = (fileId) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== fileId));
  };

  const handleUpload = async () => {
    if (uploadedFiles.length === 0) return;

    setIsUploading(true);
    
    // Simulate upload process
    try {
      for (let fileObj of uploadedFiles) {
        fileObj.status = 'processing';
        setUploadedFiles([...uploadedFiles]);
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        fileObj.status = 'completed';
        setUploadedFiles([...uploadedFiles]);
      }
      
      toast.success(`${uploadedFiles.length} document(s) uploaded successfully!`);
      onUpload(uploadedFiles);
      setUploadedFiles([]);
    } catch (error) {
      toast.error('Upload failed. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">Upload PDF Documents</h2>
        <p className="text-gray-600 mt-1">
          Upload your PDF files to enable AI-powered search and analysis
        </p>
      </div>

      {/* Dropzone */}
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
          isDragActive 
            ? 'border-primary-500 bg-primary-50' 
            : 'border-gray-300 hover:border-primary-400'
        }`}
      >
        <input {...getInputProps()} />
        <Upload className="mx-auto h-12 w-12 text-gray-400" />
        <div className="mt-4">
          <p className="text-lg font-medium text-gray-900">
            {isDragActive ? 'Drop PDF files here' : 'Drag & drop PDF files here'}
          </p>
          <p className="text-gray-500 mt-1">or click to browse</p>
          <p className="text-sm text-gray-400 mt-2">
            Supports multiple PDF files. Maximum file size: 50MB
          </p>
        </div>
      </div>

      {/* Uploaded Files List */}
      {uploadedFiles.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-medium text-gray-900">Selected Files</h3>
          {uploadedFiles.map((fileObj) => (
            <div
              key={fileObj.id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border"
            >
              <div className="flex items-center space-x-3">
                <FileText className="h-5 w-5 text-gray-400" />
                <div>
                  <p className="font-medium text-gray-900">{fileObj.name}</p>
                  <p className="text-sm text-gray-500">
                    {(fileObj.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                {fileObj.status === 'completed' && (
                  <CheckCircle className="h-5 w-5 text-green-500" />
                )}
                {fileObj.status === 'processing' && (
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary-500"></div>
                )}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFile(fileObj.id);
                  }}
                  className="text-gray-400 hover:text-red-500 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
          ))}
          
          <button
            onClick={handleUpload}
            disabled={isUploading}
            className="w-full bg-primary-500 hover:bg-primary-600 disabled:bg-gray-400 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
          >
            {isUploading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Processing...</span>
              </>
            ) : (
              <>
                <Upload className="h-4 w-4" />
                <span>Upload {uploadedFiles.length} File(s)</span>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default DocumentUpload;