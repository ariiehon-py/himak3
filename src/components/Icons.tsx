import type { SVGProps } from 'react';

export interface IconProps extends SVGProps<SVGSVGElement> {
  size?: number | string;
  weight?: 'thin' | 'light' | 'regular' | 'bold' | 'fill' | 'duotone';
}

function getStrokeWidth(weight?: IconProps['weight']) {
  if (weight === 'bold') return 2.2;
  if (weight === 'light') return 1.4;
  if (weight === 'thin') return 1.1;
  return 1.75;
}

function BaseIcon({
  size = 20,
  weight = 'regular',
  className,
  children,
  ...props
}: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={getStrokeWidth(weight)}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function ArrowUpRight(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M7 17L17 7" />
      <path d="M8 7h9v9" />
    </BaseIcon>
  );
}

export function ArrowLeft(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M19 12H5" />
      <path d="M12 19l-7-7 7-7" />
    </BaseIcon>
  );
}

export function Article(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M7 9h10M7 13h10M7 17h6" />
    </BaseIcon>
  );
}

export function Books(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="4" y="4" width="4" height="16" rx="1" />
      <rect x="10" y="4" width="4" height="16" rx="1" />
      <path d="M16 5l3.5 14" />
    </BaseIcon>
  );
}

export function Cake(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4 14h16v6H4z" />
      <path d="M6 14v-3a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3" />
      <path d="M12 9V6" />
      <path d="M12 3.5c.8 1 .8 2 0 2.5-.8-.5-.8-1.5 0-2.5z" />
    </BaseIcon>
  );
}

export function CalendarBlank(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </BaseIcon>
  );
}

export function CaretDown(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M6 9l6 6 6-6" />
    </BaseIcon>
  );
}

export function CheckCircle({ weight, ...props }: IconProps) {
  if (weight === 'fill') {
    return (
      <BaseIcon weight={weight} {...props}>
        <circle cx="12" cy="12" r="10" fill="currentColor" stroke="none" />
        <path d="M8.5 12.5l2.3 2.3 4.8-5.1" stroke="#FFFFFF" strokeWidth="2.2" />
      </BaseIcon>
    );
  }
  return (
    <BaseIcon weight={weight} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 12.5l2.3 2.3 4.7-5" />
    </BaseIcon>
  );
}

export function Copy(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </BaseIcon>
  );
}

export function DownloadSimple(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 4v11" />
      <path d="M7.5 10.5L12 15l4.5-4.5" />
      <path d="M4 19h16" />
    </BaseIcon>
  );
}

export function Files(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M14 3H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5" />
      <path d="M9 12h6M9 15h4" />
    </BaseIcon>
  );
}

export function FolderOpen(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v1H3z" />
      <path d="M3 10h18l-1.5 8a2 2 0 0 1-2 1.6H6.5a2 2 0 0 1-2-1.6z" />
    </BaseIcon>
  );
}

export function Handshake(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M3 11l4-4 4 3 4-3 6 4-3 5-5 3-5-3z" />
      <path d="M8 14l2 2M11 15l2 2M14 14l2 1.5" />
    </BaseIcon>
  );
}

export function List(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </BaseIcon>
  );
}

export function LockKey(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="4" y="11" width="16" height="9" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
      <circle cx="12" cy="15.5" r="1" />
    </BaseIcon>
  );
}

export function MagicWand(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4 20L19 5" />
      <path d="M15 4v2M19 8h2M9 4v2M4 9h2M15 11l1.5 1.5" />
    </BaseIcon>
  );
}

export function MagnifyingGlass(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="M15.5 15.5L20 20" />
    </BaseIcon>
  );
}

export function Megaphone(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4 11v3a1 1 0 0 0 1 1h2l3 4h2l-1.5-4H13l6 3V6l-6 3H5a1 1 0 0 0-1 1z" />
    </BaseIcon>
  );
}

export function Minus(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M5 12h14" />
    </BaseIcon>
  );
}

export function PaintBrush(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M19 4l-7.5 7.5" />
      <path d="M11.5 11.5c-2.2-.5-4.3.7-4.8 2.8-.3 1.2-1.2 2.2-2.7 2.7 1.8 1.8 4.8 2 6.8.5 1.5-1.1 2-3.2 1.2-5z" />
    </BaseIcon>
  );
}

export function Palette(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 3a9 9 0 1 0 0 18h1.5a2.5 2.5 0 0 0 0-5H13a1.5 1.5 0 0 1 0-3h3a5 5 0 0 0 5-5 5 5 0 0 0-9-5z" />
      <circle cx="8" cy="10" r="1" fill="currentColor" />
      <circle cx="11.5" cy="7.5" r="1" fill="currentColor" />
      <circle cx="15.5" cy="9" r="1" fill="currentColor" />
    </BaseIcon>
  );
}

export function Play({ weight, ...props }: IconProps) {
  if (weight === 'fill') {
    return (
      <BaseIcon weight={weight} {...props}>
        <polygon points="6,4 20,12 6,20" fill="currentColor" stroke="none" />
      </BaseIcon>
    );
  }
  return (
    <BaseIcon weight={weight} {...props}>
      <polygon points="6,4 20,12 6,20" />
    </BaseIcon>
  );
}

export function Plus(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 5v14M5 12h14" />
    </BaseIcon>
  );
}

export function SignOut(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="M16 17l5-5-5-5" />
      <path d="M21 12H9" />
    </BaseIcon>
  );
}

export function SquaresFour(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.2" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2" />
    </BaseIcon>
  );
}

export function Ticket(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4z" />
      <path d="M10 6v12" strokeDasharray="2 2" />
    </BaseIcon>
  );
}

export function Trash(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4 7h16" />
      <path d="M9 7V4h6v3" />
      <path d="M6 7l1 13h10l1-13" />
      <path d="M10 11v5M14 11v5" />
    </BaseIcon>
  );
}

export function Tray(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 14h5l2 2h4l2-2h5" />
    </BaseIcon>
  );
}

export function UploadSimple(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 15V4" />
      <path d="M7.5 8.5L12 4l4.5 4.5" />
      <path d="M4 19h16" />
    </BaseIcon>
  );
}

export function UsersThree(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="8" r="3" />
      <path d="M6.5 19a5.5 5.5 0 0 1 11 0" />
      <circle cx="5.5" cy="10" r="2" />
      <circle cx="18.5" cy="10" r="2" />
    </BaseIcon>
  );
}

export function X(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </BaseIcon>
  );
}
