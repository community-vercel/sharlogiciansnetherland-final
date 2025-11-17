'use client';
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { toast, ToastContainer } from 'react-toastify';  // Import toastify
import 'react-toastify/dist/ReactToastify.css';  // Import CSS for toastify
import ReCAPTCHA from 'react-google-recaptcha';

function ContactForm() {
  const [result, showresult] = useState(false);
  const serverurls = process.env.NEXT_PUBLIC_DJANGO_URLS;

  const formRef = useRef();
  const recaptchaRef = useRef(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();


    if (!recaptchaRef.current) {
      toast.error('Recaptcha not ready!');
      return;
    }

    try {
      setIsSubmitting(true);

      const token = await recaptchaRef.current.executeAsync(); // ✅ Execute invisible captcha
      recaptchaRef.current.reset(); // ✅ Always reset after execution

      if (!token) {
        toast.error('Please complete the CAPTCHA verification!');
        setIsSubmitting(false);
        return;
      }

    const formData = new FormData(formRef.current);

    const data = {
      from_name: formData.get("from_name"),
      from_email: formData.get("from_email"),
      from_phone: formData.get("from_phone"),
      from_subject: formData.get("from_subject"),
      message: formData.get("message"),
    };

    
      const response = await fetch(`${serverurls}add-contactss/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        toast.success("Thank you for contacting with us ")
        formRef.current.reset();
      } else {
        toast.error("not sumitte sucessfully")
        const errorData = await response.json();
      }
    } catch (error) {
    }finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
  <form ref={formRef} onSubmit={sendEmail}>
    <div className="rn-form-group">
        <input type="text" name="from_name" placeholder="Uw naam" required />
    </div>

    <div className="rn-form-group">
        <input type="email" name="from_email" placeholder="Uw e-mail" required />
    </div>

    <div className="rn-form-group">
        <input type="text" name="from_phone" placeholder="Telefoonnummer" required />
    </div>

    <div className="rn-form-group">
        <input type="text" name="from_subject" placeholder="Onderwerp" required />
    </div>

    <div className="rn-form-group">
        <textarea name="message" placeholder="Uw bericht" required></textarea>
    </div>

 <ReCAPTCHA
          ref={recaptchaRef}
          sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY}
          size="invisible" // ✅ important for invisible mode
          badge="bottomright" // can also be 'inline' or 'bottomleft'
        />

<div className="rn-form-group">
        
          <button disabled={isSubmitting} className="rn-button-style--2 btn-solid"
            type="submit"
            value="submit"
            name="submit"
            id="mc-embedded-subscribe">
            {isSubmitting ? (
              <div className="spinner" />
            ) : (
              'Verstuur Nu'
            )}
          </button>
        </div>
      </form>  


      {/* ToastContainer is needed to show the toasts */}
      <ToastContainer 
        position="top-right"
        autoClose={3000} // Auto-close after 5 seconds
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
       
      />
    </>
  );
}

export default ContactForm;
