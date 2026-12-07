import { useState, useEffect, RefObject } from 'react';

export function useForm(formRef: RefObject<HTMLFormElement>) {
  const [isValid, setIsValid] = useState<boolean>(false);

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;

    const inputs = form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-form-input]');
    const button = form.querySelector<HTMLButtonElement>('[data-form-btn]');

    const checkValidity = () => {
      setIsValid(form.checkValidity());
      if (form.checkValidity()) {
        button?.removeAttribute('disabled');
      } else {
        button?.setAttribute('disabled', '');
      }
    };

    // 'reset' fires before the fields are cleared, so re-check on the next tick.
    const onReset = () => setTimeout(checkValidity, 0);

    inputs.forEach((input) => {
      input.addEventListener('input', checkValidity);
    });
    form.addEventListener('reset', onReset);

    return () => {
      inputs.forEach((input) => {
        input.removeEventListener('input', checkValidity);
      });
      form.removeEventListener('reset', onReset);
    };
  }, [formRef]);

  return isValid;
}