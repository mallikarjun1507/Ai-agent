// src/components/PDFAgent.jsx
import React, { useState } from 'react';
import Header from './Header';
import DocumentUpload from './DocumentUpload';
import DocumentList from './DocumentList';
import SearchInterface from './SearchInterface';
import ResultsDisplay from './ResultsDisplay';
import { FileText, Search, Brain, Upload } from 'lucide-react';

const PDFAgent = () => {
  const [activeTab, setActiveTab] = useState('upload');
  const [documents, setDocuments] = useState([]);
  const [searchResults, setSearchResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const tabs = [
    { id: 'upload', label: 'Upload Documents', icon: Upload },
    { id: 'documents', label: 'My Documents', icon: FileText },
    { id: 'search', label: 'AI Search', icon: Search },
    { id: 'analyze', label: 'AI Analysis', icon: Brain },
  ];

  const handleDocumentUpload = (newDocs) => {
    setDocuments(prev => [...prev, ...newDocs]);
    setActiveTab('documents');
  };

  const handleSearch = async (query, operation, selectedDocs) => {
    setIsLoading(true);
    try {
      // Simulate API call - replace with actual backend integration
      setTimeout(() => {
        const mockResults = {
          answer: `Based on the document content, ${query} involves strategic initiatives focused on digital transformation and operational efficiency. The key findings indicate a 15% improvement in target metrics.`,
          sources: [
            { document: 'Q3_Report.pdf', page: 12, content: 'The capital expenditure forecast shows...' },
            { document: 'Q3_Report.pdf', page: 15, content: 'Strategic initiatives include...' }
          ],
          operation,
          query
        };
        setSearchResults(mockResults);
        setIsLoading(false);
      }, 2000);
    } catch (error) {
      setIsLoading(false);
      console.error('Search error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tab Navigation */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-primary-500 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon size={18} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Content */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          {activeTab === 'upload' && (
            <DocumentUpload onUpload={handleDocumentUpload} />
          )}
          
          {activeTab === 'documents' && (
            <DocumentList 
              documents={documents} 
              onDocumentSelect={() => setActiveTab('search')}
            />
          )}
          
          {activeTab === 'search' && (
            <SearchInterface 
              documents={documents}
              onSearch={handleSearch}
              isLoading={isLoading}
            />
          )}
          
          {activeTab === 'analyze' && (
            <div className="text-center py-12">
              <Brain className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-4 text-lg font-medium text-gray-900">Advanced Analysis</h3>
              <p className="mt-2 text-gray-500">
                Cross-document analysis and advanced AI operations coming soon.
              </p>
            </div>
          )}
        </div>

        {/* Results Display */}
        {searchResults && (
          <ResultsDisplay results={searchResults} />
        )}
      </div>
    </div>
  );
};

export default PDFAgent;