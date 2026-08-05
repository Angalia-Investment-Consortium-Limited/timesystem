import emailjs from '@emailjs/browser';

/**
 * Service for sending real emails using EmailJS.
 * 
 * To make this work in production, you must:
 * 1. Create a free account at https://www.emailjs.com/
 * 2. Add an Email Service (e.g., Gmail or SMTP)
 * 3. Create an Email Template with variables like {{to_email}}, {{user_name}}, {{invite_link}}
 * 4. Add the following to your .env file:
 *    VITE_EMAILJS_SERVICE_ID=your_service_id
 *    VITE_EMAILJS_TEMPLATE_ID=your_template_id
 *    VITE_EMAILJS_PUBLIC_KEY=your_public_key
 */

export const sendInviteEmail = async (email: string, userName: string, roleName: string) => {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    console.warn("EmailJS is not configured. Falling back to mailto: link.");
    
    // Fallback: Open local email client
    const subject = encodeURIComponent("Invitation to join TISEZA TIME System");
    const body = encodeURIComponent(
      `Hello ${userName},\n\nYou have been invited to join the TISEZA Monitoring & Evaluation System as a ${roleName}.\n\nPlease contact your system administrator for your temporary password and login instructions.\n\nBest regards,\nTISEZA Admin Team`
    );
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    return true;
  }

  const templateParams = {
    to_email: email,
    user_name: userName,
    role_name: roleName,
    invite_link: window.location.origin + "/login/internal"
  };

  try {
    const response = await emailjs.send(serviceId, templateId, templateParams, {
      publicKey: publicKey,
    });
    console.log('Email sent successfully!', response.status, response.text);
    return true;
  } catch (err) {
    console.error('Failed to send email:', err);
    throw err;
  }
};
