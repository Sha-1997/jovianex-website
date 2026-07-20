import {
  Html,
  Head,
  Body,
  Container,
  Text,
  Heading,
  Hr,
} from "@react-email/components";

interface Props {
  email: string;
}

export default function SubscriptionAutoReplyEmail({ email }: Props) {
  return (
    <Html>
      <Head />

      <Body style={{ fontFamily: "Arial, sans-serif" }}>
        <Container>
          <Heading>
            Thank you for subscribing!
          </Heading>

          <Text>
            Hi,
          </Text>

          <Text>
            Thank you for subscribing to JovianeX updates.
            We have received your subscription request.
          </Text>

          <Text>
            You will receive the latest news, insights, and updates from us.
          </Text>

          <Hr />

          <Text>
            Registered email: {email}
          </Text>

          <Text>
            Regards,
            <br />
            JovianeX Team
          </Text>
        </Container>
      </Body>
    </Html>
  );
}