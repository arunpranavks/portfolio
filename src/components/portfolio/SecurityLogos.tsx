import type { IconBaseProps } from "react-icons";

// Official product logos that react-icons does not have

export function SentinelOneLogo({ size = "1em", color, title, ...props }: IconBaseProps) {
  return (
    <svg viewBox="-9.4 0 95.88 95.88" width={size} height={size} fill="#6B0AEA" {...props}>
      <rect x="32.08" width="12.92" height="77.25" />
      <path fillRule="evenodd" d="M48.13,95.88l12.91-8V21a32.21,32.21,0,0,0-12.91-5.72Z" />
      <path fillRule="evenodd" d="M16,87.92l12.92,8V15.32A32.19,32.19,0,0,0,16,21Z" />
      <path fillRule="evenodd" d="M64.17,3.67V86.48l6-3.72a15.3,15.3,0,0,0,6.89-13V30.65C77.09,19.37,64.17,3.67,64.17,3.67Z" />
      <path fillRule="evenodd" d="M0,69.73a15.27,15.27,0,0,0,6.89,13l6,3.72V3.67S0,19.37,0,30.65Z" />
    </svg>
  );
}

export function EndpointCentralLogo({ size = "1em", color, title, ...props }: IconBaseProps) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} {...props}>
      <image href="/images/logos/endpoint-central.png" x="-2" y="-2" width="28" height="28" />
    </svg>
  );
}
