export function PlayBadge() {
  return (
    <div className="play" role="note" aria-label="Coming soon on Google Play">
      <svg viewBox="0 0 26 28" aria-hidden="true">
        <path d="M1.2 1.6c-.3.4-.5.9-.5 1.6v21.6c0 .7.2 1.2.5 1.6l.1.1L13.4 14.4v-.3L1.3 1.5z" fill="currentColor" opacity=".85" />
        <path d="M17.4 18.4 13.4 14.4v-.3l4-4 .1.1 4.8 2.7c1.4.8 1.4 2 0 2.8l-4.8 2.7z" fill="currentColor" opacity=".6" />
        <path d="M17.5 18.3 13.4 14.2 1.2 26.4c.5.5 1.2.5 2 .1z" fill="currentColor" />
        <path d="M17.5 10.1 3.2 1.9c-.8-.5-1.5-.4-2 .1l12.2 12.2z" fill="currentColor" opacity=".75" />
      </svg>
      <span><div className="l1">Coming soon</div><div className="l2">Google Play</div></span>
    </div>
  );
}
