import { AfterViewInit, Component, CUSTOM_ELEMENTS_SCHEMA, ElementRef, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class App{

  protected title = 'captcha';

 ngOnInit(): void {
  const widget  = document.querySelector('#cap');

  widget?.addEventListener('solve', async (event: any) => {
    const token = event.detail.token;

    console.log('Captcha token:', token);

    try {
      const SECRET_KEY = 'UqSu5qgzxMWY7RxTcOzsdamvIwLzcpb9jX7GoGz7HGQHn9yGKXQ'; 

      const response = await fetch('http://localhost:3000/f123d5153b/siteverify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ 
          response: token, 
          secret: SECRET_KEY,
         }),
      });
    
    const data = await response.json();
    
    if (data.success) {
      console.log('Captcha verified successfully');
    } else {
      console.error('Captcha verification failed:', data.error);
    }

    }
    catch (error) {
      console.error('Error verifying captcha:', error);
    }
   
  }
 )};
}