import React from 'react'
import { Link }  from 'react-router-dom'
import { HiOutlineArrowNarrowRight } from "react-icons/hi";

const About = () => {
  return (
    <>
    <section className='about' id='about'>
        <div className="container">
            <div className="banner">
                <div className="top">
                    <h1 className='heading'>ABOUT US</h1>
                    <p> The only thing we're serious about is food</p>
                </div>
                <p className='mid'>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam sint quidem repellat sapiente ea odio dolores adipisci, veniam consequuntur laudantium eligendi at inventore quam recusandae vel praesentium quae ab incidunt.
                    Nulla eos a optio ducimus minus perferendis odit in quasi sed, quam natus ipsa molestiae odio debitis amet delectus nam omnis! Voluptatibus, odio at consequatur delectus nihil deserunt sed animi.
                    Sed odit odio fugiat sequi ipsum quisquam eaque deleniti, sunt cupiditate eveniet ad blanditiis error atque placeat corrupti facilis dignissimos! Maxime itaque magni quasi, voluptatibus sapiente enim architecto nostrum est!
                   explicabo dolor, natus repudiandae quae, corporis nobis doloremque cum, nemo dolorem quibusdam dicta quaerat quia. Expedita eligendi quibusdam distinctio minus nisi explicabo porro adipisci inventore iusto quae, amet itaque.
                    Quod aliquid repudiandae, consectetur culpa ducimus reprehenderit itaque autem atque harum ab accusantium obcaecati sint quas! Sed fugit vero, nisi modi exercitationem odit corrupti culpa ab! Dolor totam accusamus in.
                    Repe
                </p>
                <Link to={"/"}>
                Explore Menu{""}
                <span>
                    <HiOutlineArrowNarrowRight/>
                    </span></Link>
            </div>
            <div className="banner">
                <img src='/about.png' alt='about'/>
            </div>
        </div>
    </section>
    </>
  )
}

export default About