"use client";

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useForm } from '@/hooks/useForm';
import { profile, socials } from '@/lib/data';
import './contact.css';

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const isValid = useForm(formRef);
  const [sent, setSent] = useState<boolean>(false);

  // Demo only: there is no backend yet, so the message isn't delivered anywhere.
  // This stops the browser from reloading the page with the fields in the URL.
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.currentTarget.reset();
    setSent(true);
  };

  // Put the button label back after a few seconds.
  useEffect(() => {
    if (!sent) return;
    const timer = setTimeout(() => setSent(false), 4000);
    return () => clearTimeout(timer);
  }, [sent]);

  return (
    <article className="contact" data-page="contact">
      <header>
        <h1 className="h2 article-title">Contact</h1>
      </header>

      <section className="mapbox">
        <figure>
          <iframe src={profile.mapEmbed} loading="lazy" title="Location Map"></iframe>
        </figure>
      </section>

      <ul className="contacts-list">
        <li className="contact-item">
          <div className="icon-box">
            <ion-icon name="mail-outline"></ion-icon>
          </div>
          <div className="contact-info">
            <p className="contact-title">Email</p>
            <a href={`mailto:${profile.email}`} className="contact-link">{profile.email}</a>
          </div>
        </li>
        <li className="contact-item">
          <div className="icon-box">
            <ion-icon name="phone-portrait-outline"></ion-icon>
          </div>
          <div className="contact-info">
            <p className="contact-title">Phone</p>
            <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="contact-link">{profile.phone}</a>
          </div>
        </li>
        <li className="contact-item">
          <div className="icon-box">
            <ion-icon name="calendar-outline"></ion-icon>
          </div>
          <div className="contact-info">
            <p className="contact-title">Working Since</p>
            <time dateTime="2024-01-01">{profile.since}</time>
          </div>
        </li>
        <li className="contact-item">
          <div className="icon-box">
            <ion-icon name="location-outline"></ion-icon>
          </div>
          <div className="contact-info">
            <p className="contact-title">Location</p>
            <address>{profile.location}</address>
          </div>
        </li>
      </ul>

      <div className="separator"></div>

      <section className="socials">
        <h2 className="section-title">Find me online</h2>
        <ul className="social-list">
          {socials.map((social) => (
            <li key={social.name}>
              <a
                href={social.url}
                className="social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
              >
                <ion-icon name={social.icon}></ion-icon>
                <span>{social.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div className="separator"></div>

      <section className="contact-form">
        <h2 className="section-title">Send a message</h2>
        <form ref={formRef} className="form" onSubmit={handleSubmit}>
          <div className="input-wrapper">
            <input
              type="text"
              name="fullname"
              className="form-input"
              placeholder="Full name"
              required
              data-form-input
            />
            <input
              type="email"
              name="email"
              className="form-input"
              placeholder="Email address"
              required
              data-form-input
            />
          </div>
          <textarea
            name="message"
            className="form-input"
            placeholder="Your Message"
            required
            data-form-input
          ></textarea>
          <button className="form-btn" type="submit" disabled={!isValid} data-form-btn>
            <ion-icon name="paper-plane"></ion-icon>
            <span aria-live="polite">{sent ? 'Message sent!' : 'Send Message'}</span>
          </button>
        </form>
      </section>
    </article>
  );
}
