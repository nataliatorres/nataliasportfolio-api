import nodemailer from 'nodemailer'

const headers = {
    'Access-Control-Allow-Origin': 'https://nataliatorres.github.io',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS'
}

export async function handler(event) {
  // Handle CORS preflight request
    if (event.httpMethod === 'OPTIONS') {
        return { statusCode: 200, headers, body: '' }
    }

    if (event.httpMethod !== 'POST') {
        return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method not allowed' }) }
    }

    if (!event.body) {
        return { statusCode: 400, headers, body: JSON.stringify({ error: 'Missing request body' }) }
    }

    let name, email, message
    try {
        ({ name, email, message } = JSON.parse(event.body))
    } catch {
        return { statusCode: 400, headers, body: JSON.stringify({ error: 'Invalid JSON' }) }
    }

    if (!name || !email || !message) {
        return { statusCode: 400, headers, body: JSON.stringify({ error: 'Missing required fields' }) }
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

        return { statusCode: 200, headers, body: JSON.stringify({ success: true }) }
    } catch (err) {
        console.error(err)
        return { statusCode: 500, headers, body: JSON.stringify({ error: 'Something went wrong sending the email' }) }
    }
}