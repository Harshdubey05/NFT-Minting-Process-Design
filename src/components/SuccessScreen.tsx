import { motion } from 'motion/react';
import { ExternalLink, CheckCircle, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import type { NFTData } from '../App';

interface SuccessScreenProps {
  nftData: NFTData;
  onReset: () => void;
}

export function SuccessScreen({ nftData, onReset }: SuccessScreenProps) {
  const [copied, setCopied] = useState(false);
  
  // Generate a mock token ID
  const tokenId = `0x${Math.random().toString(16).slice(2, 10)}${Math.random().toString(16).slice(2, 10)}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(tokenId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const confettiVariants = {
    hidden: { opacity: 0, y: -20, scale: 0 },
    visible: (i: number) => ({
      opacity: [0, 1, 0],
      y: [0, 200],
      x: [0, Math.random() * 200 - 100],
      scale: [0, 1, 0.5],
      rotate: Math.random() * 360,
      transition: {
        duration: 2,
        delay: i * 0.1,
        ease: "easeOut"
      }
    })
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-indigo-900/20 p-8 relative overflow-hidden transition-colors duration-300"
    >
      {/* Confetti Animation */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            custom={i}
            variants={confettiVariants}
            initial="hidden"
            animate="visible"
            className="absolute top-0 left-1/2"
            style={{
              width: '10px',
              height: '10px',
              borderRadius: Math.random() > 0.5 ? '50%' : '0',
              background: ['#6366f1', '#8b5cf6', '#a855f7', '#ec4899'][Math.floor(Math.random() * 4)]
            }}
          />
        ))}
      </div>

      {/* Success Icon */}
      <div className="flex justify-center mb-6">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="w-20 h-20 bg-gradient-to-r from-green-400 to-emerald-500 dark:from-green-500 dark:to-emerald-600 rounded-full flex items-center justify-center"
        >
          <CheckCircle className="w-12 h-12 text-white" />
        </motion.div>
      </div>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center text-indigo-600 dark:text-indigo-400 mb-2"
      >
        NFT Minted Successfully! 🎉
      </motion.h2>
      
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="text-center text-gray-600 dark:text-gray-400 mb-8"
      >
        Your NFT has been successfully minted and is now live on the blockchain
      </motion.p>

      {/* NFT Preview Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-br from-indigo-50 to-violet-50 dark:from-indigo-950/30 dark:to-violet-950/30 rounded-xl p-6 mb-6 border border-transparent dark:border-gray-700"
      >
        <div className="flex gap-6">
          {/* NFT Image */}
          <div className="w-40 h-40 rounded-lg overflow-hidden flex-shrink-0 shadow-lg">
            {nftData.preview && (
              nftData.file?.type.startsWith('image/') ? (
                <img
                  src={nftData.preview}
                  alt={nftData.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <video
                  src={nftData.preview}
                  className="w-full h-full object-cover"
                />
              )
            )}
          </div>

          {/* NFT Info */}
          <div className="flex-1">
            <h3 className="text-gray-900 dark:text-gray-100 mb-2">{nftData.name}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
              {nftData.description}
            </p>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500 dark:text-gray-400">Supply:</span>
                <span className="text-sm text-gray-700 dark:text-gray-300">{nftData.supply}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500 dark:text-gray-400">Blockchain:</span>
                <span className="text-sm text-gray-700 dark:text-gray-300 capitalize">{nftData.blockchain}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Token ID */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-gray-50 dark:bg-gray-900 rounded-xl p-4 mb-6 border border-transparent dark:border-gray-700"
      >
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Token ID</p>
            <p className="text-gray-900 dark:text-gray-100 font-mono text-sm break-all">{tokenId}</p>
          </div>
          <button
            onClick={handleCopy}
            className="ml-4 p-2 hover:bg-white dark:hover:bg-gray-800 rounded-lg transition-all duration-300"
          >
            {copied ? (
              <Check className="w-5 h-5 text-green-600 dark:text-green-400" />
            ) : (
              <Copy className="w-5 h-5 text-gray-400 dark:text-gray-500" />
            )}
          </button>
        </div>
      </motion.div>

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="space-y-3"
      >
        <button className="w-full px-6 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-500 dark:to-violet-500 text-white rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 group">
          <span>View on OpenSea</span>
          <ExternalLink className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
        </button>

        <div className="flex gap-3">
          <button className="flex-1 px-6 py-3 border-2 border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-400 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-950/30 hover:border-indigo-300 dark:hover:border-indigo-700 transition-all duration-300">
            Share NFT
          </button>
          <button
            onClick={onReset}
            className="flex-1 px-6 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-400 dark:hover:border-gray-500 transition-all duration-300"
          >
            Mint Another
          </button>
        </div>
      </motion.div>

      {/* Additional Info */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="text-sm text-gray-500 dark:text-gray-400 text-center mt-6"
      >
        Transaction confirmed in 3 blocks • Gas used: 0.0042 ETH
      </motion.p>
    </motion.div>
  );
}