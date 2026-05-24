import React, { useState, useContext } from 'react'
import './Contact.css'
import { StoreContext } from '../../context/storeContext'
import axios from 'axios'

const Contact = () => {
    const { url } = useContext(StoreContext);
    const [data, setData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const onChangeHandler = (event) => {
        const name = event.target.name;
        const value = event.target.value;
        setData(data => ({ ...data, [name]: value }));
    }

    const onSubmitHandler = async (event) => {
        event.preventDefault();
        try {
            const response = await axios.post(`${url}/api/contact/submit`, data);
            if (response.data.success) {
                setData({ name: "", email: "", message: "" });
                alert(response.data.message);
            } else {
                alert(response.data.message);
            }
        } catch (error) {
            console.error("Error submitting contact form", error);
            alert("Something went wrong. Please try again.");
        }
    }

    return (
        <div className='contact-page'>
            <div className="contact-header">
                <h1>Get In Touch</h1>
                <p>Have questions about your order or our menu? We're here to help! Send us a message and we'll get back to you as soon as possible.</p>
            </div>

            <div className='contact-container'>
                <div className='contact-form-section'>
                    <h2>Send a Message</h2>
                    <form onSubmit={onSubmitHandler}>
                        <div className='form-group'>
                            <label>Full Name</label>
                            <input 
                                type="text" 
                                name='name' 
                                value={data.name} 
                                onChange={onChangeHandler} 
                                placeholder='Enter your name' 
                                required 
                            />
                        </div>
                        <div className='form-group'>
                            <label>Email Address</label>
                            <input 
                                type="email" 
                                name='email' 
                                value={data.email} 
                                onChange={onChangeHandler} 
                                placeholder='Enter your email' 
                                required 
                            />
                        </div>
                        <div className='form-group'>
                            <label>Message</label>
                            <textarea 
                                name='message' 
                                value={data.message} 
                                onChange={onChangeHandler} 
                                placeholder='How can we help you today?' 
                                required
                            ></textarea>
                        </div>
                        <button type='submit' className='submit-btn'>SEND MESSAGE</button>
                    </form>
                </div>

                <div className='contact-info-section'>
                    <div className='info-card'>
                        <div className='info-icon'>📍</div>
                        <div className='info-details'>
                            <h3>Visit Us</h3>
                            <p>Khalsa Tower, 453/411 Dharampur, opposite Bata showroom</p>
                        </div>
                    </div>

                    <div className='info-card'>
                        <div className='info-icon'>📞</div>
                        <div className='info-details'>
                            <h3>Call Us</h3>
                            <p>+91 7983871915</p>
                            <p>0135-3158535</p>
                        </div>
                    </div>

                    <div className='info-card'>
                        <div className='info-icon'>📧</div>
                        <div className='info-details'>
                            <h3>Email Us</h3>
                            <p>care@popskitchen.in</p>
                        </div>
                    </div>

                    <div className='escalation-box'>
                        <h3>A Message from our Founder</h3>
                        <p>"If you are not satisfied with the resolution of your complaint, please escalate your complaint at care@popskitchen.in and I will personally take a look and get back to you with proper resolution."</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contact
