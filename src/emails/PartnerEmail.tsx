import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Heading,
  Text,
  Img,
  Hr,
  Row,
  Column,
} from "@react-email/components";

interface PartnerEmailProps {
  companyName: string;
  website: string;
  partnerType: string;
  contactName: string;
  email: string;
  details: string;
}

const labelStyle = {
  fontWeight: "600",
  color: "#64748b",
  fontSize: "14px",
  lineHeight: "20px",
  margin: "0 0 5px",
};

const valueStyle = {
  color: "#111827",
  fontSize: "16px",
  lineHeight: "22px",
  margin: "0 0 18px",
};

const formatPartnerType = (value: string) => {
  return value
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/[_-]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (char) => char.toUpperCase());
};


export default function PartnerEmail({
  companyName,
  website,
  partnerType,
  contactName,
  email,
  details,
}: PartnerEmailProps) {

  return (
    <Html>
      <Head />

      <Body
        style={{
          backgroundColor: "#f3f4f6",
          fontFamily: "Arial, Helvetica, sans-serif",
          padding: "30px 0",
        }}
      >

        <Container
          style={{
            width: "650px",
            maxWidth: "650px",
            margin: "0 auto",
            backgroundColor: "#ffffff",
          }}
        >


          {/* Header */}
          <Section
            style={{
              backgroundColor: "#0f172a",
              borderRadius: "12px 12px 0 0",
            }}
          >

            <Row>
              <Column
                style={{
                  padding: "30px",
                  textAlign: "center",
                }}
              >

                <Img
                  src="https://jovianex.com/images/logo.jpg"
                  width="170"
                  alt="JovianeX Logo"
                  style={{
                    display: "block",
                    margin: "0 auto 16px",
                  }}
                />


                <Heading
                  style={{
                    color: "#ffffff",
                    margin: "0",
                    fontSize: "26px",
                    lineHeight: "32px",
                  }}
                >
                  {formatPartnerType(partnerType)} Enquiry
                </Heading>


                <Text
                  style={{
                    color: "#cbd5e1",
                    margin: "10px 0 0",
                    fontSize: "15px",
                    lineHeight: "22px",
                  }}
                >
                  You have received a new enquiry from the JovianeX website.
                </Text>

              </Column>
            </Row>

          </Section>




          {/* Content */}
          <Section
            style={{
              backgroundColor: "#ffffff",
            }}
          >

            <Row>
              <Column
                style={{
                  padding: "30px",
                }}
              >


                <Row>
                  <Column>
                    <Text style={labelStyle}>
                      Company
                    </Text>

                    <Text style={valueStyle}>
                      {companyName || "Not provided"}
                    </Text>
                  </Column>
                </Row>



                <Row>
                  <Column>
                    <Text style={labelStyle}>
                      Website
                    </Text>

                    <Text style={valueStyle}>
                      {website || "Not provided"}
                    </Text>
                  </Column>
                </Row>



                <Row>
                  <Column>
                    <Text style={labelStyle}>
                      Contact Name
                    </Text>

                    <Text style={valueStyle}>
                      {contactName || "Not provided"}
                    </Text>
                  </Column>
                </Row>



                <Row>
                  <Column>
                    <Text style={labelStyle}>
                      Email
                    </Text>

                    <Text style={valueStyle}>
                      {email}
                    </Text>
                  </Column>
                </Row>



                <Row>
                  <Column>
                    <Text style={labelStyle}>
                      Partnership Type
                    </Text>

                    <Text style={valueStyle}>
                      {formatPartnerType(partnerType)}
                    </Text>
                  </Column>
                </Row>



                <Hr
                  style={{
                    borderColor: "#e5e7eb",
                    margin: "20px 0",
                  }}
                />



                <Text style={labelStyle}>
                  Intentions
                </Text>



                <Section
                  style={{
                    backgroundColor: "#f8fafc",
                    border: "1px solid #e5e7eb",
                    borderRadius: "8px",
                  }}
                >

                  <Row>
                    <Column
                      style={{
                        padding: "16px",
                      }}
                    >

                      <Text
                        style={{
                          color: "#111827",
                          fontSize: "15px",
                          lineHeight: "22px",
                          margin: "0",
                          whiteSpace: "pre-wrap",
                        }}
                      >
                        {details}
                      </Text>

                    </Column>
                  </Row>

                </Section>


              </Column>
            </Row>

          </Section>




          {/* Footer */}
          <Section
            style={{
              backgroundColor: "#ffffff",
              borderTop: "1px solid #e5e7eb",
              borderRadius: "0 0 12px 12px",
            }}
          >

            <Row>
              <Column
                style={{
                  padding: "20px 30px",
                  textAlign: "center",
                }}
              >

                <Text
                  style={{
                    color: "#6b7280",
                    fontSize: "13px",
                    lineHeight: "18px",
                    margin: "0 0 8px",
                  }}
                >
                  This message was automatically generated by the JovianeX
                  enquiry system.
                </Text>


                <Text
                  style={{
                    color: "#9ca3af",
                    fontSize: "12px",
                    lineHeight: "18px",
                    margin: "0",
                  }}
                >
                  © 2026 JovianeX. All rights reserved.
                </Text>

              </Column>
            </Row>

          </Section>


        </Container>

      </Body>

    </Html>
  );
}