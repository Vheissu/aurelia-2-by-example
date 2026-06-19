export class MyApp {
  name = '';
  email = '';
  amount = '';

  get emailError(): string {
    if (this.email && !this.email.includes('@')) {
      return 'That doesn’t look like an email address.';
    }
    return '';
  }

  saved = false;

  save() {
    this.saved = true;
  }
}
