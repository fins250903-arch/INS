import {
  type InquiryFieldKey,
  type InquiryInput,
  normalizeEmail,
  submitInquiry,
  validateInquiry
} from '../lib/contact-form';

const FIELD_KEYS: InquiryFieldKey[] = ['name', 'phone', 'email', 'postalCode', 'message'];

function readInput(form: HTMLFormElement): InquiryInput {
  const data = new FormData(form);
  const read = (name: string) => {
    const value = data.get(name);
    return typeof value === 'string' ? value : '';
  };
  return {
    name: read('お名前'),
    phone: read('電話番号'),
    email: read('メールアドレス'),
    postalCode: read('郵便番号'),
    message: read('相談内容'),
    honey: read('_honey')
  };
}

function syncReplyTo(form: HTMLFormElement, email: string): void {
  let field = form.querySelector('input[name="_replyto"]');
  if (!email) {
    if (field instanceof HTMLInputElement) field.remove();
    return;
  }
  if (!(field instanceof HTMLInputElement)) {
    field = form.ownerDocument.createElement('input');
    field.type = 'hidden';
    field.name = '_replyto';
    form.appendChild(field);
  }
  field.value = email;
}

function part(form: HTMLFormElement, name: string): HTMLElement | null {
  const node = form.querySelector(`[data-inquiry-part="${name}"]`);
  return node instanceof HTMLElement ? node : null;
}

function fieldElement(form: HTMLFormElement, key: InquiryFieldKey): Element | null {
  return form.querySelector(`[data-inquiry-field="${key}"]`);
}

function setFieldError(form: HTMLFormElement, key: InquiryFieldKey, message: string | undefined): void {
  const field = fieldElement(form, key);
  const error = form.querySelector(`[data-inquiry-error-for="${key}"]`);
  const hint = form.querySelector(`[data-inquiry-hint-for="${key}"]`);
  if (error) error.textContent = message ?? '';
  if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
    const ids: string[] = [];
    if (hint instanceof HTMLElement && hint.id) ids.push(hint.id);
    if (message && error instanceof HTMLElement && error.id) ids.push(error.id);
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    if (ids.length > 0) field.setAttribute('aria-describedby', ids.join(' '));
    else field.removeAttribute('aria-describedby');
  }
}

function setBusy(form: HTMLFormElement, submit: HTMLButtonElement | null, busy: boolean): void {
  form.setAttribute('aria-busy', busy ? 'true' : 'false');
  if (!submit) return;
  submit.disabled = busy;
  submit.textContent = busy ? '送信しています…' : '送信する';
}

function bindOneContactForm(form: HTMLFormElement): void {
  if (form.dataset.bound === 'true') return;
  form.dataset.bound = 'true';
  form.noValidate = true;

  const status = part(form, 'status');
  const formError = part(form, 'error');
  const success = part(form, 'success');
  const fields = part(form, 'fields');
  const fallback = part(form, 'native');
  const submit = part(form, 'submit');
  const submitButton = submit instanceof HTMLButtonElement ? submit : null;

  const clearErrors = () => {
    FIELD_KEYS.forEach((key) => setFieldError(form, key, undefined));
    if (formError instanceof HTMLElement) {
      formError.textContent = '';
      formError.hidden = true;
    }
  };

  form.addEventListener('input', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const key = target.getAttribute('data-inquiry-field');
    if (key === 'phone' || key === 'email') {
      setFieldError(form, 'phone', undefined);
      setFieldError(form, 'email', undefined);
      return;
    }
    if (key && FIELD_KEYS.includes(key as InquiryFieldKey)) {
      setFieldError(form, key as InquiryFieldKey, undefined);
    }
  });

  form.addEventListener('submit', async (event) => {
    const submitter = event.submitter;
    const nativeSubmit = submitter instanceof HTMLButtonElement && submitter.dataset.nativeSubmit === 'true';
    clearErrors();
    if (!nativeSubmit && fallback instanceof HTMLElement) fallback.hidden = true;

    const input = readInput(form);
    const errors = validateInquiry(input);
    const keys = Object.keys(errors) as InquiryFieldKey[];
    if (keys.length > 0) {
      event.preventDefault();
      keys.forEach((key) => setFieldError(form, key, errors[key]));
      const first = fieldElement(form, keys[0]);
      if (first instanceof HTMLElement) first.focus();
      if (status) status.textContent = '入力内容をご確認ください。';
      return;
    }
    syncReplyTo(form, normalizeEmail(input.email));
    if (nativeSubmit) return;

    event.preventDefault();

    setBusy(form, submitButton, true);
    if (status) status.textContent = '送信しています。';

    const fetchImpl = globalThis.fetch.bind(globalThis);
    const result = await submitInquiry(input, async (url, init) => {
      const response = await fetchImpl(url, init);
      return { status: response.status, text: () => response.text() };
    });

    setBusy(form, submitButton, false);
    if (result.ok) {
      if (fields instanceof HTMLElement) fields.hidden = true;
      if (success instanceof HTMLElement) {
        success.hidden = false;
        const heading = success.querySelector('h2');
        if (heading instanceof HTMLElement) heading.focus();
      }
      if (status) status.textContent = result.message;
      return;
    }

    if (formError) {
      formError.hidden = false;
      formError.textContent = result.message;
    }
    if (fallback) fallback.hidden = false;
    if (status) status.textContent = result.message;
  });
}

/** Binds every inquiry form on the page. Extra forms use data-inquiry-* inside the form. */
export function bindContactForm(doc: Document): void {
  doc.querySelectorAll('form[data-inquiry-form]').forEach((node) => {
    if (node instanceof HTMLFormElement) bindOneContactForm(node);
  });
}
