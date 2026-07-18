// netlify/functions/contact.js
import nodemailer from 'nodemailer'

export async function handler(event) {
    const { name, email, message } = JSON.parse(event.body)

    if (!name || !email || !message) {
        return { statusCode: 400, body: JSON.stringify({ error: 'Missing required fields' }) }
    }

    try {
        const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
        })

        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_TO,
            replyTo: email,
            subject: `Portfolio contact form: ${name}`,
            text: message
        })

        return { statusCode: 200, body: JSON.stringify({ success: true }) }
    } catch (err) {
        return { statusCode: 500, body: JSON.stringify({ error: 'Something went wrong' }) }
    }
}