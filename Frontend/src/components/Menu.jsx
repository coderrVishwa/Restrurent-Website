import React from 'react'
import { data } from '../restApi.json'

const Menu = () => {
  return (
  <>
  <section className='menu' id='menu'>
    <div className="container">
        <div className="heading_section">
            <h1 className="heading"> POPULAR DISHES</h1>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam repudiandae laborum hic. Suscipit pariatur rerum deleniti optio itaque, magnam inventore, error tempora deserunt saepe asperiores! Fugiat dolorem deserunt fugit numquam!
            Esse veritatis corrupti labore quos doloremque minima suscipit ullam facilis modi quaerat dolore numquam sint quisquam, at incidunt voluptas voluptate praesentium ipsam aut dolores fugit deserunt explicabo. Accusamus, perspiciatis dolores.
            re quae, enim voluptatem? Fugit nisi repellendus laudantium mollitia facilis velit. Assumenda, saepe! Hic eaque dignissimos praesentium soluta, porro cum?
           stinctio rerum iusto asperiores unde ducimus voluptates, eum dicta? Exercitationem provident, in repellendus fuga iure praesentium?</p>
        </div>
        <div className="dishes_container">
            {
                data[0].dishes.map((element)=>{
                    return(
                        <div className="card" key={element.id}>
                            <img src={element.image} alt={element.title}/>
                            <h1> {element.title}</h1>
                            <button>{element.category}</button>
                        </div>
                    )
                })
            }
        </div>
    </div>
  </section>
  </>
  )
}

export default Menu