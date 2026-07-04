"use client";

import { useState } from 'react';
import { X, Image as ImageIcon } from 'lucide-react';

interface AddSpotModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function AddSpotModal({ isOpen, onClose, onSuccess }: AddSpotModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    contact: '',
    opens_at: '',
    closes_at: '',
    address: '',
    google_maps_link: '',
    image_url: '',
    description: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    if (file.size > 2 * 1024 * 1024) {
      alert("File size must be under 2MB");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData(prev => ({ ...prev, image_url: reader.result as string }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/spots', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        onSuccess();
        onClose();
        setFormData({
          name: '', price: '', contact: '', opens_at: '', closes_at: '',
          address: '', google_maps_link: '', image_url: '', description: ''
        });
      } else {
        const errorData = await res.json();
        alert(`Failed to add spot: ${errorData.error}`);
      }
    } catch (error) {
      console.error(error);
      alert("Error adding spot.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative w-full max-w-2xl bg-[#0a0a0a] border border-[#FF9800]/20 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="p-6 md:p-8 overflow-y-auto">
          <button 
            onClick={onClose}
            className="absolute top-6 right-6 text-gray-500 hover:text-white bg-black/50 rounded-full p-1 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="mb-8">
            <h2 className="text-xl md:text-2xl font-bold text-white uppercase tracking-wider mb-2">Add a Fry Spot</h2>
            <p className="text-gray-400 text-sm">Help the community find great Loaded Fries.</p>
            <p className="text-[#FF9800] text-xs mt-4">Fields marked * are required</p>
          </div>
          
          <form onSubmit={handleSubmit} className="flex flex-col gap-8">
            {/* BASIC INFO */}
            <div>
              <h3 className="text-[#FF9800] text-sm font-bold tracking-wider mb-4">BASIC INFO</h3>
              <div className="flex flex-col gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">Spot Name <span className="text-[#FF9800]">*</span></label>
                  <input 
                    required
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-transparent border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#FF9800] transition-colors placeholder-gray-600 text-sm"
                    placeholder="e.g. Basheer Ikka de Thattukada"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">Fry Price (Rs.) <span className="text-[#FF9800]">*</span></label>
                    <input 
                      required
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleChange}
                      className="w-full bg-transparent border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#FF9800] transition-colors placeholder-gray-600 text-sm"
                      placeholder="e.g. 150"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">Contact Number <span className="text-gray-600 lowercase">(optional)</span></label>
                    <input 
                      type="text"
                      name="contact"
                      value={formData.contact}
                      onChange={handleChange}
                      className="w-full bg-transparent border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#FF9800] transition-colors placeholder-gray-600 text-sm"
                      placeholder="+91 98..."
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">Opens At <span className="text-[#FF9800]">*</span></label>
                    <input 
                      required
                      type="time"
                      name="opens_at"
                      value={formData.opens_at}
                      onChange={handleChange}
                      className="w-full bg-transparent border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#FF9800] transition-colors text-sm [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">Closes At <span className="text-[#FF9800]">*</span></label>
                    <input 
                      required
                      type="time"
                      name="closes_at"
                      value={formData.closes_at}
                      onChange={handleChange}
                      className="w-full bg-transparent border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#FF9800] transition-colors text-sm [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* LOCATION */}
            <div>
              <h3 className="text-[#FF9800] text-sm font-bold tracking-wider mb-4">LOCATION</h3>
              <div className="flex flex-col gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">Address <span className="text-[#FF9800]">*</span></label>
                  <input 
                    required
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full bg-transparent border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#FF9800] transition-colors placeholder-gray-600 text-sm"
                    placeholder="Beach Road, Kozhikode, Kerala"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide">Google Maps Link <span className="text-[#FF9800]">*</span></label>
                  <input 
                    required
                    type="url"
                    name="google_maps_link"
                    value={formData.google_maps_link}
                    onChange={handleChange}
                    className="w-full bg-transparent border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#FF9800] transition-colors placeholder-gray-600 text-sm"
                    placeholder="Paste any Google Maps link"
                  />
                </div>
              </div>
            </div>

            {/* PHOTOS */}
            <div>
              <h3 className="text-[#FF9800] text-sm font-bold tracking-wider mb-4 flex items-center gap-2">
                PHOTOS <span className="text-[#FF9800]">*</span> 
                <span className="text-gray-600 font-normal lowercase tracking-normal text-[10px] sm:text-xs">AT LEAST 1 (max 3, under 2MB each)</span>
              </h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="aspect-square border border-dashed border-gray-700 rounded-xl flex flex-col items-center justify-center text-gray-600 hover:border-[#FF9800] transition-colors relative overflow-hidden group bg-[#121212]">
                  {formData.image_url ? (
                    <img src={formData.image_url} alt="preview" className="w-full h-full object-cover" />
                  ) : (
                    <>
                      <ImageIcon className="w-6 h-6 mb-2" />
                      <span className="text-[10px] sm:text-xs font-medium">Upload Photo</span>
                    </>
                  )}
                  <input 
                    key="file-upload-input"
                    type="file" 
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer" 
                  />
                </div>
                <div className="aspect-square border border-dashed border-gray-800 rounded-xl flex flex-col items-center justify-center text-gray-700 opacity-50 cursor-not-allowed bg-[#121212]">
                  <ImageIcon className="w-6 h-6 mb-2" />
                  <span className="text-[10px] sm:text-xs font-medium">Photo 2</span>
                </div>
                <div className="aspect-square border border-dashed border-gray-800 rounded-xl flex flex-col items-center justify-center text-gray-700 opacity-50 cursor-not-allowed bg-[#121212]">
                  <ImageIcon className="w-6 h-6 mb-2" />
                  <span className="text-[10px] sm:text-xs font-medium">Photo 3</span>
                </div>
              </div>
            </div>

            {/* DESCRIPTION */}
            <div>
              <h3 className="text-[#FF9800] text-sm font-bold tracking-wider mb-4">DESCRIPTION <span className="text-gray-600 font-normal lowercase tracking-normal text-xs ml-2">(optional)</span></h3>
              <textarea 
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows={3}
                className="w-full bg-transparent border border-gray-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#FF9800] transition-colors placeholder-gray-600 text-sm resize-none"
                placeholder="What makes these fries special?"
              />
            </div>
            
            <div className="pt-4 border-t border-gray-800">
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-[#FF9800] hover:bg-[#E65100] text-white rounded-full py-4 font-bold uppercase tracking-wider transition-colors disabled:opacity-50"
              >
                {isSubmitting ? 'Adding...' : 'Submit Spot'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
