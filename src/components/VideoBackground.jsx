import React from 'react'

function VideoBackground() {
  return (
    <div className="video-background">
      <video autoPlay muted loop playsInline>
        <source src="https://cdn.pixabay.com/video/2019/02/28/21799-318264092_large.mp4" type="video/mp4" />
        <source src="https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  )
}

export default VideoBackground