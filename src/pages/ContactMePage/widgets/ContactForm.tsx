import {Button} from '@/components/ui/button';
import {Form, FormControl, FormField, FormItem, FormLabel, FormMessage} from '@/components/ui/form';
import {Input} from '@/components/ui/input';
import {Textarea} from '@/components/ui/textarea';

import ErrorWarningLineIcon from '@/assets/icons/error-warning-line.svg?react';
import {z} from 'zod';
import {cn} from '@/lib/utils';
import {formSchema} from '../constants';
import type {UseFormReturn} from 'react-hook-form';
import {ScrollArea} from '@/components/ui/scroll-area';
type ContactFormType = {
  form: UseFormReturn<z.infer<typeof formSchema>>;
  onSubmit: (values: z.infer<typeof formSchema>) => void;
};

const ContactForm = ({form, onSubmit}: ContactFormType) => {
  return (
    <ScrollArea className='w-full h-full'>
      <div className='w-full h-full flex justify-center'>
        <div className='w-6/7 md:w-3/4 py-20'>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className='space-y-4 md:space-y-8'>
              <FormField
                control={form.control}
                name='name'
                render={({field, fieldState}) => (
                  <FormItem className='relative'>
                    <FormLabel className='text-base text-heading-foreground'>_name</FormLabel>
                    <FormControl>
                      <div className='relative'>
                        <Input
                          className={cn(
                            'text-sm md:text-base placeholder:text-foreground text-heading-foreground border-theme-stroke rounded-lg border-1 ring-0 focus-visible:ring-0 h-12',
                            fieldState.invalid ? 'aria-invalid:!bg-error-input' : ''
                          )}
                          autoComplete='off'
                          placeholder='name'
                          aria-invalid={fieldState.invalid}
                          {...field}
                        />
                        {fieldState.invalid && (
                          <ErrorWarningLineIcon className='size-6 text-destructive absolute top-1/2 -translate-y-1/2 right-2.5 pointer-events-none' />
                        )}
                      </div>
                    </FormControl>

                    <FormMessage className='text-base' />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='email'
                render={({field, fieldState}) => (
                  <FormItem>
                    <FormLabel className='text-base text-heading-foreground'>_email</FormLabel>
                    <FormControl>
                      <div className='relative'>
                        <Input
                          className='text-sm md:text-base placeholder:text-foreground text-heading-foreground border-theme-stroke rounded-lg border-1 ring-0 focus-visible:ring-0 h-12'
                          placeholder='email'
                          autoComplete='off'
                          aria-invalid={fieldState.invalid}
                          {...field}
                        />
                        {fieldState.invalid && (
                          <ErrorWarningLineIcon className='size-6 text-destructive absolute top-1/2 -translate-y-1/2 right-2.5 pointer-events-none' />
                        )}
                      </div>
                    </FormControl>
                    <FormMessage className='text-base' />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='message'
                render={({field, fieldState}) => (
                  <FormItem>
                    <FormLabel className='text-base text-heading-foreground'>_message</FormLabel>
                    <FormControl>
                      <div className='relative'>
                        <Textarea
                          className='text-sm md:text-base min-h-30 placeholder:text-foreground text-heading-foreground border-theme-stroke rounded-lg border-1 ring-0 focus-visible:ring-0 min-w-full scrollbar-textarea'
                          placeholder='your message here... '
                          autoComplete='off'
                          rows={6}
                          aria-invalid={fieldState.invalid}
                          {...field}
                        />
                        {fieldState.invalid && (
                          <ErrorWarningLineIcon className='size-6 text-destructive absolute top-1/2 -translate-y-1/2 right-2.5 pointer-events-none' />
                        )}
                      </div>
                    </FormControl>
                    <FormMessage className='text-base' />
                  </FormItem>
                )}
              />
              <Button
                type='submit'
                className='h-10 bg-primary-background hover:bg-primary-background-hover cursor-pointer disabled:bg-background-button disabled:text-foreground text-base font-normal btn-interactive'
                disabled={!form.formState.isDirty}
              >
                submit-message
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </ScrollArea>
  );
};

export default ContactForm;
