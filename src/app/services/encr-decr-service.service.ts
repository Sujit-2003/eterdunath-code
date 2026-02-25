import { Injectable } from '@angular/core';
import * as CryptoJS from 'crypto-js';
// import * as CryptoJS from 'crypto-js';

@Injectable({
  providedIn: 'root'
})
export class EncrDecrService {

  constructor() { }
  // The set method is use for encrypt the value.
  set(keys: string, value: any): string {
    const key = CryptoJS.enc.Utf8.parse(keys);
    const iv = CryptoJS.enc.Utf8.parse('Digitalt0kenAuth');
    const encrypted = CryptoJS.AES.encrypt(CryptoJS.enc.Utf8.parse(value.toString()), key,
      {
        // keySize: 128 / 8,
        iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7
      });
    return encrypted.toString();
  }

  // The get method is use for decrypt the value.
  get(keys: string, value: any): string {
    const key = CryptoJS.enc.Utf8.parse(keys);
    const iv = CryptoJS.enc.Utf8.parse('Digitalt0kenAuth');
    const decrypted = CryptoJS.AES.decrypt(value, key, {
      // keySize: 128 / 8,
      iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7
    });
    return decrypted.toString(CryptoJS.enc.Utf8);
  }

  public getencriptData(data: any): string {
    return this.set('Digitalt0kenKey2025broAdMind2025', data);
  }
  public getdecriptData(data: any): string {
    return this.get('Digitalt0kenKey2025broAdMind2025', data);
  }

}
