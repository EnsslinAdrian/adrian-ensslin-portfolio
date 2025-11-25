import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Mail {
  mail_url = 'https://portfolio.adrianensslin.de/api/send_email/';

  constructor(private http: HttpClient) { }

  sendMail(data: any) {
    return this.http.post(this.mail_url, data)
  }
}
