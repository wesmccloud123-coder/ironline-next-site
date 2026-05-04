import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, company, email, need, message } = body;

    if (!name || !email || !message) {
      return Response.json(
        { error: 'Missing required fields: name, email, message' },
        { status: 400 }
      );
    }

    const { data, error } = await resend.emails.send({
      from: 'IronLine Systems <onboarding@resend.dev>',
      to: ['wesleym@ironline.systems'],
      replyTo: email,
      subject: `New Inquiry: ${need || 'General'} — from ${name}`,
      html: `
        <h2>New inquiry from IronLine Systems website</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Company:</strong> ${company || '—'}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Need:</strong> ${need || '—'}</p>
        <hr />
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br />')}</p>
      `,
    });

    if (error) {
      console.error('Resend error:', error);
      return Response.json({ error: error.message }, { status: 500 });
    }

    return Response.json({ success: true, id: data?.id });
  } catch (err) {
    console.error('Contact route error:', err);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
