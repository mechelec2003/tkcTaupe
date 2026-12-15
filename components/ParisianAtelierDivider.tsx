import React from 'react';

export interface ParisianAtelierDividerProps {
  className?: string;
  variant?: 'seal' | 'deckle';
}

/**
 * ParisianAtelierDivider
 *
 * Bespoke French Haute Pâtisserie divider frieze ribbon.
 * Features an authentic continuous edge-to-edge torn deckle parchment ribbon
 * with an antique wax seal medallion and French rococo acanthus filigree.
 *
 * Crafted as a single unified panoramic asset with generous built-in vertical buffer
 * so the central wax seal logo is NEVER cut off across any viewport.
 */
export const ParisianAtelierDivider: React.FC<ParisianAtelierDividerProps> = ({
  className = '',
}) => {
  return (
    <div
      className={`relative w-full overflow-hidden select-none pointer-events-none flex items-center justify-center py-1 sm:py-2 ${className}`}
      aria-hidden="true"
    >
      <img
        src="/assets/parisian_patisserie_divider_sleek.png"
        alt=""
        className="w-full h-auto max-h-20 sm:max-h-24 md:max-h-28 lg:max-h-32 object-contain mx-auto select-none"
        loading="lazy"
      />
    </div>
  );
};
