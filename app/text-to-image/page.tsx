'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '../contexts/LanguageContext';

export default function TextToImagePage() {
  const { t } = useLanguage();
  const [text, setText] = useState('');
  const [model, setModel] = useState('Nanobanana');
  const [resolution, setResolution] = useState('720P');
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [aspectRatioExpanded, setAspectRatioExpanded] = useState(true);
  const [createCount, setCreateCount] = useState(1);
  const [activeTab, setActiveTab] = useState('Parameter');
  const [contentTab, setContentTab] = useState('Image');
  const [uploadedImages, setUploadedImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const newFiles = Array.from(files);
      setUploadedImages([...uploadedImages, ...newFiles]);
      
      const newPreviews = newFiles.map(file => URL.createObjectURL(file));
      setImagePreviews([...imagePreviews, ...newPreviews]);
    }
  };

  const removeImage = (index: number) => {
    URL.revokeObjectURL(imagePreviews[index]);
    setUploadedImages(uploadedImages.filter((_, i) => i !== index));
    setImagePreviews(imagePreviews.filter((_, i) => i !== index));
  };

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
            className="flex flex-col items-center gap-1 p-2 rounded-lg bg-[#1a1a1a] group"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-xs text-white text-center">{t('nav.textToImage')}</span>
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

      {/* Settings Sidebar */}
      <aside className="w-80 bg-[#1a1a1a] border-r border-[#2a2a2a] h-screen overflow-y-auto p-6 space-y-6">
        {/* Tabs */}
        <div className="flex items-center justify-between border-b border-[#2a2a2a] pb-3">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveTab('Parameter')}
              className={`px-3 py-1.5 text-sm font-medium transition-colors rounded ${
                activeTab === 'Parameter'
                  ? 'bg-[#2a2a2a] text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Parameter
            </button>
            <button
              onClick={() => setActiveTab('Creative Companion')}
              className={`px-3 py-1.5 text-sm font-medium transition-colors rounded ${
                activeTab === 'Creative Companion'
                  ? 'bg-[#2a2a2a] text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Creative Companion
            </button>
          </div>
          <button className="text-gray-400 hover:text-gray-200">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </div>

        {/* Model Section */}
        <div>
          <label className="text-sm font-medium text-gray-300 mb-3 block">Model</label>
          <div className="bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg p-3 flex items-center gap-3 cursor-pointer hover:bg-[#2f2f2f] transition-colors">
            <div className="w-8 h-8 bg-gradient-to-br from-yellow-400 to-orange-500 rounded flex items-center justify-center text-white font-bold text-xs">N</div>
            <div className="flex-1 flex items-center justify-between">
              <span className="font-medium text-white">{model}</span>
              <button className="text-gray-400 hover:text-gray-200">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Resolution Section */}
        <div>
          <label className="text-sm font-medium text-gray-300 mb-3 block">Resolution</label>
          <div className="flex gap-2">
            {['720P', '1080P'].map((res) => (
              <button
                key={res}
                onClick={() => setResolution(res)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  resolution === res
                    ? 'bg-[#2a2a2a] border border-[#3a3a3a] text-white'
                    : 'bg-[#1a1a1a] border border-[#2a2a2a] text-gray-400 hover:border-[#3a3a3a]'
                }`}
              >
                {res}
              </button>
            ))}
          </div>
        </div>

        {/* Aspect Ratio Section */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-medium text-gray-300">Aspect Ratio</label>
            <button
              onClick={() => setAspectRatioExpanded(!aspectRatioExpanded)}
              className="text-xs text-gray-400 hover:text-gray-200 flex items-center gap-1"
            >
              View all
              <svg
                className={`w-3 h-3 transition-transform ${aspectRatioExpanded ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
          {aspectRatioExpanded && (
            <div className="flex gap-2">
              {['16:9', '9:16'].map((ratio) => (
                <button
                  key={ratio}
                  onClick={() => setAspectRatio(ratio)}
                  className={`relative p-2 rounded-lg border transition-colors flex-1 ${
                    aspectRatio === ratio
                      ? 'bg-[#2a2a2a] border-white text-white'
                      : 'bg-[#1a1a1a] border-[#2a2a2a] text-gray-400 hover:border-[#3a3a3a]'
                  }`}
                >
                  <div className={`w-full h-8 rounded border ${
                    aspectRatio === ratio ? 'border-white/30' : 'border-[#2a2a2a]'
                  }`}></div>
                  <span className="text-xs mt-1 block text-center">{ratio}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Create Count Section */}
        <div>
          <label className="text-sm font-medium text-gray-300 mb-3 block">Create Count</label>
          <div className="flex items-center gap-3">
            <input
              type="range"
              min="1"
              max="10"
              value={createCount}
              onChange={(e) => setCreateCount(Number(e.target.value))}
              className="flex-1 h-2 bg-[#2a2a2a] rounded-lg appearance-none cursor-pointer accent-[#0077BE]"
              style={{
                background: `linear-gradient(to right, rgb(124, 58, 237) 0%, rgb(251, 146, 60) ${(createCount - 1) * 11.11}%, #2a2a2a ${(createCount - 1) * 11.11}%, #2a2a2a 100%)`
              }}
            />
            <input
              type="number"
              min="1"
              max="10"
              value={createCount}
              onChange={(e) => setCreateCount(Math.max(1, Math.min(10, Number(e.target.value))))}
              className="w-16 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-[#0077BE] transition-colors"
            />
          </div>
        </div>
      </aside>

      {/* Right Panel - Content Display and Input */}
      <div className="flex-1 flex flex-col bg-black relative">
        {/* Content Tabs */}
        <div className="flex items-center gap-2 p-4 border-b border-[#2a2a2a]">
          <button
            onClick={() => setContentTab('Video')}
            className={`px-4 py-2 text-sm font-medium transition-colors rounded ${
              contentTab === 'Video'
                ? 'bg-white text-black'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Video
          </button>
          <button
            onClick={() => setContentTab('Image')}
            className={`px-4 py-2 text-sm font-medium transition-colors rounded ${
              contentTab === 'Image'
                ? 'bg-white text-black'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Image
          </button>
        </div>

        {/* Scroll to top button */}
        <button className="absolute top-6 right-6 z-10 w-8 h-8 bg-[#2a2a2a] rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#3a3a3a] transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>

        {/* Content Display Area */}
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="text-center">
            <p className="text-white text-xl mb-2 font-bold">Image Not Found</p>
            <p className="text-gray-400">Start creating your first image</p>
          </div>
        </div>

        {/* Input Area at Bottom */}
        <div className="p-6 border-t border-[#2a2a2a]">
          <div className="max-w-4xl mx-auto relative">
            {/* Uploaded Images Preview */}
            {imagePreviews.length > 0 && (
              <div className="mb-3 flex gap-2 flex-wrap">
                {imagePreviews.map((preview, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={preview}
                      alt={`Upload ${index + 1}`}
                      className="w-16 h-16 object-cover rounded-lg border border-[#2a2a2a]"
                    />
                    <button
                      onClick={() => removeImage(index)}
                      className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-4 flex items-center gap-3">
              {/* Quantity Adjuster */}
              <div className="w-16 h-10 bg-[#2a2a2a] rounded-lg flex items-center justify-between px-2 text-white hover:bg-[#3a3a3a] transition-colors flex-shrink-0 text-sm font-medium">
                <button
                  onClick={() => setCreateCount(Math.max(1, createCount - 1))}
                  className="w-6 h-6 flex items-center justify-center hover:bg-[#3a3a3a] rounded transition-colors"
                >
                  -
                </button>
                <span>{createCount}</span>
                <button
                  onClick={() => setCreateCount(Math.min(10, createCount + 1))}
                  className="w-6 h-6 flex items-center justify-center hover:bg-[#3a3a3a] rounded transition-colors"
                >
                  +
                </button>
              </div>

              {/* Image Upload Button */}
              <label className="w-10 h-10 bg-[#2a2a2a] rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#3a3a3a] transition-colors flex-shrink-0 relative cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center">
                  <svg className="w-2.5 h-2.5 text-black" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                  </svg>
                </div>
              </label>

              {/* Text Input */}
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Describe the image you want to create, for example: a perfume product poster, premium look"
                className="flex-1 bg-transparent text-white placeholder-gray-500 focus:outline-none text-sm"
              />

              {/* Create Button */}
              <button className="bg-gradient-to-r from-purple-500 to-orange-500 hover:from-purple-600 hover:to-orange-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors flex items-center gap-2 flex-shrink-0">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                </svg>
                Create
                <span className="text-sm">5</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

