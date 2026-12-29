import { cn } from "@/lib/utils";

interface IconProps {
  className?: string;
}

/** Phone outline icon from Framer CTA / Navbar (`#986463349`). */
export function PhoneOutlineIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-5 w-5", className)}
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M15.412 13.625C15.623 13.485 15.89 13.461 16.123 13.561L20.544 15.542C20.85 15.672 21.034 15.989 20.994 16.32C20.693 18.571 18.771 20.251 16.5 20.25C9.458 20.25 3.75 14.541 3.75 7.5C3.748 5.228 5.429 3.307 7.68 3.005C8.01 2.966 8.327 3.149 8.458 3.455L10.439 7.88C10.538 8.111 10.515 8.376 10.377 8.586L8.374 10.968C8.229 11.187 8.21 11.465 8.323 11.701C9.098 13.288 10.739 14.909 12.331 15.677C12.568 15.789 12.847 15.768 13.065 15.621Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Location pin icon from Framer Footer (`#svg11791611410`). */
export function LocationPinIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 16 20"
      className={cn("h-5 w-4", className)}
      fill="currentColor"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M8 0C5.878 0 3.843 0.843 2.343 2.343C0.843 3.843 0 5.878 0 8C0 13.4 7.05 19.5 7.35 19.76C7.531 19.915 7.762 20 8 20C8.238 20 8.469 19.915 8.65 19.76C9 19.5 16 13.4 16 8C16 5.878 15.157 3.843 13.657 2.343C12.157 0.843 10.122 0 8 0ZM8 17.65C5.87 15.65 2 11.34 2 8C2 6.409 2.632 4.883 3.757 3.757C4.883 2.632 6.409 2 8 2C9.591 2 11.117 2.632 12.243 3.757C13.368 4.883 14 6.409 14 8C14 11.34 10.13 15.66 8 17.65ZM8 4C7.209 4 6.436 4.235 5.778 4.674C5.12 5.114 4.607 5.738 4.304 6.469C4.002 7.2 3.923 8.004 4.077 8.78C4.231 9.556 4.612 10.269 5.172 10.828C5.731 11.388 6.444 11.769 7.22 11.923C7.996 12.078 8.8 11.998 9.531 11.695C10.262 11.393 10.886 10.88 11.326 10.222C11.765 9.564 12 8.791 12 8C12 6.939 11.579 5.922 10.828 5.172C10.078 4.421 9.061 4 8 4ZM8 10C7.604 10 7.218 9.883 6.889 9.663C6.56 9.443 6.304 9.131 6.152 8.765C6.001 8.4 5.961 7.998 6.038 7.61C6.116 7.222 6.306 6.865 6.586 6.586C6.865 6.306 7.222 6.116 7.61 6.038C7.998 5.961 8.4 6.001 8.765 6.152C9.131 6.304 9.443 6.56 9.663 6.889C9.883 7.218 10 7.604 10 8C10 8.53 9.789 9.039 9.414 9.414C9.039 9.789 8.53 10 8 10Z" />
    </svg>
  );
}

