import { TypeAnimation } from 'react-type-animation';
import { HERO_ROLES } from '@constants/data';

const TypingAnimation = () => (
  <span
    className="accent-gradient-text font-semibold"
    aria-label="Role animation"
  >
    <TypeAnimation
      sequence={HERO_ROLES}
      repeat={Infinity}
      wrapper="span"
      speed={50}
      deletionSpeed={65}
      cursor={true}
    />
  </span>
);

export default TypingAnimation;
