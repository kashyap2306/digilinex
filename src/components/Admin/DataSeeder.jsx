import React, { useState } from 'react';
import { 
  seedAllData, 
  seedUsers, 
  seedServices, 
  seedDigitalProducts, 
  seedOrders, 
  seedSupportTickets 
} from '../../firebase/seedData';

const DataSeeder = () => {
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);

  const addResult = (message, type = 'info') => {
    setResults(prev => [...prev, { message, type, timestamp: new Date().toLocaleTimeString() }]);
  };

  const clearResults = () => {
    setResults([]);
  };

  const handleSeedAll = async () => {
    setLoading(true);
    clearResults();
    addResult('Starting to seed all collections...', 'info');
    
    try {
      const result = await seedAllData();
      if (result.success) {
        addResult('✅ All data seeded successfully!', 'success');
      } else {
        addResult(`❌ Error seeding data: ${result.error}`, 'error');
      }
    } catch (error) {
      addResult(`❌ Unexpected error: ${error.message}`, 'error');
    }
    
    setLoading(false);
  };

  const handleSeedCollection = async (collectionName, seedFunction) => {
    setLoading(true);
    addResult(`Starting to seed ${collectionName}...`, 'info');
    
    try {
      await seedFunction();
      addResult(`✅ ${collectionName} seeded successfully!`, 'success');
    } catch (error) {
      addResult(`❌ Error seeding ${collectionName}: ${error.message}`, 'error');
    }
    
    setLoading(false);
  };

  const getResultColor = (type) => {
    switch (type) {
      case 'success': return 'text-green-600';
      case 'error': return 'text-red-600';
      case 'warning': return 'text-yellow-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Firebase Firestore Data Seeder</h2>
        <p className="text-gray-600">
          Use this tool to populate your Firestore database with sample data for testing and development.
        </p>
      </div>

      {/* Seed All Button */}
      <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h3 className="text-lg font-semibold text-blue-800 mb-2">Seed All Collections</h3>
        <p className="text-blue-600 mb-3">
          This will seed all collections with sample data including users, services, digital products, orders, and support tickets.
        </p>
        <button
          onClick={handleSeedAll}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white px-6 py-2 rounded-lg font-medium transition-colors"
        >
          {loading ? 'Seeding All Data...' : 'Seed All Collections'}
        </button>
      </div>

      {/* Individual Collection Buttons */}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Seed Individual Collections</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <button
            onClick={() => handleSeedCollection('Users', seedUsers)}
            disabled={loading}
            className="bg-green-600 hover:bg-green-700 disabled:bg-green-300 text-white px-4 py-3 rounded-lg font-medium transition-colors"
          >
            Seed Users
          </button>
          
          <button
            onClick={() => handleSeedCollection('Services', seedServices)}
            disabled={loading}
            className="bg-purple-600 hover:bg-purple-700 disabled:bg-purple-300 text-white px-4 py-3 rounded-lg font-medium transition-colors"
          >
            Seed Services
          </button>
          
          <button
            onClick={() => handleSeedCollection('Digital Products', seedDigitalProducts)}
            disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white px-4 py-3 rounded-lg font-medium transition-colors"
          >
            Seed Digital Products
          </button>
          
          <button
            onClick={() => handleSeedCollection('Orders', seedOrders)}
            disabled={loading}
            className="bg-orange-600 hover:bg-orange-700 disabled:bg-orange-300 text-white px-4 py-3 rounded-lg font-medium transition-colors"
          >
            Seed Orders
          </button>
          
          <button
            onClick={() => handleSeedCollection('Support Tickets', seedSupportTickets)}
            disabled={loading}
            className="bg-red-600 hover:bg-red-700 disabled:bg-red-300 text-white px-4 py-3 rounded-lg font-medium transition-colors"
          >
            Seed Support Tickets
          </button>
          
          <button
            onClick={clearResults}
            disabled={loading}
            className="bg-gray-600 hover:bg-gray-700 disabled:bg-gray-300 text-white px-4 py-3 rounded-lg font-medium transition-colors"
          >
            Clear Results
          </button>
        </div>
      </div>

      {/* Results Display */}
      {results.length > 0 && (
        <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800 mb-3">Seeding Results</h3>
          <div className="max-h-96 overflow-y-auto space-y-2">
            {results.map((result, index) => (
              <div key={index} className="flex items-start space-x-2 text-sm">
                <span className="text-gray-400 font-mono">{result.timestamp}</span>
                <span className={`flex-1 ${getResultColor(result.type)}`}>
                  {result.message}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Loading Indicator */}
      {loading && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 flex items-center space-x-3">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
            <span className="text-gray-700">Processing...</span>
          </div>
        </div>
      )}

      {/* Warning Notice */}
      <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
        <h4 className="text-yellow-800 font-semibold mb-2">⚠️ Important Notes</h4>
        <ul className="text-yellow-700 text-sm space-y-1">
          <li>• This tool is for development and testing purposes only</li>
          <li>• Make sure you have proper Firebase permissions before seeding data</li>
          <li>• Some operations may take time to complete</li>
          <li>• Check the browser console for detailed logs</li>
          <li>• Ensure your Firestore security rules allow data creation</li>
        </ul>
      </div>
    </div>
  );
};

export default DataSeeder;