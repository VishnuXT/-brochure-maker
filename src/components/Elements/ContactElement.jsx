import React from 'react';
import { Phone, Mail, MapPin, Globe } from 'lucide-react';

export const ContactElement = ({ element }) => {
  const info = element.contactInfo;
  if (!info) return null;

  return (
    <div
      className="w-full h-full flex flex-col justify-center gap-1.5 p-3 text-xs"
      style={{
        backgroundColor: element.fill || 'transparent',
        color: element.textStyle?.color || '#374151',
        borderRadius: element.border?.radius,
      }}
    >
      {info.phone && (
        <div className="flex items-center gap-2">
          <Phone size={13} className="shrink-0 text-blue-600" /> <span>{info.phone}</span>
        </div>
      )}
      {info.email && (
        <div className="flex items-center gap-2">
          <Mail size={13} className="shrink-0 text-blue-600" /> <span>{info.email}</span>
        </div>
      )}
      {info.address && (
        <div className="flex items-center gap-2">
          <MapPin size={13} className="shrink-0 text-blue-600" /> <span>{info.address}</span>
        </div>
      )}
      {info.website && (
        <div className="flex items-center gap-2">
          <Globe size={13} className="shrink-0 text-blue-600" /> <span>{info.website}</span>
        </div>
      )}
    </div>
  );
};
