import React from 'react'

const ImageComponent = (props) => {
    const { imgPic,alt,styles,imgClass } = props
  return (
    <img style={styles} className={imgClass} src={new URL(`../../assets/images/${imgPic}`,import.meta.url)} alt={alt} />  
  )
}

export default ImageComponent