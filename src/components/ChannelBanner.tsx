import { CHANNELS, formatChannelNumber, type Channel } from '../channels';

const ChannelBanner = ({ channel }: { channel: Channel }) => (
  <div className="tv-banner" aria-hidden="true">
    <div className="tv-banner-number">{formatChannelNumber(channel.number)}</div>
    <div className="tv-banner-body">
      <div className="tv-banner-name">{channel.label}</div>
      <div className="tv-banner-program">{channel.program}</div>
    </div>
    <div className="tv-banner-meta">
      <span className="tv-banner-hint">◂ ▸ or 1–{CHANNELS.length} to switch</span>
    </div>
  </div>
);

export default ChannelBanner;
