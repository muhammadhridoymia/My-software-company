import React from 'react'
import mail from '../assets/maillogo.jpeg';
import phone from '../assets/phonelogo.png'
import '../Styles/ContactPage.css'

function ContactPage() {
  return (
    <div className="ContactPage">
        <div className='ContactPage-header'>
            <h1>Contact Us</h1>
            <p>If you have any questions, feel free to reach out!</p>
        </div>
        {/** contact info */}
        <div className='Contact-info'>
            <div className='Contact-info-box'>
                <div>
                    <img src={phone} alt='logo'/>
                </div>
                <div>
                    <p>Call and ask anything</p>
                    <h2>+8801850511158</h2>
                </div>
            </div>
            <div className='Contact-info-box'>
                <div>
                    <img src={mail} alt='logo'/>
                </div>
                <div>
                    <p>Email us at:</p>
                    <h2>hridoymu@gmail.com</h2>
                </div>

            </div>
        </div>
        {/**form */}
        <div className='Contact-form'>
            <h1>Make a website</h1>
            <p>Our team will contact with you in 24 hours</p>
            <form>
                <input type="text" placeholder="Your Name" />
                <input type='text' placeholder='Your Phone Number'/>
                <input type="email" placeholder="Your Email" />
                <textarea placeholder="Your Message"></textarea>
                <button type="submit">Send Message</button>
            </form>
        </div>
    </div>
  )
}

export default ContactPage