'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '../contexts/LanguageContext';

export default function VideoToVideoPage() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('Restyle Video');
  const [uploadedVideo, setUploadedVideo] = useState<File | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);
  const [selectedStyle, setSelectedStyle] = useState('2.5D');
  const [duration, setDuration] = useState('3s');

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && (file.type === 'video/mp4' || file.type === 'video/quicktime')) {
      setUploadedVideo(file);
      setVideoPreview(URL.createObjectURL(file));
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && (file.type === 'video/mp4' || file.type === 'video/quicktime')) {
      setUploadedVideo(file);
      setVideoPreview(URL.createObjectURL(file));
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const styles = [
    { id: '2.5D', name: '2.5D', thumbnail: 'https://via.placeholder.com/100x60/FF6B6B/FFFFFF?text=2.5D' },
    { id: '3D', name: '3D', thumbnail: 'https://via.placeholder.com/100x60/4ECDC4/FFFFFF?text=3D' },
    { id: 'Anime', name: 'Anime', thumbnail: 'https://via.placeholder.com/100x60/95E1D3/FFFFFF?text=Anime' },
  ];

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
            className="flex flex-col items-center gap-1 p-2 rounded-lg bg-[#1a1a1a] group"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            <span className="text-xs text-white text-center">{t('nav.videoToVideo')}</span>
          </Link>

          <Link
            href="/my-assets"
            className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-[#1a1a1a] transition-colors group"
          >
            <svg className="w-6 h-6 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
            </svg>
            <span className="text-xs text-gray-400 group-hover:text-white transition-colors text-center">{t('nav.myAssets')}</span>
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

      {/* Left Panel - Input and Controls */}
      <div className="w-96 bg-[#1a1a1a] border-r border-[#2a2a2a] h-screen overflow-y-auto p-6 space-y-6">
        {/* Header */}
        <h1 className="text-2xl font-bold text-white">Video to Video</h1>

        {/* Mode Selection Tabs */}
        <div className="flex gap-2 border-b border-[#2a2a2a] pb-3">
          {['Restyle Video', 'Extend Video'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-2 text-sm font-medium transition-colors rounded ${
                activeTab === tab
                  ? 'bg-[#2a2a2a] text-white border-b-2 border-[#0077BE]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Video Upload Area */}
        <div>
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            className="border-2 border-dashed border-[#3a3a3a] rounded-lg p-8 text-center cursor-pointer hover:border-[#0077BE] transition-colors relative min-h-[200px] flex items-center justify-center"
          >
            {videoPreview ? (
              <div className="relative w-full">
                <video
                  src={videoPreview}
                  controls
                  className="max-w-full max-h-64 mx-auto rounded-lg"
                />
                <button
                  onClick={() => {
                    setUploadedVideo(null);
                    if (videoPreview) {
                      URL.revokeObjectURL(videoPreview);
                      setVideoPreview(null);
                    }
                  }}
                  className="absolute top-2 right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            ) : (
              <label className="cursor-pointer w-full">
                <input
                  type="file"
                  accept="video/mp4,video/quicktime"
                  onChange={handleVideoUpload}
                  className="hidden"
                />
                <div className="flex flex-col items-center gap-3">
                  <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <p className="text-gray-400 text-sm">Upload the MP4 or MOV format</p>
                  <p className="text-gray-500 text-xs">(&lt;30 seconds, &lt;50M)</p>
                </div>
              </label>
            )}
          </div>
        </div>

        {/* Style Section */}
        <div>
          <label className="text-sm font-medium text-gray-300 mb-3 block">Style</label>
          <div className="relative">
            <div className="bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg p-3 flex items-center gap-3 cursor-pointer hover:bg-[#2f2f2f] transition-colors">
              <div className="w-16 h-10 bg-gradient-to-br from-yellow-400 to-orange-500 rounded flex-shrink-0 overflow-hidden">
                <div className="w-full h-full flex items-center justify-center text-white text-xs font-bold">2.5D</div>
              </div>
              <div className="flex-1">
                <span className="font-medium text-white text-sm">{selectedStyle}</span>
              </div>
              <button className="text-gray-400 hover:text-gray-200">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Duration and Options */}
        <div className="flex gap-2 items-center">
          <select
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="flex-1 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-[#0077BE] transition-colors"
          >
            <option value="3s">3s</option>
            <option value="5s">5s</option>
            <option value="10s">10s</option>
            <option value="15s">15s</option>
          </select>
          
          <button className="w-10 h-10 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#3a3a3a] transition-colors">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Create Button */}
        <button className="w-full bg-[#0077BE] hover:bg-[#005a94] text-white font-semibold px-6 py-3 rounded-lg transition-colors">
          Create
        </button>
      </div>

      {/* Right Panel - Sample Video Display */}
      <div className="flex-1 flex flex-col bg-black relative">
        {/* Header */}
        <div className="p-6 border-b border-[#2a2a2a]">
          <h2 className="text-xl font-bold text-white">Sample Video</h2>
        </div>

        {/* Main Video Display Area */}
        <div className="flex-1 flex items-center justify-center p-8 relative">
          <div className="max-w-4xl w-full aspect-video bg-[#1a1a1a] rounded-lg overflow-hidden border border-[#2a2a2a]">
            {videoPreview ? (
              <video
                src={videoPreview}
                controls
                className="w-full h-full object-contain"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <div className="text-center">
                  <svg className="w-16 h-16 text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <p className="text-gray-400 text-sm">No video uploaded</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Chat Icon */}
        <button className="absolute bottom-6 right-6 w-12 h-12 bg-[#0077BE] rounded-full flex items-center justify-center text-white shadow-lg hover:bg-[#005a94] transition-colors">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </main>
  );
}
