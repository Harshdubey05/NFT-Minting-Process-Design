import { useState } from 'react';
import { motion } from 'motion/react';
import { Image as ImageIcon, FileText, Hash, Network, Loader2, CheckCircle } from 'lucide-react';
import type { NFTData } from '../App';

interface MintConfirmationProps {
  nftData: NFTData;
  onNext: () => void;
  onBack: () => void;
}

type MintStatus = 'idle' | 'minting' | 'success';

export function MintConfirmation({ nftData, onNext, onBack }: MintConfirmationProps) {
  const [mintStatus, setMintStatus] = useState<MintStatus>('idle');

  const handleMint = () => {
    setMintStatus('minting');
    
    // Simulate minting process
    setTimeout(() => {
      setMintStatus('success');
      setTimeout(() => {
        onNext();
      }, 1500);
    }, 3000);
  };

  const blockchainLabel = {
    ethereum: 'Ethereum',
    polygon: 'Polygon',
    solana: 'Solana',
    binance: 'Binance Smart Chain'
  }[nftData.blockchain];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-indigo-900/20 p-8 transition-colors duration-300"
    >
      <h2 className="text-indigo-600 dark:text-indigo-400 mb-2">Confirm Minting</h2>
      <p className="text-gray-600 dark:text-gray-400 mb-8">
        Review your NFT details before minting
      </p>

      {/* Transaction Summary */}
      <div className="bg-gradient-to-br from-indigo-50 to-violet-50 dark:from-indigo-950/30 dark:to-violet-950/30 rounded-xl p-6 mb-8 border border-transparent dark:border-gray-700">
        <h3 className="text-gray-900 dark:text-gray-100 mb-4">Transaction Summary</h3>
        
        <div className="space-y-4">
          {/* Preview Image */}
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
              {nftData.preview && (
                nftData.file?.type.startsWith('image/') ? (
                  <img
                    src={nftData.preview}
                    alt="NFT Preview"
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
            <div className="flex-1">
              <p className="text-gray-900 dark:text-gray-100">{nftData.name}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">NFT Asset</p>
            </div>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-600 to-transparent" />

          {/* Details */}
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <div className="flex-1">
                <p className="text-sm text-gray-500 dark:text-gray-400">Description</p>
                <p className="text-gray-700 dark:text-gray-300 line-clamp-2">{nftData.description}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Hash className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <div className="flex-1">
                <p className="text-sm text-gray-500 dark:text-gray-400">Supply</p>
                <p className="text-gray-700 dark:text-gray-300">{nftData.supply} {parseInt(nftData.supply) === 1 ? 'copy' : 'copies'}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <Network className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              <div className="flex-1">
                <p className="text-sm text-gray-500 dark:text-gray-400">Blockchain</p>
                <p className="text-gray-700 dark:text-gray-300">{blockchainLabel}</p>
              </div>
            </div>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-600 to-transparent" />

          {/* Estimated Fees */}
          <div className="flex justify-between items-center">
            <span className="text-gray-600 dark:text-gray-400">Estimated Gas Fee</span>
            <span className="text-gray-900 dark:text-gray-100">~0.0042 ETH</span>
          </div>
        </div>
      </div>

      {/* Status Messages */}
      {mintStatus === 'minting' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800 rounded-xl flex items-center gap-3"
        >
          <Loader2 className="w-5 h-5 text-indigo-600 dark:text-indigo-400 animate-spin" />
          <span className="text-indigo-700 dark:text-indigo-300">Minting in progress...</span>
        </motion.div>
      )}

      {mintStatus === 'success' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-6 p-4 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-xl flex items-center gap-3"
        >
          <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
          <span className="text-green-700 dark:text-green-300">NFT Minted Successfully 🎉</span>
        </motion.div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button
          onClick={onBack}
          disabled={mintStatus !== 'idle'}
          className="flex-1 px-6 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-400 dark:hover:border-gray-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Back
        </button>
        <button
          onClick={handleMint}
          disabled={mintStatus !== 'idle'}
          className="relative flex-1 px-6 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-500 dark:to-violet-500 text-white rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden group"
        >
          <span className="relative z-10">
            {mintStatus === 'idle' && 'Confirm Mint'}
            {mintStatus === 'minting' && 'Minting...'}
            {mintStatus === 'success' && 'Minted!'}
          </span>
          {mintStatus === 'idle' && (
            <span className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600 dark:from-violet-400 dark:to-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          )}
          {mintStatus === 'idle' && (
            <span className="absolute inset-0 shadow-[0_0_20px_rgba(99,102,241,0.5)] dark:shadow-[0_0_20px_rgba(129,140,248,0.3)] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          )}
        </button>
      </div>

      {/* Info Note */}
      <p className="text-sm text-gray-500 dark:text-gray-400 text-center mt-6">
        By minting, you agree to our terms and conditions
      </p>
    </motion.div>
  );
}