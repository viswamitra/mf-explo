'use client';

import { useState, useEffect } from 'react';
import { MutualFundScheme, MutualFundDetails, NAVData } from '@/types/mutual-fund';

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [allSchemes, setAllSchemes] = useState<MutualFundScheme[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredSchemes, setFilteredSchemes] = useState<MutualFundScheme[]>([]);
  const [selectedScheme, setSelectedScheme] = useState<MutualFundDetails | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Handle mounting
  useEffect(() => {
    setMounted(true);
  }, []);

  // Fetch all schemes on mount
  useEffect(() => {
    if (!mounted) return;

    const fetchSchemes = async () => {
      try {
        const response = await fetch('https://api.mfapi.in/mf');
        const data = await response.json();
        setAllSchemes(data);
      } catch (err) {
        console.error('Error fetching schemes:', err);
      }
    };
    fetchSchemes();
  }, [mounted]);

  // Filter schemes based on search term
  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredSchemes([]);
      return;
    }

    const filtered = allSchemes
      .filter((scheme) =>
        scheme.schemeName.toLowerCase().includes(searchTerm.toLowerCase())
      )
      .slice(0, 10); // Limit to 10 results
    setFilteredSchemes(filtered);
  }, [searchTerm, allSchemes]);

  const fetchSchemeDetails = async (schemeCode: number) => {
    setLoading(true);
    setError('');
    setSelectedScheme(null);

    try {
      const response = await fetch(`https://api.mfapi.in/mf/${schemeCode}`);
      if (!response.ok) throw new Error('Failed to fetch scheme details');
      const data = await response.json();
      setSelectedScheme(data);
      setSearchTerm('');
      setFilteredSchemes([]);
    } catch (err) {
      setError('Failed to fetch mutual fund details. Please try again.');
      console.error('Error fetching scheme details:', err);
    } finally {
      setLoading(false);
    }
  };

  const calculateReturns = (navData: NAVData[]) => {
    if (navData.length < 2) return null;

    const latestNAV = parseFloat(navData[0].nav);
    const oneYearAgo = navData.find((_, index) => index >= 252) || navData[navData.length - 1];
    const oneYearNAV = parseFloat(oneYearAgo.nav);

    const returns = ((latestNAV - oneYearNAV) / oneYearNAV) * 100;
    return returns.toFixed(2);
  };

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Mutual Fund Explorer
            </h1>
            <p className="text-gray-600">Search and explore Indian mutual funds</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Loading...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Mutual Fund Explorer
          </h1>
          <p className="text-gray-600">Search and explore Indian mutual funds</p>
        </div>

        {/* Search Box */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="relative">
            <input
              type="text"
              placeholder="Search for a mutual fund (e.g., HDFC, SBI, ICICI)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
            />
            {filteredSchemes.length > 0 && (
              <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg max-h-96 overflow-y-auto">
                {filteredSchemes.map((scheme) => (
                  <button
                    key={scheme.schemeCode}
                    onClick={() => fetchSchemeDetails(scheme.schemeCode)}
                    className="w-full text-left px-4 py-3 hover:bg-blue-50 border-b border-gray-100 last:border-b-0 transition-colors"
                  >
                    <p className="text-sm font-medium text-gray-900">
                      {scheme.schemeName}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      Code: {scheme.schemeCode}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600">Loading mutual fund details...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        {/* Scheme Details */}
        {selectedScheme && !loading && (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-8 text-white">
              <h2 className="text-2xl font-bold mb-2">
                {selectedScheme.meta.scheme_name}
              </h2>
              <p className="text-blue-100">{selectedScheme.meta.fund_house}</p>
            </div>

            {/* Details Grid */}
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">Scheme Type</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {selectedScheme.meta.scheme_type}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">Category</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {selectedScheme.meta.scheme_category}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">Scheme Code</p>
                  <p className="text-lg font-semibold text-gray-900">
                    {selectedScheme.meta.scheme_code}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm text-gray-600 mb-1">Latest NAV</p>
                  <p className="text-lg font-semibold text-gray-900">
                    ₹{selectedScheme.data[0]?.nav || 'N/A'}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    as on {selectedScheme.data[0]?.date}
                  </p>
                </div>
              </div>

              {/* Returns Calculation */}
              {calculateReturns(selectedScheme.data) && (
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-4 mb-6 border border-green-200">
                  <p className="text-sm text-gray-600 mb-1">Approximate Returns (1 Year)</p>
                  <p className={`text-2xl font-bold ${
                    parseFloat(calculateReturns(selectedScheme.data) || '0') >= 0
                      ? 'text-green-600'
                      : 'text-red-600'
                  }`}>
                    {calculateReturns(selectedScheme.data)}%
                  </p>
                </div>
              )}

              {/* NAV History Table */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Recent NAV History
                </h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          NAV (₹)
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {selectedScheme.data.slice(0, 10).map((navItem, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {navItem.date}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {navItem.nav}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-gray-500 mt-4 text-center">
                  Showing latest 10 entries. Total {selectedScheme.data.length} NAV records available.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!selectedScheme && !loading && !error && (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <h3 className="mt-4 text-lg font-medium text-gray-900">
              Search for a mutual fund
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Start typing the name of a mutual fund to see its details
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
