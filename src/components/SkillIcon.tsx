import type { SkillIconComponent } from './Icons';
import { isCustomBrandIcon } from './Icons';
import { getThemeIconColor } from '../constants/theme';

interface SkillIconProps {
  icon: SkillIconComponent;
  isDark: boolean;
  size?: number;
}

export default function SkillIcon({ icon: Icon, isDark, size = 14 }: SkillIconProps) {
  const themeColor = getThemeIconColor(isDark);

  if (isCustomBrandIcon(Icon)) {
    return (
      <span className="skill-icon-wrap">
        <Icon size={size} className="block" />
      </span>
    );
  }

  return (
    <span className="skill-icon-wrap">
      <Icon
        size={size}
        color={themeColor}
        className={`block ${isDark ? 'text-primary-400' : 'text-primary-600'}`}
      />
    </span>
  );
}
