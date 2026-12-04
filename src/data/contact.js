// Contact details used by the contact section and the contact dialog.
// Change an address, link or the default email text here and it updates everywhere.

const email = 'dennis_1994@hotmail.co.uk'

const contact = {
  email,
  linkedinUrl: 'https://www.linkedin.com/in/dennissasi',
  githubUrl: 'https://github.com/Dnns9491',
  location: 'London, United Kingdom',
  // Prefilled into every compose option.
  subject: 'Portfolio Enquiry',
  body: 'Hi Dennis,\n\nI came across your portfolio and would like to get in touch.',
  // The short pitch in the closing section.
  blurb:
    "I'm open to opportunities in software engineering, backend development, platform engineering, DevOps and AI-assisted engineering. If you're building something interesting, I'd like to hear about it.",
}

// Profile links shown in the closing section. Email is added there, as a
// mailto link built from the fields above.
contact.links = [
  { label: 'GitHub', href: contact.githubUrl },
  { label: 'LinkedIn', href: contact.linkedinUrl },
]

export default contact
