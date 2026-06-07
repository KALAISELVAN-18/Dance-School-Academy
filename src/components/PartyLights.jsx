import { useEffect, useState } from 'react'

function PartyLights() {
  const [sparkles, setSparkles] = useState([])

  useEffect(() => {
    const createSparkle = () => {
      const sparkle = {
        id: Math.random(),
        left: Math.random() * 100 + '%',
        animationDelay: Math.random() * 6 + 's'
      }
      return sparkle
    }

    const generateSparkles = () => {
      const newSparkles = Array.from({ length: 15 }, createSparkle)
      setSparkles(newSparkles)
    }

    generateSparkles()
    const interval = setInterval(generateSparkles, 6000)

    return () => clearInterval(interval)
  }, [])

  return (
    <>
      {/* Falling Ice Effects */}
      <div className="party-lights">
        {/* Stars */}
        {Array.from({ length: 5 }, (_, i) => (
          <div key={`star-${i}`} className="light star"></div>
        ))}
        {/* Snowflakes */}
        {Array.from({ length: 10 }, (_, i) => {
          const snowflakeTypes = ['snowflake', 'snowflake-type2', 'snowflake-type3', 'snowflake-type4', 'snowflake-type5', 'snowflake-type6'];
          return <div key={`snow-${i}`} className={`light ${snowflakeTypes[i % snowflakeTypes.length]}`}></div>
        })}
      </div>

      {/* Sparkles */}
      <div className="party-lights">
        {sparkles.map(sparkle => (
          <div
            key={sparkle.id}
            className="sparkle"
            style={{
              left: sparkle.left,
              animationDelay: sparkle.animationDelay
            }}
          ></div>
        ))}
      </div>

      {/* Disco Ball */}
      <div className="disco-ball"></div>
    </>
  )
}

export default PartyLights