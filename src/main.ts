import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';


// this is the file that defines the main component that all
// the other components runs below it
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
