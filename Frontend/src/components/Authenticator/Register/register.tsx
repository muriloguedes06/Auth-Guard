import { useState, useEffect } from 'react'

import logo from '../../../assets/Images/logo.svg'
import facebook from '../../../assets/icons/facebook.png'
import google from '../../../assets/icons/google.png'
import apple from '../../../assets/icons/apple.png'
import slider1 from '../../../assets/Images/slider/1.webp'
import slider2 from '../../../assets/Images/slider/2.webp'
import slider3 from '../../../assets/Images/slider/3.png'

import './register.css'
import formatPhone from '../../../utils/Formats'

export default function Register() {
    const [slider, setSlider] = useState(0);
    const slides = [slider1, slider2, slider3];

    useEffect(() => {
        const interval = setInterval(() => {
            setSlider((prev) => (prev + 1) % slides.length);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    const [phone, setPhone] = useState('');

    return (
        <section className='register'>
            <div className='image_container'>
                <div className='slider'>
                    <div className="slider_images">
                        <img src={slides[slider]} />
                    </div>

                    <div className="slider_items">
                        {slides.map((_, index) => (
                            <div onClick={() => setSlider(index)}
                                key={index}
                                className={`slider_pages ${slider === index ? "active" : ""}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
            <div className='register_items'>
                <img src={logo} className='logo_register' />
                <div className='register_content'>
                    <div className='register_elements'>
                        <div className='register_titles'>
                            <span className='login-title'>Sign up</span><br />
                            <span className='login-sub-title'>Let’s get you all st up so you can access your personal account.</span>
                        </div>

                        <form className='forms_group'>
                            <div className='informations'>
                                <fieldset className='inputs_field'>
                                    <legend>First Name</legend>
                                    <input type='text' placeholder='Murilo' />
                                </fieldset>

                                <fieldset className='inputs_field'>
                                    <legend>Last name</legend>
                                    <input type='text' placeholder='Guedes' />
                                </fieldset>
                            </div>
                            <div className='informations'>
                                <fieldset className='inputs_field'>
                                    <legend>Email</legend>
                                    <input type='email' placeholder='muriloguedes@gmail.com' />
                                </fieldset>

                                <fieldset className='inputs_field'>
                                    <legend>Phone Number</legend>
                                    <input type='tel' inputMode='numeric' placeholder='(11) 4444-5555' value={phone}
                                        onChange={(e) => {
                                            setPhone(formatPhone(e.target.value));
                                        }} />
                                </fieldset>
                            </div>

                            <fieldset className='inputs_field'>
                                <legend>Password</legend>
                                <input type='password' placeholder='•••••••••••••••••••••••••' />
                            </fieldset>

                            <fieldset className='inputs_field'>
                                <legend>Password</legend>
                                <input type='password' placeholder='•••••••••••••••••••••••••' />
                            </fieldset>

                            <div className='otherItems'>
                                <input type='checkbox' id='remember' />
                                <label htmlFor='remember'>I agree to all the <a href='#'>Terms</a> and <a href='#'>Privacy Policies</a></label>
                            </div>

                            <button className='register_button' type='submit'>Create account</button>
                            <span className='signup_button'>Already have an account?<a href='/'>Login</a></span>

                            <div className='separators'>
                                <div className='separator'></div>
                                <span>Or Sign up with</span>
                                <div className='separator'></div>
                            </div>

                            <div className='OAuth'>
                                <button type='button'>
                                    <img src={facebook} />
                                </button>
                                <button type='button'>
                                    <img src={google} />
                                </button>
                                <button type='button'>
                                    <img src={apple} />
                                </button>
                            </div>
                        </form>

                    </div>
                </div>
            </div>
        </section>
    )
}