import React from 'react'
import { motion } from 'motion/react'

function ContactPersonPage() {
  return (<>
    <motion.div initial={{y: -10, opacity: 0}} animate={{y: 0, opacity: 1}} transition={{duration: .5, ease: "easeInOut"}} className='CPP-container'>
        <div className='CPP-content'>
            <div className='CPP-box1'>
                <h1>Contact</h1>
                <h2>Email: <a href="mailto:name@example.com" className='no-underline'>name@example.com</a></h2>
            </div>

            <div className='CPP-box2'>
                <h1>Address</h1>
                <h2>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sed fugiat ducimus voluptates animi error corrupti nemo ab obcaecati sit veniam, laudantium quae repellendus facere omnis impedit eaque cupiditate ullam? Nesciunt.</h2>
            </div>
        </div>
    </motion.div>
  </>)
}

export default ContactPersonPage
