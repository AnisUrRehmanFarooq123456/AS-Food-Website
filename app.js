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

// 
const allItems = (all) => {
    // console.log(all)
    allFoodEl.innerHTML = all.map((item, key) => {
        return `<div class="all-food-item">
        <div class="all-food-class">
          <img src="${item.image}" alt="" />
        </div>
        <p>${item.name}</p>
        <a href="./recipe.html" target="_blank"><button class="all-view-details" onclick="userOne(${item.id})">View Detais</button></a>
      </div>`
    })
    // console.log(allItemsName);
}
const breakfastItems = (breakfast) => {
    const breakfastName = breakfast.filter((item, key) => {
        return item.mealType.includes("Dinner")
    })
    // console.log(breakfastName)
}
const lunchItems = (lunch) => {
    const lunchName = lunch.filter((item, key) => {
        return item.mealType.includes("Lunch")
    })
    // console.log(lunchName)
}
const dinnerItems = (dinner) => {
    const dinnerName = dinner.filter((item, key) => {
        return item.mealType.includes("Dinner")
    })
    // console.log(dinnerName)
}
const apiResponse = async () => {
    const api = "https://dummyjson.com/recipes";
    const apiFirst = (await fetch(api)).json();
    const apiSecond = await (apiFirst);
    allItems(apiSecond.recipes);
    breakfastItems(apiSecond.recipes);
    lunchItems(apiSecond.recipes);
    dinnerItems(apiSecond.recipes);
    // console.log(apiSecond.recipes)
    // console.log(apiSecond.recipes[0].mealType[0])
}
apiResponse();

