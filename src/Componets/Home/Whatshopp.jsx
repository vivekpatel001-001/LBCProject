import React from "react";

const WhatsAppChat = () => {
  return (
    <a
      href="https://wa.me/918866704224?text=Hi%20I%20am%20interested%20in%20your%20products"
      target="_blank"
      rel="noopener noreferrer"
      style={styles.btn}
      aria-label="Chat on WhatsApp"
    >
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
        alt="WhatsApp"
        style={styles.icon}
      />
    </a>
  );
};

const styles = {
  btn: {
    position: "fixed",
    bottom: "22px",
    right: "22px",
    width: "56px",
    height: "56px",
    backgroundColor: "#25D366",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 9999,
    boxShadow: "0 6px 14px rgba(0,0,0,0.25)",
  },
  icon: {
    width: "32px",
    height: "32px",
  },
};

export default WhatsAppChat;
