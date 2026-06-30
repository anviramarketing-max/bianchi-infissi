export const sanitize = (value: string) => value.replace(/[<>]/g, '').trim();

export const submitDemoForm = (form: HTMLFormElement) => {
  const data = new FormData(form);
  if (String(data.get('website') || '').trim()) return false;
  for (const [key, value] of data.entries()) {
    if (typeof value === 'string') data.set(key, sanitize(value));
  }
  return true;
};
