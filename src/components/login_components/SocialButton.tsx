interface SocialButtonProps {
  icon: React.ReactNode;
  providerName: string;
  onClick: () => void;
  bgColor: string;
  hoverBgColor: string;
}

export default function SocialButton({ providerName, onClick, bgColor, hoverBgColor }: SocialButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center  justify-center gap-3 py-3 px-4 rounded-lg font-semibold text-black transition-colors ${bgColor} ${hoverBgColor}`}
    >
      <img src="/google-icon.svg" alt="google" width={30} />
      Entrar com {providerName}
    </button>
  );
};