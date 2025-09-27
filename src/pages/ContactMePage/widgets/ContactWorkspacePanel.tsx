import {ResizableHandle, ResizablePanel, ResizablePanelGroup} from '@/components/ui/resizable';
import ContactForm from './ContactForm';
import CodeViewerForm from './CodeViewerForm';

import {zodResolver} from '@hookform/resolvers/zod';
import {useForm} from 'react-hook-form';
import {formSchema} from '../constants';
import {z} from 'zod';
import moment from 'moment';
import useBreakpoint from '@/hooks/useBreakpoints';
import SuccessView from './SuccessView';
const date = moment().format('ddd DD MMM YYYY');
const ContactWorkspacePanel = () => {
  const {isXl} = useBreakpoint();
  // 1. Define your form.
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });
  // 2. Define a submit handler.
  const onSubmit = (values: z.infer<typeof formSchema>) => {
    console.log(values);
  };
  let code = '';
  // màn hình bé hơn xl thì không cho vào đây để giảm tải tính toán
  if (isXl) {
    const dataForm = form.watch(); // toàn bộ form
    code = `const button = document.querySelector('#sendBtn');
const form = document.querySelector('#form');
const message = {
	name: "${dataForm.name}",
	email: "${dataForm.email}",
    to: "namdao994@gmail.com",
	message: "${dataForm.message}",
	date: "${date}"
}

button.addEventListener('click', () => {
  form.send(message)
    .then(response => {
      alert(
        "✅ Your message has been sent successfully.\\n" +
        "You will receive a reply soon.\\n" +
        "Thank you for taking the time to contact me."
      );
    })
    .catch(error => {
      alert(
        "❌ An error occurred while sending your message.\\n" +
        "Please try again."
      );
    });
});`;
  }
  const success = true;
  return (
    <ResizablePanelGroup direction='horizontal' className='w-full h-full'>
      {/* CodeViewer */}
      <ResizablePanel defaultSize={50} minSize={40} className='h-full'>
        {success ? <SuccessView /> : <ContactForm form={form} onSubmit={onSubmit} />}
      </ResizablePanel>
      <ResizableHandle className='bg-theme-stroke hidden xl:flex' withHandle />
      {/* CodePreview */}
      <ResizablePanel defaultSize={50} minSize={40} className='h-full hidden xl:block'>
        <CodeViewerForm code={code} />
      </ResizablePanel>
    </ResizablePanelGroup>
  );
};

export default ContactWorkspacePanel;