/** Solid phone icon from Framer Footer (`#svg11872282403`). */
export function PhoneSolidIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={cn("h-5 w-5", className)}
      fill="currentColor"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M17.562 10.952C17.352 10.952 17.133 10.885 16.924 10.837C16.5 10.744 16.083 10.62 15.676 10.466C15.234 10.305 14.749 10.313 14.313 10.489C13.877 10.665 13.521 10.996 13.314 11.418L13.105 11.847C12.177 11.331 11.325 10.69 10.572 9.942C9.824 9.189 9.183 8.336 8.667 7.409L9.067 7.142C9.489 6.935 9.82 6.58 9.996 6.144C10.172 5.708 10.18 5.222 10.019 4.78C9.868 4.373 9.744 3.956 9.648 3.532C9.6 3.323 9.562 3.104 9.533 2.885C9.418 2.214 9.066 1.607 8.543 1.172C8.019 0.737 7.357 0.504 6.676 0.513L3.819 0.513C3.409 0.51 3.002 0.594 2.627 0.762C2.253 0.929 1.918 1.175 1.647 1.483C1.376 1.791 1.175 2.154 1.056 2.547C0.938 2.941 0.906 3.354 0.962 3.761C1.469 7.751 3.292 11.458 6.141 14.297C8.99 17.136 12.704 18.944 16.695 19.437L17.057 19.437C17.76 19.438 18.438 19.181 18.962 18.713C19.263 18.444 19.504 18.114 19.668 17.744C19.832 17.375 19.916 16.975 19.914 16.571L19.914 13.713C19.903 13.052 19.662 12.415 19.233 11.911C18.804 11.407 18.213 11.068 17.562 10.952ZM18.038 16.666C18.038 16.801 18.009 16.935 17.953 17.058C17.897 17.181 17.816 17.291 17.714 17.38C17.608 17.473 17.484 17.541 17.349 17.583C17.215 17.623 17.073 17.636 16.933 17.618C13.367 17.161 10.054 15.529 7.517 12.98C4.98 10.432 3.364 7.111 2.924 3.542C2.909 3.402 2.922 3.261 2.963 3.127C3.004 2.993 3.072 2.868 3.162 2.761C3.251 2.659 3.361 2.578 3.484 2.522C3.607 2.466 3.741 2.437 3.876 2.437L6.733 2.437C6.955 2.432 7.171 2.505 7.345 2.642C7.519 2.779 7.639 2.973 7.686 3.19C7.724 3.45 7.772 3.707 7.829 3.961C7.939 4.463 8.085 4.956 8.267 5.437L6.933 6.056C6.819 6.109 6.717 6.183 6.632 6.275C6.546 6.367 6.48 6.475 6.437 6.593C6.394 6.71 6.374 6.835 6.379 6.961C6.384 7.086 6.414 7.209 6.467 7.323C7.837 10.259 10.197 12.619 13.133 13.99C13.365 14.085 13.625 14.085 13.857 13.99C13.976 13.947 14.085 13.881 14.178 13.796C14.272 13.711 14.347 13.609 14.4 13.494L14.991 12.161C15.483 12.337 15.985 12.483 16.495 12.599C16.749 12.656 17.006 12.704 17.267 12.742C17.483 12.788 17.677 12.909 17.814 13.083C17.952 13.257 18.024 13.473 18.019 13.694Z" />
    </svg>
  );
}

/** Mail icon from Framer Footer (`#svg9045228495`). */
export function MailIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 20 16"
      className={cn("h-4 w-5", className)}
      fill="currentColor"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M17 0H3C2.204 0 1.441 0.316 0.879 0.879C0.316 1.441 0 2.204 0 3V13C0 13.796 0.316 14.559 0.879 15.121C1.441 15.684 2.204 16 3 16H17C17.796 16 18.559 15.684 19.121 15.121C19.684 14.559 20 13.796 20 13V3C20 2.204 19.684 1.441 19.121 0.879C18.559 0.316 17.796 0 17 0ZM3 2H17C17.265 2 17.52 2.105 17.707 2.293C17.895 2.48 18 2.735 18 3L10 7.88L2 3C2 2.735 2.105 2.48 2.293 2.293C2.48 2.105 2.735 2 3 2ZM18 13C18 13.265 17.895 13.52 17.707 13.707C17.52 13.895 17.265 14 17 14H3C2.735 14 2.48 13.895 2.293 13.707C2.105 13.52 2 13.265 2 13V5.28L9.48 9.85C9.632 9.938 9.804 9.984 9.98 9.984C10.155 9.984 10.328 9.938 10.48 9.85L18 5.28V13Z" />
    </svg>
  );
}

