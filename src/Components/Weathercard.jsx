import React from 'react'

const Weathercard = ({tempInfo}) => {
    const {
         temp,
            humidity,
            pressure,
            weathermood,
            name,
            speed,
            country,
            sunset
    } = tempInfo;
  return (
    <>
       <article className='widget'>
        <div className='weatherIcon'>
            <i className="fa-regular fa-cloud"></i>
        </div>

        <div className='weatherInfo'>
            <div className='temperature'>
                <span>{temp}</span>
            </div>
            <div className='description'>
                <div className='weatherCondition'>Sunny</div>
                <div className='place'>{name} , {country}</div>
            </div>
        </div>

        <div className='date'>{new Date().toLocaleString()}</div>

        <div className='extra-info'>
            <div className='temp-info-minmax'>
                <div className='two-side-section'>
                    <p>
                       <i className="fa-solid fa-sun"></i>
                    </p>
                    <p className='extra-info-leftside'>
                        19:19 pm <br />
                        {sunset}
                    </p>
                </div>
                <div className='two-side-section'>
                    <p>
                        <i className="fa-solid fa-droplet"></i>
                    </p>
                    <p className='extra-info-leftside'>
                        19:19 pm <br />
                       {humidity}
                    </p>
                </div>
            </div>

            <div className='weather-extra-info'>
                <div className='two-side-section'>
                    <p>
                        <i className="fa-solid fa-droplet"></i>
                    </p>
                    <p className='extra-info-leftside'>
                        19:19 pm <br />
                       {pressure}
                    </p>
                </div>
                <div className='two-side-section'>
                    <p>
                        <i className="fa-solid fa-droplet"></i>
                    </p>
                    <p className='extra-info-leftside'>
                        19:19 pm <br />
                       {speed}
                    </p>
                </div>
            </div>
        </div>
      </article>
    </>
  )
}

export default Weathercard
