import { bindable, BindingMode } from 'aurelia';

// A tiny module-level counter so every field gets a stable, unique id
// to wire its <label> to its <input>. No randomness, no collisions.
let uid = 0;

export class TextField {
  @bindable({ mode: BindingMode.twoWay }) value = '';
  @bindable label = '';
  @bindable hint = '';
  @bindable error = '';
  @bindable type = 'text';
  @bindable placeholder = '';
  @bindable required = false;
  @bindable disabled = false;

  // Refs are populated by the time bound() runs (never in the constructor).
  input!: HTMLInputElement;
  readonly id = `tf-${++uid}`;

  // Convention: <property>Changed fires whenever the bindable updates.
  valueChanged(newValue: string) {
    if (newValue == null) this.value = '';
  }

  // Expose focus so parents can call it: component.ref="field" then field.focus()
  focus() {
    this.input.focus();
  }
}