/** Value Card 1: Handshake (`#654422706`). */
export function HandshakeIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-8 w-8", className)}
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M18.75 14.25L15 18L9 16.5L3.75 12.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.814 6.622L12 5.25L17.187 6.622"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.222 5.664L0.829 10.451C0.644 10.821 0.794 11.272 1.164 11.457L3.75 12.75L6.813 6.621L4.229 5.33C4.051 5.24 3.845 5.226 3.656 5.288C3.467 5.351 3.311 5.486 3.222 5.664Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20.25 12.75L22.835 11.457C23.205 11.272 23.355 10.821 23.17 10.451L20.778 5.664C20.688 5.486 20.532 5.351 20.343 5.288C20.155 5.226 19.949 5.24 19.771 5.33L17.186 6.621L20.25 12.75Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.25 6.75H13.5L9.22 10.902C9.059 11.063 8.979 11.289 9.005 11.515C9.03 11.742 9.157 11.945 9.349 12.067C10.991 13.116 13.219 13.043 15 11.25L18.75 14.25L20.25 12.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.631 20.25L7.719 19.272L5.25 17.508"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Value Card 2: StarFour (`#2663420067`). */
export function StarFourIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-8 w-8", className)}
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M14.983 14.983L12.701 21.259C12.592 21.552 12.311 21.748 11.998 21.748C11.684 21.748 11.404 21.552 11.295 21.259L9.017 14.983L2.741 12.701C2.447 12.592 2.252 12.311 2.252 11.998C2.252 11.684 2.447 11.404 2.741 11.295L9.017 9.017L11.299 2.741C11.408 2.447 11.688 2.252 12.002 2.252C12.315 2.252 12.596 2.447 12.705 2.741L14.987 9.017L21.262 11.299C21.556 11.408 21.751 11.688 21.751 12.002C21.751 12.315 21.556 12.596 21.262 12.705Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Value Card 3: MapPinArea (`#3061636003`). */
export function MapPinAreaIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-8 w-8", className)}
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="7.5" r="1.5" fill="currentColor" />
      <path
        d="M17.25 7.5C17.25 12.75 12 15.75 12 15.75C12 15.75 6.75 12.75 6.75 7.5C6.75 4.601 9.101 2.25 12 2.25C14.899 2.25 17.25 4.601 17.25 7.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.75 14.544C20.599 15.227 21.75 16.187 21.75 17.25C21.75 19.321 17.385 21 12 21C6.615 21 2.25 19.321 2.25 17.25C2.25 16.187 3.401 15.227 5.25 14.544"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Value Card 4: ProjectorScreenChart (`#322628391`). */
export function ProjectorScreenChartIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-8 w-8", className)}
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4.5 17.25V6.75M19.5 6.75V17.25M9 12V13.5M12 11.25V13.5M15 10.5V13.5M12 17.25V20.25M3 17.25H21"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.75 6.75C3.336 6.75 3 6.414 3 6V4.5C3 4.086 3.336 3.75 3.75 3.75H20.25C20.664 3.75 21 4.086 21 4.5V6C21 6.414 20.664 6.75 20.25 6.75H3.75Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="12"
        cy="21.75"
        r="1.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

