// src/components/DocumentList.jsx
import React from 'react';
import { FileText, Calendar, Search, Trash2, Eye } from 'lucide-react';

const DocumentList = ({ documents, onDocumentSelect }) => {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  if (documents.length === 0) {
    return (
      <div className="text-center py-12">
        <FileText className="mx-auto h-12 w-12 text-gray-400" />
        <h3 className="mt-4 text-lg font-medium text-gray-900">No documents</h3>
        <p className="mt-2 text-gray-500">
          Upload PDF files to get started with AI-powered analysis.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">My Documents</h2>
        <p className="text-gray-600 mt-1">
          Manage and search through your uploaded PDF documents
        </p>
      </div>

      <div className="grid gap-4">
        {documents.map((doc) => (
          <div
            key={doc.id}
            className="flex items-center justify-between p-4 bg-white border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
          >
            <div className="flex items-center space-x-4">
              <div className="flex items-center justify-center w-12 h-12 bg-red-50 rounded-lg">
                <FileText className="h-6 w-6 text-red-500" />
              </div>
              
              <div>
                <h3 className="font-medium text-gray-900">{doc.name}</h3>
                <div className="flex items-center space-x-4 mt-1 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-3 w-3" />
                    <span>{formatDate(doc.uploadDate || new Date())}</span>
                  </div>
                  <div>
                    {formatFileSize(doc.size)}
                  </div>
                  <div className="flex items-center space-x-1 text-green-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span>Processed</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => onDocumentSelect(doc)}
                className="flex items-center space-x-2 bg-primary-50 text-primary-700 hover:bg-primary-100 px-3 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                <Search className="h-4 w-4" />
                <span>Search</span>
              </button>
              
              <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                <Eye className="h-4 w-4" />
              </button>
              
              <button className="p-2 text-gray-400 hover:text-red-500 transition-colors">
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <Search className="h-5 w-5 text-blue-500 mt-0.5" />
          </div>
          <div>
            <h4 className="text-sm font-medium text-blue-900">Ready to Search</h4>
            <p className="text-sm text-blue-700 mt-1">
              Your documents have been processed and are ready for AI-powered search and analysis.
              Click the search button on any document to get started.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentList;