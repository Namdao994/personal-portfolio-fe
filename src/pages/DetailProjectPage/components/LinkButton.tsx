import {cn} from '@/lib/utils';

type LinkButtonProps = {
  href: string;
  icon: React.ReactNode;
  label: string;
  hoverClass?: string;
};

const LinkButton = ({href, icon, label, hoverClass}: LinkButtonProps) => {
  return (
    <a
      href={href}
      target='_blank'
      className={cn(
        'flex items-center gap-1 text-heading-foreground bg-background-button justify-center py-2 rounded-md  transition-all duration-300 hover:-translate-y-1 hover:shadow-md active:translate-y-0 hover:scale-105',
        hoverClass
      )}
    >
      {icon}
      {label}
    </a>
  );
};

export default LinkButton;
