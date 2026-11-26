import React from 'react';
import * as LucideIcons from 'lucide-react';

export const IconElement = ({ element }) => {
  const iconName = element.iconName || 'Star';
  const IconComponent = LucideIcons[iconName] || LucideIcons.Star;

  return (
    <div className="w-full h-full flex items-center justify-center">
      <IconComponent
        size={Math.min(element.width, element.height) * 0.8}
        color={element.fill}
        strokeWidth={1.75}
      />
    </div>
  );
};
