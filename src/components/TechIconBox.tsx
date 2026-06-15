import type { SkillIconComponent } from './Icons';
import { isCustomBrandIcon } from './Icons';
import { getThemeIconColor } from '../constants/theme';

interface TechIconBoxProps {
  icon: SkillIconComponent;
  variant?: 'gradient' | 'soft';
  size?: number;
  isDark?: boolean;
}

export default function TechIconBox({ icon: Icon, variant = 'gradient', size = 20, isDark = true }: TechIconBoxProps) {
  const boxClass = variant === 'gradient' ? 'section-icon-box' : 'section-icon-box-soft';
  const themeColor = getThemeIconColor(isDark);

  if (isCustomBrandIcon(Icon)) {
    return (
      <div className={boxClass}>
        <Icon size={size} className="block" />
      </div>
    );
  }

  const isGradient = variant === 'gradient';

  return (
    <div className={boxClass}>
      <Icon
        size={size}
        color={isGradient ? '#ffffff' : themeColor}
        className={`block shrink-0 ${isGradient ? 'text-white' : isDark ? 'text-primary-400' : 'text-primary-600'}`}
        strokeWidth={1.75}
      />
    </div>
  );
}
