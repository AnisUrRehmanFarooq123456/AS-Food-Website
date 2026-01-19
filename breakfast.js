const allFoodEl = document.getElementById("all-food")
// Image Slider
const arrayOfImages = document.getElementsByClassName("imageslide");
let firstImage = 0;
const imageSlider = (indexFirst) => {
    if (indexFirst > arrayOfImages.length) {
        firstImage = 1;
    }
    else if (indexFirst < 1) {
        firstImage = arrayOfImages.length
    }
    for (let i = 0; i < arrayOfImages.length; i++) {
        arrayOfImages[i].style.display = "none";
    }
    arrayOfImages[firstImage - 1].style.display = "block"
}
setInterval(() => {
    firstImage++
    imageSlider(firstImage);
}, 1000)


const userOne = (id) => {
    // console.log(id);
    localStorage.removeItem("ID")
    localStorage.setItem("ID", JSON.stringify(id));
    window.location.href = "./recipe.html"
}


const allItems = (items) => {
    // console.log(all)
    allFoodEl.innerHTML = items.filter(item => item.mealType.includes("Dinner")).map(item => {
            return `
      <div class="all-food-item">
        <div class="all-food-class">
          <img src="${item.image}" alt="" />
        </div>
        <p>${item.name}</p>
        <a href="./recipe.html" target="_blank">
          <button class="all-view-details" onclick="userOne(${item.id})">
            View Details
          </button>
        </a>
      </div>
    `;
        })
        .join("");
    // console.log(allItemsName);
}
const apiResponse = async () => {
    const api = "https://dummyjson.com/recipes";
    const apiFirst = (await fetch(api)).json();
    const apiSecond = await (apiFirst);
    allItems(apiSecond.recipes);
}
apiResponse();

