"use client";

import React, { useEffect, useRef } from "react";
import { Typography, Divider, Button, Space } from "antd";
import { gsap } from "gsap";

const { Title, Paragraph } = Typography;

function Stars() {
  const stars = Array.from({ length: 20 });
  return (
    <div className="stars-container">
      {stars.map((_, i) => {
        const style = {
          top: `${Math.random() * 100}%`,
          left: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 5}s`,
          animationDuration: `${3 + Math.random() * 3}s`,
        };
        return <span key={i} className="star" style={style} />;
      })}
    </div>
  );
}

export default function Page() {
  const phoneRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    gsap.from(phoneRef.current, {
      y: 100,
      opacity: 0,
      duration: 1,
      ease: "bounce.out",
    });

    gsap.from(contentRef.current.children, {
      x: -50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      delay: 0.5,
    });
  }, []);

  const handleClick = (e) => {
    const button = e.currentTarget;
    gsap.fromTo(
      button,
      { scale: 1 },
      { scale: 0.92, duration: 0.15, yoyo: true, repeat: 1 }
    );

    const ripple = document.createElement("span");
    ripple.classList.add("ripple");
    const rect = button.getBoundingClientRect();
    ripple.style.left = `${e.clientX - rect.left}px`;
    ripple.style.top = `${e.clientY - rect.top}px`;
    button.appendChild(ripple);

    setTimeout(() => ripple.remove(), 500);
  };

  return (
    <div className="page-container">
      <div className="phone-frame" ref={phoneRef}>
        <div className="phone-screen">
          <div className="wallpaper"></div>
          <Stars />
          <div className="phone-content" ref={contentRef}>
            <Title level={3} style={{ color: "white" }}>
              Emergency Contacts
            </Title>

            <Paragraph style={{ color: "white" }}>
              <strong>Name:</strong> John Doe <br />
              <strong>Phone:</strong> +62 812-3456-7890
            </Paragraph>
            <Space style={{ marginBottom: 12 }}>
              <Button
                type="primary"
                onClick={handleClick}
                className="pulse-btn"
              >
                Call
              </Button>
              <Button danger onClick={handleClick} className="pulse-btn">
                Delete
              </Button>
            </Space>

            <Divider style={{ borderColor: "rgba(255,255,255,0.3)" }} />

            <Paragraph style={{ color: "white" }}>
              <strong>Name:</strong> Jane Smith <br />
              <strong>Phone:</strong> +62 811-2345-6789
            </Paragraph>
            <Space style={{ marginBottom: 12 }}>
              <Button
                type="primary"
                onClick={handleClick}
                className="pulse-btn"
              >
                Call
              </Button>
              <Button danger onClick={handleClick} className="pulse-btn">
                Delete
              </Button>
            </Space>

            <div style={{ marginTop: "20px", textAlign: "center" }}>
              <Button ghost onClick={handleClick} className="pulse-btn">
                Back
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
