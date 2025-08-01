import React from 'react'
import Header from './Header'

const Banner=()=>{
    return(<>
    <div id="carouselExampleControls" class="carousel slide" data-bs-ride="carousel">
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img style={{height:'70vh'}}src="https://www.geetanjalihospital.co.in/images/blood-bank.jpg" class="d-block w-100" alt="..." />
    </div>
    <div class="carousel-item">
    <img style={{height:'70vh'}}src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkaPIV7ynoikzQA7EKhGFhsP5R8rkPvRsWmA&s" class="d-block w-100" alt="..." />
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>
    </>)
}
export default Banner;