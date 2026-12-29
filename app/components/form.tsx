
"use client";

import { useEffect } from "react";
import { initForms } from "../js/main";

export default function ContactForms() {
  return (
    <section className="contact-forms-section">
      <div className="contact-container">

        {/* BOX STYLE FORM */}

        <div className="form-heading">
          <span>STYLE 01</span>
          <h2>Box Style Form</h2>
          <p>Complete rectangular border inputs.</p>
        </div>

        <form className="contact-form box-form">

          <div className="form-grid">

            <div className="form-group">
              <label>Full Name</label>
              <input type="text" placeholder="Enter your name" />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input type="email" placeholder="Enter your email" />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input type="tel" placeholder="Enter phone number" />
            </div>

            <div className="form-group">
              <label>Subject</label>
              <input type="text" placeholder="Enter subject" />
            </div>

          </div>

          <div className="form-group message-group">
            <label>Your Message</label>
            <textarea placeholder="Write your message..." />
          </div>

          <button type="submit">Submit Enquiry →</button>

        </form>


        {/* UNDERLINE STYLE FORM */}

        <div className="form-heading second-heading">
          <span>STYLE 02</span>
          <h2>Underline Style Form</h2>
          <p>Minimal underline input design.</p>
        </div>

        <form className="contact-form underline-form">

          <div className="form-grid">

            <div className="form-group">
              <label>Full Name</label>
              <input type="text" placeholder="Enter your name" />
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input type="email" placeholder="Enter your email" />
            </div>

            <div className="form-group">
              <label>Phone Number</label>
              <input type="tel" placeholder="Enter phone number" />
            </div>

            <div className="form-group">
              <label>Subject</label>
              <input type="text" placeholder="Enter subject" />
            </div>

          </div>

          <div className="form-group message-group">
            <label>Your Message</label>
            <textarea placeholder="Write your message..." />
          </div>

          <button type="submit">Submit Enquiry →</button>

        </form>

      </div>
    </section>
  );
}