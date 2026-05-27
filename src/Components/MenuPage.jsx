import React from 'react'
import { motion } from 'motion/react'
import promo1 from '../assets/food1.jpg'
import promo2 from '../assets/food2.jpg'
import promo3 from '../assets/food3.jpg'
import promo4 from '../assets/food1.jpg'
import promo5 from '../assets/food2.jpg'

const foodItems = [
  { name: "Burger 15k", img: promo1 },
  { name: "Pizza 17k", img: promo2 },
  { name: "Sushi 15", img: promo3 },
  { name: "Pasta 18k", img: promo4 },
  { name: "Salad 14k", img: promo5},
];

export default function MenuPage() {
  return(<>
    <div className='menupage-container'>
        <div className='foods-container'>
            <div className='innerfoods-container'>
                <div>
                <h1 id='foods-containerh1'>Courses</h1>
                <div className='foods-containerimgs'>
                    <div className='foodcard1'>
                        <img src="/food1.jpg" alt="food1" className='food1'/>
                    </div>
                    <div className='foodcard2'>
                        <img src="/food2.jpg" alt="food2" className='food2'/>
                    </div>
                    <div className='foodcard3'>
                        <img src="/food3.jpg" alt="food3" className='food3'/>
                    </div>
                </div>
                <ul className='foods-names'>
                    <span><li>Food Name 1</li><li>20k</li></span>
                    <span><li>Food Name 2</li><li>20k</li></span>
                    <span><li>Food Name 3</li><li>20k</li></span>
                    <span><li>Food Name 4</li><li>20k</li></span>
                    <span><li>Food Name 5</li><li>20k</li></span>
                    <span><li>Food Name 6</li><li>20k</li></span>
                </ul>
            </div>
        </div>
    </div>

        <div className='drinks-container'>
            <div className='innerdrinks-container'>
                <div className='drinks-flexcontainer'>
                    <div className='drinks-containerimgs'>
                        <div className='drinkcard1'>
                            <img src="/food1.jpg" alt="drink1" className='drink1'/>
                        </div>
                        <div className='drinkcard2'>
                            <img src="/food2.jpg" alt="drink2" className='drink2'/>
                        </div>
                        <div className='drinkcard3'>
                            <img src="/food3.jpg" alt="drink3" className='drink3'/>
                        </div>
                    </div>

                    <div className='drinks-names'>
                        <ul>
                            <h1 id='drinks-namesh1'>Beverages</h1>
                                <span><li>Drink Name 1</li><li>20k</li></span>
                                <span><li>Drink Name 2</li><li>20k</li></span>
                                <span><li>Drink Name 3</li><li>20k</li></span>
                                <span><li>Drink Name 4</li><li>20k</li></span>
                                <span><li>Drink Name 5</li><li>20k</li></span>
                                <span><li>Drink Name 6</li><li>20k</li></span>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    <div>\
        <div className="menupagecarousel-container">
            <div id='menupagecarouselh1-box'><div id="menupagecarouselh1-innerbox"><h1 id="menupagecarouselh1">Promos</h1></div></div>
        <motion.div 
                className="menupagecarousel-track"
                drag="x" // Enable horizontal dragging
                dragConstraints={{ right: 0, left: -400 }} // Adjust based on width
                whileDrag={{
                    scale: 1.05,
                }}
            >
                {foodItems.map((item, index) => (
                    <div key={index} className="menupage-card">
                        <img className="food-img" src={item.img} />
                        <h3>{item.name}</h3>
                    </div>
                ))}
        </motion.div>
        </div>
    </div>
    </div>
    </>)
}