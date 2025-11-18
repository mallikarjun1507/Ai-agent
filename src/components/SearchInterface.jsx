// src/components/SearchInterface.jsx
import React, { useState } from 'react';
import { Search, Sparkles, FileText, Send, Loader } from 'lucide-react';

const SearchInterface = ({ documents, onSearch, isLoading }) => {
  const [query, setQuery] = useState('');
  const [selectedOperation, setSelectedOperation] = useState('search');
  const [selectedDocuments, setSelectedDocuments] = useState([]);

  const operations = [
    {
      id: 'search',
      name: 'Semantic Search',
      description: 'Find relevant information using natural language',
      icon: Search
    },
    {
      id: 'summarize',
      name: 'Summarize',
      description: 'Generate concise summary of document content',
      icon: Sparkles
    },
    {
      id: 'extract',
      name: 'Extract Facts',
      description: 'Identify and extract specific data points',
      icon: FileText
    }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim() || selectedDocuments.length === 0) return;
    
    onSearch(query, selectedOperation, selectedDocuments);
  };

  const toggleDocument = (docId) => {
    setSelectedDocuments(prev => 
      prev.includes(docId) 
        ? prev.filter(id => id !== docId)
        : [...prev, docId]
    );
  };

  const selectAllDocuments = () => {
    if (selectedDocuments.length === documents.length) {
      setSelectedDocuments([]);
    } else {
      setSelectedDocuments(documents.map(doc => doc.id));
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">AI Document Search</h2>
        <p className="text-gray-600 mt-1">
          Ask questions and perform operations using natural language
        </p>
      </div>

      {/* Operation Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Select Operation
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {operations.map((operation) => {
            const Icon = operation.icon;
            return (
              <button
                key={operation.id}
                onClick={() => setSelectedOperation(operation.id)}
                className={`p-4 border rounded-lg text-left transition-all ${
                  selectedOperation === operation.id
                    ? 'border-primary-500 bg-primary-50 ring-2 ring-primary-500 ring-opacity-20'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <Icon className={`h-6 w-6 mb-2 ${
                  selectedOperation === operation.id ? 'text-primary-500' : 'text-gray-400'
                }`} />
                <h3 className="font-medium text-gray-900">{operation.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{operation.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Document Selection */}
      {documents.length > 0 && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="block text-sm font-medium text-gray-700">
              Select Documents
            </label>
            <button
              onClick={selectAllDocuments}
              className="text-sm text-primary-600 hover:text-primary-700 font-medium"
            >
              {selectedDocuments.length === documents.length ? 'Deselect All' : 'Select All'}
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-48 overflow-y-auto">
            {documents.map((doc) => (
              <label
                key={doc.id}
                className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedDocuments.includes(doc.id)}
                  onChange={() => toggleDocument(doc.id)}
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <FileText className="h-4 w-4 text-gray-400 flex-shrink-0" />
                <span className="text-sm text-gray-700 truncate">{doc.name}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Search Input */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="query" className="block text-sm font-medium text-gray-700 mb-2">
            Your Question
          </label>
          <div className="relative">
            <textarea
              id="query"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                selectedOperation === 'search' 
                  ? 'e.g., What were the key financial results for Q3?'
                  : selectedOperation === 'summarize'
                  ? 'e.g., Summarize the main findings of the document...'
                  : 'e.g., Extract all dates and financial figures mentioned...'
              }
              rows="3"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={!query.trim() || selectedDocuments.length === 0 || isLoading}
          className="w-full bg-gradient-to-r from-primary-500 to-purple-600 hover:from-primary-600 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white py-3 px-4 rounded-lg font-medium transition-all flex items-center justify-center space-x-2 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <Loader className="h-4 w-4 animate-spin" />
              <span>Processing...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>
                {selectedOperation === 'search' && 'Search Documents'}
                {selectedOperation === 'summarize' && 'Generate Summary'}
                {selectedOperation === 'extract' && 'Extract Information'}
              </span>
            </>
          )}
        </button>
      </form>

      {/* Quick Prompts */}
      <div>
        <h4 className="text-sm font-medium text-gray-700 mb-3">Try asking...</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {[
            'What are the main objectives of this document?',
            'Summarize the key findings',
            'Extract all important dates',
            'What recommendations are provided?'
          ].map((prompt) => (
            <button
              key={prompt}
              onClick={() => setQuery(prompt)}
              className="text-left p-3 text-sm text-gray-600 bg-gray-50 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchInterface;