import { Injectable } from '@angular/core';
import { APP_SHARED_INFO } from '../config/app-info';

@Injectable({
    providedIn: 'root',
})
export class WhatsappService {
    private readonly config = APP_SHARED_INFO.contact;

    getLink(productName?: string): string {
        const message = this.config.whatsapp.message(productName);
        return `https://wa.me/${this.config.phonePrimary}?text=${message}`;
    }

    /** Enlace de WhatsApp con un mensaje libre ya escrito, p. ej. la pregunta que el asistente no supo responder. */
    getLinkWithText(text: string): string {
        return `https://wa.me/${this.config.phonePrimary}?text=${encodeURIComponent(text)}`;
    }
}
