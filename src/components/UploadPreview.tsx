import { useState, useRef } from 'react';
import { Upload, Image as ImageIcon, Video } from 'lucide-react';
import { motion } from 'motion/react';
import type { NFTData } from '../App';

interface UploadPreviewProps {
  nftData: NFTData;
  updateNFTData: (data: Partial<NFTData>) => void;
  onNext: () => void;
}

export function UploadPreview({ nftData, updateNFTData, onNext }: UploadPreviewProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    handleFile(file);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleFile = (file: File) => {
    if (file && (file.type.startsWith('image/') || file.type.startsWith('video/'))) {
      const reader = new FileReader();
      reader.onload = (e) => {
        updateNFTData({
          file,
          preview: e.target?.result as string
        });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-indigo-900/20 p-8 transition-colors duration-300"
    >
      <h2 className="text-indigo-600 dark:text-indigo-400 mb-2">Upload Your NFT</h2>
      <p className="text-gray-600 dark:text-gray-400 mb-8">
        Upload an image or video to get started. Supported formats: JPG, PNG, GIF, MP4
      </p>

      {!nftData.preview ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={handleClick}
          className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-300 ${
            isDragging
              ? 'border-indigo-500 dark:border-indigo-400 bg-indigo-50 dark:bg-indigo-950/30 scale-105'
              : 'border-gray-300 dark:border-gray-600 hover:border-indigo-400 dark:hover:border-indigo-500 hover:bg-gray-50 dark:hover:bg-gray-700/50'
          }`}
        >
          <div className="flex flex-col items-center">
            <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 transition-all duration-300 ${
              isDragging ? 'bg-indigo-100 dark:bg-indigo-900/50' : 'bg-gray-100 dark:bg-gray-700'
            }`}>
              <Upload className={`w-8 h-8 transition-colors duration-300 ${
                isDragging ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-400 dark:text-gray-500'
              }`} />
            </div>
            <p className="text-gray-700 dark:text-gray-300 mb-2">
              {isDragging ? 'Drop your file here' : 'Drag & drop your file here'}
            </p>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">or</p>
            <button className="px-6 py-2 bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-500 dark:to-violet-500 text-white rounded-lg hover:shadow-lg transition-all duration-300">
              Browse Files
            </button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,video/*"
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          <div className="relative">
            {nftData.file?.type.startsWith('image/') ? (
              <img
                src={nftData.preview}
                alt="NFT Preview"
                className="w-full h-96 object-cover rounded-xl"
              />
            ) : (
              <video
                src={nftData.preview}
                controls
                className="w-full h-96 object-cover rounded-xl"
              />
            )}
            <button
              onClick={() => updateNFTData({ file: null, preview: '' })}
              className="absolute top-4 right-4 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm px-4 py-2 rounded-lg hover:bg-white dark:hover:bg-gray-800 transition-all duration-300 shadow-lg text-gray-700 dark:text-gray-300"
            >
              Change File
            </button>
          </div>

          <div className="mt-6 p-4 bg-gradient-to-r from-indigo-50 to-violet-50 dark:from-indigo-950/30 dark:to-violet-950/30 rounded-xl">
            <div className="flex items-center gap-3">
              {nftData.file?.type.startsWith('image/') ? (
                <ImageIcon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              ) : (
                <Video className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              )}
              <div>
                <p className="text-gray-700 dark:text-gray-300">{nftData.file?.name}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {(nftData.file?.size! / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={onNext}
            className="w-full mt-8 px-6 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-500 dark:to-violet-500 text-white rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300"
          >
            Continue to Details
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}