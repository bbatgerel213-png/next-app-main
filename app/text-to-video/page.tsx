'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '../contexts/LanguageContext';
import LanguageSelector from '../components/LanguageSelector';

export default function TextToVideoPage() {
  const { t } = useLanguage();
  const [text, setText] = useState('');
  const [model, setModel] = useState('Gemini Veo 3');
  const [audio, setAudio] = useState(false);
  const [multiShot, setMultiShot] = useState(false);
  const [duration, setDuration] = useState('5s');
  const [resolution, setResolution] = useState('360P');
  const [previewMode, setPreviewMode] = useState(false);
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [aspectRatioExpanded, setAspectRatioExpanded] = useState(true);
  const [uploadedImages, setUploadedImages] = useState<File[]>([]);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const newFiles = Array.from(files);
      setUploadedImages([...uploadedImages, ...newFiles]);
      
      // Create preview URLs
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
            className="flex flex-col items-center gap-1 p-2 rounded-lg bg-[#1a1a1a] group"
          >
            <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z" />
            </svg>
            <span className="text-xs text-white text-center">{t('nav.textToVideo')}</span>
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
        {/* Model Section */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-medium text-gray-300">Model</label>
            <button className="text-gray-400 hover:text-gray-200">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
              </svg>
            </button>
          </div>
          <div className="space-y-2">
            {[
              { name: 'Gemini Veo 3', badge: null, gradient: 'from-green-400 to-blue-500' }
            ].map((modelOption) => (
              <div
                key={modelOption.name}
                onClick={() => setModel(modelOption.name)}
                className={`bg-[#2a2a2a] border rounded-lg p-3 flex items-center gap-3 cursor-pointer transition-colors ${
                  model === modelOption.name
                    ? 'border-[#0077BE] bg-[#2a2a2a]'
                    : 'border-[#3a3a3a] hover:bg-[#2f2f2f]'
                }`}
              >
                <div className={`w-12 h-8 bg-gradient-to-br ${modelOption.gradient} rounded flex-shrink-0`}></div>
                <div className="flex-1 flex items-center justify-between">
                  <span className="font-medium text-white">{modelOption.name}</span>
                  {modelOption.badge && (
                    <span className="text-xs bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full">
                      {modelOption.badge}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Audio Section */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-300">Audio</label>
              <button className="text-gray-500 hover:text-gray-400">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
            <span className="text-xs bg-green-500/20 text-green-300 px-2 py-0.5 rounded-full">New</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-400"></span>
            <button
              onClick={() => setAudio(!audio)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                audio ? 'bg-[#0077BE]' : 'bg-gray-600'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  audio ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Multi-Shot Section */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-300">Multi-Shot</label>
              <button className="text-gray-500 hover:text-gray-400">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
            <span className="text-xs bg-green-500/20 text-green-300 px-2 py-0.5 rounded-full">New</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-400"></span>
            <button
              onClick={() => setMultiShot(!multiShot)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                multiShot ? 'bg-[#0077BE]' : 'bg-gray-600'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  multiShot ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Duration Section */}
        <div>
          <label className="text-sm font-medium text-gray-300 mb-3 block">Duration</label>
          <input
            type="text"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="w-full bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-[#0077BE] transition-colors"
            placeholder="5s"
          />
        </div>

        {/* Resolution Section */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-medium text-gray-300">Resolution</label>
          </div>
          <div className="mb-2">
            <div className="flex items-center gap-2 text-purple-400 text-xs">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span>3 Free Trial Left</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {['360P', '540P', '720P', '1080P'].map((res) => (
              <button
                key={res}
                onClick={() => setResolution(res)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors relative ${
                  resolution === res
                    ? 'bg-[#2a2a2a] border border-[#3a3a3a] text-white'
                    : 'bg-[#1a1a1a] border border-[#2a2a2a] text-gray-400 hover:border-[#3a3a3a]'
                }`}
              >
                {res}
                {(res === '720P' || res === '1080P') && (
                  <svg className="absolute top-1 right-1 w-3 h-3 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Preview Mode Section */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium text-gray-300">Preview Mode</label>
              <button className="text-gray-500 hover:text-gray-400">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-400"></span>
            <button
              onClick={() => setPreviewMode(!previewMode)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                previewMode ? 'bg-[#0077BE]' : 'bg-gray-600'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  previewMode ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Aspect Ratio Section */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-medium text-gray-300">Aspect Ratio</label>
            <button
              onClick={() => setAspectRatioExpanded(!aspectRatioExpanded)}
              className="text-gray-400 hover:text-gray-200 transition-colors"
            >
              <svg
                className={`w-4 h-4 transition-transform ${aspectRatioExpanded ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
          {aspectRatioExpanded && (
            <div className="flex gap-2 flex-wrap">
              {['16:9', '9:16'].map((ratio) => (
                <button
                  key={ratio}
                  onClick={() => setAspectRatio(ratio)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors border ${
                    aspectRatio === ratio
                      ? 'bg-[#2a2a2a] border-[#3a3a3a] text-white'
                      : 'bg-[#1a1a1a] border-[#2a2a2a] text-gray-400 hover:border-[#3a3a3a]'
                  }`}
                >
                  {ratio}
                </button>
              ))}
            </div>
          )}
        </div>
      </aside>

      {/* Right Panel - Video Display and Input */}
      <div className="flex-1 flex flex-col bg-black relative">
        {/* Scroll to top button */}
        <button className="absolute top-6 right-6 z-10 w-8 h-8 bg-[#2a2a2a] rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#3a3a3a] transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
          </svg>
        </button>

        {/* Video Display Area */}
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="text-center">
            <p className="text-white text-xl mb-2">Video Not Found</p>
            <p className="text-gray-400">Start creating your first video</p>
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
              <label className="w-10 h-10 bg-[#2a2a2a] rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#3a3a3a] transition-colors flex-shrink-0 relative cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                />
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <svg className="w-3 h-3 absolute bottom-1 right-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                </svg>
              </label>
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Describe the content you want to create"
                className="flex-1 bg-transparent text-white placeholder-gray-500 focus:outline-none text-sm"
              />
              <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors flex items-center gap-2 flex-shrink-0">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd" />
                </svg>
                Create
                <span className="text-sm">20</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
