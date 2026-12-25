<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class VerificationCodeMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public string $code) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Your Registration Verification Code',
        );
    }

    public function content(): Content
    {
        $safeCode = e($this->code);

        return new Content(
            htmlString: "<h2>Verify Your Email</h2><p>Your code is: <strong>{$safeCode}</strong></p>",
        );
    }
}
