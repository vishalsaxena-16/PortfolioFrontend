import ContactForm from '../components/contact/ContactForm'
import Hero from '../components/contact/Hero'
 


const ContactUs = () => {
  const Img = "https://t3.ftcdn.net/jpg/04/67/96/14/360_F_467961418_UnS1ZAwAqbvVVMKExxqUNi0MUFTEJI83.jpg"
  return (
    <div>
      <Hero heading={"Contact Us"} image={Img} />
      <ContactForm/>
    </div>
  )
}

export default ContactUs
