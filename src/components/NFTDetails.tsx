import { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import type { NFTData } from '../App';

interface NFTDetailsProps {
  nftData: NFTData;
  updateNFTData: (data: Partial<NFTData>) => void;
  onNext: () => void;
  onBack: () => void;
}

const blockchains = [
  { value: 'ethereum', label: 'Ethereum' },
  { value: 'polygon', label: 'Polygon' },
  { value: 'solana', label: 'Solana' },
  { value: 'binance', label: 'Binance Smart Chain' }
];

export function NFTDetails({ nftData, updateNFTData, onNext, onBack }: NFTDetailsProps) {
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const handleBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    validateField(field);
  };

  const validateField = (field: string) => {
    const value = nftData[field as keyof NFTData];
    const isEmpty = !value || value === '';
    setErrors(prev => ({ ...prev, [field]: isEmpty }));
    return !isEmpty;
  };

  const handleSubmit = () => {
    const fields = ['name', 'description', 'supply'];
    const newTouched: Record<string, boolean> = {};
    const newErrors: Record<string, boolean> = {};
    
    fields.forEach(field => {
      newTouched[field] = true;
      const value = nftData[field as keyof NFTData];
      newErrors[field] = !value || value === '';
    });

    setTouched(newTouched);
    setErrors(newErrors);

    const hasErrors = Object.values(newErrors).some(error => error);
    if (!hasErrors) {
      onNext();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg dark:shadow-indigo-900/20 p-8 transition-colors duration-300"
    >
      <h2 className="text-indigo-600 dark:text-indigo-400 mb-2">Enter NFT Details</h2>
      <p className="text-gray-600 dark:text-gray-400 mb-8">
        Provide information about your NFT to complete the listing
      </p>

      <div className="space-y-6">
        {/* Name Field */}
        <div>
          <label htmlFor="name" className="block text-gray-700 dark:text-gray-300 mb-2">
            NFT Name *
          </label>
          <input
            id="name"
            type="text"
            value={nftData.name}
            onChange={(e) => updateNFTData({ name: e.target.value })}
            onBlur={() => handleBlur('name')}
            placeholder="Enter a unique name for your NFT"
            className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 ${
              touched.name && errors.name
                ? 'border-red-500 dark:border-red-400 focus:border-red-500 dark:focus:border-red-400 focus:ring-4 focus:ring-red-100 dark:focus:ring-red-900/30'
                : 'border-gray-200 dark:border-gray-700 focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 dark:focus:ring-indigo-900/30'
            } outline-none`}
          />
          {touched.name && errors.name && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-500 dark:text-red-400 text-sm mt-1"
            >
              Name is required
            </motion.p>
          )}
        </div>

        {/* Description Field */}
        <div>
          <label htmlFor="description" className="block text-gray-700 dark:text-gray-300 mb-2">
            Description *
          </label>
          <textarea
            id="description"
            value={nftData.description}
            onChange={(e) => updateNFTData({ description: e.target.value })}
            onBlur={() => handleBlur('description')}
            placeholder="Describe your NFT, its story, or unique features"
            rows={4}
            className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 resize-none bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 ${
              touched.description && errors.description
                ? 'border-red-500 dark:border-red-400 focus:border-red-500 dark:focus:border-red-400 focus:ring-4 focus:ring-red-100 dark:focus:ring-red-900/30'
                : 'border-gray-200 dark:border-gray-700 focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 dark:focus:ring-indigo-900/30'
            } outline-none`}
          />
          {touched.description && errors.description && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-500 dark:text-red-400 text-sm mt-1"
            >
              Description is required
            </motion.p>
          )}
        </div>

        {/* Supply Field */}
        <div>
          <label htmlFor="supply" className="block text-gray-700 dark:text-gray-300 mb-2">
            Supply *
          </label>
          <input
            id="supply"
            type="number"
            min="1"
            value={nftData.supply}
            onChange={(e) => updateNFTData({ supply: e.target.value })}
            onBlur={() => handleBlur('supply')}
            placeholder="Number of copies (e.g., 1 for unique)"
            className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 placeholder:text-gray-400 dark:placeholder:text-gray-500 ${
              touched.supply && errors.supply
                ? 'border-red-500 dark:border-red-400 focus:border-red-500 dark:focus:border-red-400 focus:ring-4 focus:ring-red-100 dark:focus:ring-red-900/30'
                : 'border-gray-200 dark:border-gray-700 focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 dark:focus:ring-indigo-900/30'
            } outline-none`}
          />
          {touched.supply && errors.supply && (
            <motion.p
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-red-500 dark:text-red-400 text-sm mt-1"
            >
              Supply is required
            </motion.p>
          )}
        </div>

        {/* Blockchain Dropdown */}
        <div>
          <label htmlFor="blockchain" className="block text-gray-700 dark:text-gray-300 mb-2">
            Blockchain *
          </label>
          <div className="relative">
            <select
              id="blockchain"
              value={nftData.blockchain}
              onChange={(e) => updateNFTData({ blockchain: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 focus:border-indigo-500 dark:focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 dark:focus:ring-indigo-900/30 outline-none appearance-none cursor-pointer transition-all duration-300"
            >
              {blockchains.map((chain) => (
                <option key={chain.value} value={chain.value}>
                  {chain.label}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 dark:text-gray-500 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-4 mt-8">
        <button
          onClick={onBack}
          className="flex-1 px-6 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 hover:border-gray-400 dark:hover:border-gray-500 transition-all duration-300"
        >
          Back
        </button>
        <button
          onClick={handleSubmit}
          className="flex-1 px-6 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 dark:from-indigo-500 dark:to-violet-500 text-white rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300"
        >
          Continue to Confirmation
        </button>
      </div>
    </motion.div>
  );
}