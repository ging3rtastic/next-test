import { Button, Html, Preview, Body, Container, Tailwind } from "@react-email/components";
import * as React from "react";

export default function Email() {
  return (
    <Html>
        <Preview>My Email Preview</Preview>
        <Tailwind>
        <Body className="bg-amber-500" style={{ fontFamily: "Arial, sans-serif", padding: "20px" }}>
            <Container style={{ maxWidth: "600px", margin: "0 auto" }}>
                <h1 style={{ color: "#333" }}>Welcome to My Email</h1>
                <p style={{ color: "#555" }}>
                    This is a sample email created using React Email components.
                </p>

                    </Container>
            </Body>
        <Button
            href="https://example.com"
            style={{ background: "#000", color: "#fff", padding: "12px 20px" }}
        >
            Click me
        </Button>
        </Tailwind>
    </Html>
  );
}