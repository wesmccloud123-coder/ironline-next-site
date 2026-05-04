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

    // TODO: wire up an email provider here (Resend, Nodemailer, Formspree, etc.)
    console.log('Contact form submission:', { name, company, email, need, message });

    return Response.json({ success: true });
  } catch (err) {
    console.error('Contact route error:', err);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
