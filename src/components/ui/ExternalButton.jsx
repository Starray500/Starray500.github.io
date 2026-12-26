import Button from './Button.jsx';

/**
 * A Button that opens an external URL in a new tab, or renders a clearly disabled
 * "coming soon" state when no URL is set — so there are never dead links.
 */
export default function ExternalButton({ href, label, srContext, ...props }) {
  if (!href) {
    return (
      <Button {...props} aria-disabled="true" title="Coming soon">
        {label}
        <span className="sr-only"> for {srContext} (coming soon)</span>
      </Button>
    );
  }
  return (
    <Button {...props} href={href} target="_blank" rel="noopener noreferrer">
      {label}
      <span className="sr-only"> for {srContext} (opens in new tab)</span>
    </Button>
  );
}
