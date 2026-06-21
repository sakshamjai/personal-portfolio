/**
 * Profile image placeholder — used as fallback in Hero.jsx
 * if src/assets/images/profile.jpg is not found.
 *
 * TO ADD YOUR PHOTO:
 * 1. Copy your professional headshot to: src/assets/images/profile.jpg
 * 2. The Hero component will automatically use it.
 * 3. Recommended: 400×400px minimum, square crop, JPG or WebP format.
 */

const ProfilePlaceholder = ({ size = 300 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 300 300"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Profile photo placeholder"
  >
    <circle cx="150" cy="150" r="150" fill="#171717" />
    <circle cx="150" cy="120" r="45" fill="#262626" />
    <ellipse cx="150" cy="230" rx="75" ry="55" fill="#262626" />
    <text
      x="150"
      y="160"
      fontFamily="Inter, sans-serif"
      fontSize="48"
      fontWeight="700"
      fill="#3B82F6"
      textAnchor="middle"
      dominantBaseline="middle"
    >
      SJ
    </text>
  </svg>
);

export default ProfilePlaceholder;
