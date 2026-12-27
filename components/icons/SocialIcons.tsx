import { cn } from "@/lib/utils";

interface SocialIconProps {
  className?: string;
}

export function WhatsappIcon({ className }: SocialIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-7 w-7", className)}
      fill="currentColor"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.04 14.69 2 12.04 2ZM17.85 15.99C17.61 16.67 16.44 17.29 15.89 17.37C15.39 17.45 14.76 17.48 14.07 17.26C13.65 17.13 13.11 16.95 12.42 16.65C9.52 15.4 7.63 12.47 7.49 12.28C7.35 12.09 6.31 10.71 6.31 9.29C6.31 7.87 7.05 7.17 7.31 6.89C7.57 6.61 7.88 6.54 8.07 6.54C8.26 6.54 8.45 6.54 8.61 6.55C8.78 6.56 9.02 6.48 9.25 7.04C9.49 7.62 10.07 9.04 10.14 9.18C10.21 9.32 10.26 9.49 10.16 9.68C10.06 9.87 10.01 9.99 9.87 10.16C9.73 10.33 9.57 10.54 9.44 10.67C9.3 10.81 9.15 10.97 9.31 11.25C9.47 11.53 10.04 12.46 10.88 13.21C11.96 14.17 12.87 14.47 13.15 14.61C13.43 14.75 13.59 14.73 13.76 14.54C13.93 14.35 14.49 13.69 14.68 13.4C14.87 13.11 15.07 13.16 15.33 13.26C15.59 13.36 17.01 14.05 17.3 14.19C17.59 14.33 17.78 14.4 17.85 14.52C17.92 14.64 17.92 15.31 17.85 15.99Z" />
    </svg>
  );
}

export function FacebookIcon({ className }: SocialIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-5 w-5", className)}
      fill="currentColor"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M14 13.5H16.5L17.5 9.5H14V7.5C14 6.47 14 5.5 16 5.5H17.5V2.14C17.174 2.097 15.943 2 14.643 2C11.928 2 10 3.657 10 6.7V9.5H7V13.5H10V22H14V13.5Z" />
    </svg>
  );
}

export function InstagramIcon({ className }: SocialIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-5 w-5", className)}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TiktokIcon({ className }: SocialIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-5 w-5", className)}
      fill="currentColor"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M19.59 6.69A4.83 4.83 0 0 1 16.5 3.1V2.5H13.1V15.46A2.9 2.9 0 1 1 10.2 12.56C10.5 12.56 10.79 12.6 11.07 12.68V9.2A6.32 6.32 0 1 0 16.5 15.46V8.83A8.22 8.22 0 0 0 21.3 10.36V6.96C20.7 6.96 20.13 6.87 19.59 6.69Z" />
    </svg>
  );
}

export function YoutubeIcon({ className }: SocialIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("h-5 w-5", className)}
      fill="currentColor"
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
    </svg>
  );
}
