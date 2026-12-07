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

    inputs.forEach((input) => {
      input.addEventListener('input', checkValidity);
    });

    return () => {
      inputs.forEach((input) => {
        input.removeEventListener('input', checkValidity);
      });
    };
  }, [formRef]);

  return isValid;
}