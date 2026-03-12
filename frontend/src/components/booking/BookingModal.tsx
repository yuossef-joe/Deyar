"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Property } from "@/types";
import { X, CheckCircle2, ArrowRight } from "lucide-react";

interface BookingModalProps {
  property: Property;
  onClose: () => void;
}

export default function BookingModal({ property, onClose }: BookingModalProps) {
  const [step, setStep] = useState(1);
  
  const handleNext = () => setStep(s => Math.min(s + 1, 4));
  const handleBack = () => setStep(s => Math.max(s - 1, 1));

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="bg-[#1A3C6E] p-6 text-white flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold">Secure Your Booking</h2>
            <p className="text-blue-200 text-sm mt-1">{property.title}</p>
          </div>
          <button onClick={onClose} className="p-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Tracker */}
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                step === s ? 'bg-[#C8963E] text-white ring-4 ring-[#C8963E]/20' : 
                step > s ? 'bg-[#1A3C6E] text-white' : 'bg-gray-200 text-gray-500'
              }`}>
                {step > s ? <CheckCircle2 className="w-5 h-5" /> : s}
              </div>
              {s < 4 && <div className={`w-12 sm:w-24 h-1 mx-2 rounded ${step > s ? 'bg-[#1A3C6E]' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>

        {/* Modal Body - Step Content */}
        <div className="p-8 min-h-[300px]">
          {step === 1 && (
            <div className="space-y-6 animate-in slide-in-from-right-4">
              <h3 className="text-2xl font-bold text-gray-900">Review Selection</h3>
              <div className="flex gap-4 p-4 border border-gray-200 rounded-xl bg-gray-50">
                {property.coverImageUrl && (
                  <div className="relative w-24 h-24 flex-shrink-0">
                    <Image src={property.coverImageUrl} alt="Thumbnail" fill className="object-cover rounded-lg" />
                  </div>
                )}
                <div>
                  <h4 className="font-bold text-lg">{property.title}</h4>
                  <p className="text-gray-500 text-sm">{property.location?.city}</p>
                  <p className="text-[#1A3C6E] font-bold mt-2">
                    {property.minPrice ? property.minPrice.toLocaleString() : "Contact"} {property.currency}
                  </p>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-in slide-in-from-right-4">
              <h3 className="text-2xl font-bold text-gray-900">Your Details</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                  <input type="text" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3C6E] outline-none" placeholder="John" />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                  <input type="text" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3C6E] outline-none" placeholder="Doe" />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input type="email" className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1A3C6E] outline-none" placeholder="john@example.com" />
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-in slide-in-from-right-4">
              <h3 className="text-2xl font-bold text-gray-900">Payment Authorization</h3>
              <p className="text-gray-500">A reservation hold fee of <strong className="text-gray-900">5,000 EGP</strong> will be authorized on your card.</p>
              <div className="p-4 border border-gray-300 rounded-xl space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                  <input type="text" className="w-full p-3 border border-gray-200 rounded-lg bg-gray-50 outline-none" placeholder="**** **** **** 4242" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Expiry</label>
                    <input type="text" className="w-full p-3 border border-gray-200 rounded-lg bg-gray-50 outline-none" placeholder="MM/YY" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">CVC</label>
                    <input type="text" className="w-full p-3 border border-gray-200 rounded-lg bg-gray-50 outline-none" placeholder="123" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="flex flex-col items-center justify-center text-center space-y-4 py-8 animate-in zoom-in">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-2">
                <CheckCircle2 className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900">Booking Requested!</h3>
              <p className="text-gray-500 max-w-sm">
                Your request for {property.title} has been sent to the developer. You will receive an email confirmation shortly.
              </p>
            </div>
          )}
        </div>

        {/* Modal Footer Actions */}
        <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-between">
          {step > 1 && step < 4 ? (
            <button onClick={handleBack} className="px-6 py-3 font-medium text-gray-600 hover:text-gray-900 transition-colors">
              Back
            </button>
          ) : <div />}
          
          {step < 4 ? (
            <button 
              onClick={handleNext} 
              className="px-8 py-3 bg-[#1A3C6E] text-white font-bold rounded-lg hover:bg-[#15305B] transition-colors shadow-md ml-auto flex items-center"
            >
              {step === 3 ? 'Authorize & Book' : 'Continue'}
              {step !== 3 && <ArrowRight className="w-4 h-4 ml-2" />}
            </button>
          ) : (
            <button 
              onClick={onClose} 
              className="w-full px-8 py-3 bg-[#1A3C6E] text-white font-bold rounded-lg hover:bg-[#15305B] transition-colors shadow-md"
            >
              Done
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
