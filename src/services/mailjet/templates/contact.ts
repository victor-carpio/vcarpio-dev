export const getContactEmailData = ({
  name,
  email,
  message,
  subject,
}: {
  name: string;
  email: string;
  message: string;
  subject: string;
}) => ({
  Messages: [
    {
      CustomCampaign: "ContactForm",
      From: {
        Email: "contact@vcarpio.dev",
        Name: "Contact Form",
      },
      ReplyTo: {
        Email: email,
        Name: name,
      },
      To: [
        {
          Email: "hello@vcarpio.dev",
          Name: "Victor Carpio",
        },
      ],
      Subject: subject,
      TextPart: `${name} <${email}>\n\n${message}`,
    },
  ],
});
