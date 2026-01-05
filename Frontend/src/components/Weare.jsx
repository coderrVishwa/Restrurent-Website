import React from 'react';
import { data } from '../restApi.json';

const Weare = () => {
  return (
    <>
      <section className='who_are_we' id='who_are_we'>
        <div className="container">

          {/* Top Row (2 cards + center image) */}
          <div className="text_banner">
            {data[0].who_we_are.slice(0, 2).map((element) => (
              <div className="card" key={element.id}>
                <h1 style={{ fontWeight: "300" }} className="heading">
                  {element.number}
                </h1>
                <p>{element.title}</p>
              </div>
            ))}

            <div className="image_banner">
              <img src="/center.svg" alt="center" className="gradient_bg" />
              <img src="/whoweare" alt="who" />
            </div>
          </div>

          {/* Bottom Cards */}
          <div className="text_banner">
            {data[0].who_we_are.slice(2).map((element) => (
              <div className="card" key={element.id}>
                <h1 style={{ fontWeight: "300" }} className="heading">
                  {element.number}
                </h1>
                <p>{element.title}</p>
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
};

export default Weare;
