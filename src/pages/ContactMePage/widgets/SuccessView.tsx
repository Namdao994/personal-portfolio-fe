import {Button} from '@/components/ui/button';

const SuccessView = () => {
  return (
    <div className='h-full w-full flex flex-col items-center justify-center'>
      <p className='text-2xl md:text-3xl text-heading-foreground'>Thank you! 🤘</p>
      <p className='w-8/9 sm:w-110 text-center mt-2 text-base md:text-lg'>
        Your message has been sent successfully. You will receive a reply soon!
      </p>
      <Button className='h-10 bg-primary-background hover:bg-primary-background-hover cursor-pointer disabled:bg-background-button disabled:text-foreground text-base btn-interactive mt-8'>
        send-new-message
      </Button>
    </div>
  );
};

export default SuccessView;
