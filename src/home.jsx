import React from 'react'

function home() {
    return (
        <section className='home-section'>
            <div className='home_container'>
                <div className="home-title-row">
                    <div className="title-up-home">
                        <h2>Frontend <span style={{ color: 'red' }}>Developer</span></h2>
                    </div>
                    <div className="title-middle-home">
                        <h3>Mustafa Can Kurt</h3>
                    </div>
                    <div className="title-desc-home">
                        <div className="desc-p-column-1">
                            <p style={{margin:"17px"}}><span style={{ color: "red", display:"none" }}>
                                Frontend;</span>Creating responsive designs and make user-friendly web App with Html,Css,JavaScript and React.Js</p>
                        </div>

                        <div className="desc-p-column-2">
                            <p style={{margin:"17px"}}><span style={{ color: "red", display:"none" }}>
                                Backend;</span>Creating CRUD system with C# WebAPI And Use Js(fetchAPI/asyncAwait) Get Data From C#WebAPI But I am Beginner in C# WebAPI </p>
                        </div>
                    </div>
                </div>
                <div className="home-image-row" hidden = {true}>
                    <img src="./src/home3.jpg" alt="home_image_row" />
                </div>
            </div>
        </section>
    )
}

export default home