module.exports = (name, email, message, phone, isAdminCopy = false) => {
	const title = isAdminCopy
		? "New contact form submission"
		: "We have received your message";

	const intro = isAdminCopy
		? "A new message was submitted from the contact form."
		: "Thanks for reaching out. We will get back to you soon.";

	return `
		<div style="font-family: Arial, sans-serif; line-height: 1.5; color: #0f172a;">
			<h2 style="margin: 0 0 12px 0;">${title}</h2>
			<p style="margin: 0 0 16px 0;">${intro}</p>
			<div style="background: #f8fafc; padding: 12px 16px; border-radius: 8px;">
				<p style="margin: 0 0 6px 0;"><strong>Name:</strong> ${name}</p>
				<p style="margin: 0 0 6px 0;"><strong>Email:</strong> ${email}</p>
				<p style="margin: 0 0 6px 0;"><strong>Phone:</strong> ${phone}</p>
				<p style="margin: 0;"><strong>Message:</strong> ${message}</p>
			</div>
		</div>
	`;
};
