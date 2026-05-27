import React from 'react'
import { calcChildStagger, delay, motion, stagger } from 'motion/react'

const container={
  hidden: {opacity: 0, y: -10},
  visible: {opacity: 1, y: 0}
};

const item={
  hidden: {opacity: 0, y: -10},
  visible: {opacity: 1, y: 0, transition:{delay: .3}}
};

function AboutusPage() {
  return (<>
      <motion.div variants={container} initial="hidden" animate="visible" transition={{ease:"easeInOut"}} className='Aboutus-container'>
        <h2> RESTO
          <div className='Aboutus-p'>
              <div className='Aboutus-pbg'>
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Distinctio debitis cumque sunt, mollitia, id nesciunt recusandae inventore molestiae iusto repellendus voluptatibus suscipit, nemo a? Quae voluptate autem enim necessitatibus inventore. Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam, reprehenderit soluta, consectetur voluptatem temporibus dolores, perspiciatis modi beatae mollitia iste at nulla architecto assumenda magni quidem dolor harum eligendi sapiente!
              </div>
          </div>
        </h2>
      </motion.div>

      <motion.div variants={item} initial="hidden" animate="visible" transition={{ease:"easeInOut"}} className='AboutusPageGoals-container'>
        <div className='AboutusPageGoals-cards'>
          <div className='apgcard1'>
            <img src="/restaurant-interior.jpg" alt="Restaurant" />
          </div>
          <div className='apgcard2'>
            <img src="/restaurant-interior.jpg" alt="Restaurant" />
          </div>
          <div className='apgcard3'>
            <div className='apgcard3-vision'>
              <h2>Vision</h2>
                <div id='h2p'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt accusantium dolor iste aperiam fuga cupiditate nesciunt, tempore veritatis quasi voluptatem atque ipsa sit quia eum dolorum nam rerum corrupti officiis?</div>
            </div>
            <hr />
            <div className='apgcard3-mission'>
              <h2>Mission</h2>
                <div id='h2p'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt accusantium dolor iste aperiam fuga cupiditate nesciunt, tempore veritatis quasi voluptatem atque ipsa sit quia eum dolorum nam rerum corrupti officiis?</div>
            </div>
          </div>
        </div>
      </motion.div>
  </>)
}

export default AboutusPage