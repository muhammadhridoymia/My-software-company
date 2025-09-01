import React from 'react'
import '../Styles/Project.css'
import ProjectImg from '../assets/portfolio2.jpeg'
import Portfolio3 from '../assets/portfolio3.webp'
import { useState } from 'react'


function Project() {
    const [img,setimg] = useState(ProjectImg)
  return (
    <div>
        <div className='project-header'>
            <h1>Our Projects</h1>
            <p>Explore our diverse range of projects that showcase our expertise and innovation.</p>
        </div>
        <div className='project-container'>
        <div className='project-box'>
            <img src={img} alt='Project Thumbnail'/>
            <div className='project-box-mini-img-container'>
                <img  src={ProjectImg} alt='Project Thumbnail'/>
                <img  src={Portfolio3} alt='Project Thumbnail'/>
                <img  src={Portfolio3} alt='Project Thumbnail'/>
                <img  src={Portfolio3} alt='Project Thumbnail'/>
            </div>
            <p>Name</p>
            <p>Description</p>
            <button>Watch Live</button>
        </div>
        <div className='project-box'>
            <img src={img} alt='Project Thumbnail'/>
            <div className='project-box-mini-img-container'>
                <img  src={ProjectImg} alt='Project Thumbnail'/>
                <img  src={Portfolio3} alt='Project Thumbnail'/>
                <img  src={Portfolio3} alt='Project Thumbnail'/>
                <img  src={Portfolio3} alt='Project Thumbnail'/>
            </div>
            <p>Name</p>
            <p>Description</p>
            <button>Watch Live</button>
        </div>
        <div className='project-box'>
            <img src={img} alt='Project Thumbnail'/>
            <div className='project-box-mini-img-container'>
                <img  src={ProjectImg} alt='Project Thumbnail'/>
                <img  src={Portfolio3} alt='Project Thumbnail'/>
                <img  src={Portfolio3} alt='Project Thumbnail'/>
                <img  src={Portfolio3} alt='Project Thumbnail'/>
            </div>
            <p>Name</p>
            <p>Description</p>
            <button>Watch Live</button>
        </div>
        <div className='project-box'>
            <img src={img} alt='Project Thumbnail'/>
            <div className='project-box-mini-img-container'>
                <img  src={ProjectImg} alt='Project Thumbnail'/>
                <img  src={Portfolio3} alt='Project Thumbnail'/>
                <img  src={Portfolio3} alt='Project Thumbnail'/>
                <img  src={Portfolio3} alt='Project Thumbnail'/>
            </div>
            <p>Name</p>
            <p>Description</p>
            <button>Watch Live</button>
        </div>
        <div className='project-box'>
            <img src={img} alt='Project Thumbnail'/>
            <div className='project-box-mini-img-container'>
                <img  src={ProjectImg} alt='Project Thumbnail'/>
                <img  src={Portfolio3} alt='Project Thumbnail'/>
                <img  src={Portfolio3} alt='Project Thumbnail'/>
                <img  src={Portfolio3} alt='Project Thumbnail'/>
            </div>
            <p>Name</p>
            <p>Description</p>
            <button>Watch Live</button>
        </div>
        <div className='project-box'>
            <img src={img} alt='Project Thumbnail'/>
            <div className='project-box-mini-img-container'>
                <img  src={ProjectImg} alt='Project Thumbnail'/>
                <img  src={Portfolio3} alt='Project Thumbnail'/>
                <img  src={Portfolio3} alt='Project Thumbnail'/>
                <img  src={Portfolio3} alt='Project Thumbnail'/>
            </div>
            <p>Name</p>
            <p>Description</p>
            <button>Watch Live</button>
        </div>

        </div>

    </div>
  )
}

export default Project