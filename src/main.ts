import Aurelia from 'aurelia';
import { MyApp } from './my-app';
import { TextField } from './components/text-field';
import './styles/app.css';

Aurelia
  .register(TextField)
  .app(MyApp)
  .start();
