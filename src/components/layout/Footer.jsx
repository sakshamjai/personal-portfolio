import { Github, Linkedin, Mail } from 'lucide-react';
import { SiLeetcode } from 'react-icons/si';
import { SOCIAL } from '@constants/data';

const Footer = () => {
  const year = new Date().getFullYear();

  const socials = [
    { href: SOCIAL.github, icon: Github, label: 'GitHub' },
    { href: `https://www.linkedin.com/in/saksham-jain-532587272`, icon: Linkedin, label: 'LinkedIn' },
    { href: SOCIAL.leetcode, icon: SiLeetcode, label: 'LeetCode' },
    { href: `mailto:${SOCIAL.email}`, icon: Mail, label: 'Email' },
  ];

  return (
    <footer
      className="border-t border-border-dark bg-bg-secondary"
      role="contentinfo"
    >
      <div className="container-custom py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Branding */}
          <div className="text-center sm:text-left">
            <p className="text-sm text-text-muted">
              Designed &amp; Built by{' '}
              <span className="accent-gradient-text font-semibold">Saksham Jain</span>
            </p>
            <p className="text-xs text-text-muted/60 mt-1">
              © {year} · React + Vite + Framer Motion
            </p>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4">
            {socials.map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 rounded-lg flex items-center justify-center
                           text-text-muted hover:text-text-primary
                           border border-border-dark hover:border-border-hover
                           bg-bg-card hover:bg-white/[0.04]
                           transition-all duration-200"
              >
                <Icon size={16} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
