// prompt(question, defaultAns(optional))

let parent = document.getElementById('parent');
let image = document.getElementById('bg-img');
let season = prompt(`Which season ou like most?
  Select:
  summer
  winter
  autumn 
  spring
  `)?.toLowerCase();

// console.log(season.toLowerCase());
// console.log(season.toUpperCase());

if (season === 'summer') {
  // image.src = 'https://i.pinimg.com/originals/aa/62/ee/aa62ee27afb2a97fa4c1f938dd57f78f.gif';

parent.innerHTML = `

  <img id="bg-img" src="./images/summer.gif" alt="bg image">

 <div class="product-card">
  
      <div class="product-tumb">
        <img src="./images/summer.jpg"
          alt="winter">
      </div>
      <div class="product-details">
       
        <h4>Summer season </h4>
        <p>The summer season is the hottest time of the entire year.The sun shines very brightly in the sky all day long.
        We wear light, cotton clothes to stay cool.</p>
        <div class="product-bottom-details">
        
        </div>
      </div>
    </div>

`


}
else if (season === 'winter') {
  

parent.innerHTML = `

 <img id="bg-img" src="./images./winter.gif" alt="bg image">

 <div class="product-card">
  
      <div class="product-tumb">
        <img src="./images/winter.jpg"
          alt="winter">
      </div>
      <div class="product-details">
        <h4>winter season </h4>
    
        <p>winter season is the beautiful transitional season  Characterized by cooler temperatures and colorful, shedding foliage, it is also the primary harvest season for agricultural communities worldwide</p>
        <div class="product-bottom-details">
       
        </div>
      </div>
    </div>

`


}
else if (season === 'autumn') {
  

parent.innerHTML = `

 <img id="bg-img" src="./images./autumn.gif" alt="bg image">

 <div class="product-card">
    
      <div class="product-tumb">
      <img src="./images/autumn.jpg"
          alt="winter">
      </div>
      <div class="product-details">
        <h4>autumn season </h4>
    
        <p>Autumn, or fall, is the beautiful transitional season between summer and winter. Characterized by cooler temperatures and colorful, shedding foliage, it is also the primary harvest season for agricultural communities worldwide</p>
        <div class="product-bottom-details">
       
        </div>
      </div>
    </div>

`


}
else if (season === 'spring') {
  

parent.innerHTML = `

 <img id="bg-img" src="./images/spring.gif" alt="bg image">

 <div class="product-card">
    
      <div class="product-tumb">
      <img src="./images/spring.jpg"
          alt="winter">
      </div>
      <div class="product-details">
        <h4>autumn season </h4>
    
        <p>Autumn, or fall, is the beautiful transitional season between summer and winter. Characterized by cooler temperatures and colorful, shedding foliage, it is also the primary harvest season for agricultural communities worldwide</p>
        <div class="product-bottom-details">
       
        </div>
      </div>
    </div>

`


}
else{
  parent.innerHTML = `

 <img id="bg-img" src="./images/black.png" alt="bg image">
 

 <div class="product-card">
      <div class="badge">OOPs</div>
      <div class="product-tumb">
     <img src="./images/error.png"
      
    </div>
  

`

}