/** Feature Icon: Bank / Columns (`#3435108915`). */
export function BankIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-12 w-12", className)}
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M2.25 9H21.75L12 3L2.25 9Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.25 9V16.5M9.75 9V16.5M14.25 9V16.5M18.75 9V16.5M3 16.5H21M1.5 19.5H22.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Feature Icon: Plant / Two Leaves (`#2542966780`). */
export function PlantLeavesIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-12 w-12", className)}
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M12.988 14.012C9.995 9.023 13.985 4.036 22.465 4.535C22.969 13.014 17.976 17.004 12.988 14.012Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.294 15.044C10.432 11.482 7.582 7.919 1.525 8.275C1.168 14.332 4.732 17.182 8.294 15.044Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5.25 12L11.25 18M18.75 8.25L13.008 13.992C11.882 15.117 11.25 16.644 11.25 18.235V21"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Feature Icon: Sun Horizon (`#3555290233`). */
export function SunHorizonIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-12 w-12", className)}
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1.5 15H22.5M4.5 18.75H19.5M6.188 15C5.566 12.572 6.519 10.014 8.577 8.584C10.635 7.155 13.365 7.155 15.424 8.584C17.482 10.014 18.434 12.572 17.813 15M7.5 3.75L8.25 5.25M2.25 9L3.75 9.75M21.75 9L20.25 9.75M16.5 3.75L15.75 5.25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Feature Icon: House (`#1695347308`). */
export function HouseIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-12 w-12", className)}
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M1.5 20.25H22.5M14.25 20.25V14.25H9.75V20.25M3.75 10.94V20.25M20.25 20.25V10.94M2.25 12.439L11.469 3.219C11.61 3.078 11.801 2.999 12 2.999C12.199 2.999 12.39 3.078 12.531 3.219L21.75 12.439"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Feature Icon: Car / Street (`#759501762`). */
export function CarIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-12 w-12", className)}
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M 0 0 L 21 0" transform="translate(1.5, 10.5)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 3.75 0 L 3.75 2.25 C 3.75 2.664 3.414 3 3 3 L 0.75 3 C 0.336 3 0 2.664 0 2.25 L 0 0" transform="translate(17.25, 16.5)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 3.75 0 L 3.75 2.25 C 3.75 2.664 3.414 3 3 3 L 0.75 3 C 0.336 3 0 2.664 0 2.25 L 0 0" transform="translate(3, 16.5)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 L 1.5 0" transform="translate(6, 13.5)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 L 1.5 0" transform="translate(16.5, 13.5)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 18 6.75 L 15.198 0.445 C 15.077 0.175 14.809 0 14.513 0 L 3.488 0 C 3.191 0 2.923 0.175 2.802 0.445 L 0 6.75 L 0 12.75 L 18 12.75 Z" transform="translate(3, 3.75)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Feature Icon: Globe / Beach (`#977937138`). */
export function GlobeHemisphereIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-12 w-12", className)}
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M 0 9 C 0 4.029 4.029 0 9 0 C 13.971 0 18 4.029 18 9 C 18 13.971 13.971 18 9 18 C 4.029 18 0 13.971 0 9 Z" transform="translate(3, 3)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 2.543 0 C 4.92 5.957 3.952 12.728 0 17.78" transform="translate(11.326, 3.195)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 3.826 C 5.052 -0.125 11.823 -1.094 17.78 1.284" transform="translate(3.025, 8.848)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 C 2.931 0.84 5.599 2.415 7.752 4.574 C 9.912 6.727 11.486 9.395 12.326 12.326" transform="translate(7.43, 4.244)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Feature Icon: Tag / Security (`#2381816275`). */
export function SecurityTagIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-12 w-12", className)}
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M 0 0 L 0 4.5" transform="translate(23.25, 13.5)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 12.31 0 L 0 12.31" transform="translate(4.94, 3.44)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0.055 13.931 C 0.001 13.985 -0.015 14.065 0.014 14.135 C 0.043 14.205 0.111 14.25 0.187 14.251 L 4.189 14.251 L 7.719 17.781 C 7.859 17.922 8.05 18.001 8.249 18.001 C 8.448 18.001 8.639 17.922 8.78 17.781 L 20.03 6.531 C 20.171 6.391 20.25 6.2 20.25 6.001 C 20.25 5.802 20.171 5.611 20.03 5.47 L 14.78 0.22 C 14.639 0.079 14.448 0 14.249 0 C 14.05 0 13.859 0.079 13.719 0.22 Z" transform="translate(0.751, 1.499)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 L 2.25 2.25 C 2.391 2.39 2.581 2.469 2.78 2.469 L 7.719 2.469" transform="translate(15.531, 13.281)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Feature Icon: Park (`#739446849`). */
export function ParkIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-12 w-12", className)}
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M 0 0 L 8.25 0" transform="translate(3.75, 12.75)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 L 19.5 0" transform="translate(2.25, 18.75)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 L 0 6" transform="translate(5.25, 12.75)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 L 0 6" transform="translate(10.5, 12.75)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 L 8.25 0" transform="translate(3.75, 15.75)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 3.75 L 0 0" transform="translate(18, 15)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 3 0 L 6 12 L 0 12 Z" transform="translate(15, 3)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 1.875 C 0 0.839 0.839 0 1.875 0 C 2.911 0 3.75 0.839 3.75 1.875 C 3.75 2.911 2.911 3.75 1.875 3.75 C 0.839 3.75 0 2.911 0 1.875 Z" transform="translate(9, 4.5)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Feature Icon: Sparkles (`#1529132500`). */
export function SparklesIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-12 w-12", className)}
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M 5.65 10.849 L 0.485 8.946 C 0.194 8.839 0 8.561 0 8.25 C 0 7.939 0.194 7.661 0.485 7.553 L 5.65 5.65 L 7.553 0.485 C 7.661 0.194 7.939 0 8.25 0 C 8.561 0 8.839 0.194 8.946 0.485 L 10.849 5.65 L 16.014 7.553 C 16.306 7.661 16.5 7.939 16.5 8.25 C 16.5 8.561 16.306 8.839 16.014 8.946 L 10.849 10.849 L 8.946 16.014 C 8.839 16.306 8.561 16.5 8.25 16.5 C 7.939 16.5 7.661 16.306 7.553 16.014 Z" transform="translate(2.25, 5.25)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 L 0 4.5" transform="translate(16.5, 1.5)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 L 0 3" transform="translate(21, 6.75)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 L 4.5 0" transform="translate(14.25, 3.75)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 L 3 0" transform="translate(19.5, 8.25)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Feature Icon: Signature (`#56724234`). */
export function SignatureIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-12 w-12", className)}
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M 0 0 L 19.5 0" transform="translate(2.25, 16.5)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 18 C 0 18 10.83 0 5.054 0 C 0.757 0 0.711 18.104 9.75 6.768 C 9.75 6.768 10.51 10.465 12.303 10.5 C 13.027 10.514 13.92 9.908 15 8.25 C 15 8.25 15 10.5 19.5 10.5" transform="translate(2.25, 3)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Feature Icon: Sun (`#3571728642`). */
export function SunIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-12 w-12", className)}
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M 0 0.75 L 0 0" transform="translate(12, 3)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 5.25 C 0 2.351 2.351 0 5.25 0 C 8.149 0 10.5 2.351 10.5 5.25 C 10.5 8.149 8.149 10.5 5.25 10.5 C 2.351 10.5 0 8.149 0 5.25 Z" transform="translate(6.75, 6.75)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0.75 0.75 L 0 0" transform="translate(5.25, 5.25)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0.75 0 L 0 0.75" transform="translate(5.25, 18)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0.75 L 0.75 0" transform="translate(18, 5.25)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 L 0.75 0.75" transform="translate(18, 18)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0.75 0 L 0 0" transform="translate(3, 12)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 L 0 0.75" transform="translate(12, 20.25)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 L 0.75 0" transform="translate(20.25, 12)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Feature Icon: Archive Box (`#3263641278`). */
export function ArchiveBoxIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-12 w-12", className)}
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M 0.75 15 C 0.336 15 0 14.664 0 14.25 L 0 0.75 C 0 0.336 0.336 0 0.75 0 L 17.25 0 C 17.664 0 18 0.336 18 0.75 L 18 14.25 C 18 14.664 17.664 15 17.25 15 Z" transform="translate(3, 4.5)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 L 18 0" transform="translate(3, 7.5)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 7.5 0 C 7.5 2.071 5.821 3.75 3.75 3.75 C 1.679 3.75 0 2.071 0 0" transform="translate(8.25, 10.5)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Feature Icon: Swimming Pool (`#3515371321`). */
export function PoolIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-12 w-12", className)}
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M 0 0 L 7.5 0" transform="translate(8.25, 5.25)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 L 7.5 0" transform="translate(8.25, 8.25)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 L 7.5 0" transform="translate(8.25, 11.25)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 L 0 10.255" transform="translate(8.25, 3)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 L 0 10.433" transform="translate(15.75, 3)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 C 2.25 0 2.25 1.5 4.5 1.5 C 6.75 1.5 6.75 0 9 0 C 11.25 0 11.25 1.5 13.5 1.5 C 15.75 1.5 15.75 0 18 0" transform="translate(3, 15.75)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 C 2.25 0 2.25 1.5 4.5 1.5 C 6.75 1.5 6.75 0 9 0 C 11.25 0 11.25 1.5 13.5 1.5 C 15.75 1.5 15.75 0 18 0" transform="translate(3, 19.5)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Feature Icon: Buildings (`#1743809183`). */
export function BuildingsIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-12 w-12", className)}
      fill="none"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M 0 0 L 21 0" transform="translate(2.25, 20.25)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 L 1.5 0" transform="translate(7.5, 7.5)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 L 1.5 0" transform="translate(12, 7.5)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 L 1.5 0" transform="translate(7.5, 11.25)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 L 1.5 0" transform="translate(12, 11.25)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 5.25 L 0 0 L 4.5 0 L 4.5 5.25" transform="translate(8.25, 15)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 L 0 16.5" transform="translate(4.5, 3.75)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 16.5 L 0 0" transform="translate(16.5, 3.75)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 L 13.5 0" transform="translate(3.75, 3.75)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 12 L 0 0" transform="translate(21, 8.25)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 0 0 L 5.25 0" transform="translate(16.5, 8.25)" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
