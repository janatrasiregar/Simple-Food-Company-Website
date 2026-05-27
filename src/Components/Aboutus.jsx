import { motion } from 'motion/react'
import { Link } from 'react-router'

export default function Aboutus() {

    return(<>
        <motion.div initial={{opacity: 0, y: -10}} animate={{opacity: 1, y: 0}} transition={{duration: .5, ease: "easeInOut"}} className="aboutus-container" id="aboutus">
            <div className="aboutus-text">
                <h1>About us</h1>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe vitae molestiae a laborum nostrum dolorem autem hic voluptatum est excepturi vel facere, perspiciatis soluta delectus vero minima. Lorem, ipsum dolor sit amet consectetur adipisicing elit. Vitae omnis quidem minima dolorem! Iste, in quasi illo est, dolorum quis veritatis asperiores, fugiat aut et soluta.</p>
                <Link to="/about"><button>Learn more</button></Link>
            </div>
            <img src="/RESTO.png" className="aboutus-logo"></img>
        </motion.div>
    </>)
}