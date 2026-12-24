import { useEffect, type CSSProperties, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CHANNELS, channelForPath, formatChannelNumber } from '../channels';
import ChannelBanner from './ChannelBanner';
import Sidebar from './Sidebar';
import './TVShell.css';

const isTypingTarget = (target: EventTarget | null): boolean =>
  target instanceof HTMLElement &&
  target.closest('input, textarea, select, [contenteditable="true"]') !== null;

const TVShell = ({ children }: { children: ReactNode }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const channel = channelForPath(location.pathname);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || isTypingTarget(event.target)) {
        return;
      }

      const index = CHANNELS.indexOf(channel);
      let next;
      if (event.key === 'ArrowRight') {
        next = CHANNELS[(index + 1) % CHANNELS.length];
      } else if (event.key === 'ArrowLeft') {
        next = CHANNELS[(index - 1 + CHANNELS.length) % CHANNELS.length];
      } else {
        next = CHANNELS.find(candidate => candidate.number.toString() === event.key);
      }

      if (next && next !== channel) {
        event.preventDefault();
        navigate(next.path);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [channel, navigate]);

  return (
    <div className="tv" style={{ '--channel-accent': channel.accent } as CSSProperties}>
      <Sidebar />
      <div key={`backdrop-${channel.path}`} className="tv-backdrop" aria-hidden="true" />
      <main key={channel.path} className="tv-channel">
        {children}
      </main>
      <ChannelBanner key={`banner-${channel.path}`} channel={channel} />
      <div className="tv-overlay" aria-hidden="true" />
      <p className="sr-only" aria-live="polite">
        Channel {formatChannelNumber(channel.number)}, {channel.label}
      </p>
    </div>
  );
};

export default TVShell;
