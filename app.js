// console.log("here is your java script")



// const result(promise)=fetch("https://dog.ceo/api/breeds/image/random")
// // const result=fetch("https://catfact.ninja/fact")
// .then((result)=>{
//   const data(promise)=result.json()
//   return data
// }).then((data)=>{
//   operation(promise)
//   console.log(data.message)
// }).catch(()=>{
//     console.log("api calling failed")
// })


// to make your wrok easy 
// async and await-->advance concept of promises , which avoids chaining


async function dog_image(){
    //  fetch
    const html_img_src=document.getElementById("img-container")
    const result=await fetch("https://dog.ceo/api/breeds/image/random")
    // convert into json
    const j=await result.json()
    const image_url=j.message
    html_img_src.setAttribute("src",image_url)
}

// var a=10 url 
// var a=11


// html+css+js
// /Users/prasanthreddy/Desktop/day-4-css/index.html
// demo lot of things are waiting for you in react js 







