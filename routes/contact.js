import express from 'express'
import nodemailer from 'nodemailer'

const router = express.Router()

router.post('/', async (req, res) => {
    const { name, email, message } = req.body

    if (!name || !email || !message) {
        return res.status(400).json({ error: 'Missing required fields' })
    }

    try {
        const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
        })

    await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_TO,
        replyTo: email,
        subject: `Portfolio contact form: ${name}`,
        text: message
    })

        res.status(200).json({ success: true })
    } catch (err) {
        console.error(err)
        res.status(500).json({ error: 'There was an error sending the email' })
    }
})

export default router