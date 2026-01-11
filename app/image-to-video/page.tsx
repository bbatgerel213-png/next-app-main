'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '../contexts/LanguageContext';

export default function ImageToVideoPage() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('Start Image');
  const [uploadedImage, setUploadedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [aiPrompt, setAiPrompt] = useState(false);
  const [promptText, setPromptText] = useState('');
  const [model, setModel] = useState('Gemini Veo 3');
  const [quality, setQuality] = useState('Quality V2.0');
  const [resolution, setResolution] = useState('512P');
  const [duration, setDuration] = useState('5s');

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      setUploadedImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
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
            className="flex flex-col items-center gap-1 p-2 rounded-lg bg-[#1a1a1a] group"
          >
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-xs text-white text-center">{t('nav.imageToVideo')}</span>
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
        <h1 className="text-2xl font-bold text-white">Image to Video AI</h1>

        {/* Navigation Tabs */}
        <div className="flex gap-2 border-b border-[#2a2a2a] pb-3">
          {['Start Image', 'Between Images', 'Reference Images'].map((tab) => (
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

        {/* Image Upload Area */}
        <div>
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            className="border-2 border-dashed border-[#3a3a3a] rounded-lg p-8 text-center cursor-pointer hover:border-[#0077BE] transition-colors relative"
          >
            {imagePreview ? (
              <div className="relative">
                <img
                  src={imagePreview}
                  alt="Uploaded"
                  className="max-w-full max-h-64 mx-auto rounded-lg"
                />
                <button
                  onClick={() => {
                    setUploadedImage(null);
                    setImagePreview(null);
                    if (imagePreview) URL.revokeObjectURL(imagePreview);
                  }}
                  className="absolute top-2 right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            ) : (
              <>
                <label className="cursor-pointer">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <div className="flex flex-col items-center gap-3">
                    <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    <p className="text-gray-400 text-sm">Click or drop an image to upload</p>
                  </div>
                </label>
              </>
            )}
          </div>
          
          <div className="flex gap-2 mt-3">
            <button className="flex-1 bg-[#2a2a2a] hover:bg-[#3a3a3a] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              Select asset
            </button>
            <button className="flex-1 bg-[#2a2a2a] hover:bg-[#3a3a3a] text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
              Create image
            </button>
          </div>
        </div>

        {/* Description Field */}
        <div>
          <label className="text-sm font-medium text-gray-300 mb-2 block">
            Describe the video content generated from this image
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Enter description..."
            className="w-full bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-[#0077BE] transition-colors resize-none min-h-[100px]"
          />
        </div>

        {/* AI Prompt Section */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-gray-300">AI Prompt</label>
            <button
              onClick={() => setAiPrompt(!aiPrompt)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                aiPrompt ? 'bg-[#0077BE]' : 'bg-gray-600'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  aiPrompt ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          
          {aiPrompt && (
            <textarea
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              placeholder="Enter AI prompt..."
              maxLength={2000}
              className="w-full bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-[#0077BE] transition-colors resize-none min-h-[100px]"
            />
          )}
          {aiPrompt && (
            <div className="text-right text-xs text-gray-500">
              {promptText.length}/2000
            </div>
          )}
        </div>

        {/* Model Section */}
        <div>
          <label className="text-sm font-medium text-gray-300 mb-3 block">Model</label>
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

        {/* Generation Settings */}
        <div className="flex gap-2">
          <select
            value={quality}
            onChange={(e) => setQuality(e.target.value)}
            className="flex-1 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-[#0077BE] transition-colors"
          >
            <option value="Quality V2.0">Quality V2.0</option>
            <option value="Quality V1.0">Quality V1.0</option>
          </select>
          
          <select
            value={resolution}
            onChange={(e) => setResolution(e.target.value)}
            className="flex-1 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-[#0077BE] transition-colors"
          >
            <option value="512P">512P</option>
            <option value="720P">720P</option>
            <option value="1080P">1080P</option>
          </select>
          
          <select
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            className="flex-1 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-[#0077BE] transition-colors"
          >
            <option value="5s">5s</option>
            <option value="10s">10s</option>
            <option value="15s">15s</option>
          </select>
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

        {/* Main Display Area */}
        <div className="flex-1 flex items-center justify-center p-8 relative">
          <div className="max-w-2xl w-full aspect-[3/4] bg-[#1a1a1a] rounded-lg overflow-hidden border border-[#2a2a2a]">
            {imagePreview ? (
              <img
                src={imagePreview}
                alt="Preview"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                <p>No image uploaded</p>
              </div>
            )}
          </div>
        </div>

        {/* Prompt Bar */}
        <div className="p-4 bg-[#1a1a1a] border-t border-[#2a2a2a]">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <p className="text-sm text-gray-300">
              Prompt: {description || 'A woman elegantly puts on a pair of stylish glasses with red frames.'}
            </p>
            <button className="text-[#0077BE] hover:text-[#4da8d9] font-medium text-sm flex items-center gap-1">
              Create <span>&gt;</span>
            </button>
          </div>
        </div>

        {/* Generated Content Carousel */}
        <div className="p-4 bg-[#1a1a1a] border-t border-[#2a2a2a]">
          <div className="max-w-4xl mx-auto flex items-center gap-2">
            <button className="w-8 h-8 bg-[#2a2a2a] rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#3a3a3a] transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            
            <div className="flex-1 flex gap-3 overflow-x-auto">
              {[1, 2, 3, 4, 5].map((item) => (
                <div
                  key={item}
                  className="flex-shrink-0 w-24 h-24 bg-[#2a2a2a] rounded-lg border border-[#3a3a3a] overflow-hidden"
                >
                  <div className="w-full h-full bg-gradient-to-br from-purple-500/20 to-orange-500/20 flex items-center justify-center text-gray-400 text-xs">
                    {item}
                  </div>
                </div>
              ))}
            </div>
            
            <button className="w-8 h-8 bg-[#2a2a2a] rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#3a3a3a] transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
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
