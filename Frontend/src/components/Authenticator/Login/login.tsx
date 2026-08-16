import { useState, useEffect } from 'react'

import logo from '../../../assets/Images/logo.svg'
import facebook from '../../../assets/icons/facebook.png'
import google from '../../../assets/icons/google.png'
import apple from '../../../assets/icons/apple.png'
import slider1 from '../../../assets/Images/slider/1.webp'
import slider2 from '../../../assets/Images/slider/2.webp'
import slider3 from '../../../assets/Images/slider/3.png'

import './login.css'
import { login } from '../../../api/auth'
import Swal from 'sweetalert2'

export default function Login() {
    const [slider, setSlider] = useState(0);
    const slides = [slider1, slider2, slider3];

    useEffect(() => {
        const interval = setInterval(() => {
            setSlider((prev) => (prev + 1) % slides.length);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    const [form, setForm] = useState({
        email: '',
        password: '',
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleLogin = async () => {
        try {
            const response = await login({
                email: form.email,
                password: form.password,
            })
            localStorage.setItem('accessToken', response.access_token);
            localStorage.setItem('user', JSON.stringify(response.user));

            await Swal.fire({
                icon: 'success',
                title: 'Success!',
                text: 'Welcome back: ' + response.user.username + " " + response.user.lastname,
                timer: 2000,
                showConfirmButton: false,
                timerProgressBar: true,
            });
        } catch (error: any) {
            Swal.fire('Error!', error.response?.data?.message || 'Failed to log in.', 'error');
        }
    }

    return (
        <section className='login'>
            <div className='login_items'>
                <img src={logo} className='logo' />
                <div className='login_content'>
                    <div className='login_elements'>
                        <div className='login_titles'>
                            <span className='login-title'>Login</span><br />
                            <span className='login-sub-title'>Login to access your travelwise  account</span>
                        </div>

                        <form className='forms_group' onSubmit={(e) => {e.preventDefault(); handleLogin();}}>
                            <fieldset className='inputs_field'>
                                <legend>Email</legend>
                                <input type='email' placeholder='muriloguedes@gmail.com' name='email'
                                    value={form.email} onChange={handleChange}
                                />
                            </fieldset>

                            <fieldset className='inputs_field'>
                                <legend>Password</legend>
                                <input type='password' placeholder='•••••••••••••••••••••••••' name='password'
                                    value={form.password} onChange={handleChange}
                                />
                            </fieldset>

                            <div className='otherItems'>
                                <input type='checkbox' id='remember' />
                                <label htmlFor='remember'>Remember me</label>
                                <div className='forgot'><a href='#'>Forgot password</a></div>
                            </div>

                            <button className='login_button' type='submit'>Login</button>
                            <span className='signup_button'>Don't have an account?<a href='/register'>Sign up</a></span>

                            <div className='separators'>
                                <div className='separator'></div>
                                <span>Or login with</span>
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
        </section>
    )
}