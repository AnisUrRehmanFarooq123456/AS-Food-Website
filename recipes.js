const dataNameEl = document.getElementById("recipe-data-name-dish");
const dataCuisineEl = document.getElementById("recipe-data-name-cuisine");
const dataMealTypeEl = document.getElementById("recipe-data-name-meal");
const dataPrepTimeEl = document.getElementById("recipe-data-name-prep-time");
const dataRatingEl = document.getElementById("recipe-rating-box-text");
const dataImageEl = document.getElementById("data-image");
const recipe = (item) => {
    // console.log(item)
    dataNameEl.innerHTML = `${item.name}`
    dataCuisineEl.innerHTML = `${item.cuisine}`
    dataMealTypeEl.innerHTML = `${item.mealType}`
    dataPrepTimeEl.innerHTML = `${item.prepTimeMinutes} Minutes`
    dataRatingEl.innerHTML = `${item.rating} / 5`
    dataImageEl.src = `https://cdn.dummyjson.com/recipe-images/${item.id}.webp`
}
const userData = async (id) => {
    const api = `https://dummyjson.com/recipes/${id}`;
    const apiFirst = (await fetch(api)).json();
    const apiSecond = await (apiFirst)
    recipe(apiSecond)
}
const UserId = () => {
    const id = localStorage.getItem("ID")
    const idInJson = JSON.parse(id);
    userData(idInJson)
}
UserId()