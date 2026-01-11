'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '../contexts/LanguageContext';

export default function MyAssetsPage() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filters = ['All', 'Videos', 'Images', 'Templates'];

  // Mock data for assets
  const assets = [
    { id: 1, type: 'video', title: 'Sample Video 1', thumbnail: 'https://via.placeholder.com/300x200/FF6B6B/FFFFFF?text=Video+1', date: '2024-01-15' },
    { id: 2, type: 'image', title: 'Sample Image 1', thumbnail: 'https://via.placeholder.com/300x200/4ECDC4/FFFFFF?text=Image+1', date: '2024-01-14' },
    { id: 3, type: 'video', title: 'Sample Video 2', thumbnail: 'https://via.placeholder.com/300x200/95E1D3/FFFFFF?text=Video+2', date: '2024-01-13' },
    { id: 4, type: 'image', title: 'Sample Image 2', thumbnail: 'https://via.placeholder.com/300x200/F38181/FFFFFF?text=Image+2', date: '2024-01-12' },
    { id: 5, type: 'template', title: 'Template 1', thumbnail: 'https://via.placeholder.com/300x200/AA96DA/FFFFFF?text=Template+1', date: '2024-01-11' },
    { id: 6, type: 'video', title: 'Sample Video 3', thumbnail: 'https://via.placeholder.com/300x200/FCBAD3/FFFFFF?text=Video+3', date: '2024-01-10' },
  ];

  const filteredAssets = assets.filter(asset => {
    const matchesFilter = filter === 'All' || asset.type === filter.toLowerCase();
    const matchesSearch = asset.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <main className="relative min-h-screen bg-black text-white flex">
      {/* Left Vertical Menu Sidebar */}
      <aside className="w-20 bg-black border-r border-[#2a2a2a] h-screen flex flex-col items-center py-4">
        {/* Top Section - Back button and logo */}
        <div className="mb-6 space-y-3">
          <button className="w-10 h-10 bg-[#2a2a2a] rounded-lg flex items-center justify-center text-white hover:bg-[#3a3a3a] transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 via-orange-500 to-pink-500 rounded-lg"></div>
          <div className="w-8 h-4 bg-white/10 rounded"></div>
        </div>

        {/* Navigation Links */}
        <div className="flex-1 flex flex-col gap-3">
          <Link
            href="/image-to-video"
            className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-[#1a1a1a] transition-colors group"
          >
            <svg className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-xs text-gray-400 group-hover:text-white transition-colors text-center">{t('nav.imageToVideo')}</span>
          </Link>

          <Link
            href="/text-to-video"
            className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-[#1a1a1a] transition-colors group"
          >
            <svg className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
            </svg>
            <span className="text-xs text-gray-400 group-hover:text-white transition-colors text-center">{t('nav.textToVideo')}</span>
          </Link>

          <Link
            href="/text-to-image"
            className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-[#1a1a1a] transition-colors group"
          >
            <svg className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-xs text-gray-400 group-hover:text-white transition-colors text-center">{t('nav.textToImage')}</span>
          </Link>

          <Link
            href="/video-to-video"
            className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-[#1a1a1a] transition-colors group"
          >
            <svg className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            <span className="text-xs text-gray-400 group-hover:text-white transition-colors text-center">{t('nav.videoToVideo')}</span>
          </Link>

          <Link
            href="/my-assets"
            className="flex flex-col items-center gap-1 p-2 rounded-lg bg-[#1a1a1a] group"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
            </svg>
            <span className="text-xs text-white text-center">{t('nav.myAssets')}</span>
          </Link>

          <Link
            href="/pricing"
            className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-[#1a1a1a] transition-colors group"
          >
            <svg className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-xs text-gray-400 group-hover:text-white transition-colors text-center">{t('nav.pricing')}</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col bg-black">
        {/* Header */}
        <div className="p-6 border-b border-[#2a2a2a]">
          <h1 className="text-2xl font-bold text-white mb-4">My Assets</h1>
          
          {/* Search and Filter */}
          <div className="flex items-center gap-4">
            {/* Search Bar */}
            <div className="flex-1 relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search assets..."
                className="w-full bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-2 pl-10 text-white text-sm focus:outline-none focus:border-[#0077BE] transition-colors"
              />
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            {/* Filter Buttons */}
            <div className="flex gap-2">
              {filters.map((filterOption) => (
                <button
                  key={filterOption}
                  onClick={() => setFilter(filterOption)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    filter === filterOption
                      ? 'bg-[#0077BE] text-white'
                      : 'bg-[#1a1a1a] border border-[#2a2a2a] text-gray-400 hover:text-white hover:border-[#3a3a3a]'
                  }`}
                >
                  {filterOption}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Assets Grid */}
        <div className="flex-1 overflow-y-auto p-6">
          {filteredAssets.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredAssets.map((asset) => (
                <div
                  key={asset.id}
                  className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg overflow-hidden hover:border-[#3a3a3a] transition-colors group cursor-pointer"
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-video bg-[#2a2a2a] overflow-hidden">
                    <img
                      src={asset.thumbnail}
                      alt={asset.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute top-2 right-2">
                      <span className="bg-black/70 text-white text-xs px-2 py-1 rounded uppercase">
                        {asset.type}
                      </span>
                    </div>
                    {/* Play button for videos */}
                    {asset.type === 'video' && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center">
                          <svg className="w-6 h-6 text-black ml-1" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                          </svg>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {/* Asset Info */}
                  <div className="p-3">
                    <h3 className="text-sm font-medium text-white mb-1 truncate">{asset.title}</h3>
                    <p className="text-xs text-gray-400">{asset.date}</p>
                  </div>

                  {/* Action Buttons */}
                  <div className="px-3 pb-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="flex-1 bg-[#2a2a2a] hover:bg-[#3a3a3a] text-white text-xs py-1.5 rounded transition-colors">
                      Download
                    </button>
                    <button className="flex-1 bg-[#2a2a2a] hover:bg-[#3a3a3a] text-white text-xs py-1.5 rounded transition-colors">
                      Share
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <svg className="w-16 h-16 text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
              </svg>
              <p className="text-gray-400 text-lg mb-2">No assets found</p>
              <p className="text-gray-500 text-sm">Try adjusting your filters or search query</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
