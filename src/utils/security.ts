import CryptoJS from 'crypto-js';

const SECRET_KEY = 'system-internal-secure-hash-v2';

export const Security = {
  // Encrypt data with AES-256
  encrypt: (data: any) => {
    try {
      const json = JSON.stringify(data);
      return CryptoJS.AES.encrypt(json, SECRET_KEY).toString();
    } catch (e) {
      console.error('Encryption failed', e);
      return null;
    }
  },

  // Decrypt data
  decrypt: (cipherText: string) => {
    try {
      const bytes = CryptoJS.AES.decrypt(cipherText, SECRET_KEY);
      return JSON.parse(bytes.toString(CryptoJS.enc.Utf8));
    } catch (e) {
      console.error('Decryption failed', e);
      return null;
    }
  },

  // Obfuscate sensitive strings (basic)
  obfuscate: (str: string) => {
    return btoa(str).split('').reverse().join('');
  }
};
