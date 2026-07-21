import nodemailer from 'nodemailer'

export const mailer = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT) || 587,
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
})

export function sendPasswordResetEmail(to, resetUrl) {
  return mailer.sendMail({
    from: '"Hidden Nepal" <no-reply@hiddennepal.com>',
    to,
    subject: 'Reset your Hidden Nepal password',
    html: `<p>Click the link below to reset your password. This link expires in 1 hour.</p>
           <p><a href="${resetUrl}">${resetUrl}</a></p>`,
  })
}

export function sendVerificationEmail(to, verifyUrl) {
  return mailer.sendMail({
    from: '"Hidden Nepal" <no-reply@hiddennepal.com>',
    to,
    subject: 'Verify your Hidden Nepal email',
    html: `<p>Welcome to Hidden Nepal — confirm your email to get started.</p>
           <p><a href="${verifyUrl}">${verifyUrl}</a></p>`,
  })
}
